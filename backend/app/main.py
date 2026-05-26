from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware   # 👈 ADD THIS

from app.database import engine, Base
from fastapi.staticfiles import StaticFiles



from app.models import (
    User,
    Category,
    Tag,
    Post,
    PostTag
)

from app.routes.auth import router as auth_router
from app.routes.category import router as category_router
from app.routes.tag import router as tag_router
from app.routes.post import router as post_router


from app.utils.dependency import get_current_user

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Blog CMS API"
)

app.mount(
    "/uploads",
    StaticFiles(directory="uploads"),
    name="uploads"
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router)
app.include_router(category_router)
app.include_router(tag_router)
app.include_router(post_router)

@app.get("/")
def root():
    return {
        "message": "Blog CMS API Running"
    }


@app.get("/profile")
def profile(
    user=Depends(get_current_user)
):
    return {
        "id": user.id,
        "name": user.name,
        "email": user.email
    }


