from functools import wraps
import datetime
from flask import Blueprint, request, jsonify, redirect, session, abort, current_app
from werkzeug.security import generate_password_hash, check_password_hash
from database import db

auth_bp = Blueprint('auth', __name__)

# Authentication Decorators
def ensure_logged_in(f):
    @wraps(f)
    def decorated_function(*args, **kwargs):
        if 'userId' not in session:
            return redirect('/login')
        return f(*args, **kwargs)
    return decorated_function

def is_admin(f):
    @wraps(f)
    def decorated_function(*args, **kwargs):
        if 'userId' not in session or session.get('role') != 'admin':
            return abort(403, description="Forbidden: Admins only")
        return f(*args, **kwargs)
    return decorated_function

@auth_bp.route('/api/register', methods=['POST'])
def api_register():
    try:
        data = request.json or {}
        email = data.get('email', '').strip().lower()
        password = data.get('password')
        first_name = data.get('firstName', '').strip()
        last_name = data.get('lastName', '').strip()
        phone = data.get('phone', '').strip()

        if not email or not password:
            return jsonify({'error': 'Email and password are required'}), 400

        # Prevent duplicate registration
        if db.users.find_one({'email': email}):
            return jsonify({'error': 'Email already registered'}), 400

        hashed_password = generate_password_hash(password)
        new_user = {
            'email': email,
            'password': hashed_password,
            'first_name': first_name,
            'last_name': last_name,
            'phone': phone,
            'role': 'user',
            'created_at': datetime.datetime.utcnow()
        }

        res = db.users.insert_one(new_user)
        
        # Log user in
        session['userId'] = str(res.inserted_id)
        session['firstName'] = first_name
        session['role'] = 'user'

        return jsonify({'success': True, 'message': 'Registration successful'})
    except Exception as e:
        print(f"Registration Error: {e}")
        return jsonify({'error': 'Server error during registration'}), 500


@auth_bp.route('/api/login', methods=['POST'])
def api_login_json():
    try:
        data = request.json or {}
        email = data.get('email', '').strip().lower()
        password = data.get('password')

        if not email or not password:
            return jsonify({'error': 'Email and password are required'}), 400

        user = db.users.find_one({'email': email})
        if not user or not check_password_hash(user['password'], password):
            return jsonify({'error': 'Invalid credentials'}), 401

        session['userId'] = str(user['_id'] if '_id' in user else user['id'])
        session['firstName'] = user.get('first_name', '')
        session['role'] = user.get('role', 'user')

        return jsonify({
            'success': True, 
            'message': 'Login successful', 
            'firstName': user.get('first_name', '')
        })
    except Exception as e:
        print(f"Login API Error: {e}")
        return jsonify({'error': 'Server error during login'}), 500


# Standard URL Form encoded login route (for admin form redirect integration)
@auth_bp.route('/login', methods=['POST'])
def standard_login():
    email = request.form.get('email', '').strip().lower()
    password = request.form.get('password')

    if not email or not password:
        return 'Email and password are required', 400

    user = db.users.find_one({'email': email})
    if not user or not check_password_hash(user['password'], password):
        return 'Invalid email or password', 401

    session['userId'] = str(user['_id'] if '_id' in user else user['id'])
    session['firstName'] = user.get('first_name', '')
    session['role'] = user.get('role', 'user')

    if user.get('role') == 'admin':
        return redirect('/admin/dashboard')
    else:
        return redirect('/account')


@auth_bp.route('/api/logout', methods=['POST'])
def api_logout():
    session.clear()
    return jsonify({'success': True, 'message': 'Logged out successfully'})


@auth_bp.route('/logout', methods=['GET'])
def standard_logout():
    session.clear()
    return redirect('/login')


@auth_bp.route('/api/user', methods=['GET'])
def api_get_user():
    if 'userId' not in session:
        return jsonify({'authenticated': False}), 401
    return jsonify({
        'authenticated': True,
        'userId': session['userId'],
        'firstName': session.get('firstName', ''),
        'role': session.get('role', 'user')
    })
