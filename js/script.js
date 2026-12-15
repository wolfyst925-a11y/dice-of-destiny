// Get the form from the page (it only exists on contact.html)
const form = document.getElementById("contact-form");

// Run this code only if the form was found
if (form) {
    const status = document.getElementById("form-status");

  // Listen for the moment the user clicks "Send"
    form.addEventListener("submit", function (event) {
    // Stop the page from reloading
    event.preventDefault();

    // Read the values and remove extra spaces with trim()
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    // A simple pattern: text@text.text
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Check the fields one by one
    if (name === "" || email === "" || subject === "" || message === "") {
        status.textContent = "Please fill in all the fields.";
        status.className = "status error";
    } else if (!emailPattern.test(email)) {
        status.textContent = "Please enter a valid email address.";
        status.className = "status error";
    } else {
        status.textContent = "Thank you, " + name + "! Your message was sent.";
        status.className = "status success";
        form.reset();
    }
    });
}