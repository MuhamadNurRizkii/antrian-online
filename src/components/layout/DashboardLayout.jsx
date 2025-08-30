import { Link, Outlet, useLocation } from "react-router";

export default function DashboardLayout() {
  const location = useLocation();
  return (
    <div className="w-full flex min-h-screen bg-gray-100">
      {/* sidebar */}
      <aside className="w-64 bg-white shadow-md p-6 flex flex-col">
        <h1 className="text-3xl  font-bold text-blue-600 mb-16">Klinik</h1>

        <nav className="flex flex-col gap-4">
          <Link
            to={"/dashboard"}
            className={`flex items-center gap-3 px-4 py-2 rounded-xl transition-all ${
              location.pathname === "/dashboard"
                ? "bg-blue-500 text-white shadow"
                : "text-gray-700 hover:bg-gray-100"
            }`}
          >
            <i className="fa-solid fa-house"></i>
            <span>Dashboard</span>
          </Link>
          <Link
            to={"/dashboard/queues"}
            className={`flex items-center gap-3 px-4 py-2 rounded-xl transition-all ${
              location.pathname === "/dashboard/queues"
                ? "bg-blue-500 text-white shadow"
                : "text-gray-700 hover:bg-gray-100"
            }`}
          >
            <i className="fa-solid fa-clipboard-list"></i>
            <span>Queues</span>
          </Link>
        </nav>
      </aside>
      {/* main content */}
      <main className="flex-1 p-6 relative">
        <Outlet />
      </main>
    </div>
  );
}
