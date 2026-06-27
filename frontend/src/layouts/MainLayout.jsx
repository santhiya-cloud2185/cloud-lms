import { Outlet } from "react-router-dom";

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">

      <header className="bg-white shadow-sm px-4 md:px-8 py-4 flex items-center justify-between">
        <div className="text-2xl font-bold text-blue-700">Cloud LMS</div>
        <span className="text-gray-600 text-sm font-medium">Profile</span>
      </header>

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 md:px-8 py-8">
        <Outlet />
      </main>

    </div>
  );
}