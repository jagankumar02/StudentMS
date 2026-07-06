// =====================================
// Student Management System
// students.js
// =====================================

// Student Data
let students = JSON.parse(localStorage.getItem("students")) || [

    {
        id:101,
        photo:"https://i.pravatar.cc/50?img=1",
        name:"Rahul Sharma",
        course:"BCA",
        age:20,
        status:"Active"
    },

    {
        id:102,
        photo:"https://i.pravatar.cc/50?img=2",
        name:"Priya Singh",
        course:"B.Tech",
        age:19,
        status:"Active"
    },

    {
        id:103,
        photo:"https://i.pravatar.cc/50?img=3",
        name:"Aman Kumar",
        course:"BBA",
        age:21,
        status:"Inactive"
    }

];

// HTML Elements

const table = document.getElementById("studentTable");
const searchInput = document.getElementById("searchInput");
const addBtn = document.getElementById("addStudentBtn");
const modal = document.getElementById("studentModal");
const closeModal = document.getElementById("closeModal");
const studentForm = document.getElementById("studentForm");

const studentName = document.getElementById("studentName");
const studentCourse = document.getElementById("studentCourse");
const studentAge = document.getElementById("studentAge");
const studentPhoto = document.getElementById("studentPhoto");
// =====================================
// Save Local Storage
// =====================================

function saveStudents(){

    localStorage.setItem("students",JSON.stringify(students));

}

// =====================================
// Render Students
// =====================================

function renderStudents(data){

    table.innerHTML="";

    data.forEach((student,index)=>{

        table.innerHTML += `

        <tr>

            <td>${student.id}</td>

            <td>

                <img src="${student.photo}">

            </td>

            <td>${student.name}</td>

            <td>${student.course}</td>

            <td>${student.age}</td>

            <td>

                <span class="active-status">

                    ${student.status}

                </span>

            </td>

            <td>

                <button class="edit"
                onclick="editStudent(${index})">

                    <i class="fa-solid fa-pen"></i>

                </button>

                <button class="delete"
                onclick="deleteStudent(${index})">

                    <i class="fa-solid fa-trash"></i>

                </button>

            </td>

        </tr>

        `;

    });

}

renderStudents(students);

// =====================================
// Search
// =====================================

searchInput.addEventListener("keyup",()=>{

    let value = searchInput.value.toLowerCase();

    let filtered = students.filter(student=>{

        return student.name.toLowerCase().includes(value)
        || student.course.toLowerCase().includes(value);

    });

    renderStudents(filtered);

});

// =====================================
// Delete
// =====================================

function deleteStudent(index){

    let check = confirm("Delete this student?");

    if(check){

        students.splice(index,1);

        saveStudents();

        renderStudents(students);

    }

}

// =====================================
// Edit
// =====================================

function editStudent(index){

    let newName = prompt("Enter New Name",students[index].name);

    if(newName){

        students[index].name = newName;

        saveStudents();

        renderStudents(students);

    }

}

// =====================================
// Add Student
// =====================================

// Open Modal

addBtn.addEventListener("click",()=>{

    studentForm.reset();

    modal.style.display="flex";

});

// Close Modal

closeModal.addEventListener("click",()=>{

    modal.style.display="none";

});

window.addEventListener("click",(e)=>{

    if(e.target===modal){

        modal.style.display="none";

    }

});

// Save Student

studentForm.addEventListener("submit",(e)=>{

    e.preventDefault();

    students.push({

        id:Date.now(),

        photo:studentPhoto.value || "https://i.pravatar.cc/50",

        name:studentName.value,

        course:studentCourse.value,

        age:studentAge.value,

        status:"Active"

    });

    saveStudents();

    renderStudents(students);

    modal.style.display="none";

});