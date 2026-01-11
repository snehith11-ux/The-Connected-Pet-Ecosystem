export default function Home() {
  return (
    <main
      className="min-h-screen bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: "url('/pets-bg.jpg')" }}
    >
      <div className="bg-white/80 p-8 rounded-lg shadow-lg text-center max-w-xl">
        <h1 className="text-4xl font-bold mb-4 text-gray-900">🐾 The Connected Pet Ecosystem</h1>

        <p className="mb-6 text-amber-700">
          A digital community for pet parents to connect, share, and care.
        </p>

        <div className="space-x-4">
          <a
            href="/ask"
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Ask Community
          </a>

          <a
            href="/ai"
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            AI Pet Assistant
          </a>

          <a
            href="/services"
            className="bg-purple-600 text-white px-4 py-2 rounded"
          >
            Local Services
          </a>
        </div>
      </div>
    </main>
  );
}


