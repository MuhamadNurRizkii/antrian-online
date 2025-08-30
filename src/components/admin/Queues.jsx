import { useEffect, useState } from "react";
import { deleteQueue, getDataQueues } from "../../api/admin-api";
import FormEdit from "../../utils/FormEdit";
import { alertConfirm, toastError, toastSuccess } from "../../utils/alert";

export default function AdminQueues() {
  const [dataQueues, setDataQueues] = useState([]);
  const token = localStorage.getItem("userToken");
  const [active, setActive] = useState(false);
  const [id, setId] = useState(null);

  function handleGetID(id) {
    setActive(!active);
    setId(id);
  }

  async function fetchDataQueues() {
    const response = await getDataQueues(token);
    const responseBody = await response.json();
    console.log(responseBody);

    if (response.status === 200) {
      setDataQueues(responseBody.data);
    }
  }

  async function handleDeleteQueue(id) {
    console.log("hallo");
    try {
      const confirm = await alertConfirm();
      if (!confirm) {
        return;
      }
      console.log(confirm);
      const response = await deleteQueue(token, id);
      const responseBody = await response.json();
      console.log(responseBody);

      if (response.status === 200) {
        toastSuccess(responseBody.message);
        fetchDataQueues();
      } else {
        toastError(responseBody.message);
      }
    } catch (error) {
      console.log("Terjadi kesalahan:", error);
    }
  }

  useEffect(() => {
    fetchDataQueues().then(() => console.log("fetch data antrian berhasil"));
  }, []);
  return (
    <div className="w-full">
      <h2 className="text-2xl font-bold mb-16">Daftar Antrian</h2>
      {/* table */}
      <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100">
        {dataQueues.length === 0 ? (
          <p>Tidak ada data</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>No. Antri</th>
                <th>Nama</th>
                <th>keluhan</th>
                <th>Tanggal Antri</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {dataQueues.map((item) => (
                <tr key={item._id}>
                  <th>{item.nomorAntri}</th>
                  <td>{item.nama}</td>
                  <td>{item.keluhan}</td>
                  <td>{item.tanggalAntri}</td>
                  <td>
                    <div
                      className={`badge ${
                        item.status === "Antri"
                          ? "badge-secondary"
                          : item.status === "Dipanggil"
                          ? "badge-info"
                          : "badge-success"
                      }`}
                    >
                      {item.status}
                    </div>
                  </td>
                  <td>
                    <button
                      onClick={() => handleGetID(item._id)}
                      className="px-2 py-1 rounded-full text-white bg-info"
                    >
                      edit
                    </button>{" "}
                    |{" "}
                    <button
                      onClick={() => handleDeleteQueue(item._id)}
                      className="px-2 py-1 rounded-full text-white bg-error"
                    >
                      hapus
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <FormEdit
          token={token}
          id={id}
          active={active}
          setActive={setActive}
          fetch={fetchDataQueues}
        />
      </div>
    </div>
  );
}
