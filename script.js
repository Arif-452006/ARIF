// Contact form submission (basic demo with success & error)
const form = document.getElementById("contactForm");
const msg = document.getElementById("msg");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  try {
    // Simulate success
    let isSuccess = true; // change to false to test error

    if (isSuccess) {
      msg.innerText = "✅ Message Sent Successfully!";
      msg.style.color = "lightgreen";
      form.reset();
    } else {
      throw new Error("Message failed");
    }
  } catch (error) {
    msg.innerText = "❌ Message not sent. Please try again.";
    msg.style.color = "red";
  }

  // Hide message after 3 seconds
  setTimeout(() => {
    msg.innerText = "";
  }, 3000);
});