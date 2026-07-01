import { useEffect, useState } from "react";

import { auth, db } from "../firebase";

import { doc, getDoc } from "firebase/firestore";
import { Link, useNavigate } from "react-router-dom";
import { logoutUser } from "../services/authService";

function Dashboard() {
  const [userData, setUserData] = useState(null);
  const navigate = useNavigate();

    const handleLogout = async () => {
    try {
        await logoutUser();
        navigate("/");
    } catch (error) {
        console.error(error);
    }
    };

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      const user = auth.currentUser;

      if (!user) return;

      const docRef = doc(
        db,
        "users",
        user.uid
      );

      const docSnap =
        await getDoc(docRef);

      if (docSnap.exists()) {
        setUserData(docSnap.data());
      }
    } catch (error) {
      console.error(error);
    }
  };

  if (!userData) {
    return <h2>Loading...</h2>;
  }

  return (
    <div
      style={{
        padding: "30px",
      }}
    >
      <h1>
        🚗 Car Parking System
      </h1>

      <h2>
        Welcome {userData.ownerName}
      </h2>

      <hr />

      <h3>
        Parking Area:
        {" "}
        {userData.parkingAreaName}
      </h3>

      <h3>
        VIP Slots:
        {" "}
        {userData.vipSlots}
      </h3>

      <h3>
        Normal Slots:
        {" "}
        {userData.normalSlots}
      </h3>

      <h3>
        VIP Rate:
        ₹{userData.vipRate}/hr
      </h3>

      <h3>
        Normal Rate:
        ₹{userData.normalRate}/hr
      </h3>
      <div
        style={{
            display: "flex",
            gap: "10px",
            justifyContent: "center",
            marginTop: "30px",
            flexWrap: "wrap",
        }}
        >
        <Link to="/park">
            <button>Park Vehicle</button>
        </Link>

        <Link to="/status">
            <button>Parking Status</button>
        </Link>

        <Link to="/settings">
            <button>Settings</button>
        </Link>

        <button onClick={handleLogout}>
            Logout
        </button>
        </div>
    </div>
  );
}

export default Dashboard;