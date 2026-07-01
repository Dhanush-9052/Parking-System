import { auth, db } from "../firebase";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";

import {
  doc,
  setDoc,
} from "firebase/firestore";

export const registerUser = async (
  email,
  password,
  userData
) => {

  const userCredential =
    await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

  const user = userCredential.user;

  await setDoc(
    doc(db, "users", user.uid),
    {
      uid: user.uid,
      email,

      ...userData,

      createdAt:
        new Date().toISOString(),
    }
  );

  return user;
};

export const loginUser = (
  email,
  password
) => {
  return signInWithEmailAndPassword(
    auth,
    email,
    password
  );
};

export const logoutUser = () => {
  return signOut(auth);
};