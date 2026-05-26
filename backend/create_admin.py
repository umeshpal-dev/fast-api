from app.database import SessionLocal

from app.models.user import User

from app.utils.hash import hash_password

db = SessionLocal()

existing_user = db.query(User).filter(
    User.email == "admin@gmail.com"
).first()

if existing_user:
    print("Admin already exists")

else:

    admin = User(
        name="Admin",
        email="admin@gmail.com",
        password=hash_password("admin123")
    )

    db.add(admin)

    db.commit()

    print("Admin created successfully")