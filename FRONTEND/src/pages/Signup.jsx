import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

const Signup = () => {
  const nav = useNavigate();

  const [name, setName] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    nav("/");
  };

  return (
    <div className="h-screen flex justify-center items-center bg-slate-100">
      <form
        onSubmit={submitHandler}
        className="bg-white p-8 rounded shadow w-96"
      >
        <h1 className="text-3xl font-bold mb-6 text-center text-blue-600">
          Signup
        </h1>

        <input
          type="text"
          placeholder="Name"
          className="w-full border p-3 mb-4 rounded"
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-3 mb-4 rounded"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-3 mb-4 rounded"
        />

        <button className="w-full bg-blue-600 text-white p-3 rounded">
          Signup
        </button>

        <p className="mt-4 text-center">
          Already have account?{" "}
          <Link to="/" className="text-blue-600">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Signup;