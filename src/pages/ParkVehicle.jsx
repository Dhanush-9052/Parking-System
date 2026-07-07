import { useState } from "react";
import { Link } from "react-router-dom";
import ConfirmationModal from "../components/ConfirmationModal";
import {
  addVehicle,
  vehicleExists,
  getVipCount,
  getNormalCount,
  getParkingCapacity,
  addVipQueueVehicle,
  addNormalQueueVehicle,
} from "../services/parkingService";
function ParkVehicle() {

  const [vehicleNumber, setVehicleNumber] =
    useState("");

  const [parkingType, setParkingType] =
    useState("VIP");

  const [hours, setHours] =
    useState("");
  const [showModal, setShowModal] = useState(false);

  const [modalTitle, setModalTitle] = useState("");

  const [modalMessage, setModalMessage] = useState("");

  const [onConfirmAction, setOnConfirmAction] = useState(() => () => {});

  const [onCancelAction, setOnCancelAction] = useState(() => () => {});

  const openModal = (
  title,
  message,
  onConfirm,
  onCancel
) => {
  setModalTitle(title);
  setModalMessage(message);

  setOnConfirmAction(() => () => {
    setShowModal(false);
    onConfirm();
  });

  setOnCancelAction(() => () => {
    setShowModal(false);
    onCancel();
  });

  setShowModal(true);
};

  const askVipQueue = (
  vehicleNumber,
  hours
) => {

  openModal(

    "VIP Queue",

    "Do you want to wait in the VIP Queue?",

    async () => {

      await addVipQueueVehicle({

        vehicleNumber,

        hours: Number(hours),

    });

    alert("Vehicle Added to VIP Queue!");

      // Queue logic will be added here

    },

    () => {

        alert("Parking Cancelled.");

    }

  );

};

const askNormalQueue = (
  vehicleNumber,
  hours
) => {

  openModal(

    "Normal Queue",

    "Do you want to wait in the Normal Queue?",

    async () => {

      await addNormalQueueVehicle({

        vehicleNumber,

        hours: Number(hours),

      });

      alert("Vehicle Added to Normal Queue!");

    },

    () => {

      alert("Parking Cancelled.");

    }

  );

};

  const handleParkVehicle = async (e) => {
    e.preventDefault();

    try {

      const exists = await vehicleExists(vehicleNumber);

if (exists) {
  alert("Vehicle already exists!");
  return;
}

// Load parking configuration
const config = await getParkingCapacity();

// Count occupied slots
const vipCount = await getVipCount();
const normalCount = await getNormalCount();

console.log("Parking Configuration");
console.log(config);

console.log("VIP Occupied:", vipCount);
console.log("Normal Occupied:", normalCount);

if (parkingType === "VIP") {

    if (vipCount < config.vipSlots) {

        await addVehicle({

            vehicleNumber,

            parkingType: "VIP",

            hours: Number(hours),

            status: "PARKED",

        });

        alert("Vehicle Parked in VIP Area!");

        return;
    }

    openModal(
  "VIP Parking Full",
  "Do you want to park in the Normal Parking Area?",
  async () => {

    if (normalCount < config.normalSlots) {

      await addVehicle({
        vehicleNumber,
        parkingType: "NORMAL",
        hours: Number(hours),
        status: "PARKED",
      });

      alert("Vehicle Parked in Normal Area!");
      return;
    }

    askVipQueue(vehicleNumber, hours);

  },

  () => {

    askVipQueue(vehicleNumber, hours);

  }
);

return;

}
if (parkingType === "NORMAL") {

    if (normalCount < config.normalSlots) {

        await addVehicle({

            vehicleNumber,

            parkingType: "NORMAL",

            hours: Number(hours),

            status: "PARKED",

        });

        alert("Vehicle Parked!");

        return;

    }

    askNormalQueue(
        vehicleNumber,
        hours
    );

    return;
}


    } catch (error) {

      console.error(error);

      alert(error.message);
    }
  };

  return (
    <div
      style={{
        padding: "30px",
        textAlign: "center",
      }}
    >
      <h1>🚗 Park Vehicle</h1>

      <form
        onSubmit={handleParkVehicle}
        style={{
          display: "flex",
          flexDirection: "column",
          maxWidth: "400px",
          margin: "auto",
          gap: "15px",
        }}
      >
        <input
          type="text"
          placeholder="Vehicle Number"
          value={vehicleNumber}
          onChange={(e) =>
            setVehicleNumber(
              e.target.value
                .toUpperCase()
                .trim()
            )
          }
          required
        />

        <select
          value={parkingType}
          onChange={(e) =>
            setParkingType(
              e.target.value
            )
          }
        >
          <option value="VIP">
            VIP
          </option>

          <option value="NORMAL">
            NORMAL
          </option>
        </select>

        <select
            value={hours}
            onChange={(e) =>
                setHours(e.target.value)
            }
            required
            >
            <option value="">
                Select Hours
            </option>

            {[...Array(10)].map((_, index) => (
                <option
                key={index + 1}
                value={index + 1}
                >
                {index + 1} Hour
                {index + 1 > 1 ? "s" : ""}
                </option>
            ))}
            </select>

        <button
          type="submit"
          style={{
            background: "#2563eb",
            color: "white",
            padding: "12px",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          🚗 Park Vehicle
        </button>
      </form>
      <Link to="/dashboard">
        <button
            style={{
            marginTop: "20px",
            }}
        >
            Back
        </button>
        </Link>
        <ConfirmationModal
          isOpen={showModal}
          title={modalTitle}
          message={modalMessage}
          onConfirm={onConfirmAction}
          onCancel={onCancelAction}
        />
    </div>
  );
}

export default ParkVehicle;