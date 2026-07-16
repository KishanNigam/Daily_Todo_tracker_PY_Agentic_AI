import csv
import os
from datetime import datetime

from backend.utils import read_json


REPORT_FOLDER = "reports"


def generate_report():

    entries = read_json()

    if not os.path.exists(REPORT_FOLDER):
        os.makedirs(REPORT_FOLDER)

    today = datetime.now().strftime("%Y-%m-%d")

    filename = os.path.join(
        REPORT_FOLDER,
        f"Daily_Report_{today}.csv"
    )

    with open(
        filename,
        "w",
        newline="",
        encoding="utf-8-sig"
    ) as file:

        writer = csv.writer(file)

        writer.writerow([
            "Date",
            "Type",
            "Story/User",
            "Description",
            "Work Done",
            "Hours",
            "Remaining",
            "Created On"
        ])

        for item in entries:

            if not item["created_on"].startswith(today):
                continue

            if item["type"] == "ADO":

                writer.writerow([
                    today,
                    "ADO",
                    item.get("story", ""),
                    item.get("description", ""),
                    item.get("work_done", ""),
                    item.get("hours", ""),
                    item.get("remaining", ""),
                    item.get("created_on", "")
                ])

            else:

                writer.writerow([
                    today,
                    "SUPPORT",
                    item.get("user", ""),
                    item.get("description", ""),
                    item.get("description", ""),
                    item.get("hours", ""),
                    "",
                    item.get("created_on", "")
                ])

    return {
        "status": "success",
        "file": filename
    }