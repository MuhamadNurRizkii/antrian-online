import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { userLogin, userRegister } from "../../api/public-api";
import { Toaster } from "react-hot-toast";
import { toastError, toastSuccess } from "../../utils/alert";

export default function Register() {
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      if (password !== confirmPassword) {
        toastError("password salah!");
        return;
      }
      const response = await userRegister(name, username, password);
      const responseBody = await response.json();
      console.log(responseBody);

      if (response.status === 201) {
        localStorage.setItem("userToken", responseBody.token);
        toastSuccess(responseBody.message);
        setTimeout(() => {
          navigate("/login");
        }, 1500);
      } else {
        toastError(responseBody.message);
      }
      setName("");
      setUsername("");
      setPassword("");
      setConfirmPassword("");
    } catch (error) {
      console.log("Terjadi kesalahan:", error);
    }
  }

  return (
    <div className="card bg-base-100 w-96 p-6 shadow-md border ">
      <Toaster />
      <h1 className="text-center font-bold text-3xl mb-8">Register</h1>
      <form onSubmit={handleSubmit}>
        <div className="flex flex-col gap-4">
          {/* input name */}
          <div>
            <label className="floating-label">
              <span>Name</span>
              <input
                type="text"
                placeholder="Name"
                className="input input-md w-full"
                autoComplete="off"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>
          </div>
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
          <div className="grid grid-cols-2 gap-2">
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
            {/* input confirm password */}
            <div>
              <label className="floating-label">
                <span>Confirm password</span>
                <input
                  type="password"
                  placeholder="Confirm password"
                  className="input input-md w-full"
                  autoComplete="off"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </label>
            </div>
          </div>
          <p className="text-sm">
            Sudah punya akun?{" "}
            <Link className="link hover:link-primary" to={"/login"}>
              login
            </Link>
          </p>
          <button className="btn btn-primary">Register</button>
        </div>
      </form>
    </div>
  );
}
