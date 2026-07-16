from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes import chat, schemes

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(chat.router, prefix="/api/chat")
app.include_router(schemes.router, prefix="/api/schemes")

@app.get("/")
async def root():
    return {"status": "online"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)