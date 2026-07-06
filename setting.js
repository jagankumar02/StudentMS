// ==========================================
// Settings Management System
// ==========================================

// HTML Elements
const collegeName = document.getElementById("collegeName");
const adminName = document.getElementById("adminName");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const address = document.getElementById("address");

const saveBtn = document.getElementById("saveSettings");

// ==========================================
// Load Settings
// ==========================================

function loadSettings(){

    const settings = JSON.parse(localStorage.getItem("settings"));

    if(settings){

        collegeName.value = settings.collegeName || "";
        adminName.value = settings.adminName || "";
        email.value = settings.email || "";
        phone.value = settings.phone || "";
        address.value = settings.address || "";

    }

}

// ==========================================
// Save Settings
// ==========================================

 
function saveSettings(){

    const settings={

        collegeName:collegeName.value,

        adminName:adminName.value,

        email:email.value,

        phone:phone.value,

        address:address.value

    };

    localStorage.setItem(
        "settings",
        JSON.stringify(settings)
    );

    alert("Settings Saved Successfully");

    loadSidebarProfile();

}

// ==========================================
// Reset Form
// ==========================================

function resetSettings(){

    if(confirm("Are you sure you want to reset settings?")){

        collegeName.value = "";
        adminName.value = "";
        email.value = "";
        phone.value = "";
        address.value = "";

        localStorage.removeItem("settings");

        alert("Settings Reset Successfully");

    }

}

// ==========================================
// Save Button
// ==========================================

saveBtn.addEventListener("click",saveSettings);

// ==========================================
// Load on Page Start
// ==========================================

loadSettings();