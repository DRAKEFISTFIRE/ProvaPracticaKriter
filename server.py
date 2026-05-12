from flask import Flask, send_from_directory
from models.models import db

from controller.product_controller import product_bp
from controller.user_controller import user_bp
from controller.cart_controller import cart_bp

import os

app = Flask(__name__)

app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///shop.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db.init_app(app)


# HOME -> index.html
@app.route('/')
def home():
    return send_from_directory('src', 'index.html')


# blueprints
app.register_blueprint(product_bp)
app.register_blueprint(user_bp)
app.register_blueprint(cart_bp)


with app.app_context():
    db.create_all()


if __name__ == '__main__':
    app.run(debug=True)