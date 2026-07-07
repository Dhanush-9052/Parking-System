import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/authService";

import {
  FaEnvelope,
  FaLock,
  FaUser,
  FaParking,
  FaMapMarkerAlt,
  FaCar,
  FaMoneyBillWave,
  FaArrowRight,
  FaArrowLeft,
} from "react-icons/fa";

function Register() {

  const navigate = useNavigate();

  const [step, setStep] = useState(1);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [ownerName, setOwnerName] = useState("");
  const [parkingAreaName, setParkingAreaName] = useState("");

  const [vipSlots, setVipSlots] = useState("");
  const [normalSlots, setNormalSlots] = useState("");

  const [vipRate, setVipRate] = useState("");
  const [normalRate, setNormalRate] = useState("");

  const handleStep1 = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    setStep(2);
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    try {

      await registerUser(
        email,
        password,
        {
          ownerName,
          parkingAreaName,

          vipSlots: Number(vipSlots),
          normalSlots: Number(normalSlots),

          vipRate: Number(vipRate),
          normalRate: Number(normalRate),
        }
      );

      alert("Parking System Created Successfully!");

      navigate("/dashboard");

    } catch (error) {

      console.error(error);

      alert(error.message);

    }
  };
  return (
  <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-100 flex items-center justify-center p-6 relative overflow-hidden">

    {/* Background */}
    <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-blue-200 blur-3xl opacity-30"></div>
    <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-cyan-200 blur-3xl opacity-30"></div>

    {/* Card */}
    <div className="relative w-full max-w-xl bg-white rounded-[28px] shadow-[0_25px_80px_rgba(15,23,42,0.15)] p-10">

      {/* Logo */}
      <div className="flex justify-center mb-6">

        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-100 to-cyan-100 shadow-lg flex items-center justify-center">

          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center">

            <FaParking className="text-white text-2xl" />

          </div>

        </div>

      </div>

      <h1 className="text-4xl font-bold text-center text-slate-800">

        {step === 1 ? "Create Account" : "Parking Setup"}

      </h1>

      <p className="text-center text-gray-500 mt-2 mb-8">

        Step {step} of 2

      </p>

      {/* Progress */}

      <div className="w-full h-2 rounded-full bg-gray-200 mb-8 overflow-hidden">

        <div
          className={`h-full bg-blue-600 transition-all duration-500 ${
            step === 1 ? "w-1/2" : "w-full"
          }`}
        />

      </div>

      {step === 1 ? (

        <form onSubmit={handleStep1} className="space-y-5">

          <div className="relative">

            <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
              style={{paddingLeft:"52px",height:"52px"}}
              className="w-full rounded-xl border border-gray-300 bg-gray-50 focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />

          </div>

          <div className="relative">

            <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
              style={{paddingLeft:"52px",height:"52px"}}
              className="w-full rounded-xl border border-gray-300 bg-gray-50 focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />

          </div>

          <div className="relative">

            <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e)=>setConfirmPassword(e.target.value)}
              style={{paddingLeft:"52px",height:"52px"}}
              className="w-full rounded-xl border border-gray-300 bg-gray-50 focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />

          </div>

          <button
            type="submit"
            className="w-full h-12 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold flex items-center justify-center gap-2"
          >
            Continue
            <FaArrowRight />
          </button>

        </form>

      ) : (

        <form onSubmit={handleRegister} className="space-y-4">

          <div className="relative">

            <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"/>

            <input
              type="text"
              placeholder="Owner Name"
              value={ownerName}
              onChange={(e)=>setOwnerName(e.target.value)}
              style={{paddingLeft:"52px",height:"52px"}}
              className="w-full rounded-xl border border-gray-300 bg-gray-50 focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />

          </div>

          <div className="relative">

            <FaMapMarkerAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"/>

            <input
              type="text"
              placeholder="Parking Area Name"
              value={parkingAreaName}
              onChange={(e)=>setParkingAreaName(e.target.value)}
              style={{paddingLeft:"52px",height:"52px"}}
              className="w-full rounded-xl border border-gray-300 bg-gray-50 focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />

          </div>

          <div className="grid grid-cols-2 gap-4">

            <div className="relative">

              <FaCar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"/>

              <input
                type="number"
                placeholder="VIP Slots"
                value={vipSlots}
                onChange={(e)=>setVipSlots(e.target.value)}
                style={{paddingLeft:"52px",height:"52px"}}
                className="w-full rounded-xl border border-gray-300 bg-gray-50 focus:ring-2 focus:ring-blue-500 outline-none"
                required
              />

            </div>

            <div className="relative">

              <FaCar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"/>

              <input
                type="number"
                placeholder="Normal Slots"
                value={normalSlots}
                onChange={(e)=>setNormalSlots(e.target.value)}
                style={{paddingLeft:"52px",height:"52px"}}
                className="w-full rounded-xl border border-gray-300 bg-gray-50 focus:ring-2 focus:ring-blue-500 outline-none"
                required
              />

            </div>

          </div>

          <div className="grid grid-cols-2 gap-4">

            <div className="relative">

              <FaMoneyBillWave className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"/>

              <input
                type="number"
                placeholder="VIP ₹/hr"
                value={vipRate}
                onChange={(e)=>setVipRate(e.target.value)}
                style={{paddingLeft:"52px",height:"52px"}}
                className="w-full rounded-xl border border-gray-300 bg-gray-50 focus:ring-2 focus:ring-blue-500 outline-none"
                required
              />

            </div>

            <div className="relative">

              <FaMoneyBillWave className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"/>

              <input
                type="number"
                placeholder="Normal ₹/hr"
                value={normalRate}
                onChange={(e)=>setNormalRate(e.target.value)}
                style={{paddingLeft:"52px",height:"52px"}}
                className="w-full rounded-xl border border-gray-300 bg-gray-50 focus:ring-2 focus:ring-blue-500 outline-none"
                required
              />

            </div>

          </div>

          <div className="flex gap-4 pt-2">

            <button
              type="button"
              onClick={()=>setStep(1)}
              className="flex-1 h-12 rounded-xl border border-blue-600 text-blue-600 font-semibold flex items-center justify-center gap-2"
            >
              <FaArrowLeft />
              Back
            </button>

            <button
              type="submit"
              className="flex-1 h-12 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold"
            >
              Create
            </button>

          </div>

        </form>

      )}

      <div className="mt-8 text-center text-sm">

        Already have an account?

        <Link
          to="/"
          className="ml-2 font-semibold text-blue-600 hover:underline"
        >
          Login
        </Link>

      </div>

    </div>

  </div>
);

}

export default Register;