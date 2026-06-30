import { useNavigate } from "react-router-dom"

function Sidebar({ menuItems, active }) {
  const navigate = useNavigate()

  return (
    <div className="bg-blue-900 text-white w-full md:w-40 flex flex-row md:flex-col overflow-x-auto md:min-h-screen shadow-md z-10 sticky top-0">

      {/* Logo Area */}
      <div className="p-4 text-center border-r md:border-r-0 md:border-b border-blue-700 flex-none flex flex-col justify-center">
        <p className="text-xs font-bold text-yellow-300">CodeShape </p>
        <p className="text-xs text-blue-200 hidden md:block">Software Solutions Pvt Ltd</p>
      </div>

      {/* Menu */}
      <div className="flex-1 py-2 flex flex-row md:flex-col overflow-x-auto whitespace-nowrap scrollbar-hide">
        {menuItems.map((item, index) => (
          <button
            key={index}
            onClick={() => navigate(item.path)}
            className={`flex-none md:w-full text-left px-4 py-3 md:py-2 text-sm border-r md:border-r-0 md:border-b border-blue-800 flex items-center gap-2 transition-colors
              ${active === item.path ? "bg-blue-700" : "hover:bg-blue-800"}
            `}
          >
            <span className="w-2 h-2 bg-orange-400 inline-block shrink-0"></span>
            {item.label}
          </button>
        ))}
      </div>

      {/* Exit */}
      <div className="p-3 border-l md:border-l-0 md:border-t border-blue-700 flex-none flex items-center justify-center">
        <button
          onClick={() => navigate("/login")}
          className="text-sm text-red-400 hover:text-red-300 flex items-center gap-1 font-semibold"
        >
          <span>🔴</span> <span className="hidden md:inline">EXIT</span>
        </button>
      </div>

    </div>
  )
}

export default Sidebar
