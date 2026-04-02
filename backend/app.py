import os
import uuid
from datetime import datetime
from enum import Enum
from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from markupsafe import escape
from dotenv import load_dotenv
from models import MediaType, Categories, NewsPost, db

load_dotenv()
DATABASE_URL = os.getenv("DATABASE_URL")

app = Flask(__name__)
app.config["SQLALCHEMY_DATABASE_URI"] = DATABASE_URL
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False
db.init_app(app)

def validate_media_type(media_type):
    return media_type if media_type in [m.value for m in MediaType] else MediaType.NONE.value

def get_category_by_name(name):
    return Categories.query.filter_by(name=name).first()

def seed_categories():
    names = ["Field Update", "Programme News", "Press Release", 
             "Research", "Aid & Logistics", "Security", "Community"]
    for name in names:
        if not Categories.query.filter_by(name=name).first():
            db.session.add(Categories(name=name))
    db.session.commit()

@app.route("/news", methods=["POST"])
def create_news():
    data = request.json
    if not data:
        return jsonify({"error": "Invalid JSON"}), 400

    title = escape(data.get("title", "")).strip()
    body = escape(data.get("body", "")).strip()
    author = escape(data.get("author", "")).strip()
    category_name = data.get("category", "")
    featured = bool(data.get("featured", False))
    media_type = validate_media_type(data.get("media_type", "none"))
    media_url = escape(data.get("media_url", "")).strip()
    image_base64 = data.get("image_base64")

    if not (title and body and author and category_name):
        return jsonify({"error": "Missing required fields"}), 400

    category = get_category_by_name(category_name)
    if not category:
        return jsonify({"error": "Invalid category"}), 400

    post = NewsPost(
        title=title,
        body=body,
        author=author,
        category_id=category.id,
        featured=featured,
        media_type=media_type,
        media_url=media_url,
        image_base64=image_base64
    )
    db.session.add(post)
    db.session.commit()
    return jsonify({"message": "Post created", "id": post.id}), 201

@app.route("/news", methods=["GET"])
def get_all_news():
    posts = NewsPost.query.order_by(NewsPost.published_at.desc()).all()
    return jsonify([{
        "id": p.id,
        "title": p.title,
        "body": p.body,
        "author": p.author,
        "category": p.category.name,
        "featured": p.featured,
        "media_type": p.media_type.value,
        "media_url": p.media_url,
        "image_base64": p.image_base64,
        "published_at": p.published_at.isoformat(),
        "updated_at": p.updated_at.isoformat()
    } for p in posts]), 200

@app.route("/news/<string:post_id>", methods=["GET"])
def get_news(post_id):
    post = NewsPost.query.get_or_404(post_id)
    return jsonify({
        "id": post.id,
        "title": post.title,
        "body": post.body,
        "author": post.author,
        "category": post.category.name,
        "featured": post.featured,
        "media_type": post.media_type.value,
        "media_url": post.media_url,
        "image_base64": post.image_base64,
        "published_at": post.published_at.isoformat(),
        "updated_at": post.updated_at.isoformat()
    }), 200

@app.route("/news/<string:post_id>", methods=["PUT"])
def update_news(post_id):
    post = NewsPost.query.get_or_404(post_id)
    data = request.json
    if not data:
        return jsonify({"error": "Invalid JSON"}), 400

    if "title" in data: post.title = escape(data["title"]).strip()
    if "body" in data: post.body = escape(data["body"]).strip()
    if "author" in data: post.author = escape(data["author"]).strip()
    if "category" in data:
        category = get_category_by_name(data["category"])
        if not category: return jsonify({"error": "Invalid category"}), 400
        post.category_id = category.id
    if "featured" in data: post.featured = bool(data["featured"])
    if "media_type" in data: post.media_type = validate_media_type(data["media_type"])
    if "media_url" in data: post.media_url = escape(data["media_url"]).strip()
    if "image_base64" in data: post.image_base64 = data["image_base64"]

    post.updated_at = datetime.utcnow()
    db.session.commit()
    return jsonify({"message": "Post updated"}), 200

@app.route("/news/<string:post_id>", methods=["DELETE"])
def delete_news(post_id):
    post = NewsPost.query.get_or_404(post_id)
    db.session.delete(post)
    db.session.commit()
    return jsonify({"message": "Post deleted"}), 200

if __name__ == "__main__":
    with app.app_context():
        db.create_all()       # create tables
        seed_categories()     # seed default categories
        try:
            db.session.execute("SELECT 1")  # test DB connection
            print("Connected to PostgreSQL database!")
        except Exception as e:
            print("Database connection failed:", e)
    app.run(debug=True)