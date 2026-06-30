import { useNavigate } from "react-router-dom"
import Sidebar from "../components/Sidebar"
import studentImg from "../assets/images (2).jpg"
// import Topbar from "../components/Topbar"
// import Topbar from "../components/TopBar"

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



      <div className="flex flex-col md:flex-row flex-1">

        <Sidebar menuItems={sidebarItems} active="/student" />

        {/* Main Area */}
        <div className="flex-1 bg-blue-100 flex flex-col items-center justify-center">

          <img
            src={studentImg}
            alt="students"
            className="w-64 mb-4 rounded-lg object-cover shadow-sm"
          />
          <h1 className="text-blue-900 font-bold text-2xl">STUDENT MANAGEMENT</h1>
          <p className="text-gray-500 text-sm mt-2">Click on a menu item from the left to open a section</p>

        </div>

      </div>

    </div>
  )
}

export default StudentManagement
