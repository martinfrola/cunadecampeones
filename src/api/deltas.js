// Calculo de los puntos que suma (signo +1) o descuenta (signo -1) un
// resultado sobre cada equipo. Son funciones puras, sin Firestore, para poder
// testearlas: aplicar y revertir salen de la MISMA funcion, asi que no pueden
// desalinearse entre si.

/** Suma varios mapas de deltas por equipo y descarta los que quedan en cero. */
export const combinarDeltas = (...mapas) => {
  const total = {};
  for (const mapa of mapas) {
    for (const [equipoId, campos] of Object.entries(mapa || {})) {
      total[equipoId] = total[equipoId] || {};
      for (const [campo, valor] of Object.entries(campos)) {
        total[equipoId][campo] = (total[equipoId][campo] || 0) + valor;
      }
    }
  }
  for (const [equipoId, campos] of Object.entries(total)) {
    for (const [campo, valor] of Object.entries(campos)) {
      if (valor === 0) delete campos[campo];
    }
    if (Object.keys(campos).length === 0) delete total[equipoId];
  }
  return total;
};

/**
 * Basquet: 2 puntos el ganador, 1 el perdedor.
 * El empate cuenta al visitante como ganador, igual que la version anterior.
 */
export const deltasBasquet = (resultado, signo) => {
  const pl = parseInt(resultado.puntos_local);
  const pv = parseInt(resultado.puntos_visitante);
  if (Number.isNaN(pl) || Number.isNaN(pv)) {
    throw new Error("Los puntos cargados no son numeros validos.");
  }

  const ganaLocal = pl > pv;
  const ganadorId = (
    ganaLocal ? resultado.equipo_local_id : resultado.equipo_visitante_id
  ).toString();
  const perdedorId = (
    ganaLocal ? resultado.equipo_visitante_id : resultado.equipo_local_id
  ).toString();

  const puntosGanador = Math.max(pl, pv);
  const puntosPerdedor = Math.min(pl, pv);

  return {
    [ganadorId]: {
      puntos: 2 * signo,
      puntos_favor: puntosGanador * signo,
      puntos_contra: puntosPerdedor * signo,
      partidos_ganados: 1 * signo,
    },
    [perdedorId]: {
      puntos: 1 * signo,
      puntos_favor: puntosPerdedor * signo,
      puntos_contra: puntosGanador * signo,
      partidos_perdidos: 1 * signo,
    },
  };
};

/**
 * Voley: 2-0 da 3 y 0; 2-1 da 2 y 1. Los puntos a favor suman todos los sets
 * jugados. La version anterior de revertirPuntos solo miraba 3 sets y tenia un
 * "-+" en el set 3 que restaba en vez de sumar, asi que el revert nunca
 * deshacia exactamente lo que habia aplicado.
 */
export const deltasVoley = (resultado, signo) => {
  const setsLocal = parseInt(resultado.sets_local) || 0;
  const setsVisitante = parseInt(resultado.sets_visitante) || 0;

  let favorLocal = 0;
  let favorVisitante = 0;
  for (let i = 1; i <= 5; i++) {
    const sl = parseInt(resultado[`set_local_${i}`]);
    const sv = parseInt(resultado[`set_visitante_${i}`]);
    if (!Number.isNaN(sl) && !Number.isNaN(sv)) {
      favorLocal += sl;
      favorVisitante += sv;
    }
  }

  let puntosLocal = 0;
  let puntosVisitante = 0;
  if (setsLocal > setsVisitante) {
    [puntosLocal, puntosVisitante] = setsVisitante === 0 ? [3, 0] : [2, 1];
  } else if (setsVisitante > setsLocal) {
    [puntosLocal, puntosVisitante] = setsLocal === 0 ? [0, 3] : [1, 2];
  }

  const localId = resultado.equipo_local_id.toString();
  const visitanteId = resultado.equipo_visitante_id.toString();

  return {
    [localId]: {
      puntos: puntosLocal * signo,
      sets_ganados: setsLocal * signo,
      sets_perdidos: setsVisitante * signo,
      puntos_favor: favorLocal * signo,
      puntos_contra: favorVisitante * signo,
      partidos_ganados: (setsLocal > setsVisitante ? 1 : 0) * signo,
      partidos_perdidos: (setsVisitante > setsLocal ? 1 : 0) * signo,
    },
    [visitanteId]: {
      puntos: puntosVisitante * signo,
      sets_ganados: setsVisitante * signo,
      sets_perdidos: setsLocal * signo,
      puntos_favor: favorVisitante * signo,
      puntos_contra: favorLocal * signo,
      partidos_ganados: (setsVisitante > setsLocal ? 1 : 0) * signo,
      partidos_perdidos: (setsLocal > setsVisitante ? 1 : 0) * signo,
    },
  };
};
