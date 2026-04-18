import { useEffect, useState } from "react";

function GalleryUpload() {
  const [file, setFile] = useState(null);
  const [category, setCategory] = useState("events");
  const [images, setImages] = useState([]);

  // Fetch images
  const fetchImages = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/gallery");
      const data = await res.json();
      setImages(data);
    } catch (err) {
      console.error(err);
      alert("Failed to load images ❌");
    }
  };

  useEffect(() => {
    fetchImages();
  }, []);

  // Upload
  const upload = async () => {
    if (!file) {
      alert("Select file first ❗");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("category", category);

    try {
      const res = await fetch("http://localhost:8080/api/gallery/upload", {
        method: "POST",
        body: formData,
      });

      await res.json();

      alert("Uploaded successfully ✅");
      setFile(null);
      fetchImages(); // refresh

    } catch (err) {
      console.error(err);
      alert("Upload failed ❌");
    }
  };

  // Delete
  const deleteImage = async (id) => {
    if (!window.confirm("Are you sure you want to delete?")) return;

    try {
      await fetch(`http://localhost:8080/api/gallery/${id}`, {
        method: "DELETE",
      });

      alert("Deleted successfully 🗑️");
      fetchImages();

    } catch (err) {
      console.error(err);
      alert("Delete failed ❌");
    }
  };

  return (
    <div className="p-6">

      <h1 className="text-2xl font-bold mb-6">Gallery Admin</h1>

      {/* UPLOAD BOX */}
      <div className="bg-white p-6 rounded shadow space-y-4 mb-10">

        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="p-2 border rounded"
        >
          <option value="events">Events</option>
          <option value="campus">Campus</option>
          <option value="students">Students</option>
        </select>

        <button
          onClick={upload}
          className="bg-blue-600 text-white px-6 py-2 rounded"
        >
          Upload
        </button>

      </div>

      {/* IMAGE GRID */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

        {images.map((img) => (
          <div key={img.id} className="relative group">

            <img
              src={img.imageUrl}
              alt="gallery"
              className="w-full h-40 object-cover rounded-lg shadow"
            />

            {/* CATEGORY */}
            <div className="text-center text-sm mt-2">
              {img.category}
            </div>

            {/* DELETE BUTTON */}
            <button
              onClick={() => deleteImage(img.id)}
              className="absolute top-2 right-2 bg-red-600 text-white px-2 py-1 text-xs rounded opacity-0 group-hover:opacity-100 transition"
            >
              Delete
            </button>

          </div>
        ))}

      </div>

    </div>
  );
}

export default GalleryUpload;