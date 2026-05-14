"use client";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { Suspense } from "react";

function ConfirmationContent() {
  const params = useSearchParams();
  const name = params.get("name");
  const doctor = params.get("doctor");
  const date = params.get("date");
  const time = params.get("time");

  return (
    <div className="max-w-lg mx-auto px-6 py-24 text-center">
      <div className="text-6xl mb-6">✅</div>
      <h1 className="text-4xl font-bold text-gray-800 mb-4">Booking Confirmed!</h1>
      <p className="text-gray-500 mb-8">Your appointment has been successfully booked.</p>
      <div className="bg-white rounded-xl shadow p-8 text-left mb-8">
        <div className="flex justify-between py-3 border-b">
          <span className="text-gray-500">Patient</span>
          <span className="font-bold">{name}</span>
        </div>
        <div className="flex justify-between py-3 border-b">
          <span className="text-gray-500">Doctor</span>
          <span className="font-bold">{doctor}</span>
        </div>
        <div className="flex justify-between py-3 border-b">
          <span className="text-gray-500">Date</span>
          <span className="font-bold">{date}</span>
        </div>
        <div className="flex justify-between py-3">
          <span className="text-gray-500">Time</span>
          <span className="font-bold">{time}</span>
        </div>
      </div>
      <Link href="/" className="bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700">
        Back to Home
      </Link>
    </div>
  );
}

export default function ConfirmationPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      <Suspense fallback={<div className="text-center py-24">Loading...</div>}>
        <ConfirmationContent />
      </Suspense>
    </main>
  );
}