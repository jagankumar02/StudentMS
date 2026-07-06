 
const loginBtn = document.getElementById("loginBtn");

loginBtn.addEventListener("click", () => {
    window.location.href = "login.html";
});

// ==============================
// Load Sidebar Profile
// ==============================

function loadSidebarProfile(){

    const settings = JSON.parse(localStorage.getItem("settings"));

    if(settings){

        const admin = document.getElementById("sidebarAdminName");
        const college = document.getElementById("sidebarCollege");

        if(admin){
            admin.innerText = settings.adminName;
        }

        if(college){
            college.innerText = settings.collegeName;
        }

    }

}

loadSidebarProfile();