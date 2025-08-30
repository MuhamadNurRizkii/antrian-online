import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { userLogin } from "../../api/public-api";
import { Toaster } from "react-hot-toast";
import { toastError, toastSuccess } from "../../utils/alert";
import { jwtDecode } from "jwt-decode";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const response = await userLogin(username, password);
      const responseBody = await response.json();
      console.log(responseBody);

      if (response.status === 200) {
        localStorage.setItem("userToken", responseBody.token);
        const token = localStorage.getItem("userToken");
        const decoded = jwtDecode(token);

        toastSuccess(responseBody.message);
        if (decoded.role === "pasien") {
          setTimeout(() => {
            navigate("/queues");
          }, 1500);
        } else if (decoded.role === "admin") {
          setTimeout(() => {
            navigate("/dashboard");
          }, 1500);
        }
      } else {
        toastError(responseBody.message);
      }
      setUsername("");
      setPassword("");
    } catch (error) {
      console.log("Terjadi kesalahan:", error);
    }
  }

  return (
    <div className="card bg-base-100 w-96 p-6 shadow-md border ">
      <Toaster />
      <h1 className="text-center font-bold text-3xl mb-8">Login</h1>
      <form onSubmit={handleSubmit}>
        <div className="flex flex-col gap-4">
          {/* input username */}
          <div>
            <label className="floating-label">
              <span>Username</span>
              <input
                type="text"
                placeholder="Username"
                className="input input-md w-full"
                autoComplete="off"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </label>
          </div>
          {/* input password */}
          <div>
            <label className="floating-label">
              <span>Password</span>
              <input
                type="password"
                placeholder="Password"
                className="input input-md w-full"
                autoComplete="off"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </label>
          </div>
          <p className="text-sm">
            Belum memiliki akun?{" "}
            <Link className="link hover:link-primary" to={"/register"}>
              daftar
            </Link>
          </p>
          <button className="btn btn-primary">Login</button>
        </div>
      </form>
    </div>
  );
}
