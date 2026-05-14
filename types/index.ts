export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  image: string;
  available: boolean;
}

export interface Appointment {
  id: string;
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  doctorId: string;
  doctorName: string;
  date: string;
  time: string;
  reason: string;
  status: "pending" | "confirmed" | "cancelled";
}

export interface TimeSlot {
  id: string;
  time: string;
  available: boolean;
}