import { deltasBasquet, deltasVoley, combinarDeltas } from "./deltas";

describe("deltasBasquet", () => {
  const partido = {
    equipo_local_id: 10,
    equipo_visitante_id: 20,
    puntos_local: "80",
    puntos_visitante: "70",
  };

  it("da 2 puntos al ganador y 1 al perdedor", () => {
    const d = deltasBasquet(partido, 1);
    expect(d["10"]).toEqual({
      puntos: 2,
      puntos_favor: 80,
      puntos_contra: 70,
      partidos_ganados: 1,
    });
    expect(d["20"]).toEqual({
      puntos: 1,
      puntos_favor: 70,
      puntos_contra: 80,
      partidos_perdidos: 1,
    });
  });

  it("cuenta como ganador al visitante cuando gana de visitante", () => {
    const d = deltasBasquet({ ...partido, puntos_local: "60" }, 1);
    expect(d["20"].puntos).toBe(2);
    expect(d["10"].puntos).toBe(1);
  });

  it("rechaza puntos no numericos", () => {
    expect(() => deltasBasquet({ ...partido, puntos_local: "" }, 1)).toThrow();
  });

  it("revertir deshace exactamente lo aplicado", () => {
    expect(
      combinarDeltas(deltasBasquet(partido, 1), deltasBasquet(partido, -1))
    ).toEqual({});
  });
});

describe("deltasVoley", () => {
  const dosCero = {
    equipo_local_id: 1,
    equipo_visitante_id: 2,
    sets_local: 2,
    sets_visitante: 0,
    set_local_1: "25",
    set_visitante_1: "20",
    set_local_2: "25",
    set_visitante_2: "18",
  };

  const dosUno = {
    equipo_local_id: 1,
    equipo_visitante_id: 2,
    sets_local: 2,
    sets_visitante: 1,
    set_local_1: "25",
    set_visitante_1: "20",
    set_local_2: "18",
    set_visitante_2: "25",
    set_local_3: "15",
    set_visitante_3: "10",
  };

  it("2-0 reparte 3 y 0", () => {
    const d = deltasVoley(dosCero, 1);
    expect(d["1"].puntos).toBe(3);
    expect(d["2"].puntos).toBe(0);
    expect(d["1"].sets_ganados).toBe(2);
    expect(d["1"].sets_perdidos).toBe(0);
    expect(d["1"].partidos_ganados).toBe(1);
    expect(d["2"].partidos_perdidos).toBe(1);
  });

  it("2-1 reparte 2 y 1", () => {
    const d = deltasVoley(dosUno, 1);
    expect(d["1"].puntos).toBe(2);
    expect(d["2"].puntos).toBe(1);
  });

  it("suma los puntos de todos los sets jugados, incluido el tercero", () => {
    const d = deltasVoley(dosUno, 1);
    expect(d["1"].puntos_favor).toBe(25 + 18 + 15);
    expect(d["1"].puntos_contra).toBe(20 + 25 + 10);
    expect(d["2"].puntos_favor).toBe(20 + 25 + 10);
    expect(d["2"].puntos_contra).toBe(25 + 18 + 15);
  });

  it("ignora los sets que no se jugaron, sin producir NaN", () => {
    const d = deltasVoley(dosCero, 1);
    expect(d["1"].puntos_favor).toBe(25 + 25);
    expect(d["1"].puntos_contra).toBe(20 + 18);
    expect(Number.isNaN(d["1"].puntos_contra)).toBe(false);
  });

  it("revertir deshace exactamente lo aplicado", () => {
    for (const partido of [dosCero, dosUno]) {
      expect(
        combinarDeltas(deltasVoley(partido, 1), deltasVoley(partido, -1))
      ).toEqual({});
    }
  });
});

describe("combinarDeltas", () => {
  it("al editar deja solo la diferencia entre el resultado viejo y el nuevo", () => {
    const viejo = {
      equipo_local_id: 1,
      equipo_visitante_id: 2,
      puntos_local: "80",
      puntos_visitante: "70",
    };
    const nuevo = { ...viejo, puntos_local: "90" };

    const d = combinarDeltas(deltasBasquet(viejo, -1), deltasBasquet(nuevo, 1));

    // el ganador no cambia, asi que puntos y partidos_ganados se cancelan
    expect(d["1"]).toEqual({ puntos_favor: 10 });
    expect(d["2"]).toEqual({ puntos_contra: 10 });
  });
});
