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
import { deltasBasquet } from "./deltas";

const db = getFirestore(app);

export const getAllEquipos = async () => {
  const equiposCol = collection(db, "equipos");
  const equiposSnapshot = await getDocs(equiposCol);
  const equiposList = equiposSnapshot.docs.map((doc) => doc.data());
  return equiposList;
};

export const addEquipo = async (data) => {
  await setDoc(doc(db, "equipos", data.id.toString()), data);
};

export const deleteEquipo = async (equipoId) => {
  await deleteDoc(doc(db, "equipos", equipoId.toString()));
}


// --- Carga atomica de resultados (basquet) -------------------------------
// Reemplaza a updateEquipos + addResultado + deletePartido, que eran 6
// operaciones sueltas: si se cortaba la conexion en el medio, un equipo
// quedaba con los puntos sumados y el otro no.

export const guardarResultado = crearGuardarResultado({
  resultados: "resultados",
  equipos: "equipos",
  partidos: "partidos",
  calcularDeltas: deltasBasquet,
});
