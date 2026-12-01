import {
    getFirestore,
    collection,
    getDocs,
    setDoc,
    doc,
  } from "firebase/firestore";
  import { app } from "./main";

  const db = getFirestore(app);

  export const getPointsConfig= async () => {
    const pointsConfig = collection(db, "PointsConfig");
    const pointsConfigSnapshot = await getDocs(pointsConfig);
    const pointsConfigSnapshotList = pointsConfigSnapshot.docs.map((doc) => doc.data());
    return pointsConfigSnapshotList;
  };

  export const addPointsConfig = async (data) => {
    // Promise.all y no forEach: con forEach los await quedaban sueltos y la
    // funcion terminaba antes de que se escribiera nada.
    await Promise.all(
      data.map((obj) => setDoc(doc(db, "PointsConfig", obj.category), obj))
    );
  }