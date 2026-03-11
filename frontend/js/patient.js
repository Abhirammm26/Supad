async function requestAppointment() {
  const date = document.getElementById("date").value;
  const message = document.getElementById("message").value;

  const res = await fetch("http://localhost:5000/api/appointments", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      date,
      message,
      status: "pending"
    })
  });

  const data = await res.json();
  document.getElementById("status").innerText = data.message;
}
