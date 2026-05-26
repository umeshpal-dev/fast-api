from sqlalchemy import Column, Integer, ForeignKey
from app.database import Base


class PostTag(Base):
    __tablename__ = "post_tags"

    id = Column(Integer, primary_key=True, index=True)

    post_id = Column(Integer, ForeignKey("posts.id"))

    tag_id = Column(Integer, ForeignKey("tags.id"))