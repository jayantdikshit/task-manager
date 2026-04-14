# Task Management Suite

Ek performant Task Management application jo React Context API aur Tailwind CSS (v4) stack par based hai. Iska focus clean state management aur persistent data storage par hai.

## 🚀 Quick Links

- **Live Build:** [Yahan apna Link Dalein]
- **Documentation:** README niche check karein

## 🛠️ Technical Stack

- **Library:** React 18 (Vite build tool)
- **Styling:** Tailwind CSS (Custom Dark Theme + Glassmorphism)
- **State:** Context API (Custom Provider pattern)
- **Persistence:** LocalStorage API
- **Workflow:** Component-based architecture

## 🏗️ Architecture & Features

### 1. State Management (Context API)

Global state ko `TaskContext` ke through manage kiya gaya hai taaki "Prop Drilling" se bacha ja sake.

- `addTask`, `deleteTask`, aur `updateTask` methods pure component tree mein accessible hain.
- **Persistence:** `useEffect` hook ka use karke browser cache (LocalStorage) ke saath data sync kiya gaya hai.

### 2. Logic & Control Flow

Assignment ki core requirements ko efficiently implement kiya gaya hai:

- **Search:** Title-based live searching (Case-insensitive).
- **Filtering:** Priority-level sorting (High/Medium/Low).
- **Sorting:** Date-based chronological ordering (Newest/Oldest).
- **CRUD:** Complete Create, Read, Update, aur Delete operations support.

### 3. UI/UX Implementation

- Fully Responsive (Mobile-first approach).
- Modern Dark Mode layout with high-contrast priority badges.
- Edit functionality ke liye non-intrusive Modal logic.

## ⚙️ Local Setup & Dependencies

Project ko clone karne ke baad, dependencies install karne ke liye niche diye gaye steps follow karein:

### 1. Repository Clone Karein
```bash
git clone [https://github.com/your-username/task-manager.git](https://github.com/your-username/task-manager.git)
cd task-manager