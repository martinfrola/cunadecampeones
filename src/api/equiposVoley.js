import {
  getFirestore,
  collection,
  getDocs,
  setDoc,
  doc,
  deleteDoc
} from "firebase/firestore";
import { app } from "./main";
import { crearGuardarResultado } from "./cargarResultado";
import { deltasVoley } from "./deltas";

const db = getFirestore(app);

export const getAllEquipos = async () => {
  const equiposCol = collection(db, "equiposVoley");
  const equiposSnapshot = await getDocs(equiposCol);
  const equiposList = equiposSnapshot.docs.map((doc) => doc.data());
  return equiposList;
};

export const addEquipo = async (data) => {
  await setDoc(doc(db, "equiposVoley", data.id.toString()), data);
};

export const deleteEquipo = async (equipoId) => {
  await deleteDoc(doc(db, "equiposVoley", equipoId.toString()));
}


// --- Carga atomica de resultados (voley) ---------------------------------
// Misma idea que en basquet: una sola operacion para resultado, puntos de los
// dos equipos y borrado del partido.

export const guardarResultado = crearGuardarResultado({
  resultados: "resultadosVoley",
  equipos: "equiposVoley",
  partidos: "partidosVoley",
  calcularDeltas: deltasVoley,
});
