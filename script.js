
let isMenuOpen = false;  
let activeLink = null;   


const hamburger = document.getElementById("hamburger");
const sidebar = document.getElementById("sidebar");
const navLinks = document.getElementById("navLinks");
const links = document.querySelectorAll(".nav-link");
const notification = document.getElementById("notification");
const container = document.querySelector(".container");


hamburger.addEventListener("click", function(event) {
   
    isMenuOpen = !isMenuOpen;
    
    
    if (isMenuOpen) {
        sidebar.classList.add("show");
    } else {
        sidebar.classList.remove("show");
    }
    
    console.log("Hamburger clicked - Menu is now: " + (isMenuOpen ? "OPEN" : "CLOSED"));
});


links.forEach(link => {
    link.addEventListener("click", function(event) {
        
        // preventDefault stops the browser from following the href and reloading the page.
        // Without it, clicking a link would cause a full page navigation. In a single-page
        // application we handle navigation in JavaScript, so we must suppress the default
        // behavior to remain on the current page and update state manually.
        event.preventDefault();
        
        
        if (activeLink) {
            activeLink.classList.remove("active");
        }
        
      
        this.classList.add("active");
        activeLink = this;  
        
        
        notification.style.display = "block";
        notification.textContent = "Loading page...";
        
        setTimeout(() => {
            notification.textContent = "Page Loaded!";
        }, 2000);
        
        
        sidebar.classList.remove("show");
        isMenuOpen = false;
        
        console.log("Link clicked: " + this.textContent);
    });
});



container.addEventListener("click", function(event) {
    console.log("EVENT BUBBLING: Container click listener triggered");
});


links.forEach(link => {
    link.addEventListener("click", function(event) {
        console.log("EVENT PROPAGATION: Navigation link listener triggered");
        console.log("This event will bubble up to the container listener");
    });
});