from sqlalchemy import Column, Integer, String, Float, Text, ForeignKey, DateTime, Boolean
from sqlalchemy.orm import relationship
from datetime import datetime
from backend.database import Base


class Competitor(Base):
    __tablename__ = "competitors"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, unique=True, index=True, nullable=False)
    revenue_year1 = Column(Float, nullable=True)
    revenue_year2 = Column(Float, nullable=True)
    revenue_year3 = Column(Float, nullable=True)
    employees = Column(Integer, nullable=True)
    years_in_operation = Column(Integer, nullable=True)
    description = Column(Text, nullable=True)
    website = Column(String, nullable=True)
    headquarters = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    people = relationship("Person", back_populates="competitor", cascade="all, delete-orphan")
    customers = relationship("Customer", back_populates="competitor", cascade="all, delete-orphan")
    news_articles = relationship("NewsArticle", back_populates="competitor", cascade="all, delete-orphan")
    swot = relationship("SWOT", back_populates="competitor", uselist=False, cascade="all, delete-orphan")
    tech_stack = relationship("TechStack", back_populates="competitor", cascade="all, delete-orphan")
    battle_cards = relationship("BattleCard", back_populates="competitor", cascade="all, delete-orphan")


class Person(Base):
    __tablename__ = "people"

    id = Column(Integer, primary_key=True, index=True)
    competitor_id = Column(Integer, ForeignKey("competitors.id"), nullable=False)
    name = Column(String, nullable=False)
    role = Column(String, nullable=False)  # Board Member, C-Suite, Top Line Management
    title = Column(String, nullable=True)
    tenure_years = Column(Float, nullable=True)
    status = Column(String, default="active")  # active, left
    joined_date = Column(DateTime, nullable=True)
    left_date = Column(DateTime, nullable=True)
    notes = Column(Text, nullable=True)
    linkedin_url = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    competitor = relationship("Competitor", back_populates="people")


class Customer(Base):
    __tablename__ = "customers"

    id = Column(Integer, primary_key=True, index=True)
    competitor_id = Column(Integer, ForeignKey("competitors.id"), nullable=False)
    company_name = Column(String, nullable=False)
    source_type = Column(String, nullable=False)  # case_study, advocacy, reference
    source_url = Column(String, nullable=True)
    description = Column(Text, nullable=True)
    sentiment = Column(String, nullable=True)  # positive, neutral, negative
    sentiment_notes = Column(Text, nullable=True)
    industry = Column(String, nullable=True)
    date_added = Column(DateTime, default=datetime.utcnow)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    competitor = relationship("Competitor", back_populates="customers")


class NewsArticle(Base):
    __tablename__ = "news_articles"

    id = Column(Integer, primary_key=True, index=True)
    competitor_id = Column(Integer, ForeignKey("competitors.id"), nullable=False)
    title = Column(String, nullable=False)
    source = Column(String, nullable=True)
    url = Column(String, nullable=True)
    published_date = Column(DateTime, nullable=True)
    summary = Column(Text, nullable=True)
    category = Column(String, nullable=True)  # funding, product, leadership, acquisition, etc.
    sentiment = Column(String, nullable=True)  # positive, neutral, negative
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    competitor = relationship("Competitor", back_populates="news_articles")


class SWOT(Base):
    __tablename__ = "swot"

    id = Column(Integer, primary_key=True, index=True)
    competitor_id = Column(Integer, ForeignKey("competitors.id"), nullable=False, unique=True)
    strengths = Column(Text, nullable=True)
    weaknesses = Column(Text, nullable=True)
    opportunities = Column(Text, nullable=True)
    threats = Column(Text, nullable=True)
    last_updated = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    created_at = Column(DateTime, default=datetime.utcnow)

    competitor = relationship("Competitor", back_populates="swot")


class TechStack(Base):
    __tablename__ = "tech_stack"

    id = Column(Integer, primary_key=True, index=True)
    competitor_id = Column(Integer, ForeignKey("competitors.id"), nullable=False)
    technology_name = Column(String, nullable=False)
    category = Column(String, nullable=True)  # frontend, backend, database, infrastructure, etc.
    description = Column(Text, nullable=True)
    source = Column(String, nullable=True)
    confidence_level = Column(String, nullable=True)  # confirmed, likely, rumored
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    competitor = relationship("Competitor", back_populates="tech_stack")


class BattleCard(Base):
    __tablename__ = "battle_cards"

    id = Column(Integer, primary_key=True, index=True)
    competitor_id = Column(Integer, ForeignKey("competitors.id"), nullable=False)
    category = Column(String, nullable=False)  # differentiation, rejection_handling
    title = Column(String, nullable=False)
    content = Column(Text, nullable=False)
    talking_points = Column(Text, nullable=True)
    order_index = Column(Integer, default=0)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    competitor = relationship("Competitor", back_populates="battle_cards")
