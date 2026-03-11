const form = document.getElementById("appointmentForm");
const statusMsg = document.getElementById("statusMsg");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    name: document.getElementById("name").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    email: document.getElementById("email").value.trim(),
    date: document.getElementById("date").value,
    message: document.getElementById("message").value.trim(),
  };

  if (!data.name || !data.phone || !data.email || !data.date) {
    statusMsg.style.color = "red";
    statusMsg.textContent = "Please fill all required fields.";
    return;
  }

  try {
    const response = await fetch("http://localhost:5000/api/appointments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    statusMsg.style.color = "green";
    statusMsg.textContent = result.message;
    form.reset();
  } catch (error) {
    statusMsg.style.color = "red";
    statusMsg.textContent = "Server error. Please try again.";
  }
});
