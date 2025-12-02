const form = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const successMessage = document.getElementById("success-message");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function showError(input, message) {
  const formGroup = input.parentElement;
  const errorMessage = formGroup.querySelector(".error-message");
  input.style.borderColor = "red";
  errorMessage.textContent = message;
  errorMessage.style.display = "block";
}

function showSuccess(input) {
  const formGroup = input.parentElement;
  const errorMessage = formGroup.querySelector(".error-message");
  input.style.borderColor = "green";
  errorMessage.style.display = "none";
}

nameInput.addEventListener("input", () => {
  if (nameInput.value.trim() === "") {
    showError(nameInput, "Name is required");
  } else {
    showSuccess(nameInput);
  }
});

emailInput.addEventListener("input", () => {
  if (!emailInput.value.match(emailPattern)) {
    showError(emailInput, "Please enter a valid email");
  } else {
    showSuccess(emailInput);
  }
});

messageInput.addEventListener("input", () => {
  if (messageInput.value.trim() === "") {
    showError(messageInput, "Message is required");
  } else {
    showSuccess(messageInput);
  }
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  // Trigger validation
  nameInput.dispatchEvent(new Event("input"));
  emailInput.dispatchEvent(new Event("input"));
  messageInput.dispatchEvent(new Event("input"));

  // Check if all valid
  const isValid =
    nameInput.style.borderColor === "green" &&
    emailInput.style.borderColor === "green" &&
    messageInput.style.borderColor === "green";

  if (isValid) {
    successMessage.textContent = "Message sent successfully!";
    successMessage.style.display = "block";
    form.reset();
    // Reset borders
    [nameInput, emailInput, messageInput].forEach(input => {
      input.style.borderColor = "#ddd";
    });
  } else {
    successMessage.style.display = "none";
  }
});