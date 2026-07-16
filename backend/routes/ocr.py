from fastapi import APIRouter, UploadFile, File, Form
from utils.ocr_engine import extract_details
from database import get_db

router = APIRouter()

@router.post("/process")
async def process_document(user_id: str = Form(...), file: UploadFile = File(...)):
    db = get_db()
    
    # Read file
    content = await file.read()
    
    # OCR Logic
    data = extract_details(content)
    
    # Save to Supabase Documents table
    db.table("documents").insert({
        "user_id": user_id,
        "doc_type": data.get("doc_type", "Unknown"),
        "extracted_data": data,
        "verification_status": "verified"
    }).execute()

    # Proactively update profile if data found
    update_payload = {}
    if data["full_name"]: update_payload["full_name"] = data["full_name"]
    # Logic to calculate age from DOB...
    
    if update_payload:
        db.table("profiles").update(update_payload).eq("id", user_id).execute()

    return {"status": "success", "extracted": data}