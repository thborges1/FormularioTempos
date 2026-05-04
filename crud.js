import { db, auth } from "./firebase.js";
import {
  doc, getDoc, setDoc, updateDoc, getDocs, collection
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// INICIAR TIMER
export async function iniciarTimer() {
  const user = auth.currentUser;

  await setDoc(doc(db, "timers", user.uid), {
    rodando: true,
    ultimoInicio: Date.now()
  }, { merge: true });
}

// PARAR TIMER
export async function pararTimer() {
  const user = auth.currentUser;
  const ref = doc(db, "timers", user.uid);

  const snap = await getDoc(ref);
  const data = snap.data();

  if (!data || !data.rodando) return;

  const delta = Math.floor((Date.now() - data.ultimoInicio) / 1000);

  await updateDoc(ref, {
    rodando: false,
    tempoTotal: (data.tempoTotal || 0) + delta
  });
}

// PEGAR TEMPO AO VIVO
export async function pegarTempo() {
  const user = auth.currentUser;
  if (!user) return 0;

  const snap = await getDoc(doc(db, "timers", user.uid));

  if (!snap.exists()) return 0;

  const data = snap.data();

  let total = data.tempoTotal || 0;

  if (data.rodando) {
    total += Math.floor((Date.now() - data.ultimoInicio) / 1000);
  }

  return total;
}

// RANKING GLOBAL (SEM DEPENDÊNCIAS)
export async function ranking() {
  const snap = await getDocs(collection(db, "timers"));

  let list = [];

  snap.forEach(d => {
    const data = d.data();

    if (typeof data.tempoTotal !== "number") return;

    list.push({
      id: d.id,
      tempo: data.tempoTotal
    });
  });

  return list;
}