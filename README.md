<h1 align="center">Full Stack Internship Project 3 – Database Integration</h1>

<p align="center">
  <img src="https://img.shields.io/badge/MySQL-00000F?style=for-the-badge&logo=mysql&logoColor=white" alt="MySQL" />
  <img src="https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express.js-404D59?style=for-the-badge" alt="Express" />
  <img src="https://img.shields.io/badge/Architecture-Database-orange?style=for-the-badge" alt="Database" />
</p>

---

## 📌 Project Overview
This project represents the final phase of the internship, replacing the temporary JSON storage with a relational MySQL database. It demonstrates full CRUD capability utilizing the `mysql2` module, parameterized queries for security, and connection pooling for efficient backend-to-database communication.

## 🎓 Internship Information
- **Program:** Full Stack Engineering Internship
- **Organization:** DecodeLabs
- **Phase:** Project 3

## ✨ Technical Features
- **MySQL Integration:** Establishes a connection to a local MySQL server using `mysql2/promise`.
- **Database Schema Design:** Implements a structured SQL table to store form submissions with appropriate data types and timestamps.
- **Parameterized Queries:** Prevents SQL injection by separating query logic from user input during CRUD operations.
- **Full CRUD Support:** The Express controllers securely Create, Read, Update, and Delete rows directly within the MySQL database based on API requests.

## 🗄️ Database Architecture
The application uses a single `messages` table.

| Column | Data Type | Constraints | Description |
|--------|-----------|-------------|-------------|
| `id` | `INT` | `PRIMARY KEY`, `AUTO_INCREMENT` | Unique identifier |
| `name` | `VARCHAR(255)` | `NOT NULL` | The sender's name |
| `email` | `VARCHAR(255)` | `NOT NULL` | The sender's email address |
| `subject`| `VARCHAR(255)` | | The selected team size/subject |
| `message`| `TEXT` | | Optional message content |
| `created_at` | `TIMESTAMP` | `DEFAULT CURRENT_TIMESTAMP` | Time of submission |
| `updated_at` | `TIMESTAMP` | `ON UPDATE CURRENT_TIMESTAMP`| Time of last modification |

**Backend-to-Database Communication:**
The backend establishes a connection pool in `config/db.js`. When the frontend submits a form, the Express router forwards the payload to the validation middleware. Once validated, the controller executes a parameterized `INSERT INTO` query via the pool, returning the auto-generated `id` back to the frontend.

## 📁 Folder Structure
```text
/
├── frontend/                  # Presentation layer
├── backend/
│   ├── config/
│   │   └── db.js              # MySQL connection pool setup
│   ├── controllers/           # Parameterized SQL logic
│   ├── database/
│   │   ├── schema.sql         # Table creation script
│   │   └── seed.sql           # Initial dummy data
│   ├── middleware/            # Validation logic
│   ├── routes/                # API endpoints
│   ├── .env                   # Database credentials
│   ├── package.json           # Node dependencies
│   └── server.js              # Express server
├── screenshots/               # Application screenshots
└── README.md
```

## 🚀 Installation & Usage
1. Clone the repository and configure your `.env` file in the `backend` folder:
   ```env
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=meridian_db
   ```
2. Open your MySQL client and execute the schema:
   ```bash
   mysql -u root -p < backend/database/schema.sql
   ```
3. Install dependencies and start the backend:
   ```bash
   cd backend
   npm install
   npm run dev
   ```

## 📸 Screenshots
| Database Table Structure |
|--------------------------|
| <img src="screenshots/database-table.png" width="600" alt="MySQL Table View"> |

## 👨‍💻 Author
- **Saad Mehmood**
- BSCS Student
- Full Stack Engineering Internship Project
