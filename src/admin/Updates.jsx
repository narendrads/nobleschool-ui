import { useState, useEffect } from "react";

function Updates() {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [data, setData] = useState([]);
  const [editId, setEditId] = useState(null);

  const load = () => {
    fetch("http://localhost:8080/api/updates")
      .then(res => res.json())
      .then(setData);
  };

  useEffect(() => {
    load();
  }, []);

  // ADD / UPDATE
  const submit = async () => {
    if (!title || !desc) {
      alert("Fill all fields ❗");
      return;
    }

    if (editId) {
      await fetch(`http://localhost:8080/api/updates/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description: desc }),
      });
    } else {
      await fetch("http://localhost:8080/api/updates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description: desc }),
      });
    }

    setTitle("");
    setDesc("");
    setEditId(null);
    load();
  };

  // DELETE
  const remove = async (id) => {
    if (!window.confirm("Delete this update?")) return;

    await fetch(`http://localhost:8080/api/updates/${id}`, {
      method: "DELETE",
    });

    load();
  };

  // EDIT LOAD
  const edit = (u) => {
    setTitle(u.title);
    setDesc(u.description);
    setEditId(u.id);
  };

  // FORMAT TIME
  const formatDate = (date) => {
    return new Date(date).toLocaleString();
  };

  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold mb-8">Manage Updates</h1>

      {/* FORM */}
      <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-xl mb-8 space-y-4 border">

        <input
          placeholder="Update Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
        />

        <textarea
          placeholder="Update Description"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
        />

        <button
          onClick={submit}
          className={`px-6 py-2 rounded-lg text-white transition ${
            editId
              ? "bg-yellow-500 hover:bg-yellow-600"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {editId ? "Update" : "Add Update"}
        </button>

      </div>

      {/* LIST */}
      <div className="grid gap-5">

        {data.map((u) => (
          <div
            key={u.id}
            className="bg-white p-5 rounded-xl shadow-md hover:shadow-xl transition flex justify-between items-start border-l-4 border-blue-500"
          >

            <div>
              <h3 className="font-bold text-lg">{u.title}</h3>
              <p className="text-gray-600 mb-2">{u.description}</p>

              {/* TIMESTAMP */}
              <p className="text-xs text-gray-400">
                🕒 {formatDate(u.createdAt)}
              </p>
            </div>

            {/* ACTIONS */}
            <div className="flex gap-3">

              <button
                onClick={() => edit(u)}
                className="bg-yellow-400 text-white px-3 py-1 rounded hover:bg-yellow-500 text-sm"
              >
                Edit
              </button>

              <button
                onClick={() => remove(u.id)}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 text-sm"
              >
                Delete
              </button>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Updates;