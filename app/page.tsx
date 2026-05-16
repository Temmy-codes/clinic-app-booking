import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      <section className="flex flex-col items-center justify-center text-center px-6 py-24">
        <h1 className="text-3xl md:text-5xl font-bold text-gray-800 mb-6">
          Book Your Clinic Appointment <span className="text-blue-600">Online</span>
        </h1>
        <p className="text-gray-500 text-lg max-w-xl mb-10">
          Skip the queues. Book appointments with top doctors in Lagos from the comfort of your home.
        </p>
        <div className="flex gap-4">
          <Link href="/doctors"
            className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg hover:bg-blue-700">
            View Doctors
          </Link>
          <Link href="/booking"
            className="border border-blue-600 text-blue-600 px-8 py-4 rounded-lg text-lg hover:bg-blue-50">
            Book Now
          </Link>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 px-12 pb-24">
        <div className="bg-white rounded-xl shadow-lg p-6 text-center border border-gray-200 ">
          <span className="text-4xl">🏥</span>
          <h3 className="text-xl font-bold mt-4 mb-2 text-gray-900">Top Doctors</h3>
          <p className="text-gray-700">Access qualified and experienced doctors across specialties.</p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6 text-center border border-gray-200">
          <span className="text-4xl">📅</span>
          <h3 className="text-xl font-bold mt-4 mb-2 text-gray-900">Easy Booking</h3>
          <p className="text-gray-700">Book your appointment in less than 2 minutes, anytime.</p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6 text-center border border-gray-200">
          <span className="text-4xl">✅</span>
          <h3 className="text-xl font-bold mt-4 mb-2 text-gray-900">Instant Confirmation</h3>
          <p className="text-gray-700">Get instant confirmation of your appointment booking.</p>
        </div>
      </section>
    </main>
  );
}