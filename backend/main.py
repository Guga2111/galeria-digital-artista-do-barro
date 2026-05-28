from contextlib import asynccontextmanager

from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlmodel import Session, select

from database import create_db, get_session
from models import Artwork, ArtworkCreate


@asynccontextmanager
async def lifespan(app: FastAPI):
    create_db()
    yield


app = FastAPI(lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/artworks", response_model=list[Artwork])
def list_artworks(session: Session = Depends(get_session)):
    return session.exec(select(Artwork)).all()


@app.get("/api/artworks/{artwork_id}", response_model=Artwork)
def get_artwork(artwork_id: int, session: Session = Depends(get_session)):
    artwork = session.get(Artwork, artwork_id)
    if not artwork:
        raise HTTPException(status_code=404, detail="Obra não encontrada")
    return artwork


@app.post("/api/artworks", response_model=Artwork, status_code=201)
def create_artwork(data: ArtworkCreate, session: Session = Depends(get_session)):
    artwork = Artwork.model_validate(data)
    session.add(artwork)
    session.commit()
    session.refresh(artwork)
    return artwork


@app.put("/api/artworks/{artwork_id}", response_model=Artwork)
def update_artwork(artwork_id: int, data: ArtworkCreate, session: Session = Depends(get_session)):
    artwork = session.get(Artwork, artwork_id)
    if not artwork:
        raise HTTPException(status_code=404, detail="Obra não encontrada")
    for key, value in data.model_dump().items():
        setattr(artwork, key, value)
    session.add(artwork)
    session.commit()
    session.refresh(artwork)
    return artwork
