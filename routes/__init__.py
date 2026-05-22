from routes.pages import pages_bp
from routes.auth import auth_bp
from routes.api import api_bp
from routes.admin import admin_bp

def register_routes(app):
    app.register_blueprint(pages_bp)
    app.register_blueprint(auth_bp)
    app.register_blueprint(api_bp)
    app.register_blueprint(admin_bp)
