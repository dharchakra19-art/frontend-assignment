// current slide index
let currentSlide = 0;

// get all slides
let slides = [];

// PAGE LOAD 
window.onload = function () {

    // initialize slider (only if slider exists)
    slides = document.querySelectorAll(".slide");

    if (slides.length > 0) {
        showSlide(currentSlide);
        setInterval(nextSlide, 3000); // auto slide every 3 sec
    }

    // load profile data if profile page
    loadProfile();
};


//SLIDER FUNCTIONS 

// show current slide
function showSlide(index) {
    slides.forEach(slide => slide.classList.remove("active"));
    slides[index].classList.add("active");
}

// next slide
function nextSlide() {
    if (slides.length === 0) return;

    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

// previous slide 

function prevSlide() {
    if (slides.length === 0) return;

    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
}


//  LOGIN VALIDATION 
function validateLogin() {

    // get input values
    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    // check empty

    if (email === "" || password === "") {
        alert("all fields are required");
        return false;
    }

    // simple success

    alert("login successful");
    return true;
}


//  SIGNUP VALIDATION 
function validateSignup() {

    // get values

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let pass = document.getElementById("password").value;
    let confirm = document.getElementById("confirmPassword").value;

    // get profile image

    let imageInput = document.getElementById("profileImage");
    let file = imageInput.files[0];

    // check image required

    if (!file) {
        alert("profile image is required");
        return false;
    }

    // password match

    if (pass !== confirm) {
        alert("password mismatch");
        return false;
    }

    // password pattern (6 chars, 1 capital, 1 number, 1 special char)
    let pattern = /^(?=.*[A-Z])(?=.*[0-9])(?=.*[@$!%*?&]).{6,}$/;

    if (!pattern.test(pass)) {
        alert("password must contain capital, number, special character");
        return false;
    }

    // store user data

    localStorage.setItem("name", name);
    localStorage.setItem("email", email);
    localStorage.setItem("phone", phone);

    // convert image to base64 and store

    let reader = new FileReader();

    reader.onload = function () {

        // store image
        localStorage.setItem("profileImage", reader.result);

        // redirect to profile page
        window.location.href = "profile.html";
    };

    reader.readAsDataURL(file);

    return false; 
     // prevent form submit
}


// LOAD PROFILE 
function loadProfile() {

    // check if profile elements exist
    let profilePic = document.getElementById("profilePic");

    if (!profilePic) return;

    // get stored data
    let img = localStorage.getItem("profileImage");
    let name = localStorage.getItem("name");
    let email = localStorage.getItem("email");
    let phone = localStorage.getItem("phone");

    // default image fallback
    if (!img) {
        img = "images/profiles/default.png";
    }

    // set image
    profilePic.src = img;

    // set text values
    if (name) document.getElementById("pname").innerText = "name: " + name;
    if (email) document.getElementById("pemail").innerText = "email: " + email;
    if (phone) document.getElementById("pphone").innerText = "phone: " + phone;
}


// NAVIGATION

// go to login page
function goLogin() {
    window.location.href = "login.html";
}

// go to signup page
function goSignup() {
    window.location.href = "signup.html";
}


// LOGOUT
function logout() {

    // clear storage (optional)
    localStorage.clear();

    alert("logged out successfully");

    // redirect to home
    window.location.href = "index.html";
}