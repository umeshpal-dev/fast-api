from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.tag import Tag

router = APIRouter(
    prefix="/tags",
    tags=["Tags"]
)


@router.post("/")
def create_tag(
    name: str,
    db: Session = Depends(get_db)
):

    tag = Tag(name=name)

    db.add(tag)

    db.commit()

    db.refresh(tag)

    return tag


@router.get("/")
def get_tags(
    db: Session = Depends(get_db)
):

    return db.query(Tag).all()