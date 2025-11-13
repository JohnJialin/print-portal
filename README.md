# Print Job Portal (React Demo)

A small React-based front-end prototype that simulates a **file upload & print job submission portal** for a PHP-based print system.

Live demo: **https://print-portal.vercel.app/**

---

## 🎯 Purpose

This project demonstrates:

- A clean, modern React UI for a “Print Job Portal”
- Handling file uploads in the browser
- Basic validation and user feedback
- A front-end that is ready to connect to an existing PHP or C# backend

It is intentionally lightweight and focused on front-end behavior rather than backend or database integration.

---

## ✨ Features

- **File upload**
  - Supports PDF, DOC, DOCX, JPG, PNG
  - Client-side validation for type and size (max 20 MB)
  - Displays file name and size after selection

- **Print details form**
  - Optional notes field, e.g.:
    - “Double-sided, color, 10 copies, staple on left…”
  - Clear success / error messages

- **Preview (client-side)**
  - Opens the selected file in a **new browser tab** using a temporary URL
  - Works best with PDFs and images
  - Users can use the browser’s native **Print** dialog

- **Submit print job (demo mode)**
  - Simulates sending a print request to a backend
  - Uses a short delay to mimic a network call
  - Shows a success message when the “job” is submitted

---

## 🛠 Tech Stack

- **React** (functional components + hooks)
- **Vite** (dev server & build tool)
- **JavaScript (ESNext)**
- **CSS** (custom styling, no UI framework)

Deployed on **Vercel** from a public GitHub repository.

---

## 📂 Project Structure (simplified)

```text
print-portal/
  ├─ public/
  ├─ src/
  │  ├─ App.jsx        # Main UI: upload, notes, preview, submit
  │  ├─ index.css      # Styling (layout, cards, buttons, alerts)
  │  └─ main.jsx       # React entry point
  ├─ index.html
  ├─ package.json
  └─ vite.config.js
