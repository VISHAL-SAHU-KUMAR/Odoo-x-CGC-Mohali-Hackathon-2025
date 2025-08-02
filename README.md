# 🧾 QuickDesk – Smart Help Desk Ticketing System

Welcome to **QuickDesk**, a simple yet powerful Help Desk solution developed for the **Odoo x CGC Mohali Hackathon 2025**. It enables users to raise support tickets, interact with support agents, and track the resolution process efficiently.

## 🔍 Project Overview

QuickDesk is designed to streamline communication between users and support staff by providing an intuitive ticketing platform. With role-based access, threaded conversations, real-time notifications, and category management, QuickDesk ensures that support workflows remain smooth and transparent.

## 🚀 Live Features

- 🧑 End Users (Employees/Customers)
  - Register/Login securely
  - Create support tickets with subject, description, category, and file attachment
  - Track ticket status (Open → In Progress → Resolved → Closed)
  - Search, filter, and sort tickets
  - Threaded conversations on own tickets
  - Get real-time notifications and email alerts on ticket updates

- 🧑‍💻 Support Agents
  - View all tickets, assign to self
  - Change status (In Progress, Resolved)
  - Reply via comment threads
  - Filter by category, most replied, recent

- 🛠️ Admin Panel
  - Manage users and roles
  - Manage ticket categories
  - View all system activities

## 📊 Tech Stack

| Tech            | Purpose                          |
|-----------------|----------------------------------|
| **React.js**    | Frontend UI                      |
| **Node.js**     | Backend server                   |
| **Express.js**  | REST APIs                        |
| **MongoDB**     | Database                         |
| **Socket.io**   | Real-time notifications          |
| **Multer**      | File upload support              |
| **JWT**         | Authentication and Authorization |
| **Nodemailer**  | Email notifications              |

## 📁 Folder Structure

/client → React Frontend
└── pages
└── components
└── services (API calls)
└── socket.js

/server → Express Backend
└── models (MongoDB schemas)
└── routes (APIs)
└── controllers
└── middleware (JWT/Auth)
└── config (DB, mail setup)
└── socket/ (real-time)

t

## 📌 Key Features

- Ticket life cycle: `Open → In Progress → Resolved → Closed`
- Attachment support with file validations
- Real-time ticket replies via WebSockets
- Email alerts on ticket creation, updates
- Dashboard for users and agents with:
  - Filters: open/closed, most replied, recent
  - Search by category or keywords
  - Pagination & sorting
- Admin-level control on users and ticket categories

## 💡 Problem Statement

**Build a Help Desk platform** where users can raise tickets, track resolution status, get notified in real time, and allow support agents/admins to manage and resolve issues efficiently with full transparency.

---

## 🛠️ How to Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/VISHAL-SAHU-KUMAR/Odoo-x-CGC-Mohali-Hackathon-2025.git
cd Odoo-x-CGC-Mohali-Hackathon-2025
2. Install Dependencies
Server

cd server
npm install
Client

cd client
npm install
3. Setup Environment Variables
Create a .env file in the server/ folder with:


PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
EMAIL_USER=your_email@example.com
EMAIL_PASS=your_email_password
4. Start Development Server
Server
bash
Copy
Edit
cd server
npm run dev
Client
cd client
npm start
