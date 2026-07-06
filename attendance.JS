// =====================================
// Attendance Management System
// =====================================

// HTML Elements
const attendanceTable = document.getElementById("attendanceTable");
const searchStudent = document.getElementById("searchStudent");
const attendanceDate = document.getElementById("attendanceDate");
const saveAttendance = document.getElementById("saveAttendance");

// Today's Date
attendanceDate.value = new Date().toISOString().split("T")[0];

// Get Students
let students = JSON.parse(localStorage.getItem("students")) || [];

// Attendance Data
let attendance = JSON.parse(localStorage.getItem("attendance")) || [];

// ===============================
// Render Students
// ===============================

function renderStudents(data){

    attendanceTable.innerHTML = "";

    if(data.length === 0){

        attendanceTable.innerHTML = `
            <tr>
                <td colspan="4" style="text-align:center;">
                    No Students Found
                </td>
            </tr>
        `;

        return;
    }

    data.forEach(student=>{

        attendanceTable.innerHTML += `

        <tr>

            <td>${student.id}</td>

            <td>${student.name}</td>

            <td>${student.course}</td>

            <td>

                <button
                class="present"
                onclick="markAttendance(${student.id},'Present')">

                Present

                </button>

                <button
                class="absent"
                onclick="markAttendance(${student.id},'Absent')">

                Absent

                </button>

            </td>

        </tr>

        `;

    });

}

renderStudents(students);

// ===============================
// Search Student
// ===============================

searchStudent.addEventListener("keyup",()=>{

    const value = searchStudent.value.toLowerCase();

    const filtered = students.filter(student=>{

        return student.name.toLowerCase().includes(value)
        || student.course.toLowerCase().includes(value);

    });

    renderStudents(filtered);

});

// ===============================
// Mark Attendance
// ===============================

function markAttendance(id,status){

    const date = attendanceDate.value;

    const index = attendance.findIndex(item=>{

        return item.id === id && item.date === date;

    });

    if(index !== -1){

        attendance[index].status = status;

    }else{

        attendance.push({

            id:id,

            date:date,

            status:status

        });

    }

    localStorage.setItem(
        "attendance",
        JSON.stringify(attendance)
    );

    alert("Attendance Marked Successfully");

}

// ===============================
// Save Attendance
// ===============================

saveAttendance.addEventListener("click",()=>{

    localStorage.setItem(
        "attendance",
        JSON.stringify(attendance)
    );

    alert("Attendance Saved Successfully");

});