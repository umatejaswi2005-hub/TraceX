import os
from dotenv import load_dotenv

load_dotenv()

class Config:
    SECRET_KEY = os.environ.get('SECRET_KEY', 'tracex-secret-key-2024')
    MONGO_URI = os.environ.get('MONGO_URI', 'mongodb://localhost:27017/tracex')
    PORT = int(os.environ.get('PORT', 3001))
    DEBUG = True
