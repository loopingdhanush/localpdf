import logo from "@/assets/logo.png"
import close from "@/assets/topbar/close.png"
import minimize from "@/assets/topbar/minimize.png"
import restore from "@/assets/topbar/restore.png"

function Topbar() {

  return (
    <div className="flex items-center justify-between h-10 pl-4 pr-1 border-b bg-white select-none"
         style={{ WebkitAppRegion: "drag" }}>

      {/* Left */}
      <div className="flex items-center gap-2">
        <img src={logo} className="w-5 h-5" />
        <span className="text-sm font-semibold">LocalPDF</span>
      </div>

      {/* Window Controls */}
      <div className="flex items-center gap-2"
           style={{ WebkitAppRegion: "no-drag" }}>

        <button
        onClick={() => window.electronAPI.minimize()}
        className="w-10 h-9 flex items-center justify-center hover:bg-gray-200 transition rounded cursor-pointer"
      >
        <img src={minimize} className="w-4 h-4" />
      </button>

      <button
        onClick={() => window.electronAPI.maximize()}
        className="w-10 h-9 flex items-center justify-center hover:bg-gray-200 transition rounded cursor-pointer"
      >
        <img src={restore} className="w-4 h-4" />
      </button>

      <button
        onClick={() => window.electronAPI.close()}
        className="w-10 h-9 flex items-center justify-center hover:bg-red-500 transition rounded cursor-pointer"
      >
        <img src={close} className="w-4 h-4" />
      </button>

      </div>

    </div>
  )
}

export default Topbar