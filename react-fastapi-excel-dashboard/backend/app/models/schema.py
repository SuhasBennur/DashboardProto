from pydantic import BaseModel
from typing import Dict, List, Any, Optional

class ExcelData(BaseModel):
    sheets: Dict[str, List[dict]]

class UploadResponse(BaseModel):
    filename: str
    sheets: List[str]
    rows_per_sheet: Dict[str, int]

class FilterQuery(BaseModel):
    sheet: str
    filters: Optional[Dict[str, Any]] = None
