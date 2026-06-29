import { useNavigate } from "react-router-dom"

function Sidebar({ menuItems, active }) {
  const navigate = useNavigate()

  return (
    <div className="bg-blue-900 text-white w-40 min-h-screen flex flex-col">

      {/* Logo Area */}
      <div className="p-4 text-center border-b border-blue-700">
        <p className="text-xs font-bold text-yellow-300">CodeShape </p>
        <p className="text-xs text-blue-200">Software Solutions Pvt Ltd</p>
      </div>

      {/* Menu */}
      <div className="flex-1 py-2">
        {menuItems.map((item, index) => (
          <button
            key={index}
            onClick={() => navigate(item.path)}
            className={`w-full text-left px-3 py-2 text-sm border-b border-blue-800 flex items-center gap-2
              ${active === item.path ? "bg-blue-700" : "hover:bg-blue-800"}
            `}
          >
            <span className="w-2 h-2 bg-orange-400 inline-block"></span>
            {item.label}
          </button>
        ))}
      </div>

      {/* Exit */}
      <div className="p-3 border-t border-blue-700">
        <button
          onClick={() => navigate("/login")}
          className="text-sm text-red-400 hover:text-red-300"
        >
          🔴 EXIT
        </button>
      </div>

    </div>
  )
}

export default Sidebar
