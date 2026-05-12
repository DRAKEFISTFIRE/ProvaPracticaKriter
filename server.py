from flask import Flask, render_template
from models.models import db

from controller.product_controller import product_bp
from controller.user_controller import user_bp
from controller.cart_controller import cart_bp

app = Flask(__name__)

app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///shop.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db.init_app(app)

# HOME
@app.route('/')
def home():
    return render_template('index.html')

# CREATE PRODUCT PAGE
@app.route('/new')
def new_product():
    return render_template('new-product.html')

# BLUEPRINTS
app.register_blueprint(product_bp)
app.register_blueprint(user_bp)
app.register_blueprint(cart_bp)

with app.app_context():
    db.create_all()

if __name__ == '__main__':
    app.run(debug=True)