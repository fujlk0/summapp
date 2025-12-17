from typing import Union
from fastapi import FastAPI

from db import init_db, Summary, SessionLocal
from pydantic import BaseModel
from summarizer import summarize_pipeline

app = FastAPI()

@app.on_event("startup")
def on_startup():
    init_db()

class SummaryResponse(BaseModel):
    id: int
    url: str
    summary: str

@app.post("/create", response_model=SummaryResponse)
def create_item(item: SummaryResponse):
    db: Session = SessionLocal()
    try:   
        print("summary done")
        res = summarize_pipeline(url=item.url)
        summary_text = res.get('summary')
        print(summary_text)
        print("creating item")
        new_item = Summary(id = item.id, url=item.url, summary=item.summary)
        print("changing summary")
        new_item.summary = summary_text
        print("adding item")
        db.add(new_item)
        db.commit()
        db.refresh(new_item)
        print("added to db")
        return {'id':new_item.id, 'url': new_item.url, 'summary':new_item.summary}
    except Exception as e:
        db.rollback()
    finally:
        db.close()

@app.get("/items/{item_id}")
def read_item(item_id: int, q: Union[str, None] = None):
    return {"item_id": item_id, "q": q}

@app.get("/get-all-items")
def get_all_items():
    db:Session = SessionLocal()
    try:
        items = db.query(Summary).all()
        return items
    finally:
        db.close()

