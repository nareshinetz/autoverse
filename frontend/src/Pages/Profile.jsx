import { useEffect, useState } from "react";

const Profile = () => {
  const [orders, setOrders] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetch(`http://localhost:5000/api/orders/${user._id}`)
      .then(res => res.json())
      .then(data => setOrders(data));
  }, []);

  return (
    <div className="p-6 text-white">
      <h1 className="text-2xl font-bold mb-4">My Orders</h1>

      {orders.map(o => (
        <div key={o._id} className="bg-zinc-800 p-4 mb-3 rounded">
          <p>Status: {o.status}</p>
          <p>Total: ₹{o.total}</p>
          <p>Date: {new Date(o.createdAt).toLocaleString()}</p>
        </div>
      ))}
    </div>
  );
};

export default Profile;