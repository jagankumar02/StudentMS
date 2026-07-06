// ==========================================
// Fees Management System
// ==========================================

// Students Data
let students = JSON.parse(localStorage.getItem("students")) || [];

// Fees Data
let feesData = JSON.parse(localStorage.getItem("fees")) || [];

// HTML Elements
const feesTable = document.getElementById("feesTable");
const searchStudent = document.getElementById("searchStudent");
const totalFeesCard = document.getElementById("totalFees");
const paidFeesCard = document.getElementById("paidFees");
const pendingFeesCard = document.getElementById("pendingFees");
const saveBtn = document.getElementById("saveFees");

// ==========================================
// Initialize Students
// ==========================================

students.forEach(student => {

    const exists = feesData.find(fee => fee.id === student.id);

    if (!exists) {

        feesData.push({
            id: student.id,
            name: student.name,
            course: student.course,
            total: 0,
            paid: 0,
            due: 0,
            status: "Pending"
        });

    }

});

saveFees();

// ==========================================
// Render Table
// ==========================================

function renderTable(data) {

    feesTable.innerHTML = "";

    data.forEach(student => {

        feesTable.innerHTML += `

        <tr>

            <td>${student.id}</td>

            <td>${student.name}</td>

            <td>${student.course}</td>

            <td>
                <input
                    type="number"
                    min="0"
                    value="${student.total}"
                    onchange="updateTotalFee(${student.id}, this.value)">
            </td>

            <td>
                <input
                    type="number"
                    min="0"
                    value="${student.paid}"
                    onchange="updatePaidFee(${student.id}, this.value)">
            </td>

            <td>₹${student.due}</td>

            <td>
                <span class="${student.status === 'Paid' ? 'paid' : 'pending'}">
                    ${student.status}
                </span>
            </td>

        </tr>

        `;

    });

    updateCards();

}

renderTable(feesData);

// ==========================================
// Update Total Fee
// ==========================================

function updateTotalFee(id, value) {

    const student = feesData.find(item => item.id === id);

    if (!student) return;

    student.total = Number(value);

    if (student.paid > student.total) {
        student.paid = student.total;
    }

    student.due = student.total - student.paid;

    student.status = student.due === 0 ? "Paid" : "Pending";

    saveFees();

    renderTable(feesData);

}

// ==========================================
// Update Paid Fee
// ==========================================

function updatePaidFee(id, value) {

    const student = feesData.find(item => item.id === id);

    if (!student) return;

    student.paid = Number(value);

    if (student.paid > student.total) {
        student.paid = student.total;
    }

    student.due = student.total - student.paid;

    student.status = student.due === 0 ? "Paid" : "Pending";

    saveFees();

    renderTable(feesData);

}

// ==========================================
// Search Student
// ==========================================

searchStudent.addEventListener("keyup", () => {

    const value = searchStudent.value.toLowerCase();

    const filtered = feesData.filter(student =>

        student.name.toLowerCase().includes(value) ||
        student.course.toLowerCase().includes(value)

    );

    renderTable(filtered);

});

// ==========================================
// Summary Cards
// ==========================================

function updateCards() {

    let total = 0;
    let paid = 0;
    let due = 0;

    feesData.forEach(student => {

        total += student.total;
        paid += student.paid;
        due += student.due;

    });

    totalFeesCard.innerHTML = "₹" + total;
    paidFeesCard.innerHTML = "₹" + paid;
    pendingFeesCard.innerHTML = "₹" + due;

}

// ==========================================
// Save Fees
// ==========================================

function saveFees() {

    localStorage.setItem("fees", JSON.stringify(feesData));

}

// ==========================================
// Save Button
// ==========================================

saveBtn.addEventListener("click", () => {

    saveFees();

    alert("Fees Saved Successfully");

});