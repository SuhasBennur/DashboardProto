backend

mkdir -p react-fastapi-excel-dashboard/backend
cd react-fastapi-excel-dashboard/backend

python -m venv .venv
source .venv/bin/activate  # Windows: .venv\Scripts\activate

pip install fastapi uvicorn[standard] python-dotenv pandas openpyxl pydantic
pip freeze > requirements.txt


API endpoints:

GET http://localhost:8000/api/sheets

GET http://localhost:8000/api/data

GET http://localhost:8000/api/data/sheet?sheet=Sheet1

POST http://localhost:8000/api/upload

frontend
cd ../
mkdir -p frontend
cd frontend

npm create vite@latest . -- --template react
npm install
npm install recharts react-router-dom

Quick test checklist
Backend running: http://localhost:8000 returns status ok.
Frontend running: http://localhost:5173 loads dashboard.
Sheets list: The dropdown shows your Excel sheet names.
Data table: Rows render for the selected sheet.
Charts: At least one numeric column is plotted.

run cd inside backend
uvicorn app.main:app --reload --port 8000

run cd inside frontend
npm run dev