import { useState } from "react"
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

function EnquiryForm() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    session: "2026-27",
    date: "",
    enquiredBy: "",
    name: "",
    className: "",
    fatherName: "",
    motherName: "",
    mobile: "",
    address: "",
    occupation: "",
    introducedBy: "",
    representative: "",
    remark: "",
  })

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  function handleSave() {
    alert("Record Saved Successfully!")
  }

  function handleExit() {
    navigate("/student")
  }

  return (
    <div className="flex flex-col min-h-screen">

      <Topbar title="STUDENT MANAGEMENT" subMenus={topMenus} />

      <div className="flex flex-1">

        <Sidebar menuItems={sidebarItems} active="/student/enquiry" />

        {/* Form Area */}
        <div className="flex-1 bg-gray-100 p-6 overflow-y-auto">

          <div className="bg-white border border-gray-400 max-w-xl mx-auto p-6">

            <h2 className="text-blue-800 font-bold text-base border-b border-gray-300 pb-2 mb-4">
              Enquiry Form
            </h2>

            {/* Session & Date */}
            <div className="flex gap-4 mb-3">
              <div className="flex-1">
                <label className="block text-xs mb-1">Session</label>
                <select
                  name="session"
                  value={formData.session}
                  onChange={handleChange}
                  className="border border-gray-400 w-full px-2 py-1 text-sm"
                >
                  <option>2024-25</option>
                  <option>2025-26</option>
                  <option>2026-27</option>
                </select>
              </div>
              <div className="flex-1">
                <label className="block text-xs mb-1">Date</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="border border-gray-400 w-full px-2 py-1 text-sm"
                />
              </div>
            </div>

            {/* Enquired By */}
            <div className="mb-3">
              <label className="block text-xs mb-1 text-red-600 font-medium">Enquired By *</label>
              <input
                type="text"
                name="enquiredBy"
                value={formData.enquiredBy}
                onChange={handleChange}
                className="border border-gray-400 w-full px-2 py-1 text-sm"
              />
            </div>

            {/* Name */}
            <div className="mb-3">
              <label className="block text-xs mb-1 text-red-600 font-medium">Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="border border-gray-400 w-full px-2 py-1 text-sm"
              />
            </div>

            {/* Class */}
            <div className="mb-3">
              <label className="block text-xs mb-1">Class</label>
              <select
                name="className"
                value={formData.className}
                onChange={handleChange}
                className="border border-gray-400 w-full px-2 py-1 text-sm"
              >
                <option value="">-- Select Class --</option>
                <option>Nursery</option>
                <option>LKG</option>
                <option>UKG</option>
                <option>Class 1</option>
                <option>Class 2</option>
                <option>Class 3</option>
                <option>Class 4</option>
                <option>Class 5</option>
                <option>Class 6</option>
                <option>Class 7</option>
                <option>Class 8</option>
                <option>Class 9</option>
                <option>Class 10</option>
                <option>Class 11</option>
                <option>Class 12</option>
              </select>
            </div>

            {/* Father Name */}
            <div className="mb-3">
              <label className="block text-xs mb-1">Father Name</label>
              <input
                type="text"
                name="fatherName"
                value={formData.fatherName}
                onChange={handleChange}
                className="border border-gray-400 w-full px-2 py-1 text-sm"
              />
            </div>

            {/* Mother Name */}
            <div className="mb-3">
              <label className="block text-xs mb-1">Mother Name</label>
              <input
                type="text"
                name="motherName"
                value={formData.motherName}
                onChange={handleChange}
                className="border border-gray-400 w-full px-2 py-1 text-sm"
              />
            </div>

            {/* Mobile */}
            <div className="mb-3">
              <label className="block text-xs mb-1 text-red-600 font-medium">Mobile Number *</label>
              <input
                type="text"
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                className="border border-gray-400 w-full px-2 py-1 text-sm"
              />
            </div>

            {/* Address */}
            <div className="mb-3">
              <label className="block text-xs mb-1">Address</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                className="border border-gray-400 w-full px-2 py-1 text-sm"
              />
            </div>

            {/* Occupation */}
            <div className="mb-3">
              <label className="block text-xs mb-1">Occupation</label>
              <input
                type="text"
                name="occupation"
                value={formData.occupation}
                onChange={handleChange}
                className="border border-gray-400 w-full px-2 py-1 text-sm"
              />
            </div>

            {/* Introduced By */}
            <div className="mb-3">
              <label className="block text-xs mb-1">Introduced By</label>
              <input
                type="text"
                name="introducedBy"
                value={formData.introducedBy}
                onChange={handleChange}
                className="border border-gray-400 w-full px-2 py-1 text-sm"
              />
            </div>

            {/* Representative */}
            <div className="mb-3">
              <label className="block text-xs mb-1">Representative</label>
              <select
                name="representative"
                value={formData.representative}
                onChange={handleChange}
                className="border border-gray-400 w-full px-2 py-1 text-sm"
              >
                <option value="">-- Select --</option>
                <option>Staff A</option>
                <option>Staff B</option>
                <option>Agent</option>
              </select>
            </div>

            {/* Remark */}
            <div className="mb-5">
              <label className="block text-xs mb-1">Remark</label>
              <input
                type="text"
                name="remark"
                value={formData.remark}
                onChange={handleChange}
                className="border border-gray-400 w-full px-2 py-1 text-sm"
              />
            </div>

            {/* Buttons */}
            <div className="flex gap-4 justify-center border-t border-gray-200 pt-4">
              <button
                onClick={handleSave}
                className="bg-green-600 text-white px-8 py-2 text-sm hover:bg-green-700"
              >
                Save
              </button>
              <button
                onClick={handleExit}
                className="bg-red-100 text-red-700 border border-red-400 px-8 py-2 text-sm hover:bg-red-200"
              >
                Exit
              </button>
            </div>

          </div>

        </div>

      </div>

    </div>
  )
}

export default EnquiryForm
