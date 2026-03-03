const btn1 = document.getElementById("btn1");
const btn2 = document.getElementById("btn2");
const btn3 = document.getElementById("btn3");
const btn4 = document.getElementById("btn4");
const btn5 = document.getElementById("btn5");
const btn6 = document.getElementById("btn6");

const tbl = document.getElementById("tblNumbers");

let total = 0;
let numbersArr = [];

function insertNumber() {
    const txtNumber = document.getElementById("txtNum").value;
    let regex = /^[0-9]+$/;

    if (txtNumber.match(regex)) {
        numbersArr.push(parseInt(txtNumber));
        document.getElementById("txtNum").value = "";
    } else {
        alert("Please input a positive number");
        document.getElementById("txtNum").value = "";
        return;
    }

    iterateNumbers();
}

btn1.addEventListener("click", insertNumber);

document.getElementById("txtNum").addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        insertNumber();
    }
});

btn2.addEventListener("click", () => {
    document.getElementById("txtNum").value = "";
});

btn3.addEventListener("click", () => {
    numbersArr = [];
    total = 0;

    clearTable();
    btn4.style.display = "none";
});

btn4.addEventListener("click", () => {

    if (numbersArr.length === 0) return;

    const highest = Math.max(...numbersArr);
    const lowest = Math.min(...numbersArr);

    const trTotal = document.createElement("tr");
    const trHighest = document.createElement("tr");
    const trLowest = document.createElement("tr");

    trTotal.innerHTML = `<td><b>TOTAL</b></td><td>${total}</td>`;
    trHighest.innerHTML = `<td><b>HIGHEST</b></td><td>${highest}</td>`;
    trLowest.innerHTML = `<td><b>LOWEST</b></td><td>${lowest}</td>`;

    tbl.appendChild(trTotal);
    tbl.appendChild(trHighest);
    tbl.appendChild(trLowest);

    btn4.style.display = "none";
});

btn5.addEventListener("click", () => {
    numbersArr.sort((a, b) => a - b);
    iterateNumbers();

    btn5.style.display = "none";
});

btn6.addEventListener("click", () => {
    numbersArr.sort((a, b) => b - a);
    iterateNumbers();

    tn5.style.display = "none";
});

function deleteNumber(i) {
    numbersArr.splice(i, 1);
    iterateNumbers();
}

function editNumber(i) {
    const editTxt = prompt("Enter new number: ", numbersArr[i]);
    const regex = /^[0-9]+$/;

    if (editTxt == null || editTxt == "") {
        alert("You did not input a new value!");
    } else if (editTxt.match(regex)) {
        numbersArr[i] = parseInt(editTxt);
        iterateNumbers();
    } else {
        alert("You did not input a valid number!");
    }
}

function clearTable() {
    while (tbl.hasChildNodes()) {
        tbl.removeChild(tbl.firstChild);
    }
}

function iterateNumbers() {

    clearTable();

    if (numbersArr.length === 0) {
        total = 0;
        btn4.style.display = "none";
        return;
    }

    total = 0;

    for (let i = 0; i < numbersArr.length; i++) {

        const tr = document.createElement("tr");

        const td1 = document.createElement("td");
        td1.style.width = "70px";
        td1.innerHTML = numbersArr[i];

        const td2 = document.createElement("td");
        td2.style.width = "70px";

        if (numbersArr[i] % 2 === 0) {
            td2.style.color = "green";
            td2.innerHTML = "Even";
        } else {
            td2.style.color = "blue";
            td2.innerHTML = "Odd";
        }

        const td3 = document.createElement("td");
        const btnDelete = document.createElement("button");
        btnDelete.innerHTML = "Remove";
        btnDelete.onclick = function () { deleteNumber(i); };
        td3.appendChild(btnDelete);

        const td4 = document.createElement("td");
        const btnEdit = document.createElement("button");
        btnEdit.innerHTML = "Edit";
        btnEdit.onclick = function () { editNumber(i); };
        td4.appendChild(btnEdit);

        tr.appendChild(td1);
        tr.appendChild(td2);
        tr.appendChild(td3);
        tr.appendChild(td4);

        tbl.appendChild(tr);

        total += numbersArr[i];
    }

    btn4.style.display = "inline";
}