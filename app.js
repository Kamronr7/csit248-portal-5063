
// A85204925063 - 15.12.2026

const minPassword = 9;
const maxName = 25;
const passMark = 43;

const form = document.getElementById("registrationForm");

if (form) {
    const fullName = document.getElementById("fullName");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");
    const city = document.getElementById("city");
    const errors = document.getElementById("errors");

    const fields = [fullName, email, phone, password, confirmPassword, city];

    function validate(field) {
        const value = field.value.trim();

        if (value === "") {
            return field.name + " is required";
        }

        if (field === fullName && value.length > maxName) {
            return "Name is too long";
        }

        if (field === email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
            return "Invalid email address";
        }

        if (field === phone && !/^\d{9}$/.test(value)) {
            return "Phone must contain exactly 9 digits";
        }

        if (field === password && field.value.length < minPassword) {
            return "Password must contain at least 9 characters";
        }

        if (field === confirmPassword && field.value !== password.value) {
            return "Passwords do not match";
        }

        return "";
    }

    fields.forEach(function(field) {
        field.addEventListener("blur", function() {
            field.classList.toggle("invalid", validate(field) !== "");
        });
    });

    fullName.addEventListener("keyup", function() {
        const left = maxName - fullName.value.length;
        document.getElementById("nameCounter").textContent =
            left + " characters left";
    });

    city.addEventListener("change", function() {
        document.getElementById("selectedCity").textContent =
            city.value === "" ? "" : "You chose " + city.value;
    });

    form.addEventListener("submit", function(event) {
        event.preventDefault();
        errors.textContent = "";

        let valid = true;

        fields.forEach(function(field) {
            const error = validate(field);

            field.classList.toggle("invalid", error !== "");

            if (error !== "") {
                const li = document.createElement("li");
                li.textContent = error;
                errors.appendChild(li);
                valid = false;
            }
        });

        if (valid) {
            const name = fullName.value.trim();

            if (confirm("Register " + name + "?")) {
                location.href = "board.html?name=" + encodeURIComponent(name);
            }
        }
    });
}

function grade(marks) {
    if (marks < passMark) {
        return "Fail";
    }

    if (marks >= 75) {
        return "Distinction";
    }

    return "Pass";
}

const table = document.getElementById("studentsTable");

if (table) {
    const name = new URLSearchParams(location.search).get("name");

    document.getElementById("welcome").textContent =
        "Welcome, " + (name || "Student");

    document.getElementById("loadTime").textContent =
        "Loaded at: " + new Date().toLocaleTimeString();

    let students = [];

    function showStudents(data) {
        table.textContent = "";

        data.forEach(function(student) {
            const row = document.createElement("tr");

            const values = [
                student.name,
                student.city,
                student.marks,
                grade(student.marks)
            ];

            values.forEach(function(value) {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });

            table.appendChild(row);
        });
    }

    async function loadStudents() {
        try {
            const res = await fetch("students.json");

            if (!res.ok) {
                throw new Error("Could not load students");
            }

            students = await res.json();
            showStudents(students);

        } catch (error) {
            document.getElementById("loadError").textContent =
                "Failed to load student data";
        }
    }

    document.getElementById("sort").addEventListener("change", function() {
        const sorted = [...students];

        if (this.value === "name") {
            sorted.sort((a, b) => a.name.localeCompare(b.name));
        }

        if (this.value === "marks") {
            sorted.sort((a, b) => b.marks - a.marks);
        }

        showStudents(sorted);
    });

    document.getElementById("backButton").addEventListener("click", function() {
        history.back();
    });

    loadStudents();
}

console.log("A85204925063");
