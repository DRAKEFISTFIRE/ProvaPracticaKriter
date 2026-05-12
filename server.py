from flask import Flask, render_template

from models.models import db
from controller.product_controller import product_bp

app = Flask(__name__)

app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///shop.db'

app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

app.config['SQLALCHEMY_ENGINE_OPTIONS'] = {
    "connect_args": {
        "check_same_thread": False,
        "timeout": 30
    }
}

db.init_app(app)

@app.route('/')
def home():
    return render_template('index.html')


@app.route('/new')
def new_product():
    return render_template('new-product.html')


app.register_blueprint(product_bp)

with app.app_context():
    db.create_all()


if __name__ == '__main__':
    app.run(debug=False)