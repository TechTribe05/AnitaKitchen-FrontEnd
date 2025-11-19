import React from "react";

const orders = [
  {
    id: 1,
    restaurant: "Mario's Pizza Palace",
    date: "8/28/2024",
    items: [{ name: "Margherita Pizza", qty: 2, price: 29.98 }],
    address: "456 Oak Street, Apt 2B",
    status: "Preparing",
    statusColor: "bg-gray-100 text-gray-800",
    total: 29.98,
  },
  {
    id: 2,
    restaurant: "Burger Kingdom",
    date: "8/27/2024",
    items: [{ name: "Classic Cheeseburger", qty: 1, price: 12.99 }],
    address: "456 Oak Street, Apt 2B",
    status: "Delivered",
    statusColor: "bg-black text-white",
    total: 12.99,
  },
];

function Orders() {
  return (
    <div className="min-h-screen bg-gray-50 px-6 py-16 mb-12">
      {/* Title aligned with cards */}
      <div className="max-w-4xl mx-auto px-6 pt-8">
        <h1 className="text-sm font-sm mb-8">My Orders</h1>
      </div>

      {/* Orders list */}
      <div className="space-y-6 max-w-4xl mx-auto">
        {orders.map((order) => (
          <div
            key={order.id}
            className="bg-white rounded-xl shadow p-6 relative"
          >
            {/* Status */}
            <span
              className={`absolute top-4 right-4 px-3 py-1 text-sm font-medium rounded-full ${order.statusColor}`}
            >
              {order.status}
            </span>

            {/* Order details ABOVE order number */}
            <div className="mb-2">
              <p className="text-sm text-gray-500">
                From {order.restaurant} • {order.date}
              </p>
            </div>

            {/* Order number */}
            <h2 className="text-lg font-sm mb-3">Order #{order.id}</h2>

            {/* Items */}
            <div>
              {order.items.map((item, i) => (
                <p key={i} className="text-gray-700">
                  {item.qty}x <span className="font-medium">{item.name}</span>
                  <span className="float-right">${item.price.toFixed(2)}</span>
                </p>
              ))}
            </div>

            {/* Divider */}
            <hr className="my-4" />

            {/* Delivery address */}
            <p className="text-sm text-gray-600 mb-2">
              Delivery to: {order.address}
            </p>

            {/* Total */}
            <p className="font-sm">
              Total:{" "}
              <span className="float-right">${order.total.toFixed(2)}</span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Orders;
