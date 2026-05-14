import { Doctor } from "@/types";
import Link from "next/link";

interface Props {
  doctor: Doctor;
}

export default function DoctorCard({ doctor }: Props) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center text-center">
      <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center mb-4">
        <span className="text-3xl">👨‍⚕️</span>
      </div>
      <h3 className="text-lg font-bold text-gray-800">{doctor.name}</h3>
      <p className="text-blue-600 text-sm mb-2">{doctor.specialty}</p>
      <span className={`text-xs px-3 py-1 rounded-full mb-4 ${doctor.available ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"}`}>
        {doctor.available ? "Available" : "Unavailable"}
      </span>
      {doctor.available && (
        <Link href={`/booking?doctorId=${doctor.id}&doctorName=${doctor.name}`}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700">
          Book Appointment
        </Link>
      )}
    </div>
  );
}