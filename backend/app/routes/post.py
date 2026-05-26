from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    Query,
    UploadFile,
    File,
    Form
)

from sqlalchemy.orm import Session, joinedload

from app.database import get_db
from app.models.post import Post
from app.models.tag import Tag
from app.utils.slug import slugify
from app.utils.dependency import get_current_user

import shutil
import uuid
import json
from app.schemas.post_schema import PostResponse

router = APIRouter(
    prefix="/posts",
    tags=["Posts"]
)

# =========================================
# SERIALIZER
# =========================================
def serialize_post(post: Post):

    return {
        "id": post.id,
        "title": post.title,
        "slug": post.slug,
        "excerpt": post.excerpt,
        "body": post.body,
        "image": post.image,
        "status": post.status,
        "author": post.author,
        "category_id": post.category_id,
        "created_at": post.created_at,

        "tags": [
            {
                "id": tag.id,
                "name": tag.name
            }
            for tag in post.tags
        ]
    }


# =========================================
# CREATE POST
# =========================================
@router.post("/")
async def create_post(

    title: str = Form(...),

    excerpt: str = Form(...),

    body: str = Form(...),

    status: str = Form(...),

    category_id: int = Form(...),

    tag_ids: str = Form("[]"),

    image: UploadFile = File(None),

    db: Session = Depends(get_db),

    user=Depends(get_current_user)

):

    slug = slugify(title)

    image_name = None

    # SAVE IMAGE
    if image:

        unique_name = f"{uuid.uuid4()}-{image.filename}"

        image_path = f"uploads/{unique_name}"

        with open(image_path, "wb") as buffer:
            shutil.copyfileobj(
                image.file,
                buffer
            )

        image_name = unique_name

    # CREATE POST
    post = Post(

        title=title,

        slug=slug,

        excerpt=excerpt,

        body=body,

        image=image_name,

        author=user.email,

        status=status,

        category_id=category_id

    )

    # TAGS
    parsed_tags = json.loads(tag_ids)

    if parsed_tags:

        tags = db.query(Tag).filter(
            Tag.id.in_(parsed_tags)
        ).all()

        post.tags = tags

    db.add(post)

    db.commit()

    db.refresh(post)

    return serialize_post(post)


# =========================================
# GET ALL POSTS (ADMIN)
# =========================================
@router.get("/admin")
def get_all_posts(

    page: int = Query(1, ge=1),

    limit: int = Query(10, ge=1, le=100),

    search: str = "",

    status: str = "",

    db: Session = Depends(get_db),

    user=Depends(get_current_user)

):

    query = db.query(Post)

    if search:
        query = query.filter(
            Post.title.ilike(f"%{search}%")
        )

    if status:
        query = query.filter(
            Post.status == status
        )

    total = query.count()

    posts = query.order_by(Post.id.desc()) \
        .offset((page - 1) * limit) \
        .limit(limit).all()

    return {
        "items": [serialize_post(p) for p in posts],
        "total": total,
        "page": page,
        "limit": limit,
        "total_pages": (total + limit - 1) // limit
    }


# =========================================
# GET SINGLE POST ADMIN
# =========================================
@router.get("/admin/{post_id}")
def get_single_post_admin(

    post_id: int,

    db: Session = Depends(get_db),

    user=Depends(get_current_user)

):

    post = db.query(Post).options(
        joinedload(Post.tags)
    ).filter(
        Post.id == post_id
    ).first()

    if not post:
        raise HTTPException(
            status_code=404,
            detail="Post not found"
        )

    return serialize_post(post)


# =========================================
# PUBLIC POSTS
# =========================================
@router.get("/")
def public_posts(

    page: int = Query(1, ge=1),

    limit: int = Query(6, ge=1, le=100),

    db: Session = Depends(get_db)

):

    query = db.query(Post).filter(
        Post.status == "published"
    )

    total = query.count()

    posts = query.order_by(Post.id.desc()) \
        .offset((page - 1) * limit) \
        .limit(limit).all()

    return {
        "items": [serialize_post(p) for p in posts],
        "total": total,
        "page": page,
        "limit": limit,
        "total_pages": (total + limit - 1) // limit
    }


# =========================================
# GET SINGLE POST
# =========================================
@router.get("/{slug}")
def get_post(

    slug: str,

    db: Session = Depends(get_db)

):

    post = db.query(Post).filter(
        Post.slug == slug,
        Post.status == "published"
    ).first()

    if not post:
        raise HTTPException(
            status_code=404,
            detail="Post not found"
        )

    return serialize_post(post)


# =========================================
# UPDATE POST
# =========================================
@router.put("/{post_id}")
async def update_post(

    post_id: int,

    title: str = Form(...),

    excerpt: str = Form(...),

    body: str = Form(...),

    status: str = Form(...),

    category_id: int = Form(...),

    tag_ids: str = Form("[]"),

    image: UploadFile = File(None),

    db: Session = Depends(get_db),

    user=Depends(get_current_user)

):

    post = db.query(Post).options(
        joinedload(Post.tags)
    ).filter(
        Post.id == post_id
    ).first()

    if not post:
        raise HTTPException(
            status_code=404,
            detail="Post not found"
        )

    # UPDATE IMAGE
    if image:

        unique_name = f"{uuid.uuid4()}-{image.filename}"

        image_path = f"uploads/{unique_name}"

        with open(image_path, "wb") as buffer:
            shutil.copyfileobj(
                image.file,
                buffer
            )

        post.image = unique_name

    post.title = title
    post.slug = slugify(title)
    post.excerpt = excerpt
    post.body = body
    post.status = status
    post.category_id = category_id

    parsed_tags = json.loads(tag_ids)

    tags = db.query(Tag).filter(
        Tag.id.in_(parsed_tags)
    ).all()

    post.tags = tags

    db.commit()

    db.refresh(post)

    return serialize_post(post)


# =========================================
# DELETE POST
# =========================================
@router.delete("/{post_id}")
def delete_post(

    post_id: int,

    db: Session = Depends(get_db),

    user=Depends(get_current_user)

):

    post = db.query(Post).filter(
        Post.id == post_id
    ).first()

    if not post:
        raise HTTPException(
            status_code=404,
            detail="Post not found"
        )

    db.delete(post)

    db.commit()

    return {
        "message": "Post deleted successfully"
    }