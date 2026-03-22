let student = "Jibu";
let course = "JavaScript";
let year = 2026;

console.log("Welcome " + student + " to the " + course + " course");

document.getElementById("changeBtn").onclick = function() {
    document.getElementById("title").innerText = "JavaScript is controlling this page!";
};

document.getElementById("clickBtn").addEventListener("click", function() {
    document.getElementById("text").innerText = "You clicked the button!";
});

document.getElementById("calcBtn").onclick = function() {
    let n1 = Number(document.getElementById("num1").value);
    let n2 = Number(document.getElementById("num2").value);

    let output = "";
    output += "Addition = " + (n1 + n2) + "<br>";
    output += "Subtraction = " + (n1 - n2) + "<br>";
    output += "Multiplication = " + (n1 * n2) + "<br>";
    output += "Division = " + (n1 / n2);

    document.getElementById("result").innerHTML = output;
};
document.getElementById("addTask").onclick = function() {
    let task = document.getElementById("taskInput").value;

    let li = document.createElement("li");
    li.innerText = task;
    li.onclick = function() {
    li.classList.toggle("completed");
};

    document.getElementById("list").appendChild(li);
};