import { Doctor, TimeSlot } from "@/types";

export const doctors: Doctor[] = [
  {
    id: "1",
    name: "Dr. Amaka Okafor",
    specialty: "General Practitioner",
    image: "/doctors/doctor1.jpg",
    available: true,
  },
  {
    id: "2",
    name: "Dr. Chukwuemeka Adeyemi",
    specialty: "Cardiologist",
    image: "/doctors/doctor2.jpg",
    available: true,
  },
  {
    id: "3",
    name: "Dr. Ngozi Ibrahim",
    specialty: "Pediatrician",
    image: "/doctors/doctor3.jpg",
    available: true,
  },
  {
    id: "4",
    name: "Dr. Babatunde Mensah",
    specialty: "Dermatologist",
    image: "/doctors/doctor4.jpg",
    available: false,
  },
];

export const timeSlots: TimeSlot[] = [
  { id: "1", time: "9:00 AM", available: true },
  { id: "2", time: "10:00 AM", available: true },
  { id: "3", time: "11:00 AM", available: true },
  { id: "4", time: "12:00 PM", available: false },
  { id: "5", time: "2:00 PM", available: true },
  { id: "6", time: "3:00 PM", available: true },
  { id: "7", time: "4:00 PM", available: true },
];