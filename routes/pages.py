from flask import Blueprint, current_app
from routes.auth import ensure_logged_in, is_admin

pages_bp = Blueprint('pages', __name__)

@pages_bp.route('/')
def route_home():
    return current_app.send_static_file('index.html')

@pages_bp.route('/blog')
def route_blog():
    return current_app.send_static_file('blog.html')

@pages_bp.route('/services')
def route_services():
    return current_app.send_static_file('services.html')

@pages_bp.route('/mentors')
def route_mentors():
    return current_app.send_static_file('mentors.html')

@pages_bp.route('/mentorship')
def route_mentorship():
    return current_app.send_static_file('mentorship.html')

@pages_bp.route('/resources')
def route_resources():
    return current_app.send_static_file('resources.html')

@pages_bp.route('/testimonials')
def route_testimonials():
    return current_app.send_static_file('testimonials.html')

@pages_bp.route('/contact')
def route_contact():
    return current_app.send_static_file('contact.html')

@pages_bp.route('/about')
def route_about():
    return current_app.send_static_file('about.html')

@pages_bp.route('/login')
def route_login():
    return current_app.send_static_file('login.html')

@pages_bp.route('/register')
def route_register():
    return current_app.send_static_file('register.html')

@pages_bp.route('/book')
@ensure_logged_in
def route_book():
    return current_app.send_static_file('book.html')

@pages_bp.route('/account')
@ensure_logged_in
def route_account():
    return current_app.send_static_file('account.html')

@pages_bp.route('/admin/dashboard')
@is_admin
def route_admin_dashboard():
    return current_app.send_static_file('admin-dashboard.html')
