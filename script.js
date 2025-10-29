// === Appointment Form Functionality ===

// Wait until the page fully loads
document.addEventListener("DOMContentLoaded", function () {

  // Select form and message area
  const form = document.getElementById("appointmentForm");
  const message = document.getElementById("message");

  // Handle the form submission
  form.addEventListener("submit", function (event) {
    event.preventDefault(); // stops the page from reloading

    // Get values entered by user
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const date = document.getElementById("date").value;

    // Simple validation (check if fields are filled)
    if (name === "" || email === "" || date === "") {
      message.style.color = "red";
      message.textContent = "⚠️ Please fill all fields!";
      return;
    }

    // If everything is fine
    message.style.color = "green";
    message.textContent = `✅ Thank you, ${name}! Your appointment on ${date} has been booked successfully.`;

    // Reset the form
    form.reset();

    // Remove the message after 5 seconds
    setTimeout(() => {
      message.textContent = "";
    }, 5000);
  });
});
