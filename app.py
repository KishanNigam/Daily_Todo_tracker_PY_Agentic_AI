from flask import Flask, jsonify, request, send_from_directory

from backend.save_entry import save_entry
from backend.read_entries import get_today_entries
from backend.delete_entry import delete_entry
from backend.report_generator import generate_report


app = Flask(__name__, static_folder="frontend")


@app.route("/")
def home():
    return send_from_directory("frontend", "index.html")


@app.route("/<path:path>")
def static_files(path):
    return send_from_directory("frontend", path)

@app.get("/generate-report")
def report():

    return jsonify(generate_report())

@app.post("/save")
def save():

    data = request.get_json()

    result = save_entry(data)

    return jsonify(result)


@app.post("/delete")
def delete():

    data = request.get_json()

    return jsonify(delete_entry(data["id"]))


@app.get("/today")
def today():

    return jsonify(get_today_entries())


if __name__ == "__main__":
    app.run(debug=True)