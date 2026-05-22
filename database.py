import os
import tempfile
import json
import datetime
from bson.objectid import ObjectId
from pymongo import MongoClient
from werkzeug.security import generate_password_hash
from config import Config

# Path to local persistent fallback database (in temp dir to avoid triggering Flask reloader)
DB_FILE = os.path.join(tempfile.gettempdir(), 'tracex_local_db.json')

# Datetime JSON serialization/deserialization helpers
def serialize_val(val):
    if isinstance(val, datetime.datetime):
        return {'__datetime__': val.isoformat()}
    if isinstance(val, dict):
        return {k: serialize_val(v) for k, v in val.items()}
    if isinstance(val, list):
        return [serialize_val(v) for v in val]
    if isinstance(val, ObjectId):
        return {'__objectid__': str(val)}
    return val

def deserialize_val(val):
    if isinstance(val, dict):
        if '__datetime__' in val:
            return datetime.datetime.fromisoformat(val['__datetime__'])
        if '__objectid__' in val:
            return ObjectId(val['__objectid__'])
        return {k: deserialize_val(v) for k, v in val.items()}
    if isinstance(val, list):
        return [deserialize_val(v) for v in val]
    return val

# Custom JSON-file backed MongoDB-like API emulation
class LocalJSONQuery:
    def __init__(self, data):
        self.data = data

    def sort(self, key, direction=-1):
        reverse = (direction == -1)
        def sort_key(item):
            val = item.get(key)
            if val is None:
                return ""
            if isinstance(val, datetime.datetime):
                return val.isoformat()
            return str(val)
        self.data.sort(key=sort_key, reverse=reverse)
        return self

    def limit(self, n):
        self.data = self.data[:n]
        return self

    def __iter__(self):
        return iter(self.data)

    def __len__(self):
        return len(self.data)

class LocalJSONCollection:
    def __init__(self, db_instance, name):
        self.db = db_instance
        self.name = name

    def _get_data(self):
        return self.db._load_collection(self.name)

    def _save_data(self, data):
        self.db._save_collection(self.name, data)

    def count_documents(self, query):
        return len(self.find(query))

    def find(self, query=None):
        query = query or {}
        data = self._get_data()
        results = []
        for item in data:
            match = True
            for k, v in query.items():
                # MongoDB matching
                item_val = item.get(k)
                # Normalize types to strings for robust matching of IDs and emails
                if k == 'email':
                    if str(item_val).strip().lower() != str(v).strip().lower():
                        match = False
                        break
                else:
                    if str(item_val) != str(v):
                        match = False
                        break
            if match:
                results.append(item)
        return LocalJSONQuery(results)

    def find_one(self, query):
        res = list(self.find(query))
        return res[0] if res else None

    def insert_one(self, doc):
        data = self._get_data()
        if '_id' not in doc:
            doc['_id'] = ObjectId()
        data.append(doc)
        self._save_data(data)
        return type('res', (), {'inserted_id': doc['_id']})()

    def insert_many(self, docs):
        data = self._get_data()
        inserted_ids = []
        for doc in docs:
            if '_id' not in doc:
                doc['_id'] = ObjectId()
            inserted_ids.append(doc['_id'])
            data.append(doc)
        self._save_data(data)
        return type('res', (), {'inserted_ids': inserted_ids})()

    def delete_one(self, query):
        data = self._get_data()
        doc = self.find_one(query)
        if doc:
            data = [item for item in data if str(item.get('_id')) != str(doc.get('_id'))]
            self._save_data(data)
        return type('res', (), {'deleted_count': 1 if doc else 0})()

    def delete_many(self, query):
        data = self._get_data()
        matched = list(self.find(query))
        matched_ids = {str(m.get('_id')) for m in matched}
        data = [item for item in data if str(item.get('_id')) not in matched_ids]
        self._save_data(data)
        return type('res', (), {'deleted_count': len(matched_ids)})()

    def update_one(self, query, update):
        data = self._get_data()
        doc = self.find_one(query)
        if doc:
            for idx, item in enumerate(data):
                if str(item.get('_id')) == str(doc.get('_id')):
                    if '$set' in update:
                        for k, v in update['$set'].items():
                            item[k] = v
                    else:
                        for k, v in update.items():
                            item[k] = v
                    data[idx] = item
                    break
            self._save_data(data)
        return type('res', (), {'modified_count': 1 if doc else 0})()

class LocalJSONDB:
    def __init__(self, filepath):
        self.filepath = filepath
        # Ensure file exists
        if not os.path.exists(self.filepath):
            with open(self.filepath, 'w') as f:
                json.dump({}, f)

    def _load_all(self):
        try:
            with open(self.filepath, 'r') as f:
                data = json.load(f)
            return deserialize_val(data)
        except Exception:
            return {}

    def _save_all(self, data):
        try:
            serialized = serialize_val(data)
            with open(self.filepath, 'w') as f:
                json.dump(serialized, f, indent=2)
        except Exception as e:
            print(f"Error saving to local persistent DB: {e}")

    def _load_collection(self, name):
        all_data = self._load_all()
        return all_data.get(name, [])

    def _save_collection(self, name, col_data):
        all_data = self._load_all()
        all_data[name] = col_data
        self._save_all(all_data)

    def __getattr__(self, name):
        return LocalJSONCollection(self, name)

# Database Selection Logic
db = None
is_mongodb_atlas = False

try:
    print(f"Connecting to MongoDB Atlas at: {Config.MONGO_URI.split('@')[-1] if '@' in Config.MONGO_URI else Config.MONGO_URI}")
    client = MongoClient(Config.MONGO_URI, serverSelectionTimeoutMS=3000)
    # Ping database
    client.admin.command('ping')
    db = client.get_database()
    is_mongodb_atlas = True
    print("Successfully connected to MongoDB Atlas!")
except Exception as e:
    print(f"\n[WARNING] MongoDB connection failed: {e}")
    print(f"Falling back to persistent local JSON file: {DB_FILE}")
    db = LocalJSONDB(DB_FILE)

# Helper functions to convert MongoDB/Local documents to JSON-serializable dicts
def serialize_doc(doc):
    if not doc:
        return None
    doc = dict(doc)
    if '_id' in doc:
        doc['id'] = str(doc['_id'])
        del doc['_id']
    for k, v in doc.items():
        if isinstance(v, datetime.datetime):
            doc[k] = v.isoformat()
        elif isinstance(v, ObjectId):
            doc[k] = str(v)
    return doc

def serialize_docs(docs):
    return [serialize_doc(d) for d in docs]

# Database Seeding Logic
def seed_database():
    try:
        # Seed test user
        if db.users.count_documents({'email': 'testuser@example.com'}) == 0:
            db.users.insert_one({
                'email': 'testuser@example.com',
                'password': generate_password_hash('password123'),
                'first_name': 'Test',
                'last_name': 'User',
                'role': 'user',
                'created_at': datetime.datetime.utcnow()
            })
            print("Sample user seeded.")

        # Seed admin user
        if db.users.count_documents({'email': 'admin@tracex.com'}) == 0:
            db.users.insert_one({
                'email': 'admin@tracex.com',
                'password': generate_password_hash('adminpass'),
                'first_name': 'Admin',
                'last_name': 'User',
                'role': 'admin',
                'created_at': datetime.datetime.utcnow()
            })
            print("Admin user seeded.")

        # Seed mentors
        if db.mentors.count_documents({}) == 0:
            db.mentors.insert_many([
                {
                    'name': 'Rahul Verma',
                    'university': 'IIT Madras',
                    'stream': 'Computer Science',
                    'location': 'Tamil Nadu',
                    'tags': 'JEE Advanced, B.Tech, Programming',
                    'created_at': datetime.datetime.utcnow()
                },
                {
                    'name': 'Dr. Kavya Sharma',
                    'university': 'AIIMS Delhi',
                    'stream': 'MBBS',
                    'location': 'Delhi',
                    'tags': 'NEET UG, Medical, Biology',
                    'created_at': datetime.datetime.utcnow()
                },
                {
                    'name': 'Arjun Nair',
                    'university': 'IISER Kolkata',
                    'stream': 'Statistics',
                    'location': 'Kolkata',
                    'tags': 'IAT, Research, Mathematics',
                    'created_at': datetime.datetime.utcnow()
                }
            ])
            print("Sample mentors seeded.")

        # Seed blogs
        if db.blogs.count_documents({}) == 0:
            db.blogs.insert_many([
                {
                    'title': 'How to Crack JEE Advanced in 6 Months',
                    'content': 'A comprehensive study plan and roadmap for engineering aspirants...',
                    'author': 'Admin',
                    'category': 'JEE Preparation',
                    'created_at': datetime.datetime.utcnow()
                },
                {
                    'title': 'Understanding the CUET Exam Pattern',
                    'content': 'Everything you need to know to secure admission in top central universities...',
                    'author': 'Admin',
                    'category': 'Admissions',
                    'created_at': datetime.datetime.utcnow()
                },
                {
                    'title': 'Why Choose IISER?',
                    'content': 'A look into the premier pure sciences research institutes of India...',
                    'author': 'Admin',
                    'category': 'Research',
                    'created_at': datetime.datetime.utcnow()
                }
            ])
            print("Sample blogs seeded.")
    except Exception as e:
        print(f"Error seeding database: {e}")

# Run seeding immediately
seed_database()
