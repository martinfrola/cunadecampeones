import {
  getFirestore,
  collection,
  getDocs,
  doc,
  deleteDoc
} from "firebase/firestore";
import { app } from "./main";

const db = getFirestore(app);

export const getResultados = async () => {
  const resultadosCol = collection(db, "resultados");
  const resultadosSnapshot = await getDocs(resultadosCol);
  const resultadosList = resultadosSnapshot.docs.map((doc) => doc.data());
  return resultadosList;
};

export const deleteResultado = async (resultadoId) => {
  await deleteDoc(doc(db, "resultados", resultadoId.toString()));
}
