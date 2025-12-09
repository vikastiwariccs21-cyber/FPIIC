# main.py
# FastAPI entry point — placed in backend/ folder

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.core.database import Base, engine
from backend.routers.auth import router as auth_router

app = FastAPI(
    title="FPIIC BEML Authentication API",
    description="Complete authentication system with JWT & MySQL",
    version="1.0.0"
)

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify frontend domain only
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Defer database initialization to app startup event
@app.on_event("startup")
def startup():
    """Initialize database tables on server startup"""
    Base.metadata.create_all(bind=engine)

# Include routers
app.include_router(auth_router)
@app.get("/")
def read_root():
    """Health check endpoint"""
    return {
        "message": "FPIIC BEML Authentication API",
        "status": "running",
        "docs": "/docs"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True
    )
