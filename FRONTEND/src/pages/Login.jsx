import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const nav = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    axios
      .post("http://localhost:1515/login", { email, password })
      .then((res) => {
        if (res.status == 200 && res.data.token) {
          localStorage.setItem("token", res.data.token);
          nav('/dashboard');
        }
      });
  };

  return (
    <div className="h-screen flex justify-center items-center bg-slate-100">
      <form
        onSubmit={submitHandler}
        className="bg-white p-8 rounded shadow w-96"
      >
        <h1 className="text-3xl font-bold mb-6 text-center text-blue-600">
          Login
        </h1>

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-3 mb-4 rounded"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-3 mb-4 rounded"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="w-full bg-blue-600 text-white p-3 rounded">
          Login
        </button>

        <p className="mt-4 text-center">
          No account?{" "}
          <Link to="/signup" className="text-blue-600">
            Signup
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;