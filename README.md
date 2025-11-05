# Competitor Intelligence Tool

A comprehensive full-stack application for tracking and analyzing competitor information, built with FastAPI (Python) and React (TypeScript).

## Features

### 🏢 Company General Info
- **Company Details**: Name, revenue (last 3 years), employee count, years in operation
- **Description**: Short company description and overview
- **Contact Info**: Website, headquarters location

### 👥 People Information
- **Leadership Tracking**: Board Members, C-Suite, Top Line Management
- **Tenure Tracking**: Years of service for each person
- **People Changes**: Track who joined and who left the organization
- **LinkedIn Integration**: Store LinkedIn profiles for key personnel
- **Notes**: Custom notes for each person

### 💼 Customers & Sentiment
- **Customer Lists**: Track customers from case studies, advocacy programs, and references
- **Sentiment Analysis**: Mark customer sentiment as positive, neutral, or negative
- **Industry Classification**: Categorize customers by industry
- **Source Tracking**: Link to original case studies and references

### 📰 Recent News Articles
- **News Aggregation**: Track recent news about competitors
- **Categorization**: Organize by funding, product launches, leadership changes, etc.
- **Sentiment Tracking**: Mark news sentiment
- **Source Links**: Direct links to original articles

### 🎯 SWOT Analysis
- **Strengths**: Document competitor strengths
- **Weaknesses**: Identify competitor weaknesses
- **Opportunities**: Market opportunities for the competitor
- **Threats**: Potential threats to the competitor

### 💻 Tech Stack
- **Technology Tracking**: Document technologies used by competitors
- **Categories**: Frontend, backend, database, infrastructure, etc.
- **Confidence Levels**: Mark as confirmed, likely, or rumored
- **Source Attribution**: Track where you learned about each technology

### 🛡️ Battle Cards
- **Differentiation**: Your company's competitive advantages
- **Rejection Handling**: How to respond to competitor objections
- **Talking Points**: Quick reference points for sales teams
- **Organized Views**: Separate views for different card types

## Tech Stack

### Backend
- **FastAPI**: Modern Python web framework with automatic API documentation
- **SQLAlchemy**: ORM for database operations
- **SQLite**: Database (easily upgradeable to PostgreSQL)
- **Pydantic**: Data validation and serialization
- **Uvicorn**: ASGI server

### Frontend
- **React 18**: UI library
- **TypeScript**: Type-safe JavaScript
- **Vite**: Fast build tool and dev server
- **React Router**: Client-side routing
- **TanStack Query (React Query)**: Server state management
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library
- **Axios**: HTTP client

## Installation & Setup

### Prerequisites
- Python 3.9 or higher
- Node.js 18 or higher
- npm or yarn

### Backend Setup

1. **Create a virtual environment**:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

2. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

3. **Set up environment variables**:
   ```bash
   cp .env.example .env
   # Edit .env if needed
   ```

4. **Run the backend**:
   ```bash
   python -m backend.main
   ```

   The API will be available at `http://localhost:8000`
   API documentation at `http://localhost:8000/docs`

### Frontend Setup

1. **Navigate to frontend directory**:
   ```bash
   cd frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

   The application will be available at `http://localhost:5173`

## Usage

### Adding a Competitor

1. Click the "Add Competitor" button on the home page
2. Fill in the company details (name is required)
3. Click "Create" to save

### Managing Competitor Information

1. Click on a competitor card to view details
2. Use the tabs to navigate between different sections:
   - **Overview**: Company summary and key metrics
   - **People**: Leadership and personnel tracking
   - **Customers**: Customer references and sentiment
   - **News**: Recent news articles
   - **SWOT**: SWOT analysis
   - **Tech Stack**: Technologies used
   - **Battle Cards**: Competitive differentiation and objection handling

### Adding Information

