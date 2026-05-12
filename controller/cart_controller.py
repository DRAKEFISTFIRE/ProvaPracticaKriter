from flask import Blueprint, request, jsonify
from models.models import db, CartItem

cart_bp = Blueprint('cart_bp', __name__)


@cart_bp.route('/cart/<int:user_id>', methods=['GET'])
def get_cart(user_id):
    items = CartItem.query.filter_by(user_id=user_id).all()

    return jsonify([
        {
            "id": i.id,
            "product": i.product.title,
            "price": i.product.price,
            "quantity": i.quantity
        } for i in items
    ])


@cart_bp.route('/cart/add', methods=['POST'])
def add_to_cart():
    data = request.json

    item = CartItem(
        user_id=data['user_id'],
        product_id=data['product_id'],
        quantity=data.get('quantity', 1)
    )

    db.session.add(item)
    db.session.commit()

    return jsonify({"message": "Añadido al carrito"}), 201