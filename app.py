from flask_cors import CORS
from flask import Flask, request, jsonify
import subprocess
import os
import sys

app = Flask(__name__)
CORS(app)

UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)


@app.route('/')
def home():
    return "Triad Care Backend Running"


# ------------------ PREDICT ROUTE ------------------
@app.route('/predict', methods=['POST'])
def predict():
    file = request.files.get("file")

    if not file:
        return jsonify({"error": "No file uploaded"}), 400

    file_path = os.path.join(UPLOAD_FOLDER, file.filename)
    file.save(file_path)

    try:
        result = subprocess.check_output(
            [sys.executable, os.path.join("ai_model", "predict.py"), file_path],
            stderr=subprocess.STDOUT,
            text=True
        )

        print("OUTPUT:", result)

        if "AI Prediction:" in result:
            text = result.split("AI Prediction:")[1].strip()

            disease = text.split("(")[0].strip()

            try:
                confidence = text.split("(")[1].replace(")", "").replace("confidence", "").replace("%", "").strip()
            except:
                confidence = "0"
        else:
            disease = "Unknown"
            confidence = "0"

        return jsonify({
            "prediction": disease,
            "confidence": confidence
        })

    except subprocess.CalledProcessError as e:
        print("REAL ERROR:\n", e.output)
        return jsonify({
            "prediction": "Error",
            "confidence": "0"
        })

    except Exception as e:
        print("ERROR:", e)
        return jsonify({
            "prediction": "Error",
            "confidence": "0"
        })


# ------------------ CHATBOT ROUTE ------------------
@app.route('/chatbot', methods=['POST'])
def chatbot():
    data = request.get_json()
    message = data.get("message", "").lower()

    # 🔥 STRUCTURED RESPONSES (SHORT + DIFFERENT)
    responses = {

        "acne": ("Neem paste, avoid oily food",
                 "Hormonal imbalance",
                 "Wash face regularly",
                 "Avoid junk food"),

        "eczema": ("Coconut oil, moisturize skin",
                   "Dry skin",
                   "Avoid harsh soaps",
                   "Keep skin hydrated"),

        "fungal infection": ("Keep skin dry, antifungal cream",
                             "Moisture/sweat",
                             "Wear loose clothes",
                             "Maintain hygiene"),

        "rosacea": ("Avoid spicy food, gentle skincare",
                    "Heat triggers",
                    "Use sunscreen",
                    "Avoid stress"),

        "psoriasis": ("Use aloe vera, reduce stress",
                      "Immune disorder",
                      "Avoid smoking",
                      "Healthy diet"),

        "melanoma": ("Consult doctor immediately",
                     "UV exposure",
                     "Avoid sun",
                     "Regular checkup"),

        "scabies": ("Use medicated cream",
                    "Skin mites",
                    "Avoid contact",
                    "Wash clothes"),

        "urticaria": ("Avoid allergens",
                      "Allergy",
                      "Stay cool",
                      "Hydration"),

        "hair loss": ("Use herbal oils",
                      "Stress",
                      "Massage scalp",
                      "Balanced diet"),

        "herpes": ("Consult doctor",
                   "Viral infection",
                   "Avoid contact",
                   "Maintain hygiene"),

        "lupus": ("Specialist consultation",
                  "Autoimmune",
                  "Avoid sunlight",
                  "Healthy lifestyle"),

        "nail fungus": ("Keep nails dry",
                        "Fungal growth",
                        "Trim nails",
                        "Avoid moisture"),

        "contact dermatitis": ("Avoid irritants",
                               "Chemical exposure",
                               "Use mild products",
                               "Moisturize skin"),

        "systemic disease": ("Full medical checkup",
                             "Internal imbalance",
                             "Monitor health",
                             "Doctor consultation"),

        "viral infection": ("Rest and hydration",
                            "Virus",
                            "Maintain hygiene",
                            "Proper medication"),

        "vascular tumors": ("Consult specialist",
                            "Blood vessel issue",
                            "Monitor changes",
                            "Medical advice"),

        "vasculitis": ("Doctor consultation needed",
                       "Inflammation",
                       "Avoid stress",
                       "Medical care"),

        "normal skin": ("Maintain skincare routine",
                        "Healthy",
                        "Use sunscreen",
                        "Balanced diet"),

        # fallback
        "default": ("Maintain hygiene",
                    "General causes",
                    "Healthy lifestyle",
                    "Consult doctor")
    }

    # 🔍 DETECT DISEASE FROM MESSAGE
    detected = None
    for key in responses:
        if key in message:
            detected = key
            break

    if not detected:
        detected = "default"

    remedy, causes, tips, care = responses[detected]

    # 🔥 FIRST RESPONSE (AFTER IMAGE)
    if "more" not in message:
        return jsonify({
            "reply": f"🌿 Remedy: {remedy}\n\n👉 Click below for more details"
        })

    # 🔥 MORE RESPONSE (BUTTON CLICK)
    return jsonify({
        "reply": f"""🌿 Condition: {detected.title()}

⚠ Causes: {causes}
💡 Tips: {tips}
🥗 Care: {care}

👉 Consult a doctor for proper diagnosis."""
    })


# ------------------ RUN ------------------
if __name__ == '__main__':
    app.run(debug=True)