from sqlmodel import SQLModel, Field


class ArtworkBase(SQLModel):
    title: str
    description: str | None = None
    artist_name: str
    image_url: str
    whatsapp_number: str
    category: str | None = None
    location: str | None = None


class Artwork(ArtworkBase, table=True):
    id: int | None = Field(default=None, primary_key=True)


class ArtworkCreate(ArtworkBase):
    pass
