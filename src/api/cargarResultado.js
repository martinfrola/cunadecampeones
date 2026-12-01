import { writeBatch, doc, getDoc, increment } from "firebase/firestore";
import { db } from "./main";
import { combinarDeltas } from "./deltas";

// Cuanto esperamos la confirmacion del servidor antes de avisar que quedo
// guardado solo en el dispositivo. La escritura igual se sincroniza despues.
const ESPERA_CONFIRMACION_MS = 5000;

// batch.commit() no resuelve hasta que el servidor confirma. Sin conexion la
// escritura queda encolada y la promesa sigue pendiente, asi que no la
// esperamos para siempre: avisamos que quedo local y se sincroniza sola.
const confirmarCommit = (batch) => {
  const commit = batch.commit();
  commit.catch(() => {}); // si resolvemos por timeout, que no quede sin manejar
  return Promise.race([
    commit.then(() => ({ sincronizado: true })),
    new Promise((resolve) =>
      setTimeout(() => resolve({ sincronizado: false }), ESPERA_CONFIRMACION_MS)
    ),
  ]);
};

/**
 * Arma la funcion que guarda un resultado para un deporte.
 *
 * Todo pasa en UNA sola operacion atomica: se guarda el resultado, se ajustan
 * los puntos de los dos equipos y se borra el partido pendiente. O entra todo
 * o no entra nada, asi que nunca puede quedar un equipo actualizado y el otro
 * no, que era lo que pasaba cuando se cortaba la conexion a mitad de camino.
 *
 * @param resultados      nombre de la coleccion de resultados
 * @param equipos         nombre de la coleccion de equipos
 * @param partidos        nombre de la coleccion de partidos pendientes
 * @param calcularDeltas  (resultado, signo) => { [equipoId]: { campo: delta } }
 */
export const crearGuardarResultado = ({
  resultados,
  equipos,
  partidos,
  calcularDeltas,
}) => async (resultado, { isEditing = false, sumarPuntos = true } = {}) => {
  const id = resultado?.id?.toString();
  if (!id) throw new Error("El resultado no tiene id.");

  const refResultado = doc(db, resultados, id);
  const previo = await getDoc(refResultado); // sin conexion responde desde cache

  // Sin esto, reintentar despues de un error volveria a sumar los puntos.
  if (previo.exists() && !isEditing) {
    throw new Error(
      "Ese resultado ya estaba cargado. Para corregirlo, editalo desde la tabla."
    );
  }
  if (!previo.exists() && isEditing) {
    throw new Error("No se encontro el resultado que estas editando.");
  }

  const batch = writeBatch(db);

  if (sumarPuntos) {
    // Al editar descontamos lo que habia sumado el resultado anterior y
    // aplicamos el nuevo. Se combinan antes de escribir para que cada equipo
    // reciba un unico update dentro del batch.
    const deltas = combinarDeltas(
      previo.exists() ? calcularDeltas(previo.data(), -1) : null,
      calcularDeltas(resultado, +1)
    );

    for (const [equipoId, campos] of Object.entries(deltas)) {
      const incrementos = {};
      for (const [campo, valor] of Object.entries(campos)) {
        incrementos[campo] = increment(valor);
      }
      batch.update(doc(db, equipos, equipoId), incrementos);
    }
  }

  batch.set(refResultado, resultado);
  batch.delete(doc(db, partidos, id));

  return confirmarCommit(batch);
};
