
// 1. Array of Objects

const enrollments = [
    {
        studentName: "Arun",
        rollNumber: "101",
        courseName: "JavaScript",
        department: "CSE",
        status: "Enrolled"
    },

    {
        studentName: "Priya",
        rollNumber: "102",
        courseName: "React JS",
        department: "CSE",
        status: "Enrolled"
    },

    {
        studentName: "Kumar",
        rollNumber: "103",
        courseName: "JavaScript",
        department: "CSE",
        status: "Pending"
    },

    {
        studentName: "Divya",
        rollNumber: "104",
        courseName: "Python",
        department: "IT",
        status: "Enrolled"
    },

    {
        studentName: "Ravi",
        rollNumber: "105",
        courseName: "Python",
        department: "IT",
        status: "Enrolled"
    }
];


// 2. Get HTML Elements

const department = document.getElementById("department");

const studentData = document.getElementById("studentData");

const statistics = document.getElementById("statistics");


// 3. Display Students

function displayStudents() {

    let dept = department.value;

    // filter() - Filter by department

    let filtered = enrollments.filter(student =>
        dept === "All" ||
        student.department === dept
    );


    // map() - Display student records

    studentData.innerHTML = filtered.map(student => `
        <tr>
            <td>${student.studentName}</td>
            <td>${student.rollNumber}</td>
            <td>${student.courseName}</td>
            <td>${student.department}</td>
            <td>${student.status}</td>
        </tr>
    `).join("");


    // map() - Get JavaScript students

    let jsStudents = enrollments
        .filter(student =>
            student.courseName === "JavaScript"
        )
        .map(student => student.studentName);


    // reduce() - Count enrolled JavaScript students

    let total = enrollments.reduce((count, student) => {

        return student.courseName === "JavaScript" &&
               student.status === "Enrolled"
               ? count + 1 : count;

    }, 0);


    // reduce() - Department enrollment count

    let enrolled = filtered.reduce((count, student) => {

        return student.status === "Enrolled"
               ? count + 1 : count;

    }, 0);


    // Display Statistics

    statistics.innerHTML = `
        <p><strong>Selected Department:</strong>
        ${dept}</p>

        <p><strong>Total Students:</strong>
        ${filtered.length}</p>

        <p><strong>Student Names:</strong>
        ${filtered.map(s => s.studentName).join(", ") || "None"}
        </p>

        <p><strong>JavaScript Students:</strong>
        ${jsStudents.join(", ")}
        </p>

        <p><strong>Total Enrolled in JavaScript:</strong>
        ${total}
        </p>

        <p><strong>Enrolled Students in Selected Department:</strong>
        ${enrolled}
        </p>
    `;
}


// 4. Department Change Event

department.addEventListener("change", displayStudents);


// 5. Initial Display

displayStudents();
