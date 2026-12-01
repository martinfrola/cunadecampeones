import {
    getFirestore,
    collection,
    getDocs,
    setDoc,
    doc,
  } from "firebase/firestore";
  import { app } from "./main";

  const db = getFirestore(app);

  export const getStreamingData = async () => {
    const streamingData = collection(db, "streamingData");
    const streamingDataSnapshot = await getDocs(streamingData);
    const streamingDataSnapshotList = streamingDataSnapshot.docs.map((doc) => doc.data());
    return streamingDataSnapshotList;
  };

  export const addStreamingData = async (data) => {
    // Promise.all y no forEach: con forEach los await quedaban sueltos y la
    // funcion terminaba antes de que se escribiera nada.
    await Promise.all(
      data.map((obj) => setDoc(doc(db, "streamingData", obj.cancha), obj))
    );
  }