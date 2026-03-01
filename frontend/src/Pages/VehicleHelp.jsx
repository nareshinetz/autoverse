import React, { useState } from "react";
import { Wrench, Search } from "lucide-react";

const productDB = [
  { id: 1, problem: "battery", name: "Car Battery Charger" },
  { id: 2, problem: "tire", name: "Portable Tyre Inflator" },
  { id: 3, problem: "engine", name: "Engine Oil Additive" },
  { id: 4, problem: "brake", name: "Brake Fluid" },
  { id: 5, problem: "light", name: "LED Headlight Bulb" },
];

const VehicleHelp = () => {
  const [vehicle, setVehicle] = useState("");
  const [model, setModel] = useState("");
  const [problem, setProblem] = useState("");
  const [results, setResults] = useState([]);

  const suggestProducts = () => {
    const filtered = productDB.filter(p => p.problem === problem);
    setResults(filtered);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center p-6">

      <div className="w-full max-w-5xl backdrop-blur-lg bg-white/5 border border-white/10 rounded-3xl shadow-2xl p-10">

        {/* Header */}
        <div className="text-center mb-12">
          <div className="bg-gradient-to-r from-blue-500 to-cyan-400 w-16 h-16 flex items-center justify-center rounded-full mx-auto mb-4 shadow-lg">
            <Wrench size={30} className="text-white"/>
          </div>
          <h1 className="text-3xl font-bold text-white">
            Vehicle Problem Assistant
          </h1>
          <p className="text-gray-300 mt-2">
            Tell us your issue and we’ll suggest products
          </p>
        </div>

        {/* Vehicle Section */}
        <div className="mb-10">
          <h2 className="text-lg font-semibold text-white mb-4">
            Vehicle Details
          </h2>

          <div className="grid md:grid-cols-2 gap-4">

            <select
              value={vehicle}
              onChange={e => setVehicle(e.target.value)}
              className="bg-white/10 border border-white/20 text-white p-3 rounded-xl outline-none focus:ring-2 focus:ring-cyan-400"
            >
              <option value="">Select Vehicle Type</option>
              <option>Car</option>
              <option>Bike</option>
              <option>Scooter</option>
              <option>Truck</option>
            </select>

            <input
              placeholder="Model Name"
              value={model}
              onChange={e => setModel(e.target.value)}
              className="bg-white/10 border border-white/20 text-white p-3 rounded-xl outline-none focus:ring-2 focus:ring-cyan-400 placeholder-gray-300"
            />
          </div>
        </div>

        {/* Problem Selection */}
        <div className="mb-10">
          <h2 className="text-lg font-semibold text-white mb-4">
            Select Problem
          </h2>

          <div className="grid md:grid-cols-3 gap-4">
            {["battery","tire","engine","brake","light"].map(p => (
              <button
                key={p}
                onClick={() => setProblem(p)}
                className={`rounded-xl p-4 capitalize font-medium transition-all duration-300 border
                ${
                  problem === p
                    ? "bg-gradient-to-r from-cyan-400 to-blue-500 text-white border-transparent scale-105 shadow-lg"
                    : "bg-white/10 text-gray-200 border-white/20 hover:bg-white/20"
                }`}
              >
                {p} issue
              </button>
            ))}
          </div>
        </div>

        {/* Suggest Button */}
        <div className="text-center mb-12">
          <button
            onClick={suggestProducts}
            className="bg-gradient-to-r from-blue-500 to-cyan-400 text-white px-10 py-3 rounded-xl flex items-center gap-2 mx-auto font-semibold shadow-lg hover:scale-105 transition"
          >
            <Search size={18}/>
            Suggest Products
          </button>
        </div>

        {/* Results */}
        {results.length > 0 && (
          <div>
            <h2 className="text-lg font-semibold text-white mb-8 text-center">
              Recommended Products
            </h2>

            <div className="grid md:grid-cols-3 gap-6">
              {results.map(item => (
                <div
                  key={item.id}
                  className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center hover:scale-105 transition shadow-lg"
                >
                  <h3 className="font-semibold text-white text-lg">
                    {item.name}
                  </h3>

                  <p className="text-gray-300 text-sm mt-2">
                    Perfect solution for {problem} problems
                  </p>

                  <button className="mt-5 bg-gradient-to-r from-blue-500 to-cyan-400 text-white px-5 py-2 rounded-lg text-sm font-medium shadow hover:opacity-90 transition">
                    View Product
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default VehicleHelp;