import os
from supabase import create_client, Client

# These will be pulled from Render/Vercel Environment Variables
url = os.environ.get("SUPABASE_URL") or "https://aqjgtrjbqucwsahmfdcm.supabase.co"
key = os.environ.get("SUPABASE_ANON_KEY") or "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."

supabase: Client = create_client(url, key)

def get_db():
    return supabase