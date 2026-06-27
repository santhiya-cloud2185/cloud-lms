export default function Courses() {
    return (
      <div className="p-6">
        <h1 className="text-3xl font-bold mb-6">Courses 📚</h1>
  
        <div className="grid md:grid-cols-3 gap-4">
          {/* Course Card */}
          <div className="bg-white p-4 rounded-xl shadow">
            <h2 className="font-bold">React Basics</h2>
            <p className="text-gray-600 text-sm">Beginner course</p>
          </div>
  
          <div className="bg-white p-4 rounded-xl shadow">
          <h1 className="text-3xl font-bold mb-6">
  COURSES PAGE TEST 🚨
</h1>
            <p className="text-gray-600 text-sm">Backend fundamentals</p>
          </div>
  
          <div className="bg-white p-4 rounded-xl shadow">
            <h2 className="font-bold">Cloud AWS</h2>
            <p className="text-gray-600 text-sm">Deployment basics</p>
          </div>
        </div>
      </div>
    );
  }