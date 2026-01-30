let studentName = prompt("Enter your name:");

let subjects = ["Maths", "Science", "English"," History", "Geography"];

let marks = [];

for (let i = 0; i < subjects.length; i++) {
    marks[i] = parseInt(prompt("Enter marks for " + subjects[i]));
}

let total = 0;
for (let i = 0; i < marks.length; i++) {
    total += marks[i];
}

let average = total / subjects.length;

let result;
if (average >= 35) {
    result = "pass";
} else {
    result = "fail";
}

document.getElementById("output").innerHTML =
    "Name: " + studentName.toUpperCase() + "<br>" +
    "Subjects: " + subjects.join(", ") + "<br>" +
    "Average Marks: " + average + "<br>" +
    "Result: " + result.toUpperCase();
