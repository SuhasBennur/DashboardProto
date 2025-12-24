import os
from dotenv import load_dotenv

load_dotenv()

EXCEL_PATH = os.getenv("EXCEL_PATH", "C:\\Users\\suhas.bennur\\Code\\DashboardProto\\react-fastapi-excel-dashboard\\backend\\data\\sample.xlsx")
ALLOW_ORIGINS = os.getenv("ALLOW_ORIGINS", "http://localhost:8000").split(",")
