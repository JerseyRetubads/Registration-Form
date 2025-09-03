document.getElementById("registrationForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const idNumber = document.getElementById("idNumber").value.trim();
  const batch = document.getElementById("batch").value.trim();
  const technology = document.getElementById("technology").value.trim();
  const contact = document.getElementById("contact").value.trim();

  const outputDiv = document.getElementById("output");

  if (!name || !idNumber || !batch || !technology || !contact) {
    outputDiv.innerHTML = `
      <p style="color: red;"><strong>Error:</strong> Please fill in all fields before submitting.</p>
    `;
    outputDiv.style.display = "block";
    return; 
  }

  outputDiv.innerHTML = `
    <h3>Registration Successful</h3>
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>ID Number:</strong> ${idNumber}</p>
    <p><strong>Batch:</strong> ${batch}</p>
    <p><strong>Technology:</strong> ${technology}</p>
    <p><strong>Contact Number:</strong> ${contact}</p>
  `;

  outputDiv.style.display = "block";

  this.reset();
});
