// Feature 1: Dynamic greeting and date
const greeting = document.getElementById("greeting");
const currentDate = document.getElementById("currentDate");

if (greeting) {
    const hour = new Date().getHours();

    if (hour < 12) {
        greeting.textContent = "Good Morning!";
    } else if (hour < 18) {
        greeting.textContent = "Good Afternoon!";
    } else {
        greeting.textContent = "Good Evening!";
    }
}

if (currentDate) {
    currentDate.textContent = new Date().toLocaleDateString();
}

// Feature 2: Contact form validation
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (name === "" || email === "" || message === "") {
            formMessage.textContent = "Please fill out all fields before submitting.";
            formMessage.style.color = "red";
        } else {
            formMessage.textContent = "Form submitted successfully!";
            formMessage.style.color = "green";
            contactForm.reset();
        }
    });
}