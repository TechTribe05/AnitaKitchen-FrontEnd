import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaSearch, FaStar, FaClock, FaMapMarkerAlt } from "react-icons/fa";

// Vendor Card Component
function VendorCard({ vendor, onClick }) {
  return (
    <div
      onClick={() => onClick(vendor)}
      className="cursor-pointer bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden w-80 h-64"
    >
      {/* If vendor has an image field */}
      {vendor.image && (
        <img
          src={vendor.image}
          alt={vendor.name}
          className="w-full h-36 object-cover"
        />
      )}
      <div className="p-3 flex flex-col justify-between h-28">
        <div>
          <div className="flex justify-between items-center mb-1">
            <h3 className="text-sm font-semibold text-gray-800">
              {vendor.businessName}
            </h3>
            <div className="flex items-center text-yellow-500 text-xs">
              <FaStar className="mr-1" /> {vendor.rating || "4"}
            </div>
          </div>
          <div className="flex items-center text-gray-600 text-xs mb-1">
            <FaClock className="mr-1" /> {`${vendor.openHour} - ${vendor.closeHour}`}
          </div>
        </div>
        <span className="inline-block bg-gray-100 text-gray-700 px-2 py-0.5 text-xs rounded self-start">
          {vendor.type || "Vendor"}
        </span>
      </div>
    </div>
  );
}

function Home() {
  const [activeTab, setActiveTab] = useState("restaurant");
  const [selectedVendor, setSelectedVendor] = useState(null);
  const [vendors, setVendors] = useState([]);

  // ✅ Fetch vendors from backend (MongoDB)
  useEffect(() => {
    axios
      .get("http://localhost:9000/api/v1/vendor/all-vendors")
      .then((response) => {
        console.log("Vendors response:", response.data);
        setVendors(response.data.data); // backend should return { data: [...] }
      })
      .catch((err) => {
        console.error("Error fetching vendors:", err);
      });
  }, []);

  return (
    <div className="flex flex-col items-center justify-start min-h-screen bg-gray-50 px-4 pt-20">
      {/* If a vendor is selected -> show vendor details */}
      {selectedVendor ? (
        <div className="w-full max-w-6xl">
          {/* Back button */}
          <button
            onClick={() => setSelectedVendor(null)}
            className="mb-4 px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
          >
            ← Back to Vendors
          </button>

          {/* Vendor Details */}
          <div className="bg-black text-white rounded-xl overflow-hidden mb-6">
            {selectedVendor.image && (
              <img
                src={selectedVendor.image}
                alt={selectedVendor.name}
                className="w-full h-56 object-cover opacity-70"
              />
            )}
            <div className="p-4">
              <h2 className="text-2xl font-bold">{selectedVendor.name}</h2>
              <p className="text-sm mt-2">{selectedVendor.address}</p>
              <p className="text-sm">{selectedVendor.phone}</p>
              <p className="text-sm">{selectedVendor.email}</p>
            </div>
          </div>
        </div>
      ) : (
        <>
          {/* Page title */}
          <h1 className="text-sm font-semibold text-black mb-2">
            Welcome to Anita's Kitchen
          </h1>
          <p className="text-gray-600 mb-6">
            Discover vendors from our database.
          </p>

          {/* Search Bar */}
          <div className="w-full max-w-md mb-6">
            <div className="relative">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search vendors..."
                className="w-full pl-8 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>
          </div>

          {/* Vendor List */}
          <div className="flex flex-wrap justify-start gap-8 px-8 sm:px-6 lg:px-8 w-full max-w-6xl">
            {vendors.length > 0 ? (
              vendors.map((vendor) => (
                <VendorCard
                  key={vendor._id}
                  vendor={vendor}
                  onClick={setSelectedVendor}
                />
              ))
            ) : (
              <p>No vendors found in database.</p>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default Home;
