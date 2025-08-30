export const userLogin = async (username, password) => {
  return await fetch(`${import.meta.env.VITE_URL_API}/api/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ username, password }),
  });
};

export const userRegister = async (name, username, password) => {
  return await fetch(`${import.meta.env.VITE_URL_API}/api/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name, username, password }),
  });
};

export const fetchQueues = async (token) => {
  return await fetch(`${import.meta.env.VITE_URL_API}/api/patient/queues`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const createQueue = async (token, { nama, keluhan, tanggalAntri }) => {
  return await fetch(`${import.meta.env.VITE_URL_API}/api/patient/queues/add`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ nama, keluhan, tanggalAntri }),
  });
};
