import datetime
from flask import Blueprint, request, jsonify, session
from bson.objectid import ObjectId
from database import db, serialize_docs, serialize_doc
from routes.auth import is_admin

admin_bp = Blueprint('admin', __name__)

@admin_bp.route('/api/admin/mentors', methods=['GET'])
@is_admin
def api_admin_mentors():
    try:
        mentors = list(db.mentors.find().sort('created_at', -1))
        return jsonify(serialize_docs(mentors))
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@admin_bp.route('/api/admin/add-mentor', methods=['POST'])
@is_admin
def api_admin_add_mentor():
    try:
        data = request.json or {}
        name = data.get('name')
        university = data.get('university')
        stream = data.get('stream')
        location = data.get('location')
        tags = data.get('tags')

        res = db.mentors.insert_one({
            'name': name,
            'university': university,
            'stream': stream,
            'location': location,
            'tags': tags,
            'created_at': datetime.datetime.utcnow()
        })
        return jsonify({'success': True, 'id': str(res.inserted_id)})
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@admin_bp.route('/api/admin/mentor/<mentor_id>', methods=['DELETE'])
@is_admin
def api_admin_delete_mentor(mentor_id):
    try:
        # Support both ObjectId (MongoDB) and str (JSON fallback)
        try:
            query_id = ObjectId(mentor_id)
        except Exception:
            query_id = mentor_id

        db.mentors.delete_one({'_id': query_id})
        return jsonify({'success': True})
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@admin_bp.route('/api/admin/blogs', methods=['GET'])
@is_admin
def api_admin_blogs():
    try:
        blogs = list(db.blogs.find().sort('created_at', -1))
        return jsonify(serialize_docs(blogs))
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@admin_bp.route('/api/admin/add-blog', methods=['POST'])
@is_admin
def api_admin_add_blog():
    try:
        data = request.json or {}
        title = data.get('title')
        content = data.get('content')
        category = data.get('category')
        author = session.get('firstName', 'Admin')

        res = db.blogs.insert_one({
            'title': title,
            'content': content,
            'category': category,
            'author': author,
            'created_at': datetime.datetime.utcnow()
        })
        return jsonify({'success': True, 'id': str(res.inserted_id)})
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@admin_bp.route('/api/admin/blog/<blog_id>', methods=['DELETE'])
@is_admin
def api_admin_delete_blog(blog_id):
    try:
        try:
            query_id = ObjectId(blog_id)
        except Exception:
            query_id = blog_id

        db.blogs.delete_one({'_id': query_id})
        return jsonify({'success': True})
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@admin_bp.route('/api/admin/bookings', methods=['GET'])
@is_admin
def api_admin_bookings():
    try:
        bookings = list(db.mentorship_sessions.find().sort('date_time', -1))
        serialized = []
        for b in bookings:
            doc = serialize_doc(b)
            # Fetch user email/details manually to enrich booking
            user_id = b.get('user_id')
            user = None
            if user_id:
                try:
                    user = db.users.find_one({'_id': ObjectId(user_id)})
                except Exception:
                    user = db.users.find_one({'_id': user_id})

            if user:
                doc['user_email'] = user.get('email')
                doc['user_first'] = user.get('first_name')
                doc['user_last'] = user.get('last_name')
            else:
                doc['user_email'] = 'Unknown'
                doc['user_first'] = 'Deleted'
                doc['user_last'] = 'User'
            serialized.append(doc)
        return jsonify(serialized)
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@admin_bp.route('/api/admin/contacts', methods=['GET'])
@is_admin
def api_admin_contacts():
    try:
        contacts = list(db.contacts.find().sort('submitted_at', -1))
        return jsonify(serialize_docs(contacts))
    except Exception as e:
        return jsonify({'error': str(e)}), 500
