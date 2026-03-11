async function register() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const res = await fetch("http://localhost:5000/api/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password, role: "patient" })
  });

  const data = await res.json();

  if (data.success) {
    document.getElementById("msg").innerText = "Registration successful. Please login.";
  } else {
    document.getElementById("msg").innerText = "Registration failed.";
  }
}

function goToLogin() {
  window.location.href = "login.html";
}
