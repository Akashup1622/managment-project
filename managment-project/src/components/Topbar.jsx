function Topbar({ title, subMenus }) {
  return (
    <div>

      {/* Top Blue Bar */}
      <div className="bg-blue-800 text-white px-4 py-1 flex justify-between text-xs">
        <span>{title}</span>
      </div>

      {/* Sub Menu */}
      {subMenus && subMenus.length > 0 && (
        <div className="bg-gray-200 border-b border-gray-400 flex gap-1 px-2 py-1 flex-wrap">
          {subMenus.map((menu, index) => (
            <button
              key={index}
              className="px-3 py-0.5 text-xs bg-gray-100 border border-gray-400 hover:bg-gray-300"
            >
              {menu}
            </button>
          ))}
        </div>
      )}

    </div>
  )
}

export default Topbar
