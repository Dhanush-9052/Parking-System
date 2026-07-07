import { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";
import { Link, useNavigate } from "react-router-dom";
import { logoutUser } from "../services/authService";

import {
  FaParking,
  FaCar,
  FaCarSide,
  FaCog,
  FaMapMarkerAlt,
  FaSignOutAlt,
  FaMoneyBillWave,
  FaArrowRight,
} from "react-icons/fa";

function Dashboard() {

  const [userData, setUserData] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    loadUserData();
  }, []);

  const handleLogout = async () => {
    try {
      await logoutUser();
      navigate("/");
    } catch (error) {
      console.error(error);
    }
  };

  const loadUserData = async () => {
    try {
      const user = auth.currentUser;

      if (!user) return;

      const docRef = doc(db, "users", user.uid);

      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        setUserData(docSnap.data());
      }
    } catch (error) {
      console.error(error);
    }
  };

  if (!userData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 via-white to-cyan-100">
        <div className="text-2xl font-semibold text-blue-600 animate-pulse">
          Loading Dashboard...
        </div>
      </div>
    );
  }
  return (
<div className="min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-100 py-8">

  <div className="w-full max-w-7xl mx-auto px-10">

    {/* ================= HEADER ================= */}

    <div className="bg-white rounded-3xl shadow-lg px-10 py-6 flex justify-between items-center">

      {/* Left */}

      <div className="flex items-center gap-5">

        <div className="w-16 h-16 rounded-2xl bg-blue-600 flex items-center justify-center shadow-lg">

          <FaParking className="text-white text-3xl"/>

        </div>

        <div>

          <h1 className="text-5xl font-extrabold text-slate-800 leading-none">
            Smart Parking
          </h1>

          <h2 className="text-2xl font-semibold text-slate-700 mt-2">
            {userData.parkingAreaName}
          </h2>

        </div>

      </div>

      {/* Right */}

      <div className="flex items-center gap-5">

        <div className="text-right">

          <p className="text-gray-500 text-sm">
            Welcome Back
          </p>

          <h2 className="text-2xl font-bold text-blue-600">
            {userData.ownerName}
          </h2>

        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-5 py-3 rounded-xl shadow-md transition"
        >
          <FaSignOutAlt/>
          Logout
        </button>

      </div>

    </div>

    {/* ================= OVERVIEW ================= */}

    <section className="mt-12">

      <h2 className="text-4xl font-bold text-center text-slate-800 mb-8">
        Overview
      </h2>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">

        <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition p-6 text-center">

          <FaCar className="mx-auto text-4xl text-green-600 mb-4"/>

          <p className="text-gray-500">
            VIP Slots
          </p>

          <h2 className="text-5xl font-bold mt-2">
            {userData.vipSlots}
          </h2>

        </div>

        <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition p-6 text-center">

          <FaCarSide className="mx-auto text-4xl text-orange-500 mb-4"/>

          <p className="text-gray-500">
            Normal Slots
          </p>

          <h2 className="text-5xl font-bold mt-2">
            {userData.normalSlots}
          </h2>

        </div>

        <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition p-6 text-center">

          <FaMoneyBillWave className="mx-auto text-4xl text-blue-600 mb-4"/>

          <p className="text-gray-500">
            VIP Rate
          </p>

          <h2 className="text-3xl font-bold mt-2">
            ₹{userData.vipRate}
          </h2>

          <p className="text-gray-400">
            Per Hour
          </p>

        </div>

        <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition p-6 text-center">

          <FaMoneyBillWave className="mx-auto text-4xl text-cyan-600 mb-4"/>

          <p className="text-gray-500">
            Normal Rate
          </p>

          <h2 className="text-3xl font-bold mt-2">
            ₹{userData.normalRate}
          </h2>

          <p className="text-gray-400">
            Per Hour
          </p>

        </div>

      </div>

    </section>

    {/* ================= QUICK ACTIONS ================= */}

    <section className="mt-14">

      <h2 className="text-4xl font-bold text-center text-slate-800 mb-8">
        Quick Actions
      </h2>

      <div className="w-full max-w-5xl mx-auto grid grid-cols-2 gap-8 px-6">
                {/* Park Vehicle */}

        <Link to="/park">
          <div className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 h-40 px-6 flex flex-col items-center justify-center">

            <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center mb-4 group-hover:bg-blue-600 transition">

              <FaCar className="text-blue-600 text-2xl group-hover:text-white transition"/>

            </div>

            <h3 className="text-xl font-bold text-slate-800">
              Park Vehicle
            </h3>

            <p className="text-gray-500 text-sm mt-1">
              Add a new vehicle
            </p>

          </div>
        </Link>

        {/* Remove Vehicle */}

        <Link to="/remove">
          <div className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 h-40 px-6 flex flex-col items-center justify-center">

            <div className="w-14 h-14 rounded-full bg-red-100 flex items-center justify-center mb-4 group-hover:bg-red-500 transition">

              <FaCarSide className="text-red-500 text-2xl group-hover:text-white transition"/>

            </div>

            <h3 className="text-xl font-bold text-slate-800">
              Remove Vehicle
            </h3>

            <p className="text-gray-500 text-sm mt-1">
              Remove parked vehicle
            </p>

          </div>
        </Link>

        {/* Parking Status */}

        <Link to="/status">
          <div className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 h-40 px-6 flex flex-col items-center justify-center">

            <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mb-4 group-hover:bg-green-600 transition">

              <FaParking className="text-green-600 text-2xl group-hover:text-white transition"/>

            </div>

            <h3 className="text-xl font-bold text-slate-800">
              Parking Status
            </h3>

            <p className="text-gray-500 text-sm mt-1">
              View parking status
            </p>

          </div>
        </Link>

        {/* Settings */}

        <Link to="/settings">
          <div className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 h-40 px-6 flex flex-col items-center justify-center">

            <div className="w-14 h-14 rounded-full bg-indigo-100 flex items-center justify-center mb-4 group-hover:bg-indigo-600 transition">

              <FaCog className="text-indigo-600 text-2xl group-hover:text-white transition"/>

            </div>

            <h3 className="text-xl font-bold text-slate-800">
              Settings
            </h3>

            <p className="text-gray-500 text-sm mt-1">
              Parking Configuration
            </p>

          </div>
        </Link>

      </div>

    </section>

  </div>

</div>
);

}

export default Dashboard;