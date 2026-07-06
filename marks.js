// Load Students
let students = JSON.parse(localStorage.getItem("students")) || [];

const marksTable = document.getElementById("marksTable");
const saveBtn = document.getElementById("saveMarks");
const search = document.getElementById("searchStudent");

// Render Table
function renderTable(data){

    marksTable.innerHTML="";

    data.forEach(student=>{

        marksTable.innerHTML += `

        <tr>

        <td>${student.id}</td>

        <td>${student.name}</td>

        <td>${student.course}</td>

        <td><input type="number" class="math" min="0" max="100"></td>

        <td><input type="number" class="science" min="0" max="100"></td>

        <td><input type="number" class="english" min="0" max="100"></td>

        <td>0</td>

        <td>0%</td>

        <td class="grade">-</td>

        </tr>

        `;

    });

}

renderTable(students);

// Search
search.addEventListener("keyup",()=>{

    let value=search.value.toLowerCase();

    let filtered=students.filter(student=>{

        return student.name.toLowerCase().includes(value);

    });

    renderTable(filtered);

});

// Save
saveBtn.addEventListener("click",()=>{

    const rows=document.querySelectorAll("#marksTable tr");

    let marks=[];

    rows.forEach(row=>{

        const id=row.cells[0].innerText;

        const name=row.cells[1].innerText;

        const math=Number(row.querySelector(".math").value)||0;
        const science=Number(row.querySelector(".science").value)||0;
        const english=Number(row.querySelector(".english").value)||0;

        const total=math+science+english;
        const percentage=(total/3).toFixed(2);

        let grade="F";

        if(percentage>=90) grade="A+";
        else if(percentage>=80) grade="A";
        else if(percentage>=70) grade="B";
        else if(percentage>=60) grade="C";
        else if(percentage>=40) grade="D";

        row.cells[6].innerText=total;
        row.cells[7].innerText=percentage+"%";
        row.cells[8].innerText=grade;

        marks.push({
            id,
            name,
            math,
            science,
            english,
            total,
            percentage,
            grade
        });

    });

    localStorage.setItem("marks",JSON.stringify(marks));

    alert("Marks Saved Successfully");

});