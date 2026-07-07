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
  deleteDoc,
  orderBy,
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

      entryTime: Timestamp.now(),

      createdAt: Timestamp.now(),
    }
  );
};

export const addVipQueueVehicle = async ({
  vehicleNumber,
  hours,
}) => {

  const ownerId = getOwnerId();

  await addDoc(
  collection(db, "vipQueue"),
  {
    ownerId,
    vehicleNumber,
    hours,

    parkingType: "VIP",

    status: "WAITING",

    joinedAt: Timestamp.now(),
  }
);

};

export const addNormalQueueVehicle = async ({
  vehicleNumber,
  hours,
}) => {

  const ownerId = getOwnerId();

  await addDoc(
    collection(db, "normalQueue"),
    {
      ownerId,
      vehicleNumber,
      hours,

      parkingType: "NORMAL",

      status: "WAITING",

      joinedAt: Timestamp.now(),
    }
  );

};

export const getFirstVipQueueVehicle = async () => {

    const ownerId = getOwnerId();

    const q = query(

        collection(db,"vipQueue"),

        where("ownerId","==",ownerId),

        where("status","==","WAITING"),

        orderBy("joinedAt"),

        limit(1)

    );

    const snapshot = await getDocs(q);

    if(snapshot.empty){

        return null;

    }

    return{

        id:snapshot.docs[0].id,

        ...snapshot.docs[0].data()

    };

};

export const getFirstNormalQueueVehicle = async () => {

  const ownerId = getOwnerId();

  const q = query(
    collection(db, "normalQueue"),
    where("ownerId", "==", ownerId),
    where("status", "==", "WAITING"),
    orderBy("joinedAt"),
    limit(1)
  );

  const snapshot = await getDocs(q);

  if (snapshot.empty) {
    return null;
  }

  return {
    id: snapshot.docs[0].id,
    ...snapshot.docs[0].data(),
  };
};

export const removeVipQueueVehicle = async(id)=>{

    await deleteDoc(

        doc(db,"vipQueue",id)

    );

};

export const removeNormalQueueVehicle = async (id) => {

  await deleteDoc(
    doc(db, "normalQueue", id)
  );

};

export const removeVehicle = async(id)=>{

    await deleteDoc(

        doc(db,"vehicles",id)

    );

};

export const promoteVipQueueVehicle = async () => {

    const vehicle = await getFirstVipQueueVehicle();

    if(!vehicle){

        return false;

    }

    await addVehicle({

        vehicleNumber: vehicle.vehicleNumber,

        parkingType:"VIP",

        hours: vehicle.hours,

        status:"PARKED"

    });

    await removeVipQueueVehicle(vehicle.id);

    return true;

};



export const promoteNormalQueueVehicle = async () => {

  const vehicle = await getFirstNormalQueueVehicle();

  if (!vehicle) {
    return false;
  }

  await addVehicle({

    vehicleNumber: vehicle.vehicleNumber,

    parkingType: "NORMAL",

    hours: vehicle.hours,

    status: "PARKED",

  });

  await removeNormalQueueVehicle(vehicle.id);

  return true;
};