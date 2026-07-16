from datetime import datetime
from uuid import uuid4

from backend.utils import read_json, write_json


def validate(data):

    if data["type"] == "ADO":

        if not data.get("story", "").strip():
            return False, "Story Number Required"

        if not data.get("work_done", "").strip():
            return False, "Today's Work Required"

    if data["type"] == "SUPPORT":

        if not data.get("user", "").strip():
            return False, "User Name Required"

        if not data.get("description", "").strip():
            return False, "Description Required"

    return True, ""


def save_entry(data):

    ok, msg = validate(data)

    if not ok:

        return {
            "status": "error",
            "message": msg
        }

    entries = read_json()

    data["id"] = str(uuid4())

    data["created_on"] = datetime.now().strftime("%Y-%m-%d %H:%M:%S")

    entries.append(data)

    write_json(entries)

    return {
        "status": "success"
    }