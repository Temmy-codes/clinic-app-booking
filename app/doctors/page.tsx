import Navbar from "@/components/Navbar";
import DoctorCard from "@/components/DoctorCard";
import { doctors } from "@/lib/data";

export default function DoctorsPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      <section className="px-12 py-16">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Our Doctors</h1>
        <p className="text-gray-500 mb-10">Book an appointment with any of our qualified doctors.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {doctors.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </div>
      </section>
    </main>
  );
}