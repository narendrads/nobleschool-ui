function About() {
  return (
    <div className="pt-24 px-6 md:px-20">

      {/* Heading */}
      <h1 className="text-3xl md:text-5xl font-bold text-center mb-10">
        About Our School
      </h1>

      {/* Content Section */}
      <div className="grid md:grid-cols-2 gap-10 items-center">

        {/* Image */}
        <img
          src="https://images.unsplash.com/photo-1577896851231-70ef18881754"
          className="rounded-2xl shadow-lg"
        />

        {/* Text */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">
            Excellence in Education
          </h2>
          <p className="text-gray-600 leading-relaxed">
            NOBLE EM School is committed to providing high-quality
            education with modern teaching techniques. We focus on building
            strong academic foundations and life skills.
          </p>

          <ul className="mt-6 space-y-2 text-gray-700">
            <li>✔ Experienced Faculty</li>
            <li>✔ Modern Infrastructure</li>
            <li>✔ Student-Centered Learning</li>
          </ul>
        </div>
      </div>

    </div>
  );
}

export default About;