from fastapi import APIRouter, HTTPException
from database import get_db
from utils.eligibility import get_recommendations

router = APIRouter()

@router.get("/recommend/{user_id}")
async def recommend_schemes(user_id: str):
    db = get_db()
    
    # 1. Get User Profile
    user_res = db.table("profiles").select("*").eq("id", user_id).execute()
    if not user_res.data:
        # Create empty profile if not exists
        db.table("profiles").insert({"id": user_id}).execute()
        return {"count": 0, "schemes": []}
    
    user_profile = user_res.data[0]

    # 2. Get All Schemes from DB
    schemes_res = db.table("schemes").select("*").execute()
    all_schemes = schemes_res.data

    # 3. Filter by Eligibility Logic
    matches = get_recommendations(user_profile, all_schemes)

    return {"count": len(matches), "schemes": matches}

@router.get("/all")
async def get_all_schemes():
    db = get_db()
    res = db.table("schemes").select("*").execute()
    return res.data