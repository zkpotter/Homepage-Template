import {
  getUsers,
  saveUsers,
  addUser,
  getCurrentUser,
  clearCurrentUser,
} from "../Auth/mockDb.js";

const registerForm = document.querySelector('form[action="/register"]');
if (registerForm) {
  registerForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const firstName = document.querySelector("#firstName").value.trim();
    const lastName = document.querySelector("#lastName").value.trim();
    const email = document.querySelector("#email").value.trim().toLowerCase();
    const password = document.querySelector("#password").value.trim();
    const confirm = document.querySelector("#confirm").value.trim();

    if (!firstName || !lastName || !email || !password || !confirm) {
      alert("Please fill out all fields.");
      return;
    }

    if (password !== confirm) {
      alert("Passwords do not match.");
    }

    const users = getUsers();
    const exists = users.find((u) => u.email === email);
    if (exists) {
      alert("An account with that email alreadt exists.");
      return;
    }

    addUsers({ firstName, lastName, email, password });
    alert("Account created successfully! Redirecting to login...");
    window.location.href = "login.html";
  });
}

const loginForm = document.querySelector('form[action="/login"]');
if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.querySelector("#email").value.trim().toLowerCase();
    const password = document.querySelector("#password").value.trim();

    const users = getUsers();
    const user = users.find(
      (u) => u.email === email && u.password === password
    );

    if (!user) {
      alert("Invalid email or password");
    }

    setCurrentUser(user);
    alert("Login successful! Redirecting to homepage...");
    window.location.href = "../App/index2.html";
  });
}
