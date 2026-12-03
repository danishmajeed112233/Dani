
let menuBtn = document.getElementById("menuBtn");
let mobileMenu = document.getElementById("mobileMenu");
let menuIcon = menuBtn.querySelector("i");

// Hamburger Click Event
menuBtn.addEventListener("click", function () {

    mobileMenu.classList.toggle("hidden");

    if (mobileMenu.classList.contains("hidden")) {

        menuIcon.classList.replace("bi-x-lg", "bi-list");

        menuBtn.setAttribute("aria-expanded", "false");

    } else {

        menuIcon.classList.replace("bi-list", "bi-x-lg");

        menuBtn.setAttribute("aria-expanded", "true");

    }

});

// Close menu after clicking a link
let navLinks = mobileMenu.querySelectorAll("a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        mobileMenu.classList.add("hidden");

        menuIcon.classList.replace("bi-x-lg", "bi-list");

        menuBtn.setAttribute("aria-expanded", "false");

    });

});

let aboutText = document.getElementById("aboutText");

let readMoreBtn = document.getElementById("readMoreBtn");

readMoreBtn.addEventListener("click", function () {

    aboutText.classList.toggle("line-clamp-3");

    if (aboutText.classList.contains("line-clamp-3")) {

        readMoreBtn.textContent = "Read More";

    } else {

        readMoreBtn.textContent = "Read Less";

    }

});

// Select Filter Buttons
let filterButtons = document.querySelectorAll(".filterBtn");

// Select All Skill Cards
let skillCards = document.querySelectorAll(".skillCard");

// Loop Through Buttons
filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Get Button Category
        let filterValue = button.getAttribute("data-filter");

        // Filter Skills
        skillCards.forEach(function(card) {

            if (
                filterValue === "all" ||
                card.classList.contains(filterValue)
            ) {

                card.classList.remove("hidden");

            } else {

                card.classList.add("hidden");

            }

        });

        // Active Button Design
        filterButtons.forEach(function(btn) {

            btn.classList.remove("bg-yellow-400", "text-black");
            btn.classList.add("bg-gray-800", "text-white");

        });

        button.classList.remove("bg-gray-800", "text-white");
        button.classList.add("bg-yellow-400", "text-black");

    });

});

let projectButtons = document.querySelectorAll(".projectFilter");

let projectCards = document.querySelectorAll(".projectCard");

projectButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        let filterValue = button.getAttribute("data-filter");

        projectCards.forEach(function(card) {

            if (
                filterValue === "all" ||
                card.classList.contains(filterValue)
            ) {

                card.classList.remove("hidden");

            } else {

                card.classList.add("hidden");

            }

        });

        // Active Button
        projectButtons.forEach(function(btn) {

            btn.classList.remove("bg-yellow-400", "text-black");

            btn.classList.add("bg-gray-800", "text-white");

        });

        button.classList.remove("bg-gray-800", "text-white");

        button.classList.add("bg-yellow-400", "text-black");

    });

});

// Select Form
let contactForm = document.getElementById("contactForm");

// Select Inputs
let nameInput = document.getElementById("name");
let emailInput = document.getElementById("email");
let subjectInput = document.getElementById("subject");
let messageInput = document.getElementById("message");

// Select Error Messages
let nameError = document.getElementById("nameError");
let emailError = document.getElementById("emailError");
let subjectError = document.getElementById("subjectError");
let messageError = document.getElementById("messageError");

// Success Message
let successMessage = document.getElementById("successMessage");

// Character Counter
let charCount = document.getElementById("charCount");

messageInput.addEventListener("input", function() {

    charCount.textContent = messageInput.value.length + "/500";

});


// Form Submit Event
contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get Input Values
    let name = nameInput.value.trim();
    let email = emailInput.value.trim();
    let subject = subjectInput.value.trim();
    let message = messageInput.value.trim();

    // Clear Previous Errors
    nameError.textContent = "";
    emailError.textContent = "";
    subjectError.textContent = "";
    messageError.textContent = "";
    successMessage.textContent = "";

    let isValid = true;

    // Name Validation
    if (name === "") {

        nameError.textContent = "Please enter your name.";
        isValid = false;

    }

    // Email Validation
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {

        emailError.textContent = "Please enter your email.";
        isValid = false;

    } else if (!emailPattern.test(email)) {

        emailError.textContent = "Please enter a valid email.";
        isValid = false;

    }

    // Subject Validation
    if (subject === "") {

        subjectError.textContent = "Please enter subject.";
        isValid = false;

    }

    // Message Validation
    if (message.length < 10) {

        messageError.textContent = "Message must be at least 10 characters.";
        isValid = false;

    }

    // Final Result
    if (isValid) {

        successMessage.textContent =
        "Thank you! Your form is valid.";

        contactForm.reset();

        charCount.textContent = "0/500";

    }

});

// Back To Top Button
let backToTop = document.getElementById("backToTop");

backToTop.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// Dynamic Copyright Year
let year = document.getElementById("year");

year.textContent = new Date().getFullYear();

// Project Description Show / Hide

let learnMoreBtn = document.getElementById("learnMoreBtn");

let projectDescription = document.getElementById("projectDescription");

learnMoreBtn.addEventListener("click", function() {

    projectDescription.classList.toggle("hidden");

    if (projectDescription.classList.contains("hidden")) {
        learnMoreBtn.textContent = "Learn More";
    } else {
        learnMoreBtn.textContent = "Show Less";
    }

});


// Explore Projects Button

let exploreBtn = document.getElementById("exploreBtn");

exploreBtn.addEventListener("click", function() {
    document.getElementById("project").scrollIntoView({
        behavior: "smooth"
    });
});


// Contact Button

let contactBtn = document.getElementById("contactBtn");

contactBtn.addEventListener("click", function() {
    document.getElementById("contact").scrollIntoView({
        behavior: "smooth"
    });
});


// Background Zoom Effect

let projectWelcome = document.getElementById("projectWelcome");

window.addEventListener("scroll", function() {

    let scrollPosition = window.scrollY;

    if (scrollPosition < 600) {
        projectWelcome.style.backgroundSize =
            `${100 + scrollPosition * 0.03}% auto`;
    }

});

// Contact Form WhatsApp Functionality

let contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get Input Values
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let subject = document.getElementById("subject").value.trim();
    let message = document.getElementById("message").value.trim();

    // Error Elements
    let nameError = document.getElementById("nameError");
    let emailError = document.getElementById("emailError");
    let subjectError = document.getElementById("subjectError");
    let messageError = document.getElementById("messageError");

    // Clear Previous Errors
    nameError.textContent = "";
    emailError.textContent = "";
    subjectError.textContent = "";
    messageError.textContent = "";

    let isValid = true;

    // Name Validation
    if (name === "") {
        nameError.textContent = "Please enter your name";
        isValid = false;
    }

    // Email Validation
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
        emailError.textContent = "Please enter your email";
        isValid = false;
    } else if (!emailPattern.test(email)) {
        emailError.textContent = "Please enter a valid email";
        isValid = false;
    }

    // Subject Validation
    if (subject === "") {
        subjectError.textContent = "Please enter subject";
        isValid = false;
    }

    // Message Validation
    if (message.length < 10) {
        messageError.textContent = "Message must be at least 10 characters";
        isValid = false;
    }

    if (!isValid) {
        return;
    }

    // WhatsApp Message
    let whatsappMessage =
        `Hello Danish Majeed!

Name: ${name}
Email: ${email}
Subject: ${subject}

Message:
${message}`;

    // WhatsApp Number
    let phoneNumber = "+923075122141";

    // WhatsApp URL
    let whatsappURL =
        `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    // Open WhatsApp
    window.open(whatsappURL, "_blank");

});
// Skills Checkbox Menu

let skillBtn = document.getElementById("skillBtn");
let skillMenu = document.getElementById("skillMenu");

skillBtn.addEventListener("click", function() {

    skillMenu.classList.toggle("hidden");

});


