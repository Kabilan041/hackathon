# Academic Performance Forecasting Tool

## Overview
A full-stack application to predict student GPA and Risk Level based on academic performance metrics.

## Prerequisites
- Python 3.8+
- Node.js & npm

## Setup & Run

### 1. Backend (Flask)
The backend runs on port `5000`.

```bash
cd backend
pip install -r requirements.txt
python app.py
```

### 2. Frontend (React)
The frontend runs on port `5173` (by default).

```bash
cd frontend
npm install
npm run dev
```

## Usage
1. Open the [Dashboard](http://localhost:5173).
2. Navigate to "Add Student" to make a prediction.
3. View the "Student List" to see all records and risk assessments.
