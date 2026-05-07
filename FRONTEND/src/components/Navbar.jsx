import { CgProfile } from "react-icons/cg";

const Navbar = () => {
  return (
    <div className="bg-white shadow px-6 py-4 flex justify-between">
      <h1 className="text-2xl font-bold text-blue-600">
        Construction Inventory
      </h1>

      <div className="flex justify-center items-center gap-8">
        <CgProfile className="text-2xl text-blue-500 cursor-pointer" />
        <button
          onClick={() => {
            localStorage.removeItem("user");
            window.location.href = "/";
          }}
          className="bg-red-500 text-white px-4 py-2 rounded cursor-pointer"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Navbar;
