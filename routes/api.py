import datetime
from flask import Blueprint, request, jsonify, session
from database import db, serialize_docs, serialize_doc
from routes.auth import ensure_logged_in

api_bp = Blueprint('api', __name__)

@api_bp.route('/api/contact', methods=['POST'])
def api_contact():
    try:
        data = request.json or {}
        db.contacts.insert_one({
            'first_name': data.get('firstName'),
            'last_name': data.get('lastName'),
            'email': data.get('email'),
            'phone': data.get('phone'),
            'subject': data.get('subject'),
            'message': data.get('message'),
            'submitted_at': datetime.datetime.utcnow()
        })
        return jsonify({'success': True, 'message': 'Message sent successfully'})
    except Exception as e:
        print(f"Contact API Error: {e}")
        return jsonify({'error': 'Failed to submit contact request'}), 500


@api_bp.route('/api/mentors', methods=['GET'])
def api_mentors():
    try:
        mentors = list(db.mentors.find().sort('created_at', -1))
        return jsonify(serialize_docs(mentors))
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@api_bp.route('/api/blogs', methods=['GET'])
def api_blogs():
    try:
        blogs = list(db.blogs.find().sort('created_at', -1))
        return jsonify(serialize_docs(blogs))
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@api_bp.route('/api/book-session', methods=['POST'])
@ensure_logged_in
def api_book_session():
    try:
        data = request.json or {}
        mentor_name = data.get('mentorName', 'Any Available Mentor')
        exam_interest = data.get('exam_interest', 'N/A')
        date_time = data.get('dateTime')
        education_level = data.get('education_level', 'N/A')
        course_interest = data.get('course_interest', 'N/A')
        questions = data.get('questions', '')

        topic = f"Exam: {exam_interest}, Level: {education_level}, Course: {course_interest}"
        if questions:
            topic += f" | Qs: {questions}"

        db.mentorship_sessions.insert_one({
            'user_id': session['userId'],
            'mentor_name': mentor_name,
            'topic': topic,
            'date_time': date_time,
            'status': 'pending',
            'created_at': datetime.datetime.utcnow()
        })
        return jsonify({'success': True, 'message': 'Session booked successfully'})
    except Exception as e:
        print(f"Booking Error: {e}")
        return jsonify({'error': 'Booking failed'}), 500


@api_bp.route('/api/save-mentor', methods=['POST'])
@ensure_logged_in
def api_save_mentor():
    try:
        data = request.json or {}
        db.saved_mentors.insert_one({
            'user_id': session['userId'],
            'mentor_name': data.get('mentorName'),
            'expertise': data.get('expertise'),
            'rating': float(data.get('rating', 0)),
            'price': float(data.get('price', 0)),
            'created_at': datetime.datetime.utcnow()
        })
        return jsonify({'success': True, 'message': 'Mentor saved successfully'})
    except Exception as e:
        print(f"Save Mentor Error: {e}")
        return jsonify({'error': 'Failed to save mentor'}), 500


@api_bp.route('/api/account-data', methods=['GET'])
@ensure_logged_in
def api_account_data():
    try:
        user_id = session['userId']
        
        sessions = list(db.mentorship_sessions.find({'user_id': user_id}).sort('date_time', -1).limit(3))
        mentors = list(db.saved_mentors.find({'user_id': user_id}).limit(3))
        downloads = list(db.downloads.find({'user_id': user_id}).sort('download_date', -1).limit(3))

        return jsonify({
            'firstName': session.get('firstName', ''),
            'sessions': serialize_docs(sessions),
            'savedMentors': serialize_docs(mentors),
            'downloads': serialize_docs(downloads)
        })
    except Exception as e:
        print(f"Account Data Error: {e}")
        return jsonify({'error': str(e)}), 500
