import { auth, db } from "./firebase.js";
import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const list = document.getElementById("list");

async function loadTodos() {
  const q = query(
    collection(db, "todos"),
    where("userId", "==", auth.currentUser.uid),
  );

  const snap = await getDocs(q);
  let todos = snap.docs.map((d) => ({ id: d.id, ...d.data() }));

  render(todos);
}

function render(todos) {
  list.innerHTML = "";
  todos.forEach((t) => {
    const li = document.createElement("li");
    li.textContent = `${t.title} - ${t.deadline}`;
    list.appendChild(li);
  });
}

document.getElementById("addBtn").onclick = async () => {
  await addDoc(collection(db, "todos"), {
    title: title.value,
    deadline: deadline.value,
    completed: false,
    userId: auth.currentUser.uid,
  });
  loadTodos();
};

auth.onAuthStateChanged((user) => {
  if (!user) location.href = "index.html";
  else loadTodos();
});
