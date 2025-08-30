import { Link, Outlet, useLocation } from "react-router";

export default function UserLayout() {
  const location = useLocation();
  return (
    <div className="pb-20">
      <Outlet />
      <div className="w-full fixed bottom-0 left-0 right-0 lg:hidden flex justify-around items-center bg-white shadow-md py-3">
        <Link
          to="/queues"
          className={`flex flex-col items-center gap-2 ${
            location.pathname === "/queues" ? "text-info" : "text-black"
          }`}
        >
          <i className="fa-solid fa-clipboard-list text-2xl"></i>
          <p className="text-xs">Antrian</p>
        </Link>

        <Link
          to="/queues/add"
          className={`flex flex-col items-center gap-2 ${
            location.pathname === "/queues/add" ? "text-info" : "text-black"
          }`}
        >
          <i className="fa-solid fa-square-plus text-2xl"></i>
          <p className="text-xs">Tambah</p>
        </Link>
      </div>
    </div>
  );
}
