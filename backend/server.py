from fastapi import FastAPI, APIRouter, HTTPException, Depends
from fastapi.security import HTTPBasic, HTTPBasicCredentials
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone
import secrets

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Admin password
ADMIN_PASSWORD = os.environ.get('ADMIN_PASSWORD', 'sageandseed2024')

# Create the main app
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

security = HTTPBasic()

# Define Models
class NewsArticle(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    content: str
    source: Optional[str] = None
    date: str
    category: str = "news"
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class NewsArticleCreate(BaseModel):
    title: str
    content: str
    source: Optional[str] = None
    date: str
    category: str = "news"

class ResearchPaper(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    authors: str
    abstract: str
    link: Optional[str] = None
    date: str
    category: str = "research"
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ResearchPaperCreate(BaseModel):
    title: str
    authors: str
    abstract: str
    link: Optional[str] = None
    date: str
    category: str = "research"

class ContactSubmission(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    subject: str
    message: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ContactSubmissionCreate(BaseModel):
    name: str
    email: str
    subject: str
    message: str

class AdminLogin(BaseModel):
    password: str

class SiteSettings(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = "site_settings"
    address: Optional[str] = None
    phone: Optional[str] = None
    email: str = "rayan.ashish@icloud.com"
    app_url: str = "https://helping-buddy-fe-9o6r.vercel.app/"
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class SiteSettingsUpdate(BaseModel):
    address: Optional[str] = None
    phone: Optional[str] = None
    email: Optional[str] = None
    app_url: Optional[str] = None

# Helper to verify admin
def verify_admin(password: str) -> bool:
    return secrets.compare_digest(password, ADMIN_PASSWORD)

# Routes
@api_router.get("/")
async def root():
    return {"message": "Sage & Seed API"}

# Admin authentication
@api_router.post("/admin/login")
async def admin_login(login: AdminLogin):
    if verify_admin(login.password):
        return {"success": True, "message": "Login successful"}
    raise HTTPException(status_code=401, detail="Invalid password")

# News Articles CRUD
@api_router.get("/news", response_model=List[NewsArticle])
async def get_news():
    articles = await db.news_articles.find({}, {"_id": 0}).sort("created_at", -1).to_list(100)
    for article in articles:
        if isinstance(article.get('created_at'), str):
            article['created_at'] = datetime.fromisoformat(article['created_at'])
    return articles

@api_router.post("/news", response_model=NewsArticle)
async def create_news(article: NewsArticleCreate):
    article_obj = NewsArticle(**article.model_dump())
    doc = article_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.news_articles.insert_one(doc)
    return article_obj

@api_router.put("/news/{article_id}", response_model=NewsArticle)
async def update_news(article_id: str, article: NewsArticleCreate):
    existing = await db.news_articles.find_one({"id": article_id}, {"_id": 0})
    if not existing:
        raise HTTPException(status_code=404, detail="Article not found")
    update_data = article.model_dump()
    update_data['id'] = article_id
    update_data['created_at'] = datetime.now(timezone.utc).isoformat()
    await db.news_articles.update_one({"id": article_id}, {"$set": update_data})
    return NewsArticle(**update_data)

@api_router.delete("/news/{article_id}")
async def delete_news(article_id: str):
    result = await db.news_articles.delete_one({"id": article_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Article not found")
    return {"success": True, "message": "Article deleted"}

# Research Papers CRUD
@api_router.get("/research", response_model=List[ResearchPaper])
async def get_research():
    papers = await db.research_papers.find({}, {"_id": 0}).sort("created_at", -1).to_list(100)
    for paper in papers:
        if isinstance(paper.get('created_at'), str):
            paper['created_at'] = datetime.fromisoformat(paper['created_at'])
    return papers

@api_router.post("/research", response_model=ResearchPaper)
async def create_research(paper: ResearchPaperCreate):
    paper_obj = ResearchPaper(**paper.model_dump())
    doc = paper_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.research_papers.insert_one(doc)
    return paper_obj

@api_router.put("/research/{paper_id}", response_model=ResearchPaper)
async def update_research(paper_id: str, paper: ResearchPaperCreate):
    existing = await db.research_papers.find_one({"id": paper_id}, {"_id": 0})
    if not existing:
        raise HTTPException(status_code=404, detail="Paper not found")
    update_data = paper.model_dump()
    update_data['id'] = paper_id
    update_data['created_at'] = datetime.now(timezone.utc).isoformat()
    await db.research_papers.update_one({"id": paper_id}, {"$set": update_data})
    return ResearchPaper(**update_data)

@api_router.delete("/research/{paper_id}")
async def delete_research(paper_id: str):
    result = await db.research_papers.delete_one({"id": paper_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Paper not found")
    return {"success": True, "message": "Paper deleted"}

# Contact Form
@api_router.post("/contact", response_model=ContactSubmission)
async def submit_contact(contact: ContactSubmissionCreate):
    contact_obj = ContactSubmission(**contact.model_dump())
    doc = contact_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.contact_submissions.insert_one(doc)
    return contact_obj

@api_router.get("/contact", response_model=List[ContactSubmission])
async def get_contacts():
    contacts = await db.contact_submissions.find({}, {"_id": 0}).sort("created_at", -1).to_list(100)
    for contact in contacts:
        if isinstance(contact.get('created_at'), str):
            contact['created_at'] = datetime.fromisoformat(contact['created_at'])
    return contacts

# Site Settings
@api_router.get("/settings", response_model=SiteSettings)
async def get_settings():
    settings = await db.site_settings.find_one({"id": "site_settings"}, {"_id": 0})
    if not settings:
        default_settings = SiteSettings()
        doc = default_settings.model_dump()
        doc['updated_at'] = doc['updated_at'].isoformat()
        await db.site_settings.insert_one(doc)
        return default_settings
    if isinstance(settings.get('updated_at'), str):
        settings['updated_at'] = datetime.fromisoformat(settings['updated_at'])
    return SiteSettings(**settings)

@api_router.put("/settings", response_model=SiteSettings)
async def update_settings(settings: SiteSettingsUpdate):
    update_data = {k: v for k, v in settings.model_dump().items() if v is not None}
    update_data['updated_at'] = datetime.now(timezone.utc).isoformat()
    update_data['id'] = "site_settings"
    await db.site_settings.update_one(
        {"id": "site_settings"},
        {"$set": update_data},
        upsert=True
    )
    result = await db.site_settings.find_one({"id": "site_settings"}, {"_id": 0})
    if isinstance(result.get('updated_at'), str):
        result['updated_at'] = datetime.fromisoformat(result['updated_at'])
    return SiteSettings(**result)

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

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()