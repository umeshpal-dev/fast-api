from pydantic import BaseModel
from typing import List, Optional


class PostCreate(BaseModel):
    title: str
    excerpt: Optional[str] = None
    body: str
    status: str = "draft"
    category_id: int
    tag_ids: List[int] = []


class PostUpdate(BaseModel):
    title: Optional[str] = None
    excerpt: Optional[str] = None
    body: Optional[str] = None
    status: Optional[str] = None
    category_id: Optional[int] = None
    tag_ids: Optional[List[int]] = None


class PostResponse(BaseModel):
    id: int
    title: str
    slug: str
    excerpt: str
    body: str
    status: str

    class Config:
        from_attributes = True