export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      
      {/* Header */}
      <header className="bg-pink-600 text-white p-6 shadow-lg">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">My Website</h1>

          <nav className="flex gap-6">
            <a href="#" className="hover:underline">Home</a>
            <a href="#" className="hover:underline">About</a>
            <a href="#" className="hover:underline">Contact</a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 bg-gray-100">

        {/* Hero Section */}
        <section className="bg-white py-20 px-6">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Welcome to My Website
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Learning Tailwind CSS with a simple homepage
            </p>

            <button className="bg-pink-400 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
              Get Started
            </button>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 px-6">
          <div className="max-w-6xl mx-auto">

            <h3 className="text-3xl font-bold text-center text-gray-800 mb-12">
              Features
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

              {/* Card 1 */}
              <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition">
                <h4 className="text-xl font-bold text-gray-800 mb-2">
                  Easy to Use
                </h4>
                <p className="text-gray-600">
                  Simple and intuitive interface for everyone.
                </p>
              </div>

              {/* Card 2 */}
              <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition">
                <h4 className="text-xl font-bold text-gray-800 mb-2">
                  Fast Performance
                </h4>
                <p className="text-gray-600">
                  Optimized for speed and efficiency.
                </p>
              </div>

              {/* Card 3 */}
              <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition">
                <h4 className="text-xl font-bold text-gray-800 mb-2">
                  Responsive Design
                </h4>
                <p className="text-gray-600">
                  Works perfectly on all devices.
                </p>
              </div>

            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <p className="mb-4">© 2026 My Website. All rights reserved.</p>

          <div className="flex justify-center gap-6">
            <a href="#" className="hover:text-gray-300">Privacy</a>
            <a href="#" className="hover:text-gray-300">Terms</a>
            <a href="#" className="hover:text-gray-300">Contact</a>
          </div>
        </div>
      </footer>

    </div>
  );
}