Each tab has an "Add" button (when applicable) to add new entries:
- People: Add board members, executives, or managers
- Customers: Add customer references with sentiment
- News: Add news articles with categorization
- SWOT: Create or edit SWOT analysis
- Tech Stack: Add technologies with confidence levels
- Battle Cards: Create differentiation or rejection handling cards

## API Documentation

The API includes automatic interactive documentation:
- **Swagger UI**: `http://localhost:8000/docs`
- **ReDoc**: `http://localhost:8000/redoc`

### Main Endpoints

#### Competitors
- `GET /api/competitors` - List all competitors
- `POST /api/competitors` - Create a new competitor
- `GET /api/competitors/{id}` - Get competitor details
- `PUT /api/competitors/{id}` - Update competitor
- `DELETE /api/competitors/{id}` - Delete competitor

#### People
- `GET /api/competitors/{id}/people` - List people for a competitor
- `POST /api/people` - Add a person
- `PUT /api/people/{id}` - Update person
- `DELETE /api/people/{id}` - Delete person

#### Customers
- `GET /api/competitors/{id}/customers` - List customers
- `POST /api/customers` - Add a customer
- `PUT /api/customers/{id}` - Update customer
- `DELETE /api/customers/{id}` - Delete customer

#### News Articles
- `GET /api/competitors/{id}/news` - List news articles
- `POST /api/news` - Add a news article
- `PUT /api/news/{id}` - Update article
- `DELETE /api/news/{id}` - Delete article

#### SWOT
- `GET /api/competitors/{id}/swot` - Get SWOT analysis
- `POST /api/swot` - Create SWOT analysis
- `PUT /api/swot/{id}` - Update SWOT
- `DELETE /api/swot/{id}` - Delete SWOT

#### Tech Stack
- `GET /api/competitors/{id}/tech-stack` - List technologies
- `POST /api/tech-stack` - Add a technology
- `PUT /api/tech-stack/{id}` - Update technology
- `DELETE /api/tech-stack/{id}` - Delete technology

#### Battle Cards
- `GET /api/competitors/{id}/battle-cards` - List battle cards
- `POST /api/battle-cards` - Create a battle card
- `PUT /api/battle-cards/{id}` - Update battle card
- `DELETE /api/battle-cards/{id}` - Delete battle card

## Database Schema

The application uses the following main models:

- **Competitor**: Core company information
- **Person**: People associated with competitors
- **Customer**: Customer references and sentiment
- **NewsArticle**: News articles about competitors
- **SWOT**: SWOT analysis (one per competitor)
- **TechStack**: Technologies used by competitors
- **BattleCard**: Competitive battle cards

All relationships are properly configured with cascading deletes.

## Development

### Backend Development

The backend follows a standard FastAPI structure:
- `backend/main.py`: FastAPI application and routes
- `backend/models.py`: SQLAlchemy database models
- `backend/schemas.py`: Pydantic schemas for validation
- `backend/database.py`: Database configuration

### Frontend Development

The frontend is organized as follows:
- `frontend/src/App.tsx`: Main application component
- `frontend/src/pages/`: Page components
- `frontend/src/api/`: API client and types
- `frontend/src/index.css`: Global styles with Tailwind

### Building for Production

#### Backend
```bash
# The backend runs directly with uvicorn
uvicorn backend.main:app --host 0.0.0.0 --port 8000
```

#### Frontend
```bash
cd frontend
npm run build
# Serve the dist/ folder with your preferred static file server
```

## Future Enhancements

Potential features to add:
- [ ] User authentication and authorization
- [ ] Data export (PDF, Excel)
- [ ] Advanced search and filtering
- [ ] Email notifications for news updates
- [ ] Integration with news APIs for automatic updates
- [ ] Data visualization and charts
- [ ] Comparison views between competitors
- [ ] Historical tracking of changes
- [ ] File attachments and document storage
- [ ] Collaboration features (comments, assignments)

## License

This project is provided as-is for internal use.

## Support

For issues or questions, please refer to the API documentation at `/docs` or contact your development team.
