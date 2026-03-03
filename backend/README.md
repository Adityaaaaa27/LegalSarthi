# LegalSarthi Backend

This is the backend for the LegalSarthi application, built with FastAPI.

## Features
- FastAPI framework
- PostgreSQL database
- SQLAlchemy ORM
- JWT authentication
- Passlib bcrypt password hashing
- Pydantic v2 for data validation
- Modular folder structure following clean architecture principles

## Project Structure
```
backend/
├── app/
│   ├── auth/          # JWT authentication logic
│   ├── database/      # Database connection and setup
│   ├── models/        # SQLAlchemy models
│   ├── routes/        # API routes
│   ├── schemas/       # Pydantic schemas
├── main.py            # FastAPI application entry point
```

## Installation
1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```bash
   cd backend
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

## Running the Application
Start the FastAPI server:
```bash
uvicorn main:app --reload
```

The API will be available at [http://127.0.0.1:8000](http://127.0.0.1:8000).

## License
This project is licensed under the MIT License.