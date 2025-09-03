# Sustainability Tracker – Backend (Django)

A lightweight Django API that stores **climate actions** in a JSON file.

---

## Requirements

- Python 3.10+
- pip + venv

## Setup & Run

```bash
# Navigate to backend folder
cd backend

# Create & activate virtual environment
python3 -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Apply migrations
python manage.py migrate

# Start server
python manage.py runserver
```

## API

Base URL: http://127.0.0.1:8000/

Example:
    curl http://127.0.0.1:8000/api/actions/

## Data Storage

Actions are saved in: backend/data/actions.json.

Each record includes:

    - id (int, PK)

    - action (string ≤ 255)

    - date (ISO YYYY-MM-DD)

    - points (int)