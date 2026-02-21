export default function Navbar() {
  return (
    <div className="bg-white shadow-md p-4 flex justify-between items-center">
      <h1 className="text-xl font-semibold">
        Teacher Insight Dashboard
      </h1>

      <div className="flex items-center gap-4">
        <span className="text-gray-600 text-sm">
          Welcome, Teacher 👋
        </span>
      </div>
    </div>
  );
}
