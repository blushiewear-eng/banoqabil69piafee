// --- NAVBAR MENU LOGIC ---
let menu = document.querySelector('#menu-bar');
let navbar = document.querySelector('.navbar');

menu.onclick = () => {
    menu.classList.toggle('fa-times');
    navbar.classList.toggle('nav-toggle');
}

window.onscroll = () => {
    menu.classList.remove('fa-times');
    navbar.classList.remove('nav-toggle');
}

// --- AUTHENTICATION SYSTEM ---
function toggleForm() {
    const signup = document.getElementById('signup-box');
    const login = document.getElementById('login-box');
    if (signup.style.display === "none") {
        signup.style.display = "block";
        login.style.display = "none";
    } else {
        signup.style.display = "none";
        login.style.display = "block";
    }
}

function signup() {
    const user = document.getElementById('signup-user').value.trim();
    const pass = document.getElementById('signup-pass').value.trim();

    if (user !== "" && pass !== "") {
        localStorage.setItem(user, pass); // Save to local storage
        localStorage.setItem('loggedInUser', user); // Mark as active session
        showWebsite();
    } else {
        alert("Please enter a valid username and password");
    }
}

function login() {
    const user = document.getElementById('login-user').value.trim();
    const pass = document.getElementById('login-pass').value.trim();
    const storedPass = localStorage.getItem(user);

    if (storedPass && storedPass === pass) {
        localStorage.setItem('loggedInUser', user);
        showWebsite();
    } else {
        alert("Invalid Username or Password");
    }
}

function showWebsite() {
    document.getElementById('auth-overlay').style.display = "none";
    document.getElementById('main-site-content').style.display = "block";
}

function logout() {
    localStorage.removeItem('loggedInUser');
    location.reload(); // Reloads page to show login screen again
}

// CHECK SESSION ON PAGE LOAD
window.onload = () => {
    if (localStorage.getItem('loggedInUser')) {
        showWebsite();
    }
}

// --- CONTACT FORM SAVE TO LOCALSTORAGE ---
// --- UPDATED CONTACT FORM SAVER ---
const contactForm = document.querySelector('#contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault(); 
        console.log("Form submitted!");

        const contactData = {
            name: document.getElementById('contact-name').value,
            email: document.getElementById('contact-email').value,
            number: document.getElementById('contact-number').value,
            address: document.getElementById('contact-address').value,
            message: document.getElementById('contact-message').value,
            date: new Date().toLocaleString()
        };

        console.log("Captured Data:", contactData);

        // Get existing or empty array
        let messages = JSON.parse(localStorage.getItem('contactMessages')) || [];
        
        // Add new
        messages.push(contactData);

        // Save
        localStorage.setItem('contactMessages', JSON.stringify(messages));
        
        console.log("Saved to LocalStorage!");
        alert("Success! Check your Application tab now.");
        contactForm.reset();
    });
} else {
    console.error("Could not find the form with ID #contact-form");
}

// --- BLOG SEARCH FUNCTION ---
function searchBlog() {
    const searchInput = document.getElementById('blog-search').value.toLowerCase();
    const blogCards = document.querySelectorAll('.blog-card');

    blogCards.forEach(card => {
        // Get the title and description text
        const title = card.querySelector('h3').innerText.toLowerCase();
        const description = card.querySelector('p').innerText.toLowerCase();

        // If search matches title OR description, show it; otherwise hide it
        if (title.includes(searchInput) || description.includes(searchInput)) {
            // use "" instead of "block" to let css handle the display type
            card.style.display = "";
        } else {
            card.style.display = "none";
        }
    });
}

function selectPackage(packageName) {
    document.getElementById('selected-package-display').value = packageName;
    // Smooth scroll to form
    document.getElementById('package-form-anchor').scrollIntoView({ behavior: 'smooth' });
}

const packageForm = document.querySelector('#package-booking-form');

if (packageForm) {
    packageForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const currentUser = localStorage.getItem('loggedInUser');
        
        const bookingData = {
            user: currentUser,
            package: document.getElementById('selected-package-display').value,
            date: document.getElementById('event-date').value,
            guests: document.getElementById('guest-count').value,
            location: document.getElementById('event-location').value,
            requests: document.getElementById('special-req').value,
            timestamp: new Date().toLocaleString()
        };

        // Save to a specific "bookings" list in LocalStorage
        let allBookings = JSON.parse(localStorage.getItem('packageBookings')) || [];
        allBookings.push(bookingData);
        localStorage.setItem('packageBookings', JSON.stringify(allBookings));

        alert(`Thank you, ${currentUser}! Your ${bookingData.package} package request has been saved.`);
        packageForm.reset();
    });
}

// --- LEARN MORE MODAL LOGIC ---
function showInfo(title, text) {
    const modal = document.getElementById('info-modal');
    document.getElementById('modal-title').innerText = title;
    document.getElementById('modal-body').innerText = text;
    modal.style.display = 'flex';
}

function closeInfo() {
    document.getElementById('info-modal').style.display = 'none';
}

// Close modal if user clicks outside the white box
window.onclick = (event) => {
    const modal = document.getElementById('info-modal');
    if (event.target == modal) {
        closeInfo();
    }
}