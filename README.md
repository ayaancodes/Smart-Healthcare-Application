# ShaimCare Health-System

## Overview
ShaimCare is a full-stack patient registration and lookup system. The application consists of a **React frontend** and a **Node.js/Express backend**, using **MongoDB Atlas** for data storage. The frontend is hosted on **Firebase**, while the backend runs on **Google Cloud Run**.

---

## **Project Setup**

### **1. Clone the Repository**
```bash
git clone https://github.com/ShaimaaAliECE/group-project-se3350-group-3.git
cd ShaimCare
```

---

## **Backend Setup (Google Cloud Run)**
The backend is deployed on **Google Cloud Run**, but can also be run locally.

### **1. Running Backend Locally**
Navigate to the backend directory and install dependencies:
```bash
cd backend
npm install
```

#### **Environment Variables**
Create a `.env` file in the `backend/` directory and configure the following:
```
MONGO_URI=mongodb+srv://amunshi3:acLDZKW9McjRcfGA@shaimcarecluster.z7b3d.mongodb.net/?retryWrites=true&w=majority&appName=ShaimCareCluster
PORT=5002
```
- Replace `USERNAME:PASSWORD` with your MongoDB credentials.
- Ensure your **IP is whitelisted** in MongoDB Atlas under **Network Access**.

#### **Run the Backend Locally**
```bash
node server.js
```
- 🚀 Server running on http://0.0.0.0:5002 //example ip
- 🔥 MongoDB Connected

### **2. Managing Backend Deployment on Google Cloud Run**
The backend is hosted at:
```
https://shaimcare-backend-676243958866.us-central1.run.app
```

#### **Stopping Backend to Avoid Billing**
Google Cloud Run charges based on active usage. To stop the backend and prevent charges:
```bash
gcloud run services update shaimcare-backend --platform managed --region us-central1 --no-traffic
```

#### **Restarting Backend**
To restart and route traffic again:
```bash
gcloud run services update-traffic shaimcare-backend --to-latest
```

---

## **Frontend Setup (Firebase Hosting)**
The frontend is hosted at:
```
https://shaimcare-e66d6.web.app
```

### **1. Running Frontend Locally**
Navigate to the frontend directory and install dependencies:
```bash
cd ../frontend
npm install
npm start
```
- Frontend runs at `http://localhost:3000/`

### **2. Deploying Frontend to Firebase**
#### **First-time Firebase Setup**
Ensure Firebase CLI is installed:
```bash
npm install -g firebase-tools
```
Login to Firebase:
```bash
firebase login
```

#### **Deploy the React App**
```bash
npm run build
firebase deploy
```

---

## **Database Access (MongoDB Atlas)**
To allow database access for other developers:
1. Log in to **MongoDB Atlas** → Select your **Cluster**.
2. Go to **"Database Access"** → **"Add New Database User"**.
3. Set **authentication method** to **SCRAM**.
4. Grant **Read & Write** privileges.
5. Share the connection string (`MONGO_URI`) with developers.

**IP Whitelisting:**
- Go to **Network Access** → Click **"Add IP Address"**.
- Allow **specific developer IPs** or **0.0.0.0/0** (for development).

---

## **API Endpoints**
| Method | Endpoint | Description |
|--------|----------|-------------|
| **GET** | `/patients` | Fetch latest 10 registered patients |
| **POST** | `/patients` | Register a new patient |
| **GET** | `/patients?camp=Cardiology` | Fetch patients filtered by camp |

Use **Postman** or `curl` to test API requests.


## **Contributing**
1. Fork the repository.
2. Create a new feature branch: `git checkout -b feature-branch`
3. Commit changes: `git commit -m "Added new feature"`
4. Push to GitHub: `git push origin feature-branch`
5. Open a **Pull Request** for review.

---

## **Contact**
For internal support, reach out to Ayaan

