from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import ALLOW_ORIGINS
from app.routes.data import router as data_router
from app.routes.upload import router as upload_router

app = FastAPI(title="Excel Dashboard API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOW_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(data_router)
app.include_router(upload_router)

@app.get("/")
def root():
    return {"status": "ok"}
