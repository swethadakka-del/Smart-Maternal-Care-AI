# Smart Maternal Care – AI-Powered Maternal Risk Prediction & Emergency Blood Donor Network

---> Project Overview

Smart Maternal Care is an AI-powered healthcare support platform designed to improve maternal healthcare awareness through Machine Learning-based risk prediction and an emergency blood donor networking system.

Pregnancy requires continuous health monitoring, timely medical attention, and access to emergency healthcare facilities. Identifying potential maternal health risks at an early stage and finding compatible blood donors during emergencies can be challenging, particularly when quick assistance is required.

To address these challenges, Smart Maternal Care combines Machine Learning, Python-based backend development, and web technologies into a unified healthcare support platform.

The system analyzes important maternal health parameters to generate a predicted risk category and provides an emergency blood donor matching facility based on blood group compatibility and location.

The primary objective is to develop a technology-driven solution that supports maternal health risk awareness, simplifies emergency blood donor discovery, and makes essential healthcare support functionalities more accessible.

## Problem Statement

Maternal healthcare requires timely identification of potential health complications and access to appropriate medical support. Delays in recognizing health risks or locating compatible blood donors during emergencies may create additional difficulties for patients and their families.

Traditional processes may involve manual assessment, scattered donor information, and time-consuming communication.

There is a need for an integrated digital platform that combines maternal health risk prediction with emergency blood donor discovery to support faster information access and healthcare coordination.

## Proposed Solution

Smart Maternal Care provides two major functionalities:

1. **AI-Based Maternal Risk Prediction:** Uses a trained Machine Learning model to analyze maternal health parameters and classify the predicted risk into Low, Medium, or High categories.

2. **Emergency Blood Donor Network:** Allows users to submit blood requests, register donors, and search for available compatible donors based on blood group and city.

The platform also includes emergency request management functionality to record and retrieve emergency assistance requests.

## Key Features

### 1. Maternal Health Risk Prediction
- Collects maternal health parameters through user input.
- Uses a trained Machine Learning model for prediction.
- Applies data scaling before model inference.
- Categorizes predicted risk into Low, Medium, and High.
- Provides general recommendations based on the predicted category.

### 2. Emergency Blood Donor Network
- Supports blood donor registration.
- Accepts emergency blood requests.
- Matches donors based on blood group compatibility.
- Filters donor records based on location.
- Displays matching donor information.

### 3. Emergency Request Management
- Allows users to submit emergency assistance requests.
- Records patient details, emergency type, location, priority, and contact information.
- Generates a unique emergency request ID.
- Maintains an emergency request history during the running application session.

### 4. Backend API Integration
- Developed using Python and Flask.
- Provides REST API endpoints for application functionalities.
- Uses JSON for request and response communication.
- Supports frontend-to-backend communication through Flask-CORS.

## Technologies Used

| Technology | Purpose |
|---|---|
| Python | Backend development |
| Flask | Web framework and API development |
| Machine Learning | Maternal risk prediction |
| NumPy | Numerical data processing |
| Scikit-learn | Machine Learning preprocessing and model support |
| Joblib | Loading trained ML model files |
| HTML | Webpage structure |
| CSS | User interface styling |
| JavaScript | Frontend functionality |
| Flask-CORS | Cross-origin API communication |

## Machine Learning Implementation

The maternal risk prediction module uses a previously trained Machine Learning model.

The model receives six input parameters:

- Age
- Systolic Blood Pressure
- Diastolic Blood Pressure
- Blood Sugar
- Body Temperature
- Heart Rate

The input values are converted into a numerical array and transformed using the saved scaler before being passed to the trained model.

The model generates a prediction that is mapped into one of three categories:

- LOW RISK
- MEDIUM RISK
- HIGH RISK

The system provides a corresponding informational recommendation for each category.

## Blood Donor Matching Implementation

The emergency blood donor module maintains donor records containing donor name, blood group, city, contact information, and availability status.

When a user submits a blood donor search request, the system:

1. Receives the required blood group and location.
2. Determines compatible donor blood groups using its configured compatibility mapping.
3. Searches the available donor records.
4. Filters matching donors based on blood group and city.
5. Returns the matching donor information through the API.

The current implementation uses demonstration donor records. Actual transfusion compatibility must always be verified by a qualified blood bank and medical professionals.

## Project Architecture

The application follows a frontend-backend architecture.

**Frontend Layer**
- HTML
- CSS
- JavaScript

**Backend Layer**
- Python
- Flask
- REST APIs

**Machine Learning Layer**
- Trained maternal risk prediction model
- Saved feature scaler
- Numerical input preprocessing

**Data Layer**
- Demonstration donor records
- Dataset resources
- Emergency request records maintained during the application session

# Expected Outcomes

- Provides an automated maternal health risk prediction interface.
- Supports early awareness of potential maternal health risks.
- Simplifies compatible blood donor discovery.
- Provides a structured donor registration facility.
- Supports emergency request submission and tracking during an application session.
- Demonstrates the integration of Machine Learning with web-based healthcare applications.

# Future Enhancements

- Integration with secure patient data storage.
- Real-time donor availability management.
- Secure user authentication and role-based access.
- Integration with verified blood banks and hospitals.
- SMS and email notifications for emergency requests.
- Interactive maternal health analytics dashboard.
- Deployment on a cloud platform.
- Improved data privacy and security mechanisms.

# Disclaimer

Smart Maternal Care is an educational and technology demonstration project. Machine Learning predictions are not medical diagnoses and must not replace professional medical evaluation. Donor records currently include demonstration data and do not represent verified real-world donor availability. All blood transfusions require appropriate testing and approval by qualified medical professionals.

## Project Objective

To explore how Artificial Intelligence, Machine Learning, and web technologies can be integrated to support maternal healthcare awareness and emergency blood donor coordination through an accessible digital platform.
