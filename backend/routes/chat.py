from fastapi import APIRouter
from pydantic import BaseModel
from utils.ai_handler import get_ai_response
from database import get_db

router = APIRouter()

class ChatReq(BaseModel):
    message: str
    user_id: str = None

@router.post("/")
async def chat(req: ChatReq):
    db = get_db()
    profile = {}
    if req.user_id:
        res = db.table("profiles").select("*").eq("id", req.user_id).execute()
        if res.data: profile = res.data[0]
    
    response = await get_ai_response(req.message, [], profile)
    return {"response": response}