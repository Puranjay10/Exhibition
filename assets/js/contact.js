// ===== EMAILJS =====
(function () {
  emailjs.init("YOUR_PUBLIC_KEY"); // replace
})();

const form = document.getElementById("contactForm");
const statusText = document.getElementById("formStatus");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  statusText.textContent = "Sending message...";

  emailjs.sendForm(
    "YOUR_SERVICE_ID",
    "YOUR_TEMPLATE_ID",
    this
  )
  .then(() => {
    statusText.textContent = "Message sent successfully!";
    form.reset();
  })
  .catch(() => {
    statusText.textContent = "Something went wrong. Please try again.";
  });
});