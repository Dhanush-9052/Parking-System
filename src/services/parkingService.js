import { auth, db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";
import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  Timestamp,
  limit,
} from "firebase/firestore";

// Get Logged-in User
const getOwnerId = () => {
  const user = auth.currentUser;

  if (!user) {
    throw new Error("User not logged in");
  }

  return user.uid;
};

// Get all parked vehicles of current owner
export const getParkedVehicles = async () => {
  const ownerId = getOwnerId();

  const q = query(
    collection(db, "vehicles"),
    where("ownerId", "==", ownerId)
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};

    export const vehicleExists = async (
  vehicleNumber
) => {

  const ownerId = getOwnerId();

  const q = query(

    collection(db, "vehicles"),

    where("ownerId", "==", ownerId),

    where(
      "vehicleNumber",
      "==",
      vehicleNumber
    ),

    limit(1)

  );

  const snapshot =
    await getDocs(q);

  return !snapshot.empty;

};

export const getVipCount = async () => {
  const ownerId = getOwnerId();

  const q = query(
    collection(db, "vehicles"),
    where("ownerId", "==", ownerId),
    where("status", "==", "PARKED"),
    where("parkingType", "==", "VIP")
  );

  const snapshot = await getDocs(q);

  return snapshot.size;
};

export const getNormalCount = async () => {
  const ownerId = getOwnerId();

  const q = query(
    collection(db, "vehicles"),
    where("ownerId", "==", ownerId),
    where("status", "==", "PARKED"),
    where("parkingType", "==", "NORMAL")
  );

  const snapshot = await getDocs(q);

  return snapshot.size;
};

export const getParkingCapacity = async () => {
  const ownerId = getOwnerId();

  const docRef = doc(db, "users", ownerId);

  const docSnap = await getDoc(docRef);

  if (!docSnap.exists()) {
    throw new Error("Parking configuration not found.");
  }

  return docSnap.data();
};

// Add vehicle
export const addVehicle = async (vehicle) => {

  const ownerId = getOwnerId();

  await addDoc(
    collection(db, "vehicles"),
    {
      ownerId,

      ...vehicle,

      createdAt: Timestamp.now(),
    }
  );
};