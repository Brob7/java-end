// GET ALL THE PAGES

const pages = document.querySelectorAll(".page");


// NAVIGATION

const navigationButtons = document.querySelectorAll("[data-page]");

navigationButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const pageName = button.dataset.page;

        pages.forEach(function(page) {
            page.classList.remove("active");
        });

        document.getElementById(pageName).classList.add("active");

        window.scrollTo(0, 0);

        menu.classList.remove("show");

    });

});


// MOBILE MENU

const menuBtn = document.getElementById("menuBtn");
const menu = document.querySelector(".nav-links");

menuBtn.addEventListener("click", function() {

    menu.classList.toggle("show");

});


// LOGIN AND SIGNUP TABS

const loginTab = document.getElementById("loginTab");
const signupTab = document.getElementById("signupTab");

const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");


loginTab.addEventListener("click", function() {

    loginForm.classList.remove("hidden");
    signupForm.classList.add("hidden");

    loginTab.classList.add("active");
    signupTab.classList.remove("active");

});


signupTab.addEventListener("click", function() {

    signupForm.classList.remove("hidden");
    loginForm.classList.add("hidden");

    signupTab.classList.add("active");
    loginTab.classList.remove("active");

});


// SIGNUP FORM

signupForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const studentName = document.getElementById("signupName").value;
    const studentEmail = document.getElementById("signupEmail").value;
    const studentPassword = document.getElementById("signupPassword").value;
    const studentCourse = document.getElementById("signupCourse").value;

    const signupMessage = document.getElementById("signupMessage");


    // SAVE STUDENT DETAILS

    localStorage.setItem("studentName", studentName);
    localStorage.setItem("studentEmail", studentEmail);
    localStorage.setItem("studentPassword", studentPassword);
    localStorage.setItem("studentCourse", studentCourse);


    signupMessage.textContent = "Account created successfully!";
    signupMessage.style.color = "green";


    // UPDATE DASHBOARD

    document.getElementById("studentWelcome").textContent =
        "Welcome back, " + studentName + ".";


    document.getElementById("courseCount").textContent = "1";


    // OPEN DASHBOARD

    setTimeout(function() {

        pages.forEach(function(page) {
            page.classList.remove("active");
        });

        document.getElementById("dashboard").classList.add("active");

        window.scrollTo(0, 0);

    }, 1000);

});


// LOGIN FORM

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const loginEmail = document.getElementById("loginEmail").value;
    const loginPassword = document.getElementById("loginPassword").value;

    const savedEmail = localStorage.getItem("studentEmail");
    const savedPassword = localStorage.getItem("studentPassword");
    const savedName = localStorage.getItem("studentName");

    const loginMessage = document.getElementById("loginMessage");


    // CHECK LOGIN DETAILS

    if (loginEmail === savedEmail && loginPassword === savedPassword) {

        loginMessage.textContent = "Login successful!";
        loginMessage.style.color = "green";

        document.getElementById("studentWelcome").textContent =
            "Welcome back, " + savedName + ".";


        setTimeout(function() {

            pages.forEach(function(page) {
                page.classList.remove("active");
            });

            document.getElementById("dashboard").classList.add("active");

            window.scrollTo(0, 0);

        }, 700);

    } else {

        loginMessage.textContent =
            "Incorrect email or password. Please register first.";

        loginMessage.style.color = "red";

    }

});


// COURSE ENROLLMENT BUTTONS

const enrollButtons = document.querySelectorAll(".enroll-btn");

enrollButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const selectedCourse = button.dataset.course;

        document.getElementById("signupCourse").value = selectedCourse;

        pages.forEach(function(page) {
            page.classList.remove("active");
        });

        document.getElementById("portal").classList.add("active");

        signupForm.classList.remove("hidden");
        loginForm.classList.add("hidden");

        signupTab.classList.add("active");
        loginTab.classList.remove("active");

        window.scrollTo(0, 0);

    });

});


// LOGOUT

const logoutBtn = document.getElementById("logoutBtn");

logoutBtn.addEventListener("click", function() {

    pages.forEach(function(page) {
        page.classList.remove("active");
    });

    document.getElementById("home").classList.add("active");

    window.scrollTo(0, 0);

});


// DISPLAY SAVED STUDENT WHEN WEBSITE RELOADS

const existingStudent = localStorage.getItem("studentName");

if (existingStudent !== null) {

    document.getElementById("studentWelcome").textContent =
        "Welcome back, " + existingStudent + ".";

}