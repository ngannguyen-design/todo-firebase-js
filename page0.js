import { auth } from "./firebase.js";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// ===== EMAIL LOGIN =====
document.querySelector(".loginbtn").onclick = async () => {
  const email = inUsr.value;
  const pass = inPass.value;

  try {
    await signInWithEmailAndPassword(auth, email, pass);
    window.location.href = "todo.html";
  } catch (e) {
    alert(e.message);
  }
};

// ===== SIGNUP =====
document.querySelector(".signupbtn").onclick = async () => {
  try {
    await createUserWithEmailAndPassword(auth, email.value, password.value);
    alert("Đăng ký thành công");
  } catch (e) {
    alert(e.message);
  }
};

// ===== GOOGLE LOGIN =====
const provider = new GoogleAuthProvider();
document.getElementById("googleLogin").onclick = async () => {
  try {
    await signInWithPopup(auth, provider);
    window.location.href = "todo.html";
  } catch (e) {
    alert(e.message);
  }
};
