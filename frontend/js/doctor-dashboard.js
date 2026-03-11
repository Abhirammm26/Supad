function showSection(sectionId) {

  // Hide all sections
  document.querySelectorAll('.section').forEach(section => {
    section.classList.remove('active-section');
  });

  // Show selected
  document.getElementById(sectionId).classList.add('active-section');

  // Highlight sidebar
  document.querySelectorAll('.sidebar li').forEach(li => {
    li.classList.remove('active');
  });

  event.target.classList.add('active');
}

function generatePrescription() {
  const name = document.querySelector('.prescription-form input').value;
  const content = document.querySelector('.prescription-form textarea').value;

  document.getElementById("generatedPrescription").innerHTML = `
    <h3>SUPAD Footcare Clinic</h3>
    <p><strong>Patient:</strong> ${name}</p>
    <hr>
    <p>${content}</p>
    <div style="text-align:right;margin-top:10px;">
      Dr. Waheeda Banu
    </div>
  `;
}
