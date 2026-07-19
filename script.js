let bookBtn = document.getElementById("bookBtn");

bookBtn.addEventListener("click", function () {

    alert("Thank you! Our sales team will contact you soon.");

});

let buttons = document.querySelectorAll(".detailsBtn");

buttons.forEach(function(btn){

    btn.addEventListener("click", function(){

        let type = btn.dataset.type;

        if(type=="1 BHK"){

            alert("1 BHK\n\nPrice: ₹35 Lakhs\nArea: 750 sq.ft");

        }

        else if(type=="2 BHK"){

            alert("2 BHK\n\nPrice: ₹55 Lakhs\nArea: 1100 sq.ft");

        }

        else{

            alert("3 BHK\n\nPrice: ₹80 Lakhs\nArea: 1600 sq.ft");

        }

    });

});

let form = document.getElementById("contactForm");

form.addEventListener("submit", function(e){

    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let message = document.getElementById("message").value;

    if(name=="" || email=="" || phone=="" || message==""){

        alert("Please fill all fields.");

        return;
    }

    alert("Message Sent Successfully!");

    form.reset();

});

document.querySelectorAll("nav a").forEach(function(link){

    link.addEventListener("click", function(e){

        e.preventDefault();

        let section = document.querySelector(this.getAttribute("href"));

        section.scrollIntoView({

            behavior:"smooth"

        });

    });

});

let topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function(){

    if(window.scrollY>300){

        topBtn.style.display="block";

    }

    else{

        topBtn.style.display="none";

    }

});

topBtn.addEventListener("click", function(){

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

let sections = document.querySelectorAll("section");
let navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", function(){

    let current = "";

    sections.forEach(function(section){

        let sectionTop = section.offsetTop-100;

        if(window.scrollY>=sectionTop){

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(function(link){

        link.classList.remove("active");

        if(link.getAttribute("href")=="#"+current){

            link.classList.add("active");

        }

    });

});

let observer = new IntersectionObserver(function(entries){

    entries.forEach(function(entry){

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

});

document.querySelectorAll("section").forEach(function(sec){

    sec.classList.add("hidden");

    observer.observe(sec);

});

let searchInput = document.getElementById("searchInput");

searchInput.addEventListener("keyup", function () {

    let value = searchInput.value.toLowerCase();

    let cards = document.querySelectorAll(".card");

    cards.forEach(function(card){

        let title = card.querySelector("h3").textContent.toLowerCase();

        if(title.includes(value)){

            card.style.display = "";

        }
        else{

            card.style.display = "none";

        }

    });

});