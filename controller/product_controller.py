from flask import Blueprint, request, jsonify
from models.models import db, Product

product_bp = Blueprint('product_bp', __name__)


@product_bp.route('/products', methods=['GET'])
def get_products():
    products = Product.query.all()
    return jsonify([
        {
            "id": p.id,
            "title": p.title,
            "price": p.price,
            "old_price": p.old_price,
            "image": p.image,
            "discount": p.discount
        } for p in products
    ])


@product_bp.route('/products', methods=['POST'])
def create_product():
    data = request.json

    product = Product(
        title=data['title'],
        price=data['price'],
        old_price=data.get('old_price'),
        image=data['image'],
        discount=data.get('discount')
    )

    db.session.add(product)
    db.session.commit()

    return jsonify({"message": "Producto creado"}), 201