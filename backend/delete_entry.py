from backend.utils import read_json, write_json


def delete_entry(entry_id):

    entries = read_json()

    entries = [x for x in entries if x["id"] != entry_id]

    write_json(entries)

    return {
        "status": "success"
    }