from sqlalchemy import (
    Column,
    Integer,
    String,
    Text,
    ForeignKey,
    DateTime
)

from sqlalchemy.sql import func

from app.database import Base
from sqlalchemy.orm import relationship
from app.models.post_tag import PostTag


class Post(Base):
    __tablename__ = "posts"

    id = Column(Integer, primary_key=True, index=True)

    title = Column(String, nullable=False)

    slug = Column(String, unique=True, nullable=False)

    excerpt = Column(Text)

    body = Column(Text, nullable=False)

    author = Column(String, nullable=False)

    status = Column(String, default="draft")

    category_id = Column(
        Integer,
        ForeignKey("categories.id")
    )

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )

    updated_at = Column(
        DateTime(timezone=True),
        onupdate=func.now()
    )


    tags = relationship(
        "Tag",
        secondary="post_tags",
        back_populates="posts"
    )