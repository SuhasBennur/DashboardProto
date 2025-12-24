import pandas as pd
from typing import Dict, List

def load_excel(path: str) -> Dict[str, List[dict]]:
    """Load all sheets in an Excel file as dict records keyed by sheet name."""
    xls = pd.ExcelFile(path)
    data = {}
    for sheet in xls.sheet_names:
        df = pd.read_excel(xls, sheet_name=sheet)
        # Optional: sanitize column names
        df.columns = [str(c).strip() for c in df.columns]
        data[sheet] = df.to_dict(orient="records")
    return data

def load_sheet(path: str, sheet_name: str) -> List[dict]:
    """Load a single sheet."""
    df = pd.read_excel(path, sheet_name=sheet_name)
    df.columns = [str(c).strip() for c in df.columns]
    return df.to_dict(orient="records")
