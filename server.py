from flask import Flask, request, jsonify
from flask_cors import CORS
import requests

app = Flask(__name__)   # ⚡ اول app ساخته میشه
CORS(app)                # ⚡ بعد CORS فعال میشه

POE_API_KEY = "hgJzgYCT0q0EiUDzfpBbj_VDs60FVenDLWPxoBwWEYk"  # جایگزین با کلید Poe خودت

HEADERS = {
    "Authorization": f"Bearer {POE_API_KEY}",
    "Content-Type": "application/json"
}

POE_MODEL = "chatgpt"  # یا "gpt-4" اگر موجوده

def poe_request(prompt):
    data = {"prompt": prompt, "model": POE_MODEL}
    res = requests.post("https://api.poe.com/v1/complete", json=data, headers=HEADERS)
    return res.json()["completion_text"]

@app.route("/api/summary", methods=["POST"])
def summary():
    text = request.json.get("text", "")
    result = poe_request(f"خلاصه کن این متن: {text}")
    return jsonify({"result": result})

@app.route("/api/quiz", methods=["POST"])
def quiz():
    topic = request.json.get("topic", "")
    result = poe_request(f"یک تست کوتاه با جواب برای درس {topic} بساز")
    return jsonify({"result": result})

@app.route("/api/planner", methods=["POST"])
def planner():
    days = request.json.get("days", 1)
    hours = request.json.get("hours", 1)
    result = poe_request(f"برنامه مطالعه {days} روزه با {hours} ساعت در روز بساز")
    return jsonify({"result": result})

if __name__ == "__main__":
    app.run(debug=True)