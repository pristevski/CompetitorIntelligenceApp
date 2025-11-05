from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List
import os
from dotenv import load_dotenv

from backend.database import engine, get_db, Base
from backend import models, schemas

load_dotenv()

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Competitor Intelligence API",
    description="API for tracking and analyzing competitor information",
    version="1.0.0"
)

# CORS middleware
origins = os.getenv("CORS_ORIGINS", "http://localhost:3000,http://localhost:5173").split(",")
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ==================== Competitor Endpoints ====================

@app.post("/api/competitors", response_model=schemas.Competitor, status_code=201)
def create_competitor(competitor: schemas.CompetitorCreate, db: Session = Depends(get_db)):
    """Create a new competitor"""
    db_competitor = db.query(models.Competitor).filter(
        models.Competitor.name == competitor.name
    ).first()
    if db_competitor:
        raise HTTPException(status_code=400, detail="Competitor with this name already exists")

    db_competitor = models.Competitor(**competitor.model_dump())
    db.add(db_competitor)
    db.commit()
    db.refresh(db_competitor)
    return db_competitor


@app.get("/api/competitors", response_model=List[schemas.Competitor])
def list_competitors(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    """List all competitors"""
    competitors = db.query(models.Competitor).offset(skip).limit(limit).all()
    return competitors


@app.get("/api/competitors/{competitor_id}", response_model=schemas.CompetitorDetail)
def get_competitor(competitor_id: int, db: Session = Depends(get_db)):
    """Get detailed information about a specific competitor"""
    competitor = db.query(models.Competitor).filter(
        models.Competitor.id == competitor_id
    ).first()
    if not competitor:
        raise HTTPException(status_code=404, detail="Competitor not found")
    return competitor


@app.put("/api/competitors/{competitor_id}", response_model=schemas.Competitor)
def update_competitor(
    competitor_id: int,
    competitor_update: schemas.CompetitorUpdate,
    db: Session = Depends(get_db)
):
    """Update competitor information"""
    db_competitor = db.query(models.Competitor).filter(
        models.Competitor.id == competitor_id
    ).first()
    if not db_competitor:
        raise HTTPException(status_code=404, detail="Competitor not found")

    update_data = competitor_update.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(db_competitor, field, value)

    db.commit()
    db.refresh(db_competitor)
    return db_competitor


@app.delete("/api/competitors/{competitor_id}", status_code=204)
def delete_competitor(competitor_id: int, db: Session = Depends(get_db)):
    """Delete a competitor"""
    db_competitor = db.query(models.Competitor).filter(
        models.Competitor.id == competitor_id
    ).first()
    if not db_competitor:
        raise HTTPException(status_code=404, detail="Competitor not found")

    db.delete(db_competitor)
    db.commit()
    return None


# ==================== People Endpoints ====================

@app.post("/api/people", response_model=schemas.Person, status_code=201)
def create_person(person: schemas.PersonCreate, db: Session = Depends(get_db)):
    """Add a person to a competitor"""
    # Verify competitor exists
    competitor = db.query(models.Competitor).filter(
        models.Competitor.id == person.competitor_id
    ).first()
    if not competitor:
        raise HTTPException(status_code=404, detail="Competitor not found")

    db_person = models.Person(**person.model_dump())
    db.add(db_person)
    db.commit()
    db.refresh(db_person)
    return db_person


@app.get("/api/competitors/{competitor_id}/people", response_model=List[schemas.Person])
def list_competitor_people(competitor_id: int, db: Session = Depends(get_db)):
    """List all people associated with a competitor"""
    people = db.query(models.Person).filter(
        models.Person.competitor_id == competitor_id
    ).all()
    return people


@app.get("/api/people/{person_id}", response_model=schemas.Person)
def get_person(person_id: int, db: Session = Depends(get_db)):
    """Get details about a specific person"""
    person = db.query(models.Person).filter(models.Person.id == person_id).first()
    if not person:
        raise HTTPException(status_code=404, detail="Person not found")
    return person


@app.put("/api/people/{person_id}", response_model=schemas.Person)
def update_person(
    person_id: int,
    person_update: schemas.PersonUpdate,
    db: Session = Depends(get_db)
):
    """Update person information"""
    db_person = db.query(models.Person).filter(models.Person.id == person_id).first()
    if not db_person:
        raise HTTPException(status_code=404, detail="Person not found")

    update_data = person_update.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(db_person, field, value)

    db.commit()
    db.refresh(db_person)
    return db_person


@app.delete("/api/people/{person_id}", status_code=204)
def delete_person(person_id: int, db: Session = Depends(get_db)):
    """Delete a person"""
    db_person = db.query(models.Person).filter(models.Person.id == person_id).first()
    if not db_person:
        raise HTTPException(status_code=404, detail="Person not found")

    db.delete(db_person)
    db.commit()
    return None


# ==================== Customer Endpoints ====================

@app.post("/api/customers", response_model=schemas.Customer, status_code=201)
def create_customer(customer: schemas.CustomerCreate, db: Session = Depends(get_db)):
    """Add a customer to a competitor"""
    competitor = db.query(models.Competitor).filter(
        models.Competitor.id == customer.competitor_id
    ).first()
    if not competitor:
        raise HTTPException(status_code=404, detail="Competitor not found")

    db_customer = models.Customer(**customer.model_dump())
    db.add(db_customer)
    db.commit()
    db.refresh(db_customer)
    return db_customer


@app.get("/api/competitors/{competitor_id}/customers", response_model=List[schemas.Customer])
def list_competitor_customers(competitor_id: int, db: Session = Depends(get_db)):
    """List all customers associated with a competitor"""
    customers = db.query(models.Customer).filter(
        models.Customer.competitor_id == competitor_id
    ).all()
    return customers


@app.get("/api/customers/{customer_id}", response_model=schemas.Customer)
def get_customer(customer_id: int, db: Session = Depends(get_db)):
    """Get details about a specific customer"""
    customer = db.query(models.Customer).filter(models.Customer.id == customer_id).first()
    if not customer:
        raise HTTPException(status_code=404, detail="Customer not found")
    return customer


@app.put("/api/customers/{customer_id}", response_model=schemas.Customer)
def update_customer(
    customer_id: int,
    customer_update: schemas.CustomerUpdate,
    db: Session = Depends(get_db)
):
    """Update customer information"""
    db_customer = db.query(models.Customer).filter(
        models.Customer.id == customer_id
    ).first()
    if not db_customer:
        raise HTTPException(status_code=404, detail="Customer not found")

    update_data = customer_update.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(db_customer, field, value)

    db.commit()
    db.refresh(db_customer)
    return db_customer


@app.delete("/api/customers/{customer_id}", status_code=204)
def delete_customer(customer_id: int, db: Session = Depends(get_db)):
    """Delete a customer"""
    db_customer = db.query(models.Customer).filter(
        models.Customer.id == customer_id
    ).first()
    if not db_customer:
        raise HTTPException(status_code=404, detail="Customer not found")

    db.delete(db_customer)
    db.commit()
    return None


# ==================== News Article Endpoints ====================

@app.post("/api/news", response_model=schemas.NewsArticle, status_code=201)
def create_news_article(article: schemas.NewsArticleCreate, db: Session = Depends(get_db)):
    """Add a news article to a competitor"""
    competitor = db.query(models.Competitor).filter(
        models.Competitor.id == article.competitor_id
    ).first()
    if not competitor:
        raise HTTPException(status_code=404, detail="Competitor not found")

    db_article = models.NewsArticle(**article.model_dump())
    db.add(db_article)
    db.commit()
    db.refresh(db_article)
    return db_article


@app.get("/api/competitors/{competitor_id}/news", response_model=List[schemas.NewsArticle])
def list_competitor_news(competitor_id: int, db: Session = Depends(get_db)):
    """List all news articles associated with a competitor"""
    articles = db.query(models.NewsArticle).filter(
        models.NewsArticle.competitor_id == competitor_id
    ).order_by(models.NewsArticle.published_date.desc()).all()
    return articles


@app.get("/api/news/{article_id}", response_model=schemas.NewsArticle)
def get_news_article(article_id: int, db: Session = Depends(get_db)):
    """Get details about a specific news article"""
    article = db.query(models.NewsArticle).filter(
        models.NewsArticle.id == article_id
    ).first()
    if not article:
        raise HTTPException(status_code=404, detail="News article not found")
    return article


@app.put("/api/news/{article_id}", response_model=schemas.NewsArticle)
def update_news_article(
    article_id: int,
    article_update: schemas.NewsArticleUpdate,
    db: Session = Depends(get_db)
):
    """Update news article information"""
    db_article = db.query(models.NewsArticle).filter(
        models.NewsArticle.id == article_id
    ).first()
    if not db_article:
        raise HTTPException(status_code=404, detail="News article not found")

    update_data = article_update.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(db_article, field, value)

    db.commit()
    db.refresh(db_article)
    return db_article


@app.delete("/api/news/{article_id}", status_code=204)
def delete_news_article(article_id: int, db: Session = Depends(get_db)):
    """Delete a news article"""
    db_article = db.query(models.NewsArticle).filter(
        models.NewsArticle.id == article_id
    ).first()
    if not db_article:
        raise HTTPException(status_code=404, detail="News article not found")

    db.delete(db_article)
    db.commit()
    return None


# ==================== SWOT Endpoints ====================

@app.post("/api/swot", response_model=schemas.SWOT, status_code=201)
def create_swot(swot: schemas.SWOTCreate, db: Session = Depends(get_db)):
    """Create or update SWOT analysis for a competitor"""
    competitor = db.query(models.Competitor).filter(
        models.Competitor.id == swot.competitor_id
    ).first()
    if not competitor:
        raise HTTPException(status_code=404, detail="Competitor not found")

    # Check if SWOT already exists
    existing_swot = db.query(models.SWOT).filter(
        models.SWOT.competitor_id == swot.competitor_id
    ).first()

    if existing_swot:
        raise HTTPException(
            status_code=400,
            detail="SWOT already exists for this competitor. Use PUT to update."
        )

    db_swot = models.SWOT(**swot.model_dump())
    db.add(db_swot)
    db.commit()
    db.refresh(db_swot)
    return db_swot


@app.get("/api/competitors/{competitor_id}/swot", response_model=schemas.SWOT)
def get_competitor_swot(competitor_id: int, db: Session = Depends(get_db)):
    """Get SWOT analysis for a competitor"""
    swot = db.query(models.SWOT).filter(
        models.SWOT.competitor_id == competitor_id
    ).first()
    if not swot:
        raise HTTPException(status_code=404, detail="SWOT analysis not found")
    return swot


@app.put("/api/swot/{swot_id}", response_model=schemas.SWOT)
def update_swot(swot_id: int, swot_update: schemas.SWOTUpdate, db: Session = Depends(get_db)):
    """Update SWOT analysis"""
    db_swot = db.query(models.SWOT).filter(models.SWOT.id == swot_id).first()
    if not db_swot:
        raise HTTPException(status_code=404, detail="SWOT analysis not found")

    update_data = swot_update.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(db_swot, field, value)

    db.commit()
    db.refresh(db_swot)
    return db_swot


@app.delete("/api/swot/{swot_id}", status_code=204)
def delete_swot(swot_id: int, db: Session = Depends(get_db)):
    """Delete SWOT analysis"""
    db_swot = db.query(models.SWOT).filter(models.SWOT.id == swot_id).first()
    if not db_swot:
        raise HTTPException(status_code=404, detail="SWOT analysis not found")

    db.delete(db_swot)
    db.commit()
    return None


# ==================== Tech Stack Endpoints ====================

@app.post("/api/tech-stack", response_model=schemas.TechStack, status_code=201)
def create_tech_stack_item(tech: schemas.TechStackCreate, db: Session = Depends(get_db)):
    """Add a technology to a competitor's tech stack"""
    competitor = db.query(models.Competitor).filter(
        models.Competitor.id == tech.competitor_id
    ).first()
    if not competitor:
        raise HTTPException(status_code=404, detail="Competitor not found")

    db_tech = models.TechStack(**tech.model_dump())
    db.add(db_tech)
    db.commit()
    db.refresh(db_tech)
    return db_tech


@app.get("/api/competitors/{competitor_id}/tech-stack", response_model=List[schemas.TechStack])
def list_competitor_tech_stack(competitor_id: int, db: Session = Depends(get_db)):
    """List all technologies in a competitor's tech stack"""
    tech_stack = db.query(models.TechStack).filter(
        models.TechStack.competitor_id == competitor_id
    ).all()
    return tech_stack


@app.get("/api/tech-stack/{tech_id}", response_model=schemas.TechStack)
def get_tech_stack_item(tech_id: int, db: Session = Depends(get_db)):
    """Get details about a specific technology"""
    tech = db.query(models.TechStack).filter(models.TechStack.id == tech_id).first()
    if not tech:
        raise HTTPException(status_code=404, detail="Technology not found")
    return tech


@app.put("/api/tech-stack/{tech_id}", response_model=schemas.TechStack)
def update_tech_stack_item(
    tech_id: int,
    tech_update: schemas.TechStackUpdate,
    db: Session = Depends(get_db)
):
    """Update technology information"""
    db_tech = db.query(models.TechStack).filter(models.TechStack.id == tech_id).first()
    if not db_tech:
        raise HTTPException(status_code=404, detail="Technology not found")

    update_data = tech_update.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(db_tech, field, value)

    db.commit()
    db.refresh(db_tech)
    return db_tech


@app.delete("/api/tech-stack/{tech_id}", status_code=204)
def delete_tech_stack_item(tech_id: int, db: Session = Depends(get_db)):
    """Delete a technology from tech stack"""
    db_tech = db.query(models.TechStack).filter(models.TechStack.id == tech_id).first()
    if not db_tech:
        raise HTTPException(status_code=404, detail="Technology not found")

    db.delete(db_tech)
    db.commit()
    return None


# ==================== Battle Card Endpoints ====================

@app.post("/api/battle-cards", response_model=schemas.BattleCard, status_code=201)
def create_battle_card(card: schemas.BattleCardCreate, db: Session = Depends(get_db)):
    """Create a battle card for a competitor"""
    competitor = db.query(models.Competitor).filter(
        models.Competitor.id == card.competitor_id
    ).first()
    if not competitor:
        raise HTTPException(status_code=404, detail="Competitor not found")

    db_card = models.BattleCard(**card.model_dump())
    db.add(db_card)
    db.commit()
    db.refresh(db_card)
    return db_card


@app.get("/api/competitors/{competitor_id}/battle-cards", response_model=List[schemas.BattleCard])
def list_competitor_battle_cards(
    competitor_id: int,
    category: str = None,
    db: Session = Depends(get_db)
):
    """List all battle cards for a competitor, optionally filtered by category"""
    query = db.query(models.BattleCard).filter(
        models.BattleCard.competitor_id == competitor_id
    )

    if category:
        query = query.filter(models.BattleCard.category == category)

    cards = query.order_by(models.BattleCard.order_index).all()
    return cards


@app.get("/api/battle-cards/{card_id}", response_model=schemas.BattleCard)
def get_battle_card(card_id: int, db: Session = Depends(get_db)):
    """Get details about a specific battle card"""
    card = db.query(models.BattleCard).filter(models.BattleCard.id == card_id).first()
    if not card:
        raise HTTPException(status_code=404, detail="Battle card not found")
    return card


@app.put("/api/battle-cards/{card_id}", response_model=schemas.BattleCard)
def update_battle_card(
    card_id: int,
    card_update: schemas.BattleCardUpdate,
    db: Session = Depends(get_db)
):
    """Update battle card information"""
    db_card = db.query(models.BattleCard).filter(
        models.BattleCard.id == card_id
    ).first()
    if not db_card:
        raise HTTPException(status_code=404, detail="Battle card not found")

    update_data = card_update.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(db_card, field, value)

    db.commit()
    db.refresh(db_card)
    return db_card


@app.delete("/api/battle-cards/{card_id}", status_code=204)
def delete_battle_card(card_id: int, db: Session = Depends(get_db)):
    """Delete a battle card"""
    db_card = db.query(models.BattleCard).filter(
        models.BattleCard.id == card_id
    ).first()
    if not db_card:
        raise HTTPException(status_code=404, detail="Battle card not found")

    db.delete(db_card)
    db.commit()
    return None


# ==================== Health Check ====================

@app.get("/api/health")
def health_check():
    """API health check endpoint"""
    return {"status": "healthy", "version": "1.0.0"}


if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("API_PORT", 8000))
    uvicorn.run(app, host="0.0.0.0", port=port)
