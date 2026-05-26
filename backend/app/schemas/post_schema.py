from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime



# =========================================
# BASE
# =========================================
class PostBase(BaseModel):

    title: str

    excerpt: str

    body: str

    status: str

    category_id: Optional[int] = None

    tag_ids: List[int] = []

    image: Optional[str] = None



# =========================================
# CREATE
# =========================================
class PostCreate(PostBase):
    pass


# =========================================
# UPDATE
# =========================================
class PostUpdate(PostBase):
    pass


# =========================================
# RESPONSE
# =========================================
class PostResponse(PostBase):

    id: int

    slug: str

    author: str

    created_at: datetime

    class Config:
        from_attributes = True