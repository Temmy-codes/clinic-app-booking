"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import { doctors, timeSlots } from "@/lib/data";
import { supabase } from "@/lib/supabase";

export default function BookingPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    patientName: "",
    patientEmail: "",
    patientPhone: "",
    doctorId: "",
    doctorName: "",
    date: "",
    time: "",
    reason: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (name === "doctorId") {
      const selected = doctors.find((d) => d.id === value);
      setForm({ ...form, doctorId: value, doctorName: selected?.name || "" });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.from("appointments").insert([{
      patient_name: form.patientName,
      patient_email: form.patientEmail,
      patient_phone: form.patientPhone,
      doctor_id: form.doctorId,
      doctor_name: form.doctorName,
      date: form.date,
      time: form.time,
      reason: form.reason,
      status: "pending",
    }]);
    setLoading(false);
    if (!error) {
      router.push(`/confirmation?name=${form.patientName}&doctor=${form.doctorName}&date=${form.date}&time=${form.time}`);
    } else {
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      <section className="max-w-2xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Book Appointment</h1>
        <p className="text-gray-500 mb-10">Fill in your details to book an appointment.</p>
        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow p-8 flex flex-col gap-4">
  <input name="patientName" placeholder="Full Name" required
    className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-500 text-gray-900 placeholder-gray-500"
    onChange={handleChange} />
  <input name="patientEmail" type="email" placeholder="Email Address" required
    className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-500 text-gray-900 placeholder-gray-500"
    onChange={handleChange} />
  <input name="patientPhone" placeholder="Phone Number" required
    className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-500 text-gray-900 placeholder-gray-500"
    onChange={handleChange} />
  <select name="doctorId" required
    className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-500 text-gray-900"
    onChange={handleChange}>
    <option value="">Select a Doctor</option>
    {doctors.filter(d => d.available).map((doctor) => (
      <option key={doctor.id} value={doctor.id}>{doctor.name} — {doctor.specialty}</option>
    ))}
  </select>
  <input name="date" type="date" required
    className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-500 text-gray-900"
    onChange={handleChange} />
  <select name="time" required
    className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-500 text-gray-900"
    onChange={handleChange}>
    <option value="">Select a Time Slot</option>
    {timeSlots.filter(t => t.available).map((slot) => (
      <option key={slot.id} value={slot.time}>{slot.time}</option>
    ))}
  </select>
  <textarea name="reason" placeholder="Reason for visit" required rows={4}
    className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-500 text-gray-900 placeholder-gray-500"
    onChange={handleChange} />
  <button type="submit" disabled={loading}
    className="bg-blue-600 text-white py-4 rounded-lg font-bold hover:bg-blue-700 disabled:opacity-50">
    {loading ? "Booking..." : "Book Appointment"}
  </button>
</form>
      </section>
    </main>
  );
}