import { useEffect, useState } from "react";

function Applications() {
  const [data, setData] = useState([]);
  const [openId, setOpenId] = useState(null);

  const [classFilter, setClassFilter] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState(""); // ✅ NEW

  const classes = [
    "LKG", "UKG",
    "Grade 1", "Grade 2", "Grade 3", "Grade 4", "Grade 5",
    "Grade 6", "Grade 7", "Grade 8", "Grade 9", "Grade 10"
  ];

  const statuses = ["PENDING", "APPROVED", "REJECTED"]; // ✅ NEW

  // 🔥 Fetch data
  const fetchApplications = async () => {
    try {
      let params = new URLSearchParams();

      if (classFilter) params.append("classApplied", classFilter);
      if (dateFilter) params.append("appliedDate", dateFilter);
      if (statusFilter) params.append("status", statusFilter); // ✅ NEW

      const url = `http://localhost:8080/api/applications/filter?${params.toString()}`;

      const res = await fetch(url);
      const result = await res.json();
      setData(result);

    } catch (err) {
      console.error(err);
      alert("Failed to fetch data ❌");
    }
  };

  useEffect(() => {
    fetchApplications();
  }, [classFilter, dateFilter, statusFilter]); // ✅ UPDATED

  // 🔥 UPDATE STATUS API
  const updateStatus = async (id, status) => {
    try {
      await fetch(`http://localhost:8080/api/applications/${id}/status?status=${status}`, {
        method: "PUT"
      });

      fetchApplications(); // refresh
    } catch (err) {
      console.error(err);
      alert("Failed to update status ❌");
    }
  };

  // 🎨 STATUS COLOR
  const getStatusColor = (status) => {
    if (status === "APPROVED") return "bg-green-100 text-green-700";
    if (status === "REJECTED") return "bg-red-100 text-red-700";
    return "bg-yellow-100 text-yellow-700";
  };

  // EXPORT CSV
  const exportToCSV = () => {
    const headers = ["Name", "Date", "Class", "Parent", "Phone", "Status"];

    const rows = data.map(item => [
      item.studentName,
      item.appliedDate,
      item.classApplied,
      item.parentName,
      item.phone,
      item.status
    ]);

    let csvContent =
      "data:text/csv;charset=utf-8," +
      [headers, ...rows].map(e => e.join(",")).join("\n");

    const link = document.createElement("a");
    link.href = encodeURI(csvContent);
    link.download = "applications.csv";
    link.click();
  };

  return (
    <div>

      {/* HEADER */}
      <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
        <h1 className="text-2xl font-bold">Applications</h1>

        <div className="flex gap-3 flex-wrap">

          {/* CLASS */}
          <select
            value={classFilter}
            onChange={(e) => setClassFilter(e.target.value)}
            className="border p-2 rounded-lg"
          >
            <option value="">All Classes</option>
            {classes.map((cls) => (
              <option key={cls} value={cls}>{cls}</option>
            ))}
          </select>

          {/* DATE */}
          <input
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="border p-2 rounded-lg"
          />

          {/* ✅ STATUS FILTER */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border p-2 rounded-lg"
          >
            <option value="">All Status</option>
            {statuses.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>

          {/* EXPORT */}
          <button
            onClick={exportToCSV}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
          >
            Export
          </button>

        </div>
      </div>

      {/* LIST */}
      <div className="grid gap-6">

        {data.length === 0 && (
          <div className="text-center p-10 text-gray-500">
            No applications found 🚫
          </div>
        )}

        {data.map((item) => (
          <div
            key={item.id}
            className="bg-white shadow-lg rounded-2xl border p-6"
          >

            {/* TOP */}
            <div
              className="flex justify-between items-center cursor-pointer"
              onClick={() => setOpenId(openId === item.id ? null : item.id)}
            >
              <div className="flex items-center gap-4">

                <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                  {item.studentName?.charAt(0)}
                </div>

                <div>
                  <h2 className="font-semibold text-lg">
                    {item.studentName}
                  </h2>
                  <p className="text-gray-500 text-sm">
                    {item.classApplied}
                  </p>
                </div>
              </div>

              {/* STATUS BADGE */}
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(item.status)}`}>
                {item.status}
              </span>
            </div>

            {/* DETAILS */}
            {openId === item.id && (
              <div className="mt-6 grid md:grid-cols-2 gap-4 text-sm text-gray-700">

                <div><b>Applied Date:</b> {item.appliedDate}</div>
                <div><b>DOB:</b> {item.dob}</div>
                <div><b>Parent:</b> {item.parentName}</div>
                <div><b>Phone:</b> {item.phone}</div>

                <div className="md:col-span-2">
                  <b>Address:</b> {item.address}
                </div>

                {/* ✅ STATUS UPDATE */}
                <div className="md:col-span-2 mt-4">
                  <label className="mr-2 font-semibold">Update Status:</label>
                  <select
                    value={item.status}
                    onChange={(e) => updateStatus(item.id, e.target.value)}
                    className="border p-2 rounded-lg"
                  >
                    {statuses.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

              </div>
            )}

          </div>
        ))}

      </div>
    </div>
  );
}

export default Applications;