export const getDataUsers = async (token) => {
  return await fetch(`${import.meta.env.VITE_URL_API}/api/admin/dashboard`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const getDataQueues = async (token) => {
  return await fetch(
    `${import.meta.env.VITE_URL_API}/api/admin/dashboard/queues`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};

export const editStatusQueue = async (token, id, status) => {
  return await fetch(
    `${import.meta.env.VITE_URL_API}/api/admin/dashboard/queues/edit/${id}`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    }
  );
};

export const deleteQueue = async (token, id) => {
  return await fetch(
    `${import.meta.env.VITE_URL_API}/api/admin/dashboard/queues/${id}`,
    {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};
