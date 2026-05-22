import datetime
from database import db

def add_extra_dummy_data():
    print("Connecting and adding extra dummy data to the database...")

    # 1. Add extra mentors
    extra_mentors = [
        {
            'name': 'Priya Patel',
            'university': 'IIT Bombay',
            'stream': 'Civil Engineering',
            'location': 'Maharashtra',
            'tags': 'JEE Main, B.Tech, Civil Engineering',
            'created_at': datetime.datetime.utcnow()
        },
        {
            'name': 'Vikram Malhotra',
            'university': 'Delhi University',
            'stream': 'Economics',
            'location': 'Delhi',
            'tags': 'CUET, Commerce, Economics',
            'created_at': datetime.datetime.utcnow()
        },
        {
            'name': 'Ananya Sen',
            'university': 'IISc Bangalore',
            'stream': 'Biotechnology',
            'location': 'Karnataka',
            'tags': 'NEET UG, Research, Biology',
            'created_at': datetime.datetime.utcnow()
        },
        {
            'name': 'Sneha Rao',
            'university': 'BITS Pilani',
            'stream': 'Chemical Engineering',
            'location': 'Rajasthan',
            'tags': 'BITSAT, Engineering, Career Counseling',
            'created_at': datetime.datetime.utcnow()
        }
    ]

    for mentor in extra_mentors:
        if db.mentors.count_documents({'name': mentor['name']}) == 0:
            db.mentors.insert_one(mentor)
            print(f"Added mentor: {mentor['name']}")

    # 2. Add extra blogs
    extra_blogs = [
        {
            'title': 'Top 10 Engineering Colleges in India',
            'content': 'A deep dive into rankings, campus placements, and infrastructure of the top 10 engineering institutions...',
            'author': 'Admin',
            'category': 'College Reviews',
            'created_at': datetime.datetime.utcnow()
        },
        {
            'title': 'Strategies for CUET PG Preparation',
            'content': 'Tips on mastering subjects, choosing correct modules, and time-management techniques for CUET PG aspirants...',
            'author': 'Admin',
            'category': 'CUET Preparation',
            'created_at': datetime.datetime.utcnow()
        },
        {
            'title': 'A Guide to Medical Internships and Residencies',
            'content': 'Understanding the rotation structure, clinical expectations, and selection process for medical residencies in India...',
            'author': 'Admin',
            'category': 'Medical Career',
            'created_at': datetime.datetime.utcnow()
        }
    ]

    for blog in extra_blogs:
        if db.blogs.count_documents({'title': blog['title']}) == 0:
            db.blogs.insert_one(blog)
            print(f"Added blog post: {blog['title']}")

    # 3. Add sample contacts
    sample_contacts = [
        {
            'first_name': 'Alex',
            'last_name': 'Mercer',
            'email': 'alex.m@example.com',
            'phone': '9876543210',
            'subject': 'Enterprise Partnership',
            'message': 'Hello, we are interested in booking a bulk mentorship package for our school students. Please share your rates.',
            'submitted_at': datetime.datetime.utcnow() - datetime.timedelta(days=1)
        },
        {
            'first_name': 'Sam',
            'last_name': 'Wilson',
            'email': 'sam.w@example.com',
            'phone': '8765432109',
            'subject': 'Test Series Inquiry',
            'message': 'Do you offer online mock tests or practice series for JEE Advanced prep? Let me know.',
            'submitted_at': datetime.datetime.utcnow()
        }
    ]

    for contact in sample_contacts:
        if db.contacts.count_documents({'email': contact['email'], 'subject': contact['subject']}) == 0:
            db.contacts.insert_one(contact)
            print(f"Added contact message from: {contact['first_name']} {contact['last_name']}")

    # 4. Add sample mentorship bookings
    # Let's find the seeded test user first
    test_user = db.users.find_one({'email': 'testuser@example.com'})
    if test_user:
        user_id = str(test_user['_id'] if '_id' in test_user else test_user['id'])
        sample_bookings = [
            {
                'user_id': user_id,
                'mentor_name': 'Rahul Verma',
                'topic': 'Exam: JEE Advanced, Level: 12th Pass | Prep Strategy Check',
                'date_time': '2026-05-25T10:00',
                'status': 'confirmed',
                'created_at': datetime.datetime.utcnow() - datetime.timedelta(days=2)
            },
            {
                'user_id': user_id,
                'mentor_name': 'Dr. Kavya Sharma',
                'topic': 'Exam: NEET UG, Level: 12th | Physics & Biology balance',
                'date_time': '2026-05-28T14:30',
                'status': 'pending',
                'created_at': datetime.datetime.utcnow()
            }
        ]

        for booking in sample_bookings:
            if db.mentorship_sessions.count_documents({'user_id': user_id, 'date_time': booking['date_time']}) == 0:
                db.mentorship_sessions.insert_one(booking)
                print(f"Added sample mentorship booking with: {booking['mentor_name']}")
    else:
        print("Warning: Seeded test user not found. Skipping sample bookings.")

    print("\nExtra dummy data seeding completed successfully!")

if __name__ == '__main__':
    add_extra_dummy_data()
