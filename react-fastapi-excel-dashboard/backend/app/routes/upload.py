from fastapi import APIRouter, UploadFile, File, HTTPException
import pandas as pd
from app.models.schema import UploadResponse

router = APIRouter(prefix="/api", tags=["upload"])

@router.post("/upload", response_model=UploadResponse)
async def upload_excel(file: UploadFile = File(...)):
    if not file.filename.lower().endswith((".xlsx", ".xls")):
        raise HTTPException(status_code=400, detail="Invalid file type")
    try:
        contents = await file.read()
        xls = pd.ExcelFile(contents)
        sheets = xls.sheet_names
        rows_info = {}
        for sheet in sheets:
            df = pd.read_excel(xls, sheet_name=sheet)
            rows_info[sheet] = len(df)
        return UploadResponse(filename=file.filename, sheets=sheets, rows_per_sheet=rows_info)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
