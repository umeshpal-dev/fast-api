from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.category import Category
from app.schemas.category_schema import CategoryCreate, CategoryResponse
from app.utils.slug import slugify
from app.utils.dependency import get_current_user

router = APIRouter(prefix="/categories", tags=["Categories"])


# CREATE CATEGORY (ADMIN ONLY)
@router.post("/", response_model=CategoryResponse)
def create_category(
    request: CategoryCreate,
    db: Session = Depends(get_db),
    user=Depends(get_current_user)
):

    slug = slugify(request.name)

    existing = db.query(Category).filter(Category.slug == slug).first()
    if existing:
        raise HTTPException(status_code=400, detail="Category already exists")

    category = Category(name=request.name, slug=slug)

    db.add(category)
    db.commit()
    db.refresh(category)

    return category


# LIST CATEGORIES (PUBLIC)
@router.get("/", response_model=list[CategoryResponse])
def list_categories(db: Session = Depends(get_db)):

    return db.query(Category).all()