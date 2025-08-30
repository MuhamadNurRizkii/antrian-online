import { useState } from "react";
import { Toaster } from "react-hot-toast";
import { editStatusQueue } from "../api/admin-api";

export default function FormEdit({ token, id, active, setActive, fetch }) {
  const [status, setStatus] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const response = await editStatusQueue(token, id, status);
      const responseBody = await response.json();
      console.log(responseBody);

      if (response.status === 200) {
        setActive(!active);
        fetch();
      }
    } catch (error) {
      console.log("Terjadi kesalahan:", error);
    }
  }

  return (
    <div
      className={`${
        active ? "block" : "hidden"
      } card bg-base-100 w-96 p-6 shadow-md border absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2`}
    >
      <Toaster />
      <h1 className="text-center font-bold text-3xl mb-8">Edit Status</h1>
      <form onSubmit={handleSubmit}>
        <div className="flex flex-col gap-4">
          {/* input username */}
          <div className="w-full">
            <select
              className="$$select $$select-info w-full"
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="" disabled={true}>
                --Status--
              </option>
              <option value="Antri">Antri</option>
              <option value="Dipanggil">Dipanggil</option>
              <option value="Selesai">Selesai</option>
            </select>
          </div>
          <button className="btn btn-primary">Edit</button>
        </div>
      </form>
    </div>
  );
}
