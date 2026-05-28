const form = document.getElementById("applicationForm");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const message = document.getElementById("message").value.trim();

  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const phoneError = document.getElementById("phoneError");
  const messageError = document.getElementById("messageError");
  const successMessage = document.getElementById("successMessage");

  nameError.textContent = "";
  emailError.textContent = "";
  phoneError.textContent = "";
  messageError.textContent = "";
  successMessage.textContent = "";

  let isValid = true;

  if (name === "") {
    nameError.textContent = "Name is required";
    isValid = false;
  }

  if (email === "") {
    emailError.textContent = "Email is required";
    isValid = false;
  } else if (!validateEmail(email)) {
    emailError.textContent = "Enter a valid email address";
    isValid = false;
  }

  if (phone === "") {
    phoneError.textContent = "Phone number is required";
    isValid = false;
  } else if (!validatePhone(phone)) {
    phoneError.textContent = "Enter a valid 10-digit phone number";
    isValid = false;
  }

  if (message === "") {
    messageError.textContent = "Message is required";
    isValid = false;
  }

  if (isValid) {
    successMessage.textContent = "Application submitted successfully!";
    form.reset();
  }
});

function validateEmail(email) {
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  return emailPattern.test(email);
}

function validatePhone(phone) {
  const phonePattern = /^[0-9]{10}$/;
  return phonePattern.test(phone);
}