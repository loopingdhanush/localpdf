import Sidebar from "./components/Sidebar"
import Topbar from "./components/Topbar"

import { Routes, Route } from "react-router-dom"

import Home from "./pages/Home"
import Merge from "./pages/MergePDF"
import Split from "./pages/SplitPDF"
import ImageToPDF from "./pages/ImageToPDF"

function App() {

  return (
    <div className="h-screen flex flex-col">

      {/* Top window bar */}
      <Topbar />

      {/* App body */}
      <div className="flex flex-1">

        <Sidebar />

        <main className="flex-1 p-6 overflow-auto">

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/merge" element={<Merge />} />
            <Route path="/split" element={<Split />} />
            <Route path="/image-to-pdf" element={<ImageToPDF />} />
          </Routes>

        </main>

      </div>

    </div>
  )
}

export default App