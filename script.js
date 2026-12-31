
// Mobile navigation

const menuButton = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");

menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");

    menuButton.setAttribute("aria-expanded", isOpen);
});

document.querySelectorAll("#nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuButton.setAttribute("aria-expanded", "false");
    });
});


// Lead generation form

const form = document.getElementById("lead-form");
const status = document.getElementById("form-status");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const service = document.getElementById("service").value;
    const message = document.getElementById("message").value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^[6-9]\d{9}$/;

    // Form validation

    if (name.length < 2) {
        showStatus("Please enter a valid name.", false);
        return;
    }

    if (!emailPattern.test(email)) {
        showStatus("Please enter a valid email.", false);
        return;
    }

    if (!phonePattern.test(phone)) {
        showStatus("Enter a valid Indian mobile number.", false);
        return;
    }

    if (!service) {
        showStatus("Please select a service.", false);
        return;
    }

    if (message.length < 10) {
        showStatus("Enter at least 10 characters in the message.", false);
        return;
    }

    // Create lead object

    const lead = {
        name,
        email,
        phone,
        service,
        message,
        date: new Date().toISOString()
    };

    // Save inquiry in browser storage

    try {
        const leads = JSON.parse(
            localStorage.getItem("businessLeads") || "[]"
        );

        leads.push(lead);

        localStorage.setItem(
            "businessLeads",
            JSON.stringify(leads)
        );

        showStatus(
            "Thank you! Your demo inquiry has been saved.",
            true
        );

        form.reset();

    } catch (error) {
        showStatus("Unable to save the inquiry.", false);
    }
});


// Display success or error messages

function showStatus(message, success) {
    status.textContent = message;
    status.style.color = success ? "green" : "red";
}


// Automatically update footer year

document.getElementById("year").textContent =
    new Date().getFullYear();
