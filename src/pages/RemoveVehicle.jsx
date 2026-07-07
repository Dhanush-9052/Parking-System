import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  getParkedVehicles,
  removeVehicle,
  promoteVipQueueVehicle,
  promoteNormalQueueVehicle,
} from "../services/parkingService";

function RemoveVehicle() {
  const [vehicles, setVehicles] = useState([]);

  useEffect(() => {
    loadVehicles();
  }, []);

  const loadVehicles = async () => {
    const data = await getParkedVehicles();
    setVehicles(data);
  };

  const handleRemove = async (vehicle) => {

  const confirmRemove = window.confirm(
    `Remove ${vehicle.vehicleNumber}?`
  );

  if (!confirmRemove) {
    return;
  }

  try {

    // Remove parked vehicle
    await removeVehicle(vehicle.id);

    // VIP Promotion
    if (vehicle.parkingType === "VIP") {

      const promoted =
        await promoteVipQueueVehicle();

      if (promoted) {

        alert(
          "A vehicle from the VIP Queue has been parked automatically."
        );

      }

    }

    // NORMAL Promotion
    if (vehicle.parkingType === "NORMAL") {

      const promoted =
        await promoteNormalQueueVehicle();

      if (promoted) {

        alert(
          "A vehicle from the Normal Queue has been parked automatically."
        );

      }

    }

    alert("Vehicle Removed Successfully!");

    await loadVehicles();

  } catch (error) {

    console.error(error);

    alert(error.message);

  }

};

  return (
    <div
      style={{
        padding: "30px",
      }}
    >
      <h1>🚗 Remove Vehicle</h1>

      {vehicles.length === 0 ? (
        <h3>No Parked Vehicles</h3>
      ) : (
        vehicles.map((vehicle) => (
          <div
            key={vehicle.id}
            style={{
              border: "1px solid gray",
              borderRadius: "10px",
              padding: "15px",
              marginBottom: "15px",
            }}
          >
            <h3>{vehicle.vehicleNumber}</h3>

            <p>
              Parking Type:
              {" "}
              {vehicle.parkingType}
            </p>

            <p>
              Hours:
              {" "}
              {vehicle.hours}
            </p>

            <button
              onClick={() => handleRemove(vehicle)}
            >
              Remove Vehicle
            </button>
          </div>
        ))
      )}

      <Link to="/dashboard">
        <button
          style={{
            marginTop: "20px",
          }}
        >
          Back
        </button>
      </Link>
    </div>
  );
}

export default RemoveVehicle;