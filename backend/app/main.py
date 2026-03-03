from fastapi import FastAPI
from app.routes import user


app = FastAPI()


@app.get("/")
def read_root():
    return {"message": "Welcome to LegalSarthi API!"}


app.include_router(user.router, prefix="/api")
