import Sidebar from "../components/Sidebar"
import Topbar from "../components/Topbar"

const sidebarItems = [
  { label: "Student", path: "/student" },
  { label: "Fee", path: "/dashboard" },
  { label: "Transport", path: "/dashboard" },
  { label: "Library", path: "/dashboard" },
  { label: "SMS", path: "/dashboard" },
  { label: "Hostel", path: "/dashboard" },
  { label: "Store", path: "/dashboard" },
  { label: "Staff & Salary", path: "/dashboard" },
  { label: "Visitor", path: "/dashboard" },
  { label: "Health", path: "/dashboard" },
  { label: "Account", path: "/dashboard" },
  { label: "I-Card", path: "/dashboard" },
]

const topMenus = [
  "STUDENT MANAGEMENT",
  "FEE MANAGEMENT",
  "TRANSPORT MANAGEMENT",
  "LIBRARY MANAGEMENT",
  "HOSTEL MANAGEMENT",
  "STORE MANAGEMENT",
  "SALARY",
  "ACCOUNT",
  "HR",
  "I Card",
]

function Dashboard() {
  return (
    <div className="flex flex-col min-h-screen">

      <Topbar title="SCHOOL MANAGEMENT SYSTEM" subMenus={topMenus} />

      <div className="flex flex-1">

        <Sidebar menuItems={sidebarItems} active="/dashboard" />

        {/* Main Area */}
        <div className="flex-1 bg-blue-100 flex flex-col items-center justify-center">

          <img
            src="https://cdn-icons-png.flaticon.com/512/2082/2082037.png"
            alt="school"
            className="w-24 mb-4"
          />
          <h1 className="text-blue-900 font-bold text-2xl">CodeShape Software Solutions Pvt Ltd</h1>
          <p className="text-blue-700 text-sm mt-2">Management System</p>

          <p className="text-gray-500 text-xs mt-6">Select a menu from the left sidebar to get started</p>

        </div>

      </div>

    </div>
  )
}

export default Dashboard
