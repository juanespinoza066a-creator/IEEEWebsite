

// Scroll Top Button
const scrollTopButton = document.getElementById("scrolltop-button");

if(scrollTopButton){
scrollTopButton.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

window.addEventListener("scroll", function () {
    if(window.scrollY > 300) {
        scrollTopButton.classList.add("visible");
    }
    else {
        scrollTopButton.classList.remove("visible");
    }
});
}

// Officers
const flipCards = document.querySelectorAll(".officer-flip-card");

if(flipCards){
for (const card of flipCards) {
    card.addEventListener("click", function() {
    card.classList.toggle("flipped");
    });
}
}

// Dark Mode
const toggleButton = document.getElementById("dark-button");
const savedMode = localStorage.getItem("theme");

if(savedMode == "dark"){
    document.body.classList.add("dark-mode");
    updateDarkModeButton();
}

// Function to alternate symbol of dark mode button
function updateDarkModeButton() {
    if (document.body.classList.contains("dark-mode")) {
        toggleButton.textContent = "☀️";
    } else {
        toggleButton.textContent = "🌙";
    }
}

if(toggleButton){
toggleButton.addEventListener("click", function(){
    document.body.classList.toggle("dark-mode");
    updateDarkModeButton();
if(document.body.classList.contains("dark-mode")){
    localStorage.setItem("theme","dark")
}
else {
    localStorage.setItem("theme","light")
}
});
}

// Object Appearance (appear during scroll)
const revealItems = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(function(entries){
    for(const entry of entries) {
        if(entry.isIntersecting){
            entry.target.classList.add("visible");
        }
        else{
            entry.target.classList.remove("visible");
        }
    }
});

for (const reveal of revealItems) {
    observer.observe(reveal);
}

// Form Collection
emailjs.init({
    publicKey: "4GyviSyzwZTQBH4v_"
});

const contactForm = document.querySelector(".contact-form");

contactForm.addEventListener("submit", async function(event){
    event.preventDefault();

    const name = document.querySelector("#name");
    const nameTrim = name.value.trim();
    const email = document.querySelector("#email");
    const emailTrim = email.value.trim();
    const question = document.querySelector("#question");
    const questionTrim = question.value.trim();

    if(nameTrim === "") {
        alert("Please enter your name");
        name.focus();
        return;
    }

    if(!emailTrim.toLowerCase().endsWith("@utrgv.edu")) {
        alert("Please use your UTRGV email");
        email.focus();
        return;
    }

    if(questionTrim === "") {
        alert("Please enter a question");
        question.focus();
        return;
    }

    const submitButton = contactForm.querySelector(".button");

    submitButton.textContent = "Sending...";
    submitButton.disabled = true;

try{
    await emailjs.sendForm(
    "service_9kyn3i6",
    "template_jzpzoeb",
    contactForm);

    submitButton.textContent = "Sent ✓";

    name.value = "";
    email.value = "";
    question.value = "";
}
catch (error) {
    submitButton.textContent = "Failed";
    console.error("Error: ", error);
}
finally {
    submitButton.disabled = false;

    setTimeout(function(){
        submitButton.textContent = "Submit";
    }, 3000);

};
   
});



