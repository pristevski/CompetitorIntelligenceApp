from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime


# Competitor Schemas
class CompetitorBase(BaseModel):
    name: str
    revenue_year1: Optional[float] = None
    revenue_year2: Optional[float] = None
    revenue_year3: Optional[float] = None
    employees: Optional[int] = None
    years_in_operation: Optional[int] = None
    description: Optional[str] = None
    website: Optional[str] = None
    headquarters: Optional[str] = None


class CompetitorCreate(CompetitorBase):
    pass


class CompetitorUpdate(BaseModel):
    name: Optional[str] = None
    revenue_year1: Optional[float] = None
    revenue_year2: Optional[float] = None
    revenue_year3: Optional[float] = None
    employees: Optional[int] = None
    years_in_operation: Optional[int] = None
    description: Optional[str] = None
    website: Optional[str] = None
    headquarters: Optional[str] = None


class Competitor(CompetitorBase):
    id: int
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


# Person Schemas
class PersonBase(BaseModel):
    name: str
    role: str
    title: Optional[str] = None
    tenure_years: Optional[float] = None
    status: str = "active"
    joined_date: Optional[datetime] = None
    left_date: Optional[datetime] = None
    notes: Optional[str] = None
    linkedin_url: Optional[str] = None


class PersonCreate(PersonBase):
    competitor_id: int


class PersonUpdate(BaseModel):
    name: Optional[str] = None
    role: Optional[str] = None
    title: Optional[str] = None
    tenure_years: Optional[float] = None
    status: Optional[str] = None
    joined_date: Optional[datetime] = None
    left_date: Optional[datetime] = None
    notes: Optional[str] = None
    linkedin_url: Optional[str] = None


class Person(PersonBase):
    id: int
    competitor_id: int
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


# Customer Schemas
class CustomerBase(BaseModel):
    company_name: str
    source_type: str
    source_url: Optional[str] = None
    description: Optional[str] = None
    sentiment: Optional[str] = None
    sentiment_notes: Optional[str] = None
    industry: Optional[str] = None


class CustomerCreate(CustomerBase):
    competitor_id: int


class CustomerUpdate(BaseModel):
    company_name: Optional[str] = None
    source_type: Optional[str] = None
    source_url: Optional[str] = None
    description: Optional[str] = None
    sentiment: Optional[str] = None
    sentiment_notes: Optional[str] = None
    industry: Optional[str] = None


class Customer(CustomerBase):
    id: int
    competitor_id: int
    date_added: datetime
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


# NewsArticle Schemas
class NewsArticleBase(BaseModel):
    title: str
    source: Optional[str] = None
    url: Optional[str] = None
    published_date: Optional[datetime] = None
    summary: Optional[str] = None
    category: Optional[str] = None
    sentiment: Optional[str] = None


class NewsArticleCreate(NewsArticleBase):
    competitor_id: int


class NewsArticleUpdate(BaseModel):
    title: Optional[str] = None
    source: Optional[str] = None
    url: Optional[str] = None
    published_date: Optional[datetime] = None
    summary: Optional[str] = None
    category: Optional[str] = None
    sentiment: Optional[str] = None


class NewsArticle(NewsArticleBase):
    id: int
    competitor_id: int
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


# SWOT Schemas
class SWOTBase(BaseModel):
    strengths: Optional[str] = None
    weaknesses: Optional[str] = None
    opportunities: Optional[str] = None
    threats: Optional[str] = None


class SWOTCreate(SWOTBase):
    competitor_id: int


class SWOTUpdate(SWOTBase):
    pass


class SWOT(SWOTBase):
    id: int
    competitor_id: int
    last_updated: datetime
    created_at: datetime

    class Config:
        from_attributes = True


# TechStack Schemas
class TechStackBase(BaseModel):
    technology_name: str
    category: Optional[str] = None
    description: Optional[str] = None
    source: Optional[str] = None
    confidence_level: Optional[str] = None


class TechStackCreate(TechStackBase):
    competitor_id: int


class TechStackUpdate(BaseModel):
    technology_name: Optional[str] = None
    category: Optional[str] = None
    description: Optional[str] = None
    source: Optional[str] = None
    confidence_level: Optional[str] = None


class TechStack(TechStackBase):
    id: int
    competitor_id: int
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


# BattleCard Schemas
class BattleCardBase(BaseModel):
    category: str
    title: str
    content: str
    talking_points: Optional[str] = None
    order_index: int = 0
    is_active: bool = True


class BattleCardCreate(BattleCardBase):
    competitor_id: int


class BattleCardUpdate(BaseModel):
    category: Optional[str] = None
    title: Optional[str] = None
    content: Optional[str] = None
    talking_points: Optional[str] = None
    order_index: Optional[int] = None
    is_active: Optional[bool] = None


class BattleCard(BattleCardBase):
    id: int
    competitor_id: int
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


# Extended Competitor Schema with relationships
class CompetitorDetail(Competitor):
    people: List[Person] = []
    customers: List[Customer] = []
    news_articles: List[NewsArticle] = []
    swot: Optional[SWOT] = None
    tech_stack: List[TechStack] = []
    battle_cards: List[BattleCard] = []

    class Config:
        from_attributes = True
