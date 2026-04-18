import { useState } from "react";

function Admissions() {

  const [formData, setFormData] = useState({
    studentName: "",
    dob: "",
    classApplied: "",
    parentName: "",
    phone: "",
    address: "",
  });

  const [loading, setLoading] = useState(false);

  // ✅ Class List
  const classes = [
    "LKG", "UKG",
    "Grade 1", "Grade 2", "Grade 3", "Grade 4", "Grade 5",
    "Grade 6", "Grade 7", "Grade 8", "Grade 9", "Grade 10"
  ];

  // Handle input
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.studentName ||
      !formData.dob ||
      !formData.classApplied ||
      !formData.parentName ||
      !formData.phone ||
      !formData.address
    ) {
      alert("Please fill all fields ❗");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("http://localhost:8080/api/applications", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        alert("Application submitted successfully ✅");

        // Reset form
        setFormData({
          studentName: "",
          dob: "",
          classApplied: "",
          parentName: "",
          phone: "",
          address: "",
        });

      } else {
        alert("Failed to submit ❌");
      }

    } catch (err) {
      console.error(err);
      alert("Server error ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-24 px-6 md:px-20 bg-gradient-to-br from-blue-50 to-white min-h-screen">

      {/* Heading */}
      <h1 className="text-3xl md:text-5xl font-bold text-center mb-12">
        Admission Form
      </h1>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="max-w-4xl mx-auto bg-white/80 backdrop-blur-md shadow-2xl rounded-3xl p-8 md:p-12 space-y-8 border"
      >

        {/* Student Info */}
        <div>
          <h2 className="text-xl font-semibold mb-4 text-blue-600">
            Student Details
          </h2>

          <div className="grid md:grid-cols-2 gap-6">

            {/* Student Name */}
            <div>
              <label className="block mb-1 text-sm font-medium">
                Student Name
              </label>
              <input
                name="studentName"
                value={formData.studentName}
                onChange={handleChange}
                type="text"
                placeholder="Enter student name"
                className="w-full border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            {/* DOB */}
            <div>
              <label className="block mb-1 text-sm font-medium">
                Date of Birth
              </label>
              <input
                name="dob"
                value={formData.dob}
                onChange={handleChange}
                type="date"
                className="w-full border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            {/* ✅ Class Dropdown */}
            <div>
              <label className="block mb-1 text-sm font-medium">
                Class Applying For
              </label>
              <select
                name="classApplied"
                value={formData.classApplied}
                onChange={handleChange}
                className="w-full border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
              >
                <option value="">Select Class</option>
                {classes.map((cls) => (
                  <option key={cls} value={cls}>
                    {cls}
                  </option>
                ))}
              </select>
            </div>

          </div>
        </div>

        {/* Parent Info */}
        <div>
          <h2 className="text-xl font-semibold mb-4 text-blue-600">
            Parent Details
          </h2>

          <div className="grid md:grid-cols-2 gap-6">

            {/* Parent Name */}
            <div>
              <label className="block mb-1 text-sm font-medium">
                Parent Name
              </label>
              <input
                name="parentName"
                value={formData.parentName}
                onChange={handleChange}
                type="text"
                placeholder="Enter parent name"
                className="w-full border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block mb-1 text-sm font-medium">
                Phone Number
              </label>
              <input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                type="tel"
                placeholder="Enter phone number"
                className="w-full border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

          </div>
        </div>

        {/* Address */}
        <div>
          <label className="block mb-1 text-sm font-medium">
            Address
          </label>
          <textarea
            name="address"
            value={formData.address}
            onChange={handleChange}
            rows="3"
            placeholder="Enter full address"
            className="w-full border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
          ></textarea>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-blue-600 to-blue-500 text-white py-3 rounded-xl text-lg font-semibold shadow-lg hover:scale-105 hover:shadow-xl transition disabled:opacity-50"
        >
          {loading ? "Submitting..." : "Submit Application"}
        </button>

      </form>
    </div>
  );
}

export default Admissions;