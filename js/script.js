// CURRENT SLIDE INDEX
let currentSlide = 0;

// GET ALL SLIDES
let slides = [];


// PAGE LOAD
window.onload = function () {

    // LOAD SLIDER
    slides = document.querySelectorAll(".slide");

    if (slides.length > 0) {

        showSlide(currentSlide);

        // auto slide every 3 seconds
        setInterval(nextSlide, 3000);
    }

    // LOAD PROFILE
    loadProfile();

    // LOAD LAYOUT
    fetch("./components/layout.html")
        .then(response => response.text())
        .then(data => {

            let layout = document.getElementById("layout");

            if (layout) {
                layout.innerHTML = data;
            }

        })
        .catch(error => {

            console.log("layout error:", error);

        });
};


// SHOW CURRENT SLIDE
function showSlide(index) {

    slides.forEach(slide => {
        slide.classList.remove("active");
    });

    slides[index].classList.add("active");
}


// NEXT SLIDE
function nextSlide() {

    if (slides.length === 0) return;

    currentSlide = (currentSlide + 1) % slides.length;

    showSlide(currentSlide);
}


// PREVIOUS SLIDE
function prevSlide() {

    if (slides.length === 0) return;

    currentSlide = (currentSlide - 1 + slides.length) % slides.length;

    showSlide(currentSlide);
}


// LOGIN VALIDATION
function validateLogin() {

    // GET INPUT VALUES
    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    // CHECK EMPTY
    if (email === "" || password === "") {

        alert("all fields are required");

        return false;
    }

    // SUCCESS
    alert("login successful");

    return true;
}


// SIGNUP VALIDATION
function validateSignup() {

    // GET VALUES
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;

    // EMAIL VALIDATION
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        alert("enter valid email address");

        return false;
    }

    // PHONE VALIDATION
    let phonePattern = /^[0-9]{10}$/;

    if (!phonePattern.test(phone)) {

        alert("phone number must contain exactly 10 digits");

        return false;
    }

    let pass = document.getElementById("password").value;
    let confirm = document.getElementById("confirmPassword").value;

    // GET PROFILE IMAGE
    let imageInput = document.getElementById("profileImage");
    let file = imageInput.files[0];

    // CHECK IMAGE REQUIRED
    if (!file) {

        alert("profile image is required");

        return false;
    }

    // PASSWORD MATCH
    if (pass !== confirm) {

        alert("password mismatch");

        return false;
    }

    // PASSWORD PATTERN
    let pattern = /^(?=.*[A-Z])(?=.*[0-9])(?=.*[@$!%*?&]).{6,}$/;

    if (!pattern.test(pass)) {

        alert("password must contain capital, number, special character");

        return false;
    }

    // STORE USER DATA
    localStorage.setItem("name", name);
    localStorage.setItem("email", email);
    localStorage.setItem("phone", phone);

    // CONVERT IMAGE TO BASE64
    let reader = new FileReader();

    reader.onload = function () {

        // STORE IMAGE
        localStorage.setItem("profileImage", reader.result);

        // REDIRECT
        window.location.href = "profile.html";
    };

    reader.readAsDataURL(file);

    return false;
}


// LOAD PROFILE
function loadProfile() {

    // CHECK PROFILE PAGE
    let profilePic = document.getElementById("profilePic");

    if (!profilePic) return;

    // GET STORED DATA
    let img = localStorage.getItem("profileImage");
    let name = localStorage.getItem("name");
    let email = localStorage.getItem("email");
    let phone = localStorage.getItem("phone");

    // DEFAULT IMAGE
    if (!img) {

        img = "images/profiles/default.png";
    }

    // SET IMAGE
    profilePic.src = img;

    // SET TEXT
    if (name) {
        document.getElementById("pname").innerText = "name: " + name;
    }

    if (email) {
        document.getElementById("pemail").innerText = "email: " + email;
    }

    if (phone) {
        document.getElementById("pphone").innerText = "phone: " + phone;
    }
}


// IMAGE PREVIEW
function previewImage(event) {

    // GET PREVIEW IMAGE
    let image = document.getElementById("preview");

    // SHOW PREVIEW
    image.src = URL.createObjectURL(event.target.files[0]);
}


// NAVIGATION

// GO TO LOGIN PAGE
function goLogin() {

    window.location.href = "login.html";
}


// GO TO SIGNUP PAGE
function goSignup() {

    window.location.href = "signup.html";
}


// LOGOUT
function logout() {

    // CLEAR STORAGE
    localStorage.clear();

    alert("logged out successfully");

    // REDIRECT
    window.location.href = "index.html";
}