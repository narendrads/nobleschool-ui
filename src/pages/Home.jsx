import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import banner1 from "../assets/banner1.png";
import banner3 from "../assets/banner3.png";
function Home() {
  const navigate = useNavigate();

  const [updates, setUpdates] = useState([]);

  // 🔥 Slider states
  const [currentIndex, setCurrentIndex] = useState(0);

  const images = [
    banner1,
    banner3,
    "https://images.unsplash.com/photo-1596495578065-6e0763fa1178",
  ];

  // Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  // Fetch updates
  useEffect(() => {
    fetch("http://localhost:8080/api/updates")
      .then(res => res.json())
      .then(setUpdates)
      .catch(() => console.log("Failed to load updates"));
  }, []);

  return (
    <div className="pt-23 ">

      {/* HERO */}
      <section className="relative h-[90vh] flex items-center justify-center text-center text-white overflow-hidden">

        {/* Images */}
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt="school"
            className={`absolute w-full h-full object-cover transition-opacity duration-1000 ${
              index === currentIndex ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

        {/* Overlay */}
        <div className="absolute w-full h-full bg-black/50"></div>

        {/* Content */}
        <div className="relative z-10 px-4 animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            NOBLE EM School
          </h1>

          <p className="text-lg md:text-xl mb-6">
            Empowering Students for a Better Tomorrow
          </p>

          <button
            onClick={() => navigate("/admissions")}
            className="bg-blue-600 px-8 py-3 rounded-full font-semibold shadow-lg hover:bg-blue-700 hover:scale-105 transition"
          >
            Apply Now
          </button>
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-20 px-6 md:px-20 bg-white">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          <div className="animate-slide-up">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              About Our School
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              We provide high-quality education with modern teaching techniques,
              ensuring holistic development of every student. Our focus is on
              academic excellence, creativity, and discipline.
            </p>

            <div className="flex gap-6">
              <div>
                <h3 className="text-2xl font-bold text-blue-600">15+</h3>
                <p className="text-gray-500">Years Experience</p>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-blue-600">50+</h3>
                <p className="text-gray-500">Expert Teachers</p>
              </div>
            </div>
          </div>

          <img
            src="https://images.unsplash.com/photo-1577896851231-70ef18881754"
            className="rounded-2xl shadow-xl animate-fade-in"
            alt="about"
          />

        </div>
      </section>

      {/* 🔥 DYNAMIC UPDATES */}
      <section className="py-20 px-6 bg-gradient-to-r from-blue-50 to-blue-100">

        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 animate-fade-in">
          📢 Latest Updates
        </h2>

        <div className="max-w-4xl mx-auto grid gap-6">

          {updates.length === 0 && (
            <div className="text-center text-gray-500">
              No updates available
            </div>
          )}

          {updates.slice(0, 5).map((item, i) => (
            <div
              key={item.id}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-2xl transition transform hover:-translate-y-2 duration-300 flex justify-between items-center animate-slide-up"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div>
                <h3 className="font-semibold text-lg">{item.title}</h3>
                <p className="text-gray-500">{item.description}</p>
              </div>

              <span className="text-blue-600 font-bold text-xl">→</span>
            </div>
          ))}

        </div>
      </section>

      {/* CTA */}
      <section className="py-16 text-center bg-white">
        <h2 className="text-2xl md:text-3xl font-semibold mb-4">
          Join Our School Today!
        </h2>

        <button
          onClick={() => navigate("/admissions")}
          className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 hover:scale-105 transition"
        >
          Apply for Admission
        </button>
      </section>

    </div>
  );
}

export default Home;