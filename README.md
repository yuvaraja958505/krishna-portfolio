# Premium Professional Portfolio – Prof. (Dr.) Krishnan Sampath

> **"The Business Doctor for SME and Family Business"**  
> Complete Full-Stack Portfolio Application built with **React 19**, **Vite**, **Tailwind CSS**, **Framer Motion**, and a **Core PHP 8+ REST API** with **MySQL Database** and fallback support.

---

## 1. Project Overview & Architecture

This application was engineered according to the uploaded master design reference screenshot (clean editorial layout, white-dominant background, vibrant orange `#F97316` accents, circular portrait backdrop, floating achievement stats, and dedicated service cards).

All professional information has been retrieved and structured directly from Dr. Krishnan Sampath's official practice (`https://drkrishnansampath.in/` – AVS Business Consultants):
* **Indian Air Force Veteran** with 16 years of strategic defense inventory logistics and procurement.
* **Ph.D. in Construction Supply Chain Management**, Senior Program alumnus of **IIM Calcutta**, and Fellow of **IIMM**.
* Directed corporate procurement budgets exceeding **₹9,000 Crores** across capital equipment and infrastructure.
* Specialized advisory practice across:
  * Executive & Founder Coaching
  * SME Business Turnaround & Organizational Transformation
  * Family Business Succession & Council Governance
  * Construction PMC & CaaS (Construction As A Service)

---

## 2. Directory Structure

```
/krishna
├── assets/                     # Compiled frontend assets for Apache
├── backend/
│   ├── admin/                  # Admin helpers
│   ├── api/                    # REST API index.php & .htaccess router
│   ├── config/                 # PDO Database connection & fallback
│   ├── controllers/            # REST controllers (Auth, Profile, Coaching, etc.)
│   ├── database/               # krishnan_portfolio.sql (MySQL schema + seeds)
│   ├── middleware/             # AuthMiddleware with signed bearer tokens
│   ├── models/                 # Data model layers
│   ├── uploads/                # Media uploads storage
│   └── utils/                  # Test & response utility scripts
├── frontend/
│   ├── public/                 # Static assets (SVG portrait, favicons)
│   ├── src/
│   │   ├── components/         # Hero, FloatingStats, Expertise, Services, etc.
│   │   ├── context/            # AuthContext (login, logout, session)
│   │   ├── pages/              # Home, Coaching, Consulting, Mentoring, Insights, Admin
│   │   ├── services/           # Axios API client (portfolioApi & adminApi)
│   │   └── styles/             # Tailwind CSS & custom styles
│   ├── package.json
│   └── vite.config.js
├── index.html                  # Built production frontend entry point
├── .htaccess                   # Apache URL rewriting for React SPA & API
├── API_DOCUMENTATION.md        # Full REST API documentation
└── README.md                   # Installation & setup guide
```

---

## 3. Local XAMPP Setup & Installation

### Step A: Verify Project Location
Ensure this project folder is inside your XAMPP web directory:
```
C:\xampp\htdocs\krishna
```

### Step B: Start Apache and MySQL in XAMPP
1. Open the **XAMPP Control Panel**.
2. Click **Start** on **Apache**.
3. Click **Start** on **MySQL**.

### Step C: Import the MySQL Database
1. Open your browser and navigate to:
   ```
   http://localhost/phpmyadmin/
   ```
2. Click on the **Import** tab.
3. Choose the file:
   ```
   C:\xampp\htdocs\krishna\backend\database\krishnan_portfolio.sql
   ```
4. Click **Import** (or **Go**) at the bottom.
5. The database `krishnan_portfolio` will be created with all 18 tables and pre-seeded verified records.

*(Note: If MySQL is not running or not yet imported, the backend includes an automatic PDO fallback that self-initializes a SQLite database with the exact same data, ensuring 100% uptime).*

### Step D: Open the Website in Your Browser
Simply navigate to:
```
http://localhost/krishna/
```
* The React web application will load immediately via Apache.
* Public routes:
  * Home: `http://localhost/krishna/`
  * Coaching: `http://localhost/krishna/coaching`
  * Consulting: `http://localhost/krishna/consulting`
  * Mentoring: `http://localhost/krishna/mentoring`
  * Insights: `http://localhost/krishna/insights`
  * Contact: `http://localhost/krishna/contact`

---

## 4. Admin Management Dashboard

Navigate to:
```
http://localhost/krishna/admin/login
```

### Default Admin Credentials:
* **Username:** `admin` (or `admin@drkrishnansampath.in`)
* **Password:** `admin123`

### Admin Features:
1. **Overview Dashboard:** Total message count, program counts, active storage engine status.
2. **Profile Management:** Edit Dr. Krishnan Sampath’s name, title, bio, stats, and portrait.
3. **Services Management:** Add, edit, or delete professional service cards with colored badges.
4. **Coaching & Consulting Management:** Complete CRUD for programs, target audiences, and deliverables.
5. **Mentoring Management:** Retainer and governance program editor.
6. **Inquiry Management:** View incoming messages, mark as read, delete, and download full CSV export.
7. **Website Settings:** Update logo, contact email, phone number, address, and social links.

---

## 5. Development Mode (Vite Hot-Reload)

To run the frontend in Vite live-development mode:
```bash
cd C:\xampp\htdocs\krishna\frontend
npm run dev
```
Open `http://localhost:5173/`. All API calls will automatically proxy to the PHP backend.

To build for production after making frontend changes:
```bash
cd C:\xampp\htdocs\krishna\frontend
npm run build
copy frontend\dist\* .. /Y
```

---

## 6. Security Features
* **PDO Prepared Statements:** Zero SQL injection vulnerability.
* **Password Hashing:** Bcrypt (`PASSWORD_BCRYPT`) with secure cost factor.
* **Stateless Token Authentication:** HMAC-SHA256 signed bearer tokens with 7-day expiration.
* **Contact Rate Limiting:** Prevents form spamming and repeated rapid submissions.
* **Server-Side Validation:** Input filtering and email sanitization on every submission.
* **File Upload Protection:** MIME-type validation, size limitation (5MB), and randomized file naming.

