import os
import uuid
from datetime import datetime
from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
from ultralytics import YOLO
import cv2

app = Flask(__name__)
CORS(app)

# 📁 Create uploads folder
UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

# 🤖 Load YOLO model
model = YOLO("runs/detect/train/weights/best.pt")

# 🧠 In-memory storage (temporary DB)
detections = []

# ⚙️ Settings Storage
settings_data = {
    "apiUrl": "http://localhost:8000",
    "confidence": 0.5,
    "interval": 2000,
    "gps": True,
    "autoDetect": True,
    "locationEnabled": True,
    "darkMode": True
}


@app.route("/")
def home():
    return "API is running with YOLO 🚀"


# 🔥 MAIN PREDICTION API
@app.route("/predict", methods=["POST"])
def predict():

    if "image" not in request.files and "file" not in request.files:
        return jsonify({"error": "No image uploaded"}), 400

    file = request.files.get("image") or request.files.get("file")

    if file.filename == "":
        return jsonify({"error": "Empty filename"}), 400

    # 📍 Get location from frontend
    lat = request.form.get("latitude")
    lng = request.form.get("longitude")

    # 📥 Save input image
    filename = str(uuid.uuid4()) + ".jpg"

    filepath = os.path.join(
        UPLOAD_FOLDER,
        filename
    )

    file.save(filepath)

    # 🤖 Run YOLO detection
    results = model(filepath)

    # 🖼 Draw bounding boxes
    rendered_image = results[0].plot()

    # 💾 Save result image
    result_filename = "result_" + filename

    result_filepath = os.path.join(
        UPLOAD_FOLDER,
        result_filename
    )

    cv2.imwrite(result_filepath, rendered_image)

    # 📊 Detection Count
    detection_count = len(results[0].boxes)

    # 🧠 Save detection data
    detection_data = {

        "id": str(uuid.uuid4()),

        "time": datetime.now().strftime(
            "%Y-%m-%d %H:%M:%S"
        ),

        "lat": float(lat) if lat else None,

        "lng": float(lng) if lng else None,

        "image": result_filepath,

        "detections": detection_count
    }

    detections.append(detection_data)

    return send_file(
        result_filepath,
        mimetype="image/jpeg"
    )


# 📦 GET ALL DETECTIONS
@app.route("/detections", methods=["GET"])
def get_detections():
    return jsonify(detections)


# ❌ DELETE ONE DETECTION
@app.route("/delete/<id>", methods=["DELETE"])
def delete_detection(id):

    global detections

    detections = [
        d for d in detections
        if d["id"] != id
    ]

    return jsonify({
        "message": "Deleted successfully"
    })


# 🧹 CLEAR ALL DETECTIONS
@app.route("/clear", methods=["DELETE"])
def clear_detections():

    global detections

    detections = []

    return jsonify({
        "message": "All detections cleared"
    })


# ⚙️ GET SETTINGS
@app.route("/settings", methods=["GET"])
def get_settings():
    return jsonify(settings_data)


# ⚙️ SAVE SETTINGS
@app.route("/settings", methods=["POST"])
def save_settings():

    global settings_data

    data = request.json

    settings_data = data

    return jsonify({
        "message": "Settings saved successfully"
    })


# 🚀 RUN SERVER
if __name__ == "__main__":
    app.run(
        port=8000,
        debug=True
    )