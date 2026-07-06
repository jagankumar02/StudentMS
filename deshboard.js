// ==============================
// Welcome Message
// ==============================

window.addEventListener("load", () => {

    console.log("Dashboard Loaded Successfully");

});


// ==============================
// Animated Counter
// ==============================

const studentCounter = document.getElementById("studentsCount");

let count = 0;
let target = 250;

const counter = setInterval(() => {

    count++;

    studentCounter.textContent = count;

    if(count >= target){

        clearInterval(counter);

    }

},10);


// ==============================
// Greeting
// ==============================

const hour = new Date().getHours();

if(hour < 12){

    console.log("Good Morning Admin");

}

else if(hour < 18){

    console.log("Good Afternoon Admin");

}

else{

    console.log("Good Evening Admin");

}


// ==============================
// Current Date
// ==============================

const today = new Date();

console.log(today.toDateString());


// ==============================
// Card Hover Effect
// ==============================

const cards = document.querySelectorAll(".card");

cards.forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.transform="translateY(-10px) scale(1.02)";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform="translateY(0) scale(1)";

    });

});


// ==============================
// Future Features
// ==============================

// Dark Mode

// Notifications

// Charts

// API Integration

// Student CRUD

// Attendance

// Fees

// Marks