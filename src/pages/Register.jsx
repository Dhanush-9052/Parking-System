import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../services/authService";

function Register() {
  const [step, setStep] = useState(1);
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [ownerName, setOwnerName] = useState("");
  const [parkingAreaName, setParkingAreaName] =
    useState("");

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
    <div className="auth-container">
      <div className="auth-card">

        {step === 1 ? (
          <>
            <h1>Create Account</h1>

            <form onSubmit={handleStep1}>

              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                required
              />

              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                required
              />

              <input
                type="password"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) =>
                  setConfirmPassword(e.target.value)
                }
                required
              />

              <button type="submit">
                Next
              </button>

            </form>
          </>
        ) : (
          <>
            <h1>Parking Setup</h1>

            <form onSubmit={handleRegister}>

              <input
                type="text"
                placeholder="Owner Name"
                value={ownerName}
                onChange={(e) =>
                  setOwnerName(e.target.value)
                }
                required
              />

              <input
                type="text"
                placeholder="Parking Area Name"
                value={parkingAreaName}
                onChange={(e) =>
                  setParkingAreaName(e.target.value)
                }
                required
              />

              <input
                type="number"
                placeholder="VIP Slots"
                value={vipSlots}
                onChange={(e) =>
                  setVipSlots(e.target.value)
                }
                required
              />

              <input
                type="number"
                placeholder="Normal Slots"
                value={normalSlots}
                onChange={(e) =>
                  setNormalSlots(e.target.value)
                }
                required
              />

              <input
                type="number"
                placeholder="VIP Rate Per Hour"
                value={vipRate}
                onChange={(e) =>
                  setVipRate(e.target.value)
                }
                required
              />

              <input
                type="number"
                placeholder="Normal Rate Per Hour"
                value={normalRate}
                onChange={(e) =>
                  setNormalRate(e.target.value)
                }
                required
              />

              <button type="submit">
                Create Parking System
              </button>

            </form>
          </>
        )}

      </div>
    </div>
  );
}

export default Register;