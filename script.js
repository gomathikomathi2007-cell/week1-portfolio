
// 1. Dark Mode and Light Mode
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.textContent = "Light Mode";
    } else {
        themeBtn.textContent = "Dark Mode";
    }
});


// 2. Email Validation
const form = document.getElementById("contactForm");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const error = document.getElementById("error");
    const success = document.getElementById("success");

    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "" || !pattern.test(email)) {
        error.textContent = "Please enter a valid email!";
        success.textContent = "";
    } else {
        error.textContent = "";
        success.textContent = "Form submitted successfully!";
    }
});


// 3. Back to Top Button
const topBtn = document.getElementById("backToTop");

window.addEventListener("scroll", function () {
    if (window.scrollY > 250) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
});

topBtn.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
alert("JavaScript Connected Successfully!");