export default function Footer() {
  return (
    <footer className="bg-black border-t border-gray-800 py-8 text-center">
      <p className="text-gray-400 text-sm">
        © {new Date().getFullYear()} ClinicEase. Designed & Built by{" "}
        <span className="text-blue-500 font-bold">Mary Esso</span> (Temmy)
      </p>
    </footer>
  );
}