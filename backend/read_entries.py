from datetime import datetime
from backend.utils import read_json


def get_today_entries():

    entries = read_json()

    today = datetime.now().strftime("%Y-%m-%d")

    result = []

    total_hours = 0

    for item in entries:

        if item["created_on"].startswith(today):

            result.append(item)

            try:
                total_hours += float(item.get("hours", 0))
            except:
                pass

    return {
        "entries": result,
        "total_hours": round(total_hours, 2)
    }