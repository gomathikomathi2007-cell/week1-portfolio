
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    themeBtn.textContent =
        document.body.classList.contains("dark")
        ? "Light Mode" : "Dark Mode";
});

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

const topBtn = document.getElementById("backToTop");

window.addEventListener("scroll", function () {
    topBtn.style.display =
        window.scrollY > 250 ? "block" : "none";
});

topBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
});


