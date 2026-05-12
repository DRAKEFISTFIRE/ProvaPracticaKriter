from flask import Blueprint, request, jsonify, current_app
from models.models import db, Product
import os

product_bp = Blueprint('product_bp', __name__)


@product_bp.route('/products', methods=['GET'])
def get_products():
    products = Product.query.order_by(Product.id.asc()).all()

    return jsonify([
        {
            "id": p.id,
            "title": p.title,
            "price": p.price,
            "old_price": p.old_price,
            "image": p.image,
            "discount": p.discount
        }
        for p in products
    ])


@product_bp.route("/products", methods=["POST"])
def create_product():

    try:
        data = request.get_json(force=True)
        print("DATA:", data)

        title = (data.get("title") or "").strip()
        image = (data.get("image") or "").strip()

        if not title:
            return jsonify({"error": "Falta title"}), 400

        if not image:
            return jsonify({"error": "Imagen obligatoria"}), 400

        try:
            price = float(data.get("price"))
        except:
            return jsonify({"error": "Precio inválido"}), 400

        old_price = data.get("old_price")

        if old_price not in [None, ""]:
            old_price = float(old_price)
        else:
            old_price = None

        product = Product(
            title=title,
            price=price,
            old_price=old_price,
            image=image,
            discount=None
        )

        db.session.add(product)
        db.session.commit()

        return jsonify({"message": "ok"}), 201

    except Exception as e:

        db.session.rollback()

        print("ERROR REAL:", e)

        return jsonify({
            "error": str(e)
        }), 500

    finally:
        db.session.close()


@product_bp.route("/images", methods=["GET"])
def list_images():

    folder = os.path.join(current_app.static_folder, "resources")

    if not os.path.exists(folder):
        return jsonify([])

    images = [
        f"resources/{file}"
        for file in os.listdir(folder)
        if file.lower().endswith((".png", ".jpg", ".jpeg", ".webp"))
    ]

    return jsonify(images)