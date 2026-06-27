
export default function Login() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="flex justify-center py-8 bg-white shadow-sm">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Cloud LMS</h1>
      </header>
      <main className="flex flex-1 justify-center items-center px-4">
        <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8 md:p-10 space-y-6">
          <h2 className="text-xl font-semibold text-gray-800 text-center">Sign in to your account</h2>
          <form className="space-y-5">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                placeholder="you@email.com"
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                placeholder="Your password"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2 px-4 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
            >
              Sign in
            </button>
          </form>
          <div className="text-center text-sm text-gray-600">
            Don't have an account?{' '}
            <a href="/register" className="text-blue-600 hover:underline">
              Register
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}