from datetime import datetime
from enum import Enum
from flask_sqlalchemy import SQLAlchemy
import uuid

db = SQLAlchemy()

class MediaType(Enum):
    NONE = "none"
    IMAGE = "image"
    YOUTUBE = "youtube"

class Categories(db.Model):
    __tablename__ = "categories"  # usually lowercase table names
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    name = db.Column(db.String(100), nullable=False, unique=True)

    def __repr__(self):
        return f"<Category {self.name}>"

class NewsPost(db.Model):
    __tablename__ = "news_posts"

    id = db.Column(db.String, primary_key=True, default=lambda: str(uuid.uuid4()))
    title = db.Column(db.String(255), nullable=False)
    body = db.Column(db.Text, nullable=False)
    author = db.Column(db.String(255), nullable=False)
    category_id = db.Column(db.Integer, db.ForeignKey("categories.id"), nullable=False)
    category = db.relationship("Categories", backref=db.backref("news_posts", lazy=True))
    featured = db.Column(db.Boolean, default=False, nullable=False)
    media_type = db.Column(db.Enum(MediaType), default=MediaType.NONE, nullable=False)
    media_url = db.Column(db.String(512), nullable=True)
    image_base64 = db.Column(db.Text, nullable=True)
    published_at = db.Column(db.DateTime, nullable=False, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, nullable=False, default=datetime.utcnow, onupdate=datetime.utcnow)

    def __repr__(self):
        return f"<NewsPost {self.id} - {self.title}>"