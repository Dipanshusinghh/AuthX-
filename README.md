<h1 align="center">🔐 AuthX - MERN Authentication System</h1>

<p align="center">
<b>The ultimate modern authentication boilerplate for MERN stack applications.</b> <br />
Beautifully crafted with Glassmorphism & Framer Motion. Fortified with Redis, Refresh Token Rotation, and enterprise-grade security.
</p>

---

## 📌 Overview

**AuthX** bridges the gap between **bank-grade security** and **premium user experience**. Built on the **MERN Stack** (MongoDB, Express, React, Node.js) and supercharged with **Redis**, this repository serves as a production-ready starting point for any scalable web application.

Gone are the days of boring, basic login screens. AuthX provides a stunning **Glassmorphic UI**, seamless **Framer Motion page transitions**, and crisp **Lucide React** iconography. Under the hood, it implements advanced security mechanisms like **Refresh Token Rotation**, **HTTP-only Cookies**, and strict **single-active-session** enforcement to keep your users' data locked down.

---

## 🧱 Tech Stack

### Frontend UI & UX
- **React** (Hooks-based UI)
- **Framer Motion** (Smooth page transitions & micro-animations)
- **Lucide React** (Modern, clean iconography)
- **Tailwind CSS / Custom CSS** (Premium Glassmorphism styling)
- **Axios** (With interceptors for seamless auto-refresh)

### Backend
- **Node.js + Express** (Modular controller architecture)
- **MongoDB + Mongoose** (Data persistence)
- **Redis** (High-performance session & token tracking)

### Security
- **JWT** (Access + Refresh Tokens)
- **Refresh Token Rotation**
- **bcrypt** (Password hashing)
- **OTP-based 2FA** (Email Verification & Login)

---

## ✨ Key Features

### 🎨 Modern Frontend Experience
- **Glassmorphism Design**: Sleek, translucent panels with blurred backgrounds.
- **Animated Layouts**: Every page transition and button interaction is animated using Framer Motion.
- **Responsive & Accessible**: Beautifully scales across mobile, tablet, and desktop screens.

### 🔐 Robust Authentication
- Register with Email Verification
- Email & Password Login
- OTP-based 2FA Security Check
- Forgot Password & Secure Reset Flow
- Secure Logout (Immediate session invalidation)

### 🔁 Token & Session Management
- **Refresh Token Rotation**: Old refresh tokens are invalidated after one use to prevent replay attacks.
- **Single Active Session**: Ensures users are only logged in from valid locations.
- **Redis-backed validation**: Extremely fast token checking.

---

## 🧪 API Routes Overview

- `POST /register`  
- `POST /verify/:token` (Email Link)
- `POST /login`  
- `POST /verify` (OTP Check)
- `POST /refresh` (Token Rotation)  
- `POST /logout`  
- `GET /me` (Protected Route)
- `GET /admin` (Role-based Protected Route)
- `POST /forgot-password`  
- `POST /reset-password/:token`  

---

## ⚙️ Environment Variables

Create `.env` files in both your Backend and Frontend directories.

**Backend `.env`:**
```env
MONGO_URI=
REDIS_URL=
JWT_ACCESS_SECRET=
JWT_REFRESH_SECRET=
EMAIL_SERVICE_API_KEY=
CLIENT_URL=http://localhost:5173
```

---

## 🛠 Local Setup

```bash
# 1. Clone the repository
git clone https://github.com/Dipanshusinghh/AuthX-.git
cd AuthX-

# 2. Install backend dependencies
cd Backend
npm install

# 3. Install frontend dependencies
cd ../Frontend
npm install

# 4. Run the project
# Terminal 1 (Backend)
cd Backend
npm run dev

# Terminal 2 (Frontend)
cd Frontend
npm run dev
```

---

## 👨‍💻 Author

**Dipanshu Singh**  
Full-Stack Developer