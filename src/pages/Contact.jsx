function Contact() {
  return (
    <div className="pt-24 px-6 md:px-20 bg-gradient-to-br from-blue-50 to-white min-h-screen">

      {/* Heading */}
      <h1 className="text-3xl md:text-5xl font-bold text-center mb-12">
        Contact Us
      </h1>

      <div className="grid md:grid-cols-2 gap-12 items-start">

        {/* LEFT - Contact Info */}
        <div className="space-y-6">

          <div className="bg-white p-6 rounded-2xl shadow-md flex items-center gap-4 hover:shadow-xl transition">
            <span className="text-2xl">📍</span>
            <div>
              <h3 className="font-semibold">Address</h3>
              <p className="text-gray-500">#NH 42, Donkumanipalle,Thumisi Road, Santhipuram Andhra Pradesh 517423</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md flex items-center gap-4 hover:shadow-xl transition">
            <span className="text-2xl">📞</span>
            <div>
              <h3 className="font-semibold">Phone</h3>
              <p className="text-gray-500">+91 6302602340</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md flex items-center gap-4 hover:shadow-xl transition">
            <span className="text-2xl">📧</span>
            <div>
              <h3 className="font-semibold">Email</h3>
              <p className="text-gray-500">school@email.com</p>
            </div>
          </div>

        </div>

        {/* RIGHT - Form */}
        <form className="bg-white/80 backdrop-blur-md shadow-2xl rounded-3xl p-8 space-y-6 border">

          <div>
            <label className="block text-sm font-medium mb-1">Your Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Message</label>
            <textarea
              rows="4"
              placeholder="Write your message"
              className="w-full border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
            ></textarea>
          </div>

          <button className="w-full bg-gradient-to-r from-blue-600 to-blue-500 text-white py-3 rounded-xl font-semibold shadow-lg hover:scale-105 transition">
            Send Message
          </button>

        </form>

      </div>

      {/* MAP SECTION (Optional but Premium) */}
      <div className="mt-16">
        <iframe
          src="https://www.google.com/maps?q=12.8583996,78.3943057&hl=en&z=16&output=embed"
          className="w-full h-[300px] rounded-2xl shadow-md"
          loading="lazy"
        ></iframe>
      </div>

    </div>
  );
}

export default Contact;