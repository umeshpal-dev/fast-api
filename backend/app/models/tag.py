from sqlalchemy import Column, Integer, String
from app.database import Base
from sqlalchemy.orm import relationship


class Tag(Base):
    __tablename__ = "tags"

    id = Column(Integer, primary_key=True, index=True)

    name = Column(String, unique=True, nullable=False)

    slug = Column(String, unique=True, nullable=False)

    posts = relationship(
        "Post",
        secondary="post_tags",
        back_populates="tags"
    )