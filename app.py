from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import joblib
import numpy as np
import os


# =====================================================
# SMART MATERNAL CARE
# Flask Backend
# =====================================================

app = Flask(
    __name__,
    static_folder="../frontend",
    static_url_path=""
)

# Allow frontend to communicate with backend
CORS(app)


# =====================================================
# Load ML Model
# =====================================================

MODEL_PATH = os.path.join(
    os.path.dirname(__file__),
    "ml",
    "maternal_risk_model.pkl"
)

SCALER_PATH = os.path.join(
    os.path.dirname(__file__),
    "ml",
    "scaler.pkl"
)

model = joblib.load(MODEL_PATH)
scaler = joblib.load(SCALER_PATH)


# =====================================================
# Demo Donor Database
# =====================================================
# These are DEMO records only.
# They are not real donors.

DEMO_DONORS = [

    {
        "id": 1,
        "name": "Rahul",
        "blood_group": "O+",
        "city": "Kurnool",
        "phone": "9876543210",
        "available": True
    },

    {
        "id": 2,
        "name": "Priya",
        "blood_group": "O+",
        "city": "Kurnool",
        "phone": "9876543211",
        "available": True
    },

    {
        "id": 3,
        "name": "Arjun",
        "blood_group": "A+",
        "city": "Kurnool",
        "phone": "9876543212",
        "available": True
    },

    {
        "id": 4,
        "name": "Sneha",
        "blood_group": "B+",
        "city": "Kurnool",
        "phone": "9876543213",
        "available": True
    },

    {
        "id": 5,
        "name": "Vikram",
        "blood_group": "O-",
        "city": "Kurnool",
        "phone": "9876543214",
        "available": True
    },

    {
        "id": 6,
        "name": "Ananya",
        "blood_group": "AB+",
        "city": "Kurnool",
        "phone": "9876543215",
        "available": True
    },

    {
        "id": 7,
        "name": "Kiran",
        "blood_group": "O+",
        "city": "Hyderabad",
        "phone": "9876543216",
        "available": True
    },

    {
        "id": 8,
        "name": "Meena",
        "blood_group": "A+",
        "city": "Hyderabad",
        "phone": "9876543217",
        "available": True
    },

    {
        "id": 9,
        "name": "Ravi",
        "blood_group": "B+",
        "city": "Hyderabad",
        "phone": "9876543218",
        "available": True
    },

    {
        "id": 10,
        "name": "Divya",
        "blood_group": "O-",
        "city": "Hyderabad",
        "phone": "9876543219",
        "available": True
    }

]


# =====================================================
# Blood Compatibility
# =====================================================
# Demo red-cell donor compatibility.
# This is NOT clinical transfusion logic.
# Real transfusion decisions require blood-bank testing
# and qualified medical professionals.

BLOOD_COMPATIBILITY = {

    "A+": ["A+", "A-"],

    "A-": ["A-"],

    "B+": ["B+", "B-"],

    "B-": ["B-"],

    "AB+": [
        "A+",
        "A-",
        "B+",
        "B-",
        "AB+",
        "AB-",
        "O+",
        "O-"
    ],

    "AB-": [
        "A-",
        "B-",
        "AB-",
        "O-"
    ],

    "O+": [
        "O+",
        "O-"
    ],

    "O-": [
        "O-"
    ]

}



# =====================================================
# Home - Frontend Dashboard
# =====================================================

@app.route("/")
def home():
    return send_from_directory(
        app.static_folder,
        "index.html"
    )

# =====================================================
# Health Check
# =====================================================

@app.route("/api/health")
def health_check():

    return jsonify({

        "status": "healthy",

        "message": "Backend is working correctly"

    })


# =====================================================
# Maternal Risk Prediction API
# =====================================================

@app.route("/api/predict", methods=["POST"])
def predict_risk():

    try:

        data = request.get_json()

        # ---------------------------------------------
        # Get input values
        # ---------------------------------------------

        age = float(data["age"])

        systolic_bp = float(data["systolic_bp"])

        diastolic_bp = float(data["diastolic_bp"])

        blood_sugar = float(data["blood_sugar"])

        body_temperature = float(
            data["body_temperature"]
        )

        heart_rate = float(
            data["heart_rate"]
        )


        # ---------------------------------------------
        # Prepare data for ML model
        # ---------------------------------------------

        input_data = np.array([[
            age,
            systolic_bp,
            diastolic_bp,
            blood_sugar,
            body_temperature,
            heart_rate
        ]])


        # ---------------------------------------------
        # Scale input
        # ---------------------------------------------

        scaled_data = scaler.transform(
            input_data
        )


        # ---------------------------------------------
        # Predict
        # ---------------------------------------------

        prediction = model.predict(
            scaled_data
        )[0]


        # ---------------------------------------------
        # Convert prediction to risk level
        # ---------------------------------------------

        if prediction == 0:

            risk_level = "LOW"

            recommendation = (
                "The AI model indicates a lower "
                "maternal risk level. Continue regular "
                "prenatal monitoring and consult a "
                "healthcare professional when needed."
            )

        elif prediction == 1:

            risk_level = "MEDIUM"

            recommendation = (
                "The AI model indicates a moderate "
                "risk level. Please consider medical "
                "evaluation and continued monitoring."
            )

        else:

            risk_level = "HIGH"

            recommendation = (
                "The AI model indicates a higher "
                "risk level. Please seek professional "
                "medical attention promptly."
            )


        # ---------------------------------------------
        # Return prediction
        # ---------------------------------------------

        return jsonify({

            "success": True,

            "risk_level": risk_level,

            "prediction": int(prediction),

            "recommendation": recommendation

        })


    except KeyError as error:

        return jsonify({

            "success": False,

            "error": f"Missing field: {error.args[0]}"

        }), 400


    except ValueError:

        return jsonify({

            "success": False,

            "error": "Please provide valid numeric values."

        }), 400


    except Exception as error:

        return jsonify({

            "success": False,

            "error": str(error)

        }), 500


# =====================================================
# Blood Request API
# =====================================================

@app.route("/api/blood-request", methods=["POST"])
def blood_request():

    try:

        data = request.get_json()


        # ---------------------------------------------
        # Get blood request information
        # ---------------------------------------------

        patient_name = data["patient_name"]

        blood_group = data["blood_group"]

        city = data["city"]

        units = int(data["units"])


        # ---------------------------------------------
        # Validate
        # ---------------------------------------------

        if not patient_name:

            return jsonify({

                "success": False,

                "error": "Patient name is required."

            }), 400


        if not blood_group:

            return jsonify({

                "success": False,

                "error": "Blood group is required."

            }), 400


        if not city:

            return jsonify({

                "success": False,

                "error": "City is required."

            }), 400


        if units <= 0:

            return jsonify({

                "success": False,

                "error": "Units must be greater than zero."

            }), 400


        # ---------------------------------------------
        # Create blood request
        # ---------------------------------------------

        blood_request_data = {

            "patient_name": patient_name,

            "blood_group": blood_group,

            "city": city,

            "units": units

        }


        # ---------------------------------------------
        # Return success
        # ---------------------------------------------

        return jsonify({

            "success": True,

            "message": "Blood request registered successfully.",

            "request": blood_request_data

        })


    except KeyError as error:

        return jsonify({

            "success": False,

            "error": f"Missing field: {error.args[0]}"

        }), 400


    except ValueError:

        return jsonify({

            "success": False,

            "error": "Units must be a valid number."

        }), 400


    except Exception as error:

        return jsonify({

            "success": False,

            "error": str(error)

        }), 500


# =====================================================
# Donor Registration API
# =====================================================

@app.route("/api/register-donor", methods=["POST"])
def register_donor():

    try:

        data = request.get_json()


        # ---------------------------------------------
        # Get donor information
        # ---------------------------------------------

        name = data["name"]

        blood_group = data["blood_group"]

        city = data["city"]

        phone = data["phone"]


        # ---------------------------------------------
        # Validate
        # ---------------------------------------------

        if not name:

            return jsonify({

                "success": False,

                "error": "Donor name is required."

            }), 400


        if not blood_group:

            return jsonify({

                "success": False,

                "error": "Blood group is required."

            }), 400


        if not city:

            return jsonify({

                "success": False,

                "error": "City is required."

            }), 400


        if not phone:

            return jsonify({

                "success": False,

                "error": "Phone number is required."

            }), 400


        # ---------------------------------------------
        # Create donor
        # ---------------------------------------------

        new_donor = {

            "id": len(DEMO_DONORS) + 1,

            "name": name,

            "blood_group": blood_group,

            "city": city,

            "phone": phone,

            "available": True

        }


        # ---------------------------------------------
        # Add donor to demo database
        # ---------------------------------------------

        DEMO_DONORS.append(new_donor)


        # ---------------------------------------------
        # Return success
        # ---------------------------------------------

        return jsonify({

            "success": True,

            "message": "Donor registered successfully.",

            "donor": new_donor

        })


    except KeyError as error:

        return jsonify({

            "success": False,

            "error": f"Missing field: {error.args[0]}"

        }), 400


    except Exception as error:

        return jsonify({

            "success": False,

            "error": str(error)

        }), 500


# =====================================================
# Donor Matching API
# =====================================================

@app.route("/api/find-donors", methods=["POST"])
def find_donors():

    try:

        data = request.get_json()


        # ---------------------------------------------
        # Get search information
        # ---------------------------------------------

        blood_group = data["blood_group"]

        city = data["city"]


        # ---------------------------------------------
        # Find compatible blood groups
        # ---------------------------------------------

        compatible_groups = BLOOD_COMPATIBILITY.get(

            blood_group,

            []

        )


        # ---------------------------------------------
        # Search donors
        # ---------------------------------------------

        matching_donors = []


        for donor in DEMO_DONORS:

            if (

                donor["blood_group"]
                in compatible_groups

                and

                donor["city"].lower()
                == city.lower()

                and

                donor["available"] is True

            ):

                matching_donors.append(donor)


        # ---------------------------------------------
        # Return matching donors
        # ---------------------------------------------

        return jsonify({

            "success": True,

            "blood_group": blood_group,

            "city": city,

            "count": len(matching_donors),

            "donors": matching_donors

        })


    except KeyError as error:

        return jsonify({

            "success": False,

            "error": f"Missing field: {error.args[0]}"

        }), 400


    except Exception as error:

        return jsonify({

            "success": False,

            "error": str(error)

        }), 500


# =====================================================
# Emergency Response API
# =====================================================

@app.route("/api/emergency-request", methods=["POST"])
def emergency_request():

    try:

        data = request.get_json()


        # ---------------------------------------------
        # Get emergency information
        # ---------------------------------------------

        patient_name = data["patient_name"]

        emergency_type = data["emergency_type"]

        blood_group = data.get("blood_group", "")

        city = data["city"]

        contact = data["contact"]

        priority = data["priority"]

        details = data["details"]


        # ---------------------------------------------
        # Validate required fields
        # ---------------------------------------------

        if not patient_name:

            return jsonify({

                "success": False,

                "message": "Patient name is required."

            }), 400


        if not emergency_type:

            return jsonify({

                "success": False,

                "message": "Emergency type is required."

            }), 400


        if not city:

            return jsonify({

                "success": False,

                "message": "Location / city is required."

            }), 400


        if not contact:

            return jsonify({

                "success": False,

                "message": "Emergency contact is required."

            }), 400


        if not priority:

            return jsonify({

                "success": False,

                "message": "Emergency priority is required."

            }), 400


        if not details:

            return jsonify({

                "success": False,

                "message": "Emergency details are required."

            }), 400


        # ---------------------------------------------
        # Validate phone number
        # ---------------------------------------------

        if (
            not contact.isdigit()
            or len(contact) != 10
        ):

            return jsonify({

                "success": False,

                "message":
                    "Please provide a valid 10-digit contact number."

            }), 400


        # ---------------------------------------------
        # Create emergency request ID
        # ---------------------------------------------

        request_id = (
            "EMG-"
            + str(
                len(
                    getattr(
                        app,
                        "emergency_requests",
                        []
                    )
                ) + 1
            ).zfill(4)
        )


        # ---------------------------------------------
        # Create emergency request
        # ---------------------------------------------

        emergency_data = {

            "request_id": request_id,

            "patient_name": patient_name,

            "emergency_type": emergency_type,

            "blood_group": blood_group,

            "city": city,

            "contact": contact,

            "priority": priority,

            "details": details,

            "status": "ACTIVE"

        }


        # ---------------------------------------------
        # Store emergency request
        # ---------------------------------------------

        if not hasattr(
            app,
            "emergency_requests"
        ):

            app.emergency_requests = []


        app.emergency_requests.append(
            emergency_data
        )


        # ---------------------------------------------
        # Return successful response
        # ---------------------------------------------

        return jsonify({

            "success": True,

            "message":
                "Emergency request created successfully.",

            "request_id":
                request_id,

            "emergency":
                emergency_data

        })


    except KeyError as error:

        return jsonify({

            "success": False,

            "message":
                f"Missing field: {error.args[0]}"

        }), 400


    except Exception as error:

        return jsonify({

            "success": False,

            "message":
                str(error)

        }), 500

    # =====================================================
# Get Emergency Request History
# =====================================================

@app.route("/api/emergency-requests", methods=["GET"])
def get_emergency_requests():

    try:

        # Get stored emergency requests
        emergency_requests = getattr(
            app,
            "emergency_requests",
            []
        )

        return jsonify({

            "success": True,

            "count": len(emergency_requests),

            "requests": emergency_requests

        })

    except Exception as error:

        return jsonify({

            "success": False,

            "message":
                str(error),

            "requests": []

        }), 500

# =====================================================
# Start Server
# =====================================================

if __name__ == "__main__":

    print()
    print("======================================")
    print(" SMART MATERNAL CARE")
    print(" Flask Backend Server")
    print("======================================")
    print()
    print("Server starting...")
    print("URL: http://127.0.0.1:5000")
    print()

    app.run(

        host="127.0.0.1",

        port=5000,

        debug=True

    )