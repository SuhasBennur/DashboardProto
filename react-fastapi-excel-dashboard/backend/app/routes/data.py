from fastapi import APIRouter, HTTPException, Query
from app.services.excel_loader import load_excel, load_sheet
from app.config import EXCEL_PATH
import pandas as pd
import os

router = APIRouter(prefix="/api", tags=["data"])

@router.get("/sheets")
def list_sheets():
    try:
        data = load_excel(EXCEL_PATH)
        return {"sheets": list(data.keys())}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/data")
def get_all_data():
    # If file doesn't exist, create one
    if not os.path.exists(EXCEL_PATH):
        os.makedirs(os.path.dirname(EXCEL_PATH), exist_ok=True)

        # Create sample data for Sheet1
        sheet1 = pd.DataFrame({
            "Date": pd.date_range("2025-12-01", periods=10, freq="D"),
            "Product": ["Laptop","Phone","Tablet","Headphones","Laptop",
                        "Phone","Tablet","Headphones","Laptop","Phone"],
            "Sales": [1200,850,640,300,1500,920,700,280,1100,870],
            "Region": ["North","South","East","West","North",
                       "South","East","West","North","South"]
        })

        # Create sample data for Sheet2
        sheet2 = pd.DataFrame({
            "Month": [f"{m} 2025" for m in [
                "Jan","Feb","Mar","Apr","May","Jun",
                "Jul","Aug","Sep","Oct","Nov","Dec"]],
            "Users": [1200,1350,1400,1600,1700,1800,1900,2000,2100,2200,2300,2400],
            "Revenue": [45000,50500,52000,58000,61500,65000,68500,72000,75500,79000,82500,86000]
        })

        # Save both sheets into Excel
        with pd.ExcelWriter(EXCEL_PATH, engine="openpyxl") as writer:
            sheet1.to_excel(writer, sheet_name="Sheet1", index=False)
            sheet2.to_excel(writer, sheet_name="Sheet2", index=False)
            
    try:
        data = load_excel(EXCEL_PATH)
        return {"sheets": data}
    except FileNotFoundError:
        raise HTTPException(status_code=404, detail="Excel file not found")
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/data/sheet")
def get_sheet_data(sheet: str = Query(...)):
    try:
        data = load_sheet(EXCEL_PATH, sheet)
        return {"sheet": sheet, "rows": data}
    except ValueError:
        raise HTTPException(status_code=404, detail="Sheet not found")
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
