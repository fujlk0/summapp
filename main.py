from typing import Union, List
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from db import init_db, Summary, SessionLocal
from pydantic import BaseModel
from summarizer import summarize_pipeline
import datetime

app = FastAPI()
#для связи с бд
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def on_startup():
    init_db()

class SummarizeRequest(BaseModel):
    url: str

class SummaryResponse(BaseModel):
    id: int
    url: str
    summary: str
    created_at: datetime.datetime
#метод для суммаризации
@app.post("/api/summarize")
def create_item(request: SummarizeRequest):
    db = SessionLocal()
    try:   
        existing = db.query(Summary).filter(Summary.url == request.url).first()
        if existing:
            return SummaryResponse(
                id=existing.id,
                url=existing.url,
                summary=existing.summary,
                created_at=existing.created_at
            )
        
        res = summarize_pipeline(url=request.url)
        summary_text = res.get('summary', '')
        
        new_item = Summary(url=request.url, summary=summary_text)
        db.add(new_item)
        db.commit()
        db.refresh(new_item)
        
        return SummaryResponse(
            id=new_item.id,
            url=new_item.url,
            summary=new_item.summary,
            created_at=new_item.created_at
        )
    except Exception as e:
        db.rollback()
        print(f"Error in create_item: {str(e)}")
        raise
    finally:
        db.close()
#информация о всех суммаризациях
@app.get("/api/history")
def get_all_items():
    db = SessionLocal()
    try:
        items = db.query(Summary).order_by(Summary.created_at.desc()).all()
        result = []
        for item in items:
            result.append({
                "id": item.id,
                "url": item.url,
                "summary": item.summary,
                "created_at": item.created_at.isoformat() if item.created_at else None
            })
        return result
    except Exception as e:
        print(f"Error in get_all_items: {str(e)}")
        raise
    finally:
        db.close()
#по конкретной суммаризации
@app.get("/api/history/{item_id}")
def get_item_by_id(item_id: int):
    db = SessionLocal()
    try:
        item = db.query(Summary).filter(Summary.id == item_id).first()
        if not item:
            return {"error": "Item not found"}
        
        return {
            "id": item.id,
            "url": item.url,
            "summary": item.summary,
            "created_at": item.created_at.isoformat() if item.created_at else None
        }
    finally:
        db.close()