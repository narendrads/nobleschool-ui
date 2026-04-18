import { useEffect, useState } from "react";

function Gallery() {
  const [images, setImages] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeTab, setActiveTab] = useState("all");

  const videos = [
    "https://www.youtube.com/embed/TX9qSaGXFyg",
    "https://www.youtube.com/embed/ysz5S6PUM-U",
  ];

  // ✅ Fetch from backend
  useEffect(() => {
    fetch("http://localhost:8080/api/gallery")
      .then((res) => res.json())
      .then((data) => setImages(data))
      .catch((err) => console.error(err));
  }, []);

  // ✅ Filter logic
  const filteredImages =
    activeTab === "all"
      ? images
      : images.filter((img) => img.category === activeTab);

  return (
    <div className="pt-24 px-6 md:px-20 bg-gradient-to-br from-blue-50 to-white min-h-screen">

      {/* Heading */}
      <h1 className="text-3xl md:text-5xl font-bold text-center mb-8">
        School Gallery
      </h1>

      {/* Tabs */}
      <div className="flex justify-center gap-4 mb-10 flex-wrap">
        {["all", "events", "campus", "students"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2 rounded-full capitalize font-medium transition ${
              activeTab === tab
                ? "bg-blue-600 text-white shadow"
                : "bg-white text-gray-700 border hover:bg-blue-100"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* IMAGE GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filteredImages.map((img, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-2xl shadow-lg cursor-pointer group"
            onClick={() => setSelectedImage(img.imageUrl)}
          >
            <img
              src={img.imageUrl}
              alt="gallery"
              className="w-full h-64 object-cover group-hover:scale-110 transition duration-300"
            />
          </div>
        ))}
      </div>

      {/* LIGHTBOX */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
          onClick={() => setSelectedImage(null)}
        >
          <img
            src={selectedImage}
            className="max-w-[90%] max-h-[90%] rounded-xl shadow-xl"
          />
        </div>
      )}

      {/* VIDEO SECTION */}
      <div className="mt-20">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
          🎥 School Videos
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {videos.map((video, i) => (
            <div key={i} className="rounded-2xl overflow-hidden shadow-lg">
              <iframe
                src={video}
                title="School Video"
                className="w-full h-64"
                allowFullScreen
              ></iframe>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

export default Gallery;