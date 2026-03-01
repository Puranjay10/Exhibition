// ===== EMAILJS (STABLE VERSION) =====
emailjs.init({
  publicKey: "DTPrpd_21SfEbR16W"
});

const form = document.getElementById("contactForm");
const statusText = document.getElementById("formStatus");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  statusText.textContent = "Sending message...";

  const params = {
    full_name: form.full_name.value,
    company_name: form.company_name.value,
    email: form.email.value,
    phone: form.phone.value,
    requirement_type: form.requirement_type.value,
    event_date: form.event_date.value,
    message: form.message.value,
  };

  emailjs
    .send("service_exphohub",
    "template_3iu8s4q", params)
    .then(() => {
      statusText.textContent = "Message sent successfully!";
      form.reset();
    })
    .catch((error) => {
      console.error("EmailJS error:", error);
      statusText.textContent = "Something went wrong. Please try again.";
    });
});