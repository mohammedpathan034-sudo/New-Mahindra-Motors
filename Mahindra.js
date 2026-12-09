// 1. Mobile Navbar Toggle

function toggleMenu() {
    document.getElementById("navs").classList.toggle("active");
}


// 2. Back To Top Button

let topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function () {

    if (window.scrollY > 200) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }

});


// 3. Smooth Scroll To Top

topBtn.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// Automatic Current Year

document.getElementById("year").textContent = new Date().getFullYear();