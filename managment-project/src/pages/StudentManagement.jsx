import { useNavigate } from "react-router-dom"
import Sidebar from "../components/Sidebar"
import Topbar from "../components/Topbar"

const sidebarItems = [
  { label: "Enquiry", path: "/student/enquiry" },
  { label: "Registration", path: "/student" },
  { label: "Student Admission", path: "/student" },
  { label: "Student Report", path: "/student" },
  { label: "TC", path: "/student" },
  { label: "Complain", path: "/student" },
  { label: "Fee Format", path: "/student" },
  { label: "Fee Dues", path: "/student" },
  { label: "Student Ledger", path: "/student" },
]

const topMenus = ["Master", "Student", "Reports", "Other Reports", "Certificate", "Notice", "Complain", "User", "Exit"]

function StudentManagement() {
  return (
    <div className="flex flex-col min-h-screen">

      <Topbar title="STUDENT MANAGEMENT" subMenus={topMenus} />

      <div className="flex flex-1">

        <Sidebar menuItems={sidebarItems} active="/student" />

        {/* Main Area */}
        <div className="flex-1 bg-blue-100 flex flex-col items-center justify-center">

          <img
            src="https://cdn-icons-png.flaticon.com/512/1534/1534938.png"
            alt="students"
            className="w-28 mb-4"
          />
          <h1 className="text-blue-900 font-bold text-2xl">STUDENT MANAGEMENT</h1>
          <p className="text-gray-500 text-sm mt-2">Click on a menu item from the left to open a section</p>

        </div>

      </div>

    </div>
  )
}

export default StudentManagement
