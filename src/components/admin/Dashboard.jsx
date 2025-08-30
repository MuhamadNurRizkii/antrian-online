import { useEffect, useState } from "react";
import { toastError } from "../../utils/alert";
import { getDataUsers } from "../../api/admin-api";

export default function Dashboard() {
  const [dataUsers, setDataUsers] = useState("");
  const token = localStorage.getItem("userToken");

  async function fetchDataUsers() {
    const response = await getDataUsers(token);
    const responseBody = await response.json();
    console.log(responseBody);

    if (response.status === 200) {
      setDataUsers(responseBody.data);
    } else {
      toastError(responseBody.message);
    }
  }

  useEffect(() => {
    fetchDataUsers().then(() => console.log("fetch data berhasil"));
  }, []);

  return (
    <div className="w-full grid grid-cols-2 gap-6">
      {/* Card User */}
      <div className="bg-white shadow-md rounded-2xl p-6 flex items-center justify-between hover:shadow-lg transition">
        <div>
          <h2 className="text-gray-500 text-sm font-medium mb-2">
            Jumlah User
          </h2>
          <p className="text-3xl font-semibold text-gray-800">
            {dataUsers.totalUsers}
          </p>
        </div>
        <div className="w-12 h-12 flex items-center justify-center rounded-full bg-blue-100 text-blue-600">
          <i className="fa-solid fa-user text-xl"></i>
        </div>
      </div>

      {/* Card Queue */}
      <div className="bg-white shadow-md rounded-2xl p-6 flex items-center justify-between hover:shadow-lg transition">
        <div>
          <h2 className="text-gray-500 text-sm font-medium mb-2">
            Total Antrian Hari Ini
          </h2>
          <p className="text-3xl font-semibold text-gray-800">
            {dataUsers.totalQueues}
          </p>
        </div>
        <div className="w-12 h-12 flex items-center justify-center rounded-full bg-green-100 text-green-600">
          <i className="fa-solid fa-clipboard-list text-xl"></i>
        </div>
      </div>
    </div>
  );
}
