"use client";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md px-6 py-4">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-blue-600">
          Clinic<span className="text-gray-800">Ease</span>
        </Link>
        {/* Desktop menu */}
        <div className="hidden md:flex gap-8 items-center">
          <Link href="/" className="text-gray-600 hover:text-blue-600 font-medium">Home</Link>
          <Link href="/doctors" className="text-gray-600 hover:text-blue-600 font-medium">Doctors</Link>
          <Link href="/booking" className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 font-medium">
            Book Appointment
          </Link>
        </div>
        {/* Mobile hamburger */}
        <button className="md:hidden text-gray-700 text-2xl" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </button>
      </div>
      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden flex flex-col gap-4 mt-4 px-4 pb-4">
          <Link href="/" className="text-gray-600 hover:text-blue-600 font-medium" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link href="/doctors" className="text-gray-600 hover:text-blue-600 font-medium" onClick={() => setMenuOpen(false)}>Doctors</Link>
          <Link href="/booking" className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 font-medium text-center" onClick={() => setMenuOpen(false)}>
            Book Appointment
          </Link>
        </div>
      )}
    </nav>
  );
}