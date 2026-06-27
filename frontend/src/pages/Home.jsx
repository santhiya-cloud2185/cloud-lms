export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-white to-pink-100">
      <div className="bg-white bg-opacity-80 p-10 rounded-3xl shadow-xl flex flex-col items-center">
        <span className="text-5xl mb-4 animate-bounce">🏠</span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-blue-700 mb-2">Welcome Home!</h1>
        <p className="text-lg text-gray-600 mb-4 text-center max-w-md">
          This is your beautifully redesigned Cloud LMS landing page. 
          Start exploring courses, track your progress, and achieve new heights!
        </p>
        <div className="flex space-x-4">
          <a
            href="/dashboard"
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg shadow transition-all duration-200"
          >
            Go to Dashboard
          </a>
          <a
            href="/courses"
            className="bg-pink-400 hover:bg-pink-500 text-white font-semibold py-2 px-6 rounded-lg shadow transition-all duration-200"
          >
            Browse Courses
          </a>
        </div>
      </div>
    </div>
  );
}