from fastapi import APIRouter
from database import get_db
from utils.eligibility import get_recommendations

router = APIRouter()

@router.get("/recommend/{user_id}")
async def recommend(user_id: str):
    db = get_db()
    # Fetch Profile
    u_res = db.table("profiles").select("*").eq("id", user_id).execute()
    if not u_res.data:
        return {"schemes": []}
    
    user = u_res.data[0]
    # Fetch Schemes
    s_res = db.table("schemes").select("*").execute()
    
    matches = get_recommendations(user, s_res.data)
    return {"schemes": matches}