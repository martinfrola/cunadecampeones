import {
  getFirestore,
  collection,
  setDoc,
  doc,
  getDocs,
  deleteDoc,
} from "firebase/firestore";
import { app } from "./main";

const db = getFirestore(app);

export const addPartido = async (data) => {
  const newPartido = {
    ...data,
    formato_fecha: new Date(data.fecha + " " + data.hora),
  };
  await setDoc(doc(db, "partidosVoley", data.id.toString()), newPartido);
};

export const getPartidos = async () => {
  const partidosCol = collection(db, "partidosVoley");
  const partidosSnapshot = await getDocs(partidosCol);
  const partidosList = partidosSnapshot.docs.map((doc) => doc.data());
  return partidosList;
};

export const deletePartido = async (id) => {
  await deleteDoc(doc(db, "partidosVoley", id.toString()));
};
