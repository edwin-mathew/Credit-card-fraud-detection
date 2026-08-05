# NovaDetect 🛡️
A full-stack credit card fraud detection web application. 

This system uses a machine learning model to analyze transaction data and predict the probability of fraud in real-time.

## Tech Stack
* **Frontend:** React.js
* **Backend:** Python, FastAPI
* **Machine Learning:** Scikit-Learn, Random Forest, SMOTE for handling class imbalance.

## How to Run Locally

### 1. Start the Backend
Navigate to the `backend` directory, activate the virtual environment, and run the server:
`uvicorn main:app --reload`

### 2. Start the Frontend
In a new terminal, navigate to the `frontend` directory and start the React app:
`npm start`
