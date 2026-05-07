import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import axios from "axios";

const Dashboard = () => {
  const [sites, setSites] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchSites = async () => {
    try {
      const res = await axios.get("http://localhost:1515/site/");
      setSites(res.data);
    } catch (error) {
      console.log("Error fetching sites:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSites();
  }, []);

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1">
        <Navbar />

        {/* <div className="p-6 grid grid-cols-3 gap-6">
          <div className="bg-white shadow rounded p-5">
            <h2 className="text-gray-500">Total Materials</h2>
            <h1 className="text-3xl font-bold">1,250</h1>
          </div>

          <div className="bg-white shadow rounded p-5">
            <h2 className="text-gray-500">Low Stock</h2>
            <h1 className="text-3xl font-bold text-red-500">18</h1>
          </div>

          <div className="bg-white shadow rounded p-5">
            <h2 className="text-gray-500">Orders</h2>
            <h1 className="text-3xl font-bold text-green-500">26</h1>
          </div>
        </div>

        <div className="p-6">
          <div className="bg-white p-6 shadow rounded">
            <h2 className="text-xl font-bold mb-4">Recent Inventory</h2>

            <table className="w-full">
              <thead>
                <tr className="text-left border-b">
                  <th>Material</th>
                  <th>Stock</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                <tr className="border-b">
                  <td>Cement</td>
                  <td>120 Bags</td>
                  <td className="text-green-500">Available</td>
                </tr>

                <tr className="border-b">
                  <td>Steel</td>
                  <td>15 Rods</td>
                  <td className="text-red-500">Low</td>
                </tr>

                <tr>
                  <td>Sand</td>
                  <td>45 Tons</td>
                  <td className="text-green-500">Available</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div> */}

        <div className="p-6">
          <div className="bg-white p-6 shadow rounded">
            <h2 className="text-xl font-bold mb-4">Site List</h2>

            {loading ? (
              <p className="text-gray-500">Loading sites...</p>
            ) : (
              <table className="w-full">
                <thead>
                  <tr className="text-left border-b bg-gray-100">
                    <th className="p-3">Site Name</th>
                    <th className="p-3">Address</th>
                  </tr>
                </thead>

                <tbody>
                  {sites.length > 0 ? (
                    sites.map((site) => (
                      <tr key={site._id} className="border-b hover:bg-gray-50">
                        <td className="p-3">{site.name}</td>
                        <td className="p-3">{site.address}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4" className="text-center p-5 text-gray-500">
                        No Sites Found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
