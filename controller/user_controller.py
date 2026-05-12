from flask import Blueprint, request, jsonify
from models.models import db, User

user_bp = Blueprint('user_bp', __name__)


@user_bp.route('/users', methods=['POST'])
def create_user():
    data = request.json

    user = User(
        username=data['username'],
        email=data['email'],
        password_hash=data['password']
    )

    db.session.add(user)
    db.session.commit()

    return jsonify({"message": "Usuario creado"}), 201