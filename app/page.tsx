'use client'
import { motion } from 'framer-motion'

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F5F7FA]">
      <nav className="flex justify-between items-center px-8 py-4 bg-white shadow-sm">
        <h1 className="text-xl font-bold text-blue-600">TravelEase</h1>
        <div className="space-x-6 text-gray-600">
          <a>Destinasi</a>
          <a>Paket</a>
          <a>Promo</a>
          <a>Login</a>
        </div>
      </nav>

      <section className="px-8 py-20 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-4"
        >
          Booking Travel & Tour Lebih Mudah
        </motion.h1>
        <p className="text-gray-500 mb-8">
          Cepat, aman, dan terpercaya seperti Traveloka
        </p>

        <div className="bg-white p-6 rounded-xl shadow grid md:grid-cols-4 gap-4">
          <input className="border p-3 rounded" placeholder="Dari" />
          <input className="border p-3 rounded" placeholder="Tujuan" />
          <input type="date" className="border p-3 rounded" />
          <button className="bg-blue-600 text-white rounded hover:bg-blue-700 transition">
            Cari
          </button>
        </div>
      </section>

      <section className="px-8 pb-20">
        <h2 className="text-2xl font-semibold mb-6">Paket Populer</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {['Bali', 'Lombok', 'Jogja'].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-xl shadow overflow-hidden"
            >
              <div className="h-40 bg-blue-100"></div>
              <div className="p-4">
                <h3 className="font-semibold">{item} Tour</h3>
                <p className="text-sm text-gray-500">Mulai Rp1.500.000</p>
                <button className="mt-4 w-full bg-green-500 text-white py-2 rounded">
                  Booking
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  )
}