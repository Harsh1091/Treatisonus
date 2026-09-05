from fastapi import FastAPI, APIRouter
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
import firebase_admin
from firebase_admin import db
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List
import uuid
from datetime import datetime, timezone
import json


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# Firebase connection
try:
    firebase_cred = json.loads(os.environ.get('FIREBASE_CREDENTIALS', '{}'))
    firebase_admin.initialize_app(
        firebase_admin.credentials.Certificate(firebase_cred),
        {'databaseURL': os.environ['FIREBASE_DB_URL']}
    )
except Exception as e:
    print(f"Firebase initialization error: {e}")

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")  # Ignore MongoDB's _id field
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str

class EnquiryCreate(BaseModel):
    name: str
    phone: str
    celebration: str
    date: str
    guests: str
    notes: str = ""

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Treatisonus API is ready"}

@api_router.post("/enquiries")
async def create_enquiry(input: EnquiryCreate):
    enquiry = input.model_dump()
    enquiry_id = str(uuid.uuid4())
    enquiry["id"] = enquiry_id
    enquiry["created_at"] = datetime.now(timezone.utc).isoformat()
    
    # Save to Firebase
    db.child("enquiries").child(enquiry_id).set(enquiry)
    return {"ok": True, "id": enquiry_id}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    # Convert to dict and serialize datetime
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    # Save to Firebase
    db.child("status_checks").child(status_obj.id).set(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    # Get from Firebase
    try:
        status_checks_data = db.child("status_checks").get()
        status_checks = []
        
        if status_checks_data.val():
            for key, val in status_checks_data.val().items():
                if isinstance(val['timestamp'], str):
                    val['timestamp'] = datetime.fromisoformat(val['timestamp'])
                status_checks.append(StatusCheck(**val))
        
        return status_checks
    except:
        return []

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)