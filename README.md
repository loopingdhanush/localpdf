# LocalPDF

LocalPDF is a simple **desktop PDF utility built with Electron and React**.
It runs completely locally and provides tools like:

* Merge PDF
* Split PDF
* Image → PDF

No files are uploaded anywhere. Everything runs on your machine.

---

# Project Architecture

The project has two main parts:

* `electron/` → Electron main process
* `renderer/` → React frontend

---

# Prerequisites

Make sure the following are installed:

* Node.js (v18 or higher recommended)
* npm

Check installation:

```
node -v
npm -v
```

---

# Clone the Repository

```
git clone https://github.com/loopingdhanush/localpdf.git
cd localpdf
```

---

# Install Dependencies

Install dependencies for the **root project (Electron)**:

```
npm install
```

Install dependencies for the **React renderer**:

```
cd renderer
npm install
```

---

# Running the Application (Development)

You need **two terminals running at the same time**.

---

## 1. Start React (Renderer)

Open a terminal and run:

```
cd renderer
npm run dev
```

This starts the **Vite development server** for the React frontend.

---

## 2. Start Electron

Open **another terminal** and run:

```
cd localpdf
npm start
```

This launches the **Electron desktop application**, which loads the React app.

---

# Project Structure

```
localpdf
│
├── electron        # Electron main process
├── renderer        # React (Vite) frontend
│   ├── src
│   ├── public
│   └── package.json
│
├── package.json
└── README.md
```

---

# Notes

* The React server must be running **before launching Electron**.
* During development, changes in the React code will **automatically reload** in the Electron window.
* All processing happens **locally on the user's machine**.
