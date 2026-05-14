"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
      <Link href="/" className="text-2xl font-bold text-blue-600">
        ClinicEase
      </Link>
      <div className="flex gap-6">
        <Link href="/" className="text-gray-600 hover:text-blue-600">
          Home
        </Link>
        <Link href="/doctors" className="text-gray-600 hover:text-blue-600">
          Doctors
        </Link>
        <Link href="/booking" className="text-gray-600 hover:text-blue-600 bg-blue-600 text-white px-4 py-2 rounded-lg">
          Book Appointment
        </Link>
      </div>
    </nav>
  );
}