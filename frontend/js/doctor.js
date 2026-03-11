async function uploadPrescription() {
  const appointmentId = document.getElementById("appointmentId").value;
  const file = document.getElementById("file").files[0];

  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch(`http://localhost:5000/api/prescription/${appointmentId}`, {
    method: "POST",
    body: formData
  });

  const data = await res.json();
  document.getElementById("msg").innerText = "Prescription uploaded";
}
