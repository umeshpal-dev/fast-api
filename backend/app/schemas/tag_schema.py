from pydantic import BaseModel

class TagCreate(BaseModel):
    name: str


class TagResponse(BaseModel):
    id: int
    name: str
    slug: str

    class Config:
        from_attributes = True