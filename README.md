# Student Attendance System 🎓

A modern, responsive, and efficient management system for tracking student attendance, managing academic departments (filieres), and handling absence justifications.

![Hero Image](./src/assets/hero.png)

## ✨ Features

- **📊 Comprehensive Dashboard:** Real-time analytics and attendance statistics at a glance.
- **👨‍🎓 Student Management:** Full CRUD operations for student profiles, including detailed attendance history.
- **👩‍🏫 Teacher Portal:** Manage faculty members and their assigned courses.
- **📝 Attendance Tracking:** Simple and intuitive interface for marking daily attendance.
- **📁 Filieres Management:** Organize students and courses by academic departments.
- **✉️ Justification System:** Streamlined workflow for submitting and approving absence justifications.
- **🔐 Secure Authentication:** Role-based access control for Administrators, Teachers, and Students.
- **📱 Responsive Design:** Fully functional across desktop, tablet, and mobile devices.

## 🚀 Tech Stack

- **Frontend:** React 18 with TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **UI Components:** Radix UI / Shadcn UI
- **State Management:** React Query (TanStack Query)
- **Routing:** React Router DOM
- **Icons:** Lucide React

## 📁 Project Structure

```text
src/
├── app/              # Application providers and routing
├── components/       # Shared UI components and layouts
├── features/         # Domain-specific modules (auth, attendance, students, etc.)
├── lib/              # Utilities and mock data
├── services/         # API service layer (Axios)
├── types/            # TypeScript type definitions
└── assets/           # Static images and icons
```

## 🛠️ Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/edothecreator/Student-Attendance-System.git
   cd Student-Attendance-System
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment:**
   Create a `.env` file based on `.env.example`.
   ```bash
   cp .env.example .env
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Build for production:**
   ```bash
   npm run build
   ```

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

Built with ❤️ for better academic management.
