import React, { useState } from "react";
import { FaUser, FaBicycle, FaCog, FaUtensils, FaCreditCard, FaStore } from "react-icons/fa";

function Dashboard() {
  const [showCreateForm, setShowCreateForm] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="max-w-6xl mx-auto">
        {/* Show header only if NOT showing the create form */}
        {!showCreateForm && (
          <div className="flex justify-between items-center mb-6 pt-10">
            <h1 className="text-sm font-bold">My Profile</h1>
            <button
              onClick={() => setShowCreateForm(true)}
              className="px-3 py-1.5 bg-black text-white rounded-md flex items-center gap-2 hover:bg-gray-800 text-sm font-medium"
            >
              <span className="text-sm">+</span> Create Restaurant
            </button>
          </div>
        )}

        {/* Show the create restaurant form if toggled */}
        {showCreateForm ? (
          <>
            {/* Header div for Create New Restaurant + Cancel with margin top and padding bottom */}
            <div className="flex justify-between items-center max-w-3xl mx-auto mt-10 pb-6">
              <h2 className="font-sm text-sm">Create New Restaurant</h2>
              <button
                onClick={() => setShowCreateForm(false)}
                className="px-3 py-1 border rounded-md hover:bg-gray-100 font-sm"
              >
                Cancel
              </button>
            </div>

            <div className="bg-white p-6 rounded-lg shadow max-w-3xl mx-auto">
              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      className="block font-sm mb-1"
                      htmlFor="restaurantName"
                    >
                      Restaurant Name
                    </label>
                    <input
                      id="restaurantName"
                      type="text"
                      placeholder="Enter restaurant name"
                      className="w-full bg-gray-100 rounded-md px-4 py-2 placeholder-gray-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      className="block font-sm mb-1"
                      htmlFor="cuisineType"
                    >
                      Cuisine Type
                    </label>
                    <select
                      id="cuisineType"
                      className="w-full bg-gray-100 rounded-md px-4 py-2 placeholder-gray-400 focus:outline-none"
                      defaultValue=""
                    >
                      <option value="" disabled>
                        Select cuisine type
                      </option>
                      <option>Italian</option>
                      <option>Japanese</option>
                      <option>Chinese</option>
                      <option>Mexican</option>
                      <option>Indian</option>
                      <option>American</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      className="block font-sm mb-1"
                      htmlFor="phoneNumber"
                    >
                      Phone Number
                    </label>
                    <input
                      id="phoneNumber"
                      type="tel"
                      placeholder="Enter phone number"
                      className="w-full bg-gray-100 rounded-md px-4 py-2 placeholder-gray-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      className="block font-sm mb-1"
                      htmlFor="deliveryTime"
                    >
                      Estimated Delivery Time
                    </label>
                    <input
                      id="deliveryTime"
                      type="text"
                      placeholder="e.g., 30-45 min"
                      className="w-full bg-gray-100 rounded-md px-4 py-2 placeholder-gray-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-sm mb-1" htmlFor="address">
                    Address
                  </label>
                  <input
                    id="address"
                    type="text"
                    placeholder="Enter restaurant address"
                    className="w-full bg-gray-100 rounded-md px-4 py-2 placeholder-gray-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    className="block font-sm mb-1"
                    htmlFor="description"
                  >
                    Description
                  </label>
                  <textarea
                    id="description"
                    placeholder="Describe your restaurant and what makes it special"
                    className="w-full bg-gray-100 rounded-md px-4 py-2 placeholder-gray-400 focus:outline-none resize-none"
                    rows={4}
                  />
                </div>

                <div>
                  <label
                    className="block font-sm mb-1"
                    htmlFor="imageUrl"
                  >
                    Restaurant Image URL
                  </label>
                  <input
                    id="imageUrl"
                    type="url"
                    placeholder="Enter image URL (optional)"
                    className="w-full bg-gray-100 rounded-md px-4 py-2 placeholder-gray-400 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="mt-4 w-full bg-black text-white rounded-md py-3 font-sm flex items-center justify-center gap-2 hover:bg-gray-900"
                >
                  <FaStore /> Create Restaurant
                </button>
              </form>
            </div>
          </>
        ) : (
          <>
            {/* Profile Card */}
            <div className="bg-white rounded-lg shadow px-8 py-5 mb-10 flex flex-wrap md:flex-nowrap justify-between gap-8">
              {/* Left Info */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <FaUser className="text-gray-600" />
                  <h2 className="text-base font-sm text-gray-800">
                    Profile Information
                  </h2>
                </div>
                <p className="text-sm text-gray-700">
                  <span className="font-medium">Name:</span> John Doe
                </p>
                <p className="text-sm text-gray-700">
                  <span className="font-medium">Phone:</span> +1 (555) 123-4567
                </p>

                {/* Rider Status on one line */}
                <div className="flex items-center mt-2 gap-2">
                  <span className="text-sm text-gray-700 font-medium">Rider Status:</span>
                  <span className="px-2 py-0.5 text-xs bg-blue-100 text-gray-700 rounded-md">
                    Not a Rider
                  </span>
                  <button className="ml-2 px-3 py-1 border rounded-md flex items-center gap-1 hover:bg-gray-100 text-sm font-medium">
                    <FaBicycle /> Become a Rider
                  </button>
                </div>
              </div>

              {/* Right Info */}
              <div className="space-y-2 pr-80 pb-15">
                <p className="text-sm  text-gray-700">
                  <span className="font-medium">Email:</span> john@example.com
                </p>
                <p className="text-sm text-gray-700">
                  <span className="font-medium">Address:</span> 456 Oak Street, Apt 2B
                </p>
              </div>
            </div>

            {/* Restaurants Section */}
            <h2 className="text-lg font-bold mb-4 pt-10">My Restaurants</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {/* Restaurant Card */}
              <div className="bg-white rounded-lg shadow overflow-hidden relative h-64 flex flex-col">
                <span className="absolute top-2 right-2 px-2 py-0.5 text-xs bg-black text-white rounded-md">
                  Active
                </span>
                <img
                  src="https://media-assets.swiggy.com/swiggy/image/upload/f_auto,q_auto,fl_lossy/pnyydcyyugmkv21kdidy"
                  alt=""
                  className="w-full h-28 object-cover"
                />
                <div className="p-4 flex-1 flex flex-col">
                  <h3 className="text-base font-semibold text-gray-800 mb-1">
                    Mario's Pizza Palace
                  </h3>
                  <div className="flex justify-between text-gray-600 text-sm mb-2">
                    <p>
                      Orders: <span className="font-medium">150</span>
                    </p>
                    <p>
                      Revenue: <span className="font-medium">$8500</span>
                    </p>
                  </div>
                  <div className="mt-auto flex gap-2">
                    <button className="px-3 py-1 border rounded-md flex items-center gap-1 hover:bg-gray-100 text-sm font-medium">
                      <FaCog /> Manage
                    </button>
                    <button className="px-3 py-1 border rounded-md flex items-center gap-1 hover:bg-gray-100 text-sm font-medium">
                      <FaUtensils /> Menu
                    </button>
                    <button className="px-3 py-1 border rounded-md flex items-center gap-1 hover:bg-gray-100 text-sm font-medium">
                      <FaCreditCard /> Banking
                    </button>
                  </div>
                </div>
              </div>

              {/* Restaurant Card 2 */}
              <div className="bg-white rounded-lg shadow overflow-hidden relative h-64 flex flex-col">
                <span className="absolute top-2 right-2 px-2 py-0.5 text-xs bg-black text-white rounded-md">
                  Active
                </span>
                <img
                  src="https://cdn.shopify.com/s/files/1/1969/5775/files/nigiri_sushi_480x480.jpg?v=1722499058"
                  alt=""
                  className="w-full h-28 object-cover"
                />
                <div className="p-4 flex-1 flex flex-col">
                  <h3 className="text-base font-semibold text-gray-800 mb-1">Sushi House</h3>
                  <div className="flex justify-between text-gray-600 text-sm mb-2">
                    <p>
                      Orders: <span className="font-medium">95</span>
                    </p>
                    <p>
                      Revenue: <span className="font-medium">$15000</span>
                    </p>
                  </div>
                  <div className="mt-auto flex gap-2">
                    <button className="px-3 py-1 border rounded-md flex items-center gap-1 hover:bg-gray-100 text-sm font-medium">
                      <FaCog /> Manage
                    </button>
                    <button className="px-3 py-1 border rounded-md flex items-center gap-1 hover:bg-gray-100 text-sm font-medium">
                      <FaUtensils /> Menu
                    </button>
                    <button className="px-3 py-1 border rounded-md flex items-center gap-1 hover:bg-gray-100 text-sm font-medium">
                      <FaCreditCard /> Banking
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
