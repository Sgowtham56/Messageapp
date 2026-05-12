import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getFirestore,
  collection,
  addDoc,
  onSnapshot,
  query,
  orderBy
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {

  apiKey: "AIzaSyBBVv5GuLc8lAcmhQbvcZn47JvlpPnJt-Y",

  authDomain: "chat-app-40a97.firebaseapp.com",

  projectId: "chat-app-40a97",

  storageBucket: "chat-app-40a97.firebasestorage.app",

  messagingSenderId: "990800600978",

  appId: "1:990800600978:web:58cdae6d920e5abf08ab4b",

  measurementId: "G-YJ8ES5B35W"

};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

const chatBox = document.getElementById("chatBox");

window.sendMessage = async function(){

  let input = document.getElementById("messageInput");

  if(input.value === "") return;

  await addDoc(collection(db, "messages"), {

    text: input.value,
    time: Date.now()

  });

  input.value = "";

};

const q = query(collection(db, "messages"), orderBy("time"));

onSnapshot(q, (snapshot) => {

  chatBox.innerHTML = "";

  snapshot.forEach((doc) => {

    let div = document.createElement("div");

    div.classList.add("message");

    div.innerText = doc.data().text;

    chatBox.appendChild(div);

  });

});