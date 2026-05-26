from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.tag import Tag
from app.schemas.tag_schema import TagCreate, TagResponse
from app.utils.slug import slugify
from app.utils.dependency import get_current_user

router = APIRouter(prefix="/tags", tags=["Tags"])


# CREATE TAG (ADMIN ONLY)
@router.post("/", response_model=TagResponse)
def create_tag(
    request: TagCreate,
    db: Session = Depends(get_db),
    user=Depends(get_current_user)
):

    slug = slugify(request.name)

    existing = db.query(Tag).filter(Tag.slug == slug).first()
    if existing:
        raise HTTPException(status_code=400, detail="Tag already exists")

    tag = Tag(name=request.name, slug=slug)

    db.add(tag)
    db.commit()
    db.refresh(tag)

    return tag


# LIST TAGS (PUBLIC)
@router.get("/", response_model=list[TagResponse])
def list_tags(db: Session = Depends(get_db)):

    return db.query(Tag).all()


# DELETE TAG (ADMIN ONLY)
@router.delete("/{id}")
def delete_tag(
    id: int,
    db: Session = Depends(get_db),
    user=Depends(get_current_user)
):

    tag = (
        db.query(Tag)
        .filter(Tag.id == id)
        .first()
    )

    if not tag:
        raise HTTPException(
            status_code=404,
            detail="Tag not found"
        )

    db.delete(tag)

    db.commit()

    return {
        "message": "Tag deleted successfully"
    }