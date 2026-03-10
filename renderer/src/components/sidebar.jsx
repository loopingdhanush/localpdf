import { NavLink } from "react-router-dom"

import logo from "@/assets/logo.png"
import mergeIcon from "@/assets/merge_logo.png"
import splitIcon from "@/assets/split_logo.png"
import imagePdfIcon from "@/assets/imagePdf_logo.png"
import homeIcon from "@/assets/home_logo.png"

function Sidebar() {

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-3 py-2 rounded-md transition ${
      isActive
        ? "bg-gray-200 font-semibold"
        : "hover:bg-gray-100"
    }`

  return (
    <div className="w-60 bg-white border-r p-5 flex flex-col">

      {/* Logo */}
      

      {/* Navigation */}
      <nav className="flex flex-col gap-1 text-sm">

        <NavLink to="/" className={linkClass}><img src={homeIcon} className="w-5 h-5" /> Home</NavLink>

        <p className="text-xs text-gray-500 font-semibold mt-5 mb-2 uppercase tracking-wide">PDF Tools</p>

        <NavLink to="/merge" className={linkClass}><img src={mergeIcon} className="w-5 h-5" /> Merge PDF</NavLink>

        <NavLink to="/split" className={linkClass}><img src={splitIcon} className="w-5 h-5" /> Split PDF</NavLink>

        <NavLink to="/image-to-pdf" className={linkClass}><img src={imagePdfIcon} className="w-5 h-5" /> Image To PDF</NavLink>

      </nav>

    </div>
  )
}

export default Sidebar