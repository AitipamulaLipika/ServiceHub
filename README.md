# ServiceHub – Service Provider Onboarding & Verification Portal

A full-stack web application built using the **MERN stack (MongoDB, Express.js, React.js, and Node.js)** that simplifies service provider registration, profile management, document verification, and application approval.

ServiceHub provides a dedicated portal for service providers to register, complete their professional profiles, upload verification documents, and track their application status. Administrators can review applications, verify documents, approve providers, or reject applications with remarks.

---

## 🚀 Features

### 👤 Provider Features

- Provider registration and login.
- JWT-based authentication.
- Google Login integration.
- Forgot password and password reset functionality.
- Create and update professional profiles.
- Select service categories and add professional skills.
- Add years of experience and service location.
- Upload and manage profile photos.
- Upload and view verification documents.
- Submit applications for administrator review.
- Track application status.
- View rejection remarks.
- Edit and resubmit rejected applications.

### 👨‍💼 Admin Features

- Secure administrator login.
- Admin dashboard with provider statistics.
- View all registered providers.
- Search providers.
- Filter providers based on application status.
- Pagination for provider records.
- View detailed provider information.
- View profile photos and verification documents.
- Approve provider applications.
- Reject applications with remarks.

### 🎨 UI & UX

- Responsive user interface.
- Tailwind CSS styling.
- Dark mode support.
- Protected frontend routes.
- Role-based dashboards.
- Application submission confirmation modal.
- Clear application status tracking.

---

## 🛠️ Technologies Used

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Styling | Tailwind CSS |
| Routing | React Router DOM |
| API Communication | Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs, Google OAuth |
| File Upload | Multer, Cloudinary |
| Validation | express-validator |
| API Documentation | Swagger UI |
| API Testing | Postman |
| Version Control | Git, GitHub |
| Containerization | Docker, Docker Compose |
| Deployment | Vercel, Render |
| Database Hosting | MongoDB Atlas |

---

## 🏗️ Application Architecture

ServiceHub follows a client-server architecture.

```text
                 React Frontend
                 (React + Vite)
                       |
                       |
                    Axios
                       |
                       v
                Express REST API
                  (Node.js)
                       |
             ---------------------
             |                   |
             v                   v
          MongoDB             Cloudinary
        (Mongoose)        (Images/Documents)
```

### Project Structure

```text
ServiceHub/
│
├── client/
│   └── src/
│       ├── components/
│       ├── contexts/
│       ├── pages/
│       ├── services/
│       ├── assets/
│       └── ...
│
├── server/
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       └── utils/
│
├── postman/
│   └── ServiceHub.postman_collection.json
│
├── screenshots/
│
├── docker-compose.yml
└── README.md
```

---

## 🔄 Application Workflow

1. A service provider registers on the platform.
2. The provider logs in using email/password or Google Login.
3. The provider completes their professional profile.
4. The provider uploads a profile photo and verification documents.
5. The provider submits the application.
6. The application status changes to Pending.
7. The administrator reviews the submitted information and documents.
8. The administrator approves or rejects the application.
9. If rejected, the provider can view the remarks, update the profile, and resubmit the application.

### Application Status

| Status | Description |
|---|---|
| `draft` | Application has not been submitted. |
| `pending` | Application is waiting for administrator review. |
| `approved` | Application has been approved. |
| `rejected` | Application has been rejected and can be updated. |

---

## ⚙️ Installation and Setup

### Prerequisites

Make sure the following tools are installed:

- Node.js and npm
- MongoDB
- Git
- VS Code

### 1. Clone the Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd ServiceHub
```

### 2. Install Backend Dependencies

```bash
cd server
npm install
```

### 3. Configure Backend Environment Variables

Create a `.env` file inside the `server` directory.

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/servicehub
JWT_SECRET=your_secret_key

GOOGLE_CLIENT_ID=your_google_client_id

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Replace the placeholder values with your actual configuration.

**Important:** Never commit environment files or sensitive credentials to GitHub.

### 4. Start MongoDB

Ensure that MongoDB is running locally.

The application database is:

```text
servicehub
```

### 5. Start the Backend Server

From the `server` directory:

```bash
npm run dev
```

Backend URL:

```text
http://localhost:5000
```

### 6. Install Frontend Dependencies

Open another terminal:

```bash
cd client
npm install
```

### 7. Configure Frontend Environment Variables

Create a `.env` file inside the `client` directory.

```env
VITE_API_URL=http://localhost:5000/api
VITE_GOOGLE_CLIENT_ID=your_google_client_id
```

### 8. Start the Frontend

From the `client` directory:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

---

## 👨‍💼 Admin Setup

For local development, run the admin creation script:

## 👨‍💼 Local Demo Admin

Email: admin@servicehub.com
Password: Admin@123

```bash
cd server
node src/utils/createAdmin.js
```

This initializes an administrator account for local testing.

Do not expose production administrator credentials in the repository.

---


## 🌐 Deployment

The application deployment architecture uses:

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |
| File Storage | Cloudinary |

### Production Architecture

```text
              Vercel
           React Frontend
                 |
               Axios
                 |
                 v
               Render
          Express + Node.js
                 |
          -----------------
          |               |
          v               v
     MongoDB Atlas    Cloudinary
      Application     Documents &
         Data           Photos
```

---

## 📸 Screenshots

The `screenshots` folder contains images showcasing the different features and user interfaces of the ServiceHub project, including the provider portal, admin dashboard, application workflow, document upload, and Swagger API documentation.

---


## 🤖 AI Development Experience – Code0

Code0 was used as an AI-assisted development tool during the development of ServiceHub.

The objective was to use AI assistance to improve development efficiency while independently understanding, reviewing, and validating the implementation.

### Development Activities

**1. Application Structure and Code Understanding**

- Used Code0 to assist in understanding the existing frontend and backend project structure.
- Reviewed the generated explanations and identified the responsibilities of different modules.
- Independently checked the actual source files and their relationships.

**2. React Component Development**

- Used Code0 to assist with React component development and UI improvements.
- Reviewed component structure, props, and state handling.
- Tested the resulting frontend workflows.

**3. Backend API Development**

- Used Code0 to assist with Express.js API implementation and backend logic.
- Reviewed routes, controllers, middleware, and request-response handling.
- Independently verified API behavior using Postman.

**4. MongoDB Integration and Debugging**

- Used Code0 to assist with understanding database integration and debugging issues.
- Reviewed Mongoose models and database operations.
- Verified data persistence and API responses.

**5. Code Review and Refactoring**

- Used Code0 to assist with identifying code improvements and debugging.
- Reviewed the suggested changes before applying them.
- Tested important application workflows after modifications.

### Independent Verification

AI-generated suggestions were treated as development assistance rather than automatically accepted solutions.

The implementation was independently reviewed through:

- Source code inspection.
- Frontend workflow testing.
- API testing using Postman.
- Database operation verification.
- Debugging and validation of application behavior.

The goal was to understand the implementation and ensure that the final application remained maintainable and functional.

---

## 🧪 Testing and Validation

The application was tested across its major workflows.

| Area | Testing Focus |
|---|---|
| Authentication | Registration and login |
| Authorization | Protected routes and role-based access |
| Provider Profile | Profile creation and updates |
| Document Upload | Uploading and retrieving documents |
| Application Workflow | Submission and status tracking |
| Admin Operations | Searching, filtering, approving, and rejecting applications |
| Database | MongoDB data operations |
| API | Request and response validation |

Postman was used to test backend API endpoints.

Known limitations or incomplete functionality should be documented here before submission.

---

## 💡 Key Technical Highlights

- Developed a full-stack MERN application.
- Implemented a complete service provider onboarding workflow.
- Built RESTful APIs using Express.js and Node.js.
- Integrated MongoDB using Mongoose.
- Implemented JWT authentication and password hashing.
- Integrated Google OAuth login.
- Developed role-based access for providers and administrators.
- Implemented document and profile photo uploads using Multer and Cloudinary.
- Added application approval and rejection workflows.
- Implemented search, filtering, and pagination.
- Built responsive interfaces using React.js and Tailwind CSS.
- Integrated Swagger API documentation.
- Added Postman API collection.
- Added Docker and Docker Compose support.

---

## 📄 License

This project is developed for educational and portfolio purposes.

---

**Developed as a full-stack MERN application.**
