# Sustainability Tracker

A full-stack Django + React project to track climate actions.

---

## Project Structure

- **backend/** → Django API (stores actions in `data/actions.json`)
- **frontend/** → React app (UI for adding/viewing/editing/deleting actions)

## Getting Started

### 1. Run the Backend

```bash
cd backend
python3 -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

### 2. Run the Frontend

```bash
cd frontend
npm install
npm start
```
Frontend URL: http://localhost:3000/

### 3. Test the API

# Example: fetch all actions
curl http://127.0.0.1:8000/api/actions/

### Notes

- Start both servers (backend :8000, frontend :3000) for full functionality.
- Data is persisted in backend/data/actions.json.