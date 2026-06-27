export default function Dashboard() {
    return (
      <div className="p-6 space-y-6">
        <section className="mb-8">
  <h2 className="text-2xl font-semibold">Welcome </h2>
</section>
        <h1 className="text-3xl font-bold">Dashboard 📊</h1>
  
        {/* Stats Row */}
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-blue-100 p-5 rounded-xl">
            <p className="text-sm">Enrolled Courses</p>
            <h2 className="text-2xl font-bold">5</h2>
          </div>
  
          <div className="bg-green-100 p-5 rounded-xl">
            <p className="text-sm">Progress</p>
            <h2 className="text-2xl font-bold">62%</h2>
          </div>
  
          <div className="bg-yellow-100 p-5 rounded-xl">
            <p className="text-sm">Certificates</p>
            <h2 className="text-2xl font-bold">2</h2>
          </div>
        </div>
  
        {/* Continue Learning */}
        <div className="bg-white p-5 rounded-xl shadow">
          <h2 className="font-semibold mb-2">Continue Learning</h2>
          <p className="text-gray-600">React Basics - Lesson 3</p>
        </div>
      </div>
    );
  }