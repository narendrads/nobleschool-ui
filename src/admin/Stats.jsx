function Stats() {
  const stats = [
    { title: "Applications", value: 120 },
    { title: "Gallery Images", value: 80 },
    { title: "Updates", value: 15 },
    { title: "Students", value: "1000+" },
  ];

  return (
    <div>
      <h2 className="text-xl font-semibold mb-6">Overview</h2>

      <div className="grid md:grid-cols-4 gap-6">
        {stats.map((item, i) => (
          <div
            key={i}
            className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition"
          >
            <p className="text-gray-500">{item.title}</p>
            <h3 className="text-3xl font-bold mt-2">{item.value}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Stats;