"use client";
import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import { supabase } from "@/lib/supabase";
import { Appointment } from "@/types";

export default function AdminPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAppointments = async () => {
      const { data, error } = await supabase
        .from("appointments")
        .select("*")
        .order("created_at", { ascending: false });
      if (!error && data) {
        setAppointments(data);
      }
      setLoading(false);
    };
    fetchAppointments();
  }, []);

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      <section className="px-6 py-16 max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Admin Dashboard</h1>
        <p className="text-gray-500 mb-10">Manage all clinic appointments here.</p>
        {loading ? (
          <p className="text-center text-gray-500">Loading appointments...</p>
        ) : appointments.length === 0 ? (
          <p className="text-center text-gray-500">No appointments yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-xl shadow">
              <thead className="bg-blue-600 text-white">
                <tr>
                  <th className="px-6 py-4 text-left">Patient</th>
                  <th className="px-6 py-4 text-left">Doctor</th>
                  <th className="px-6 py-4 text-left">Date</th>
                  <th className="px-6 py-4 text-left">Time</th>
                  <th className="px-6 py-4 text-left">Reason</th>
                  <th className="px-6 py-4 text-left">Status</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((apt) => (
                  <tr key={apt.id} className="border-b hover:bg-gray-50">
                    <td className="px-6 py-4">{apt.patientName}</td>
                    <td className="px-6 py-4">{apt.doctorName}</td>
                    <td className="px-6 py-4">{apt.date}</td>
                    <td className="px-6 py-4">{apt.time}</td>
                    <td className="px-6 py-4">{apt.reason}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        apt.status === "confirmed" ? "bg-green-100 text-green-600" :
                        apt.status === "cancelled" ? "bg-red-100 text-red-600" :
                        "bg-yellow-100 text-yellow-600"}`}>
                        {apt.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}