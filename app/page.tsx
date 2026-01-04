export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-800">

      {/* HERO */}
      <section className="bg-gradient-to-br from-primary-purple to-primary-blue text-white">
        <div className="max-w-5xl mx-auto px-6 py-20 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Geeta Santha
          </h1>

          <p className="text-lg md:text-xl opacity-90 mb-8">
            Listen • Read • Experience Bhagavad Gita Shlokas
          </p>

          <a
            href="/apk/geeta_santha.apk"
            download
            className="inline-block bg-white text-primary-purple font-semibold px-8 py-4 rounded-full shadow-lg hover:scale-105 transition"
          >
            📥 Download APK
          </a>

          <p className="mt-4 text-sm opacity-80">
            Android only • No Play Store required
          </p>
        </div>
      </section>

      {/* FEATURES */}
      <section className="max-w-5xl mx-auto px-6 py-16 text-center">
        <h2 className="text-3xl font-semibold mb-6">
          Why Geeta Santha?
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          <Feature title="🎧 Offline Audio" />
          <Feature title="📜 Sanskrit Shlokas" />
          <Feature title="⚡ Fast & Lightweight" />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-6 text-sm text-gray-500">
        © {new Date().getFullYear()} Geeta Santha • Built by Akshay Gade
      </footer>

    </main>
  );
}

function Feature({ title }: { title: string }) {
  return (
    <div className="p-6 border rounded-xl shadow-sm hover:shadow-md transition">
      <p className="text-lg font-medium">{title}</p>
    </div>
  );
}
