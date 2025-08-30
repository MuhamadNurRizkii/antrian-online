import { useEffect, useState } from "react";
import { fetchQueues } from "../../api/public-api.js";
import { toastError } from "../../utils/alert";

export default function Queues() {
  const [queues, setQueues] = useState([]);
  const token = localStorage.getItem("userToken");

  async function fetchDataQueues() {
    try {
      const response = await fetchQueues(token);
      const responseBody = await response.json();

      if (response.status === 200) {
        setQueues(responseBody.data);
      } else {
        toastError(responseBody.message);
      }
    } catch (error) {
      console.log("Terjadi kesalahan:", error);
    }
  }

  useEffect(() => {
    fetchDataQueues().then(() => console.log("Fetch data berhasil"));
  }, []);

  return (
    <div className="w-full md:max-w-md p-4 bg-slate-100">
      <div className="mb-4">
        <h1 className="text-3xl font-semibold">Daftar Antrian Anda</h1>
      </div>
      <div className="flex flex-col gap-4 items-center">
        {/* card */}
        {queues.map((item) => (
          <div
            key={item._id}
            className="card w-96 bg-base-100 card-md shadow-md hover:scale-103 transition-all cursor-pointer"
          >
            <div className="card-body ">
              <div className="header flex justify-between ">
                <h1 className="text-xl font-bold">{item.nama}</h1>
                <div
                  className={`badge ${
                    item.status === "Antri"
                      ? "badge-secondary"
                      : item.status === "Dipanggil"
                      ? "badge-info"
                      : "badge-success"
                  } font-medium`}
                >
                  {item.status}
                </div>
              </div>
              <hr />
              <div className="main flex justify-between mt-2">
                <div>
                  <p className="keluhan text-sm mb-4">
                    keluhan: {item.keluhan}
                  </p>
                  <p className="text-sm">tanggal hadir: {item.tanggalAntri}</p>
                </div>
                <div>
                  <p className="text-base mb-1">No. Antri</p>
                  <p className="text-center text-3xl">{item.nomorAntri}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
