
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
    const question = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");
    const icon = item.querySelector("span");

    question.addEventListener("click", () => {
        if (answer.style.display === "block") {
            answer.style.display = "none";
            icon.textContent = "+";
        } else {
            answer.style.display = "block";
            icon.textContent = "×";
        }
    });
});

const heroBtn = document.querySelector(".start-btn");
const heroEmail = document.querySelector(".email-input");

heroBtn.addEventListener("click", () => {
    if (heroEmail.value.trim() === "") {
        alert("Please enter an email address in the hero section.");
    } else {
        alert("Success! Processing your registration...");
    }
});

const ctaSection = document.querySelector(".cta");
const ctaBtn = ctaSection.querySelector("button");
const ctaEmail = ctaSection.querySelector("input");

ctaBtn.addEventListener("click", () => {
    if (ctaEmail.value.trim() === "") {
        alert("Please enter an email address in the footer section.");
    } else {
        alert("Success! Processing your registration...");
    }
});

document.querySelector(".signin-btn").addEventListener("click", () => {
    alert("Sign In functionality coming soon!");
});