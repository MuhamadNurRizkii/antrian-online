import { useState } from "react";
import { Toaster } from "react-hot-toast";
import { createQueue } from "../../api/public-api";
import { toastError, toastSuccess } from "../../utils/alert";

export default function CreateQueue() {
  const [nama, setNama] = useState("");
  const [keluhan, setKeluhan] = useState("");
  const [tanggalAntri, setTanggalAntri] = useState("");
  const token = localStorage.getItem("userToken");

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const response = await createQueue(token, {
        nama,
        keluhan,
        tanggalAntri,
      });
      const responseBody = await response.json();

      if (response.status === 200) {
        toastSuccess(responseBody.message);
        setNama("");
        setKeluhan("");
        setTanggalAntri("");
      } else {
        toastError(responseBody.message);
      }
    } catch (error) {
      console.log("Terjadi kesalahan:", error);
    }
  }

  return (
    <div className="w-full min-h-screen flex justify-center items-center bg-slate-100">
      <Toaster />
      <div className="card bg-base-100 w-96 p-6 shadow-md ">
        {/* <Toaster /> */}
        <h1 className="text-center font-bold text-3xl mb-8">Daftar Antrian</h1>
        <form onSubmit={handleSubmit}>
          <div className="flex flex-col gap-4">
            {/* input nama */}
            <div>
              <label className="floating-label">
                <span>Nama</span>
                <input
                  type="text"
                  placeholder="nama"
                  className="input input-md w-full"
                  autoComplete="off"
                  required
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                />
              </label>
            </div>
            {/* input keluhan */}
            <div>
              <label className="floating-label">
                <span>Keluhan</span>
                <input
                  type="text"
                  placeholder="keluhan"
                  className="input input-md w-full"
                  autoComplete="off"
                  required
                  value={keluhan}
                  onChange={(e) => setKeluhan(e.target.value)}
                />
              </label>
            </div>
            {/* input tanggal */}
            <div>
              <label className="floating-label">
                <span>Tanggal</span>
                <input
                  type="date"
                  placeholder="tanggal"
                  className="input input-md w-full"
                  autoComplete="off"
                  required
                  value={tanggalAntri}
                  onChange={(e) => setTanggalAntri(e.target.value)}
                />
              </label>
            </div>

            <button className="btn btn-primary">Tambah</button>
          </div>
        </form>
      </div>
    </div>
  );
}
