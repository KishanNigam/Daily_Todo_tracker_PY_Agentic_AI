import json
import os

DATA_FILE = "data/entries.json"


def read_json():

    if not os.path.exists(DATA_FILE):
        return []

    with open(DATA_FILE, "r", encoding="utf-8") as f:

        try:
            return json.load(f)

        except:
            return []


def write_json(data):

    with open(DATA_FILE, "w", encoding="utf-8") as f:

        json.dump(data, f, indent=4, ensure_ascii=False)