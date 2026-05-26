from sqlalchemy import (
    Column,
    Integer,
    String,
    Text,
    ForeignKey,
    DateTime
)

from sqlalchemy.orm import relationship

from datetime import datetime

from app.database import Base


class Post(Base):

    __tablename__ = "posts"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    title = Column(String)

    slug = Column(
        String,
        unique=True
    )

    excerpt = Column(Text)

    body = Column(Text)

    # NEW IMAGE FIELD
    image = Column(
        String,
        nullable=True
    )

    author = Column(String)

    status = Column(String)

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )

    category_id = Column(
        Integer,
        ForeignKey("categories.id")
    )

    # CATEGORY
    category = relationship(
        "Category",
        back_populates="posts"
    )

    # TAGS
    tags = relationship(
        "Tag",
        secondary="post_tags",
        back_populates="posts"
    )