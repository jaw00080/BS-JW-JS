console.log("File begin")

let firstName = "Jon";
let birthYear = 2005;
let currentYear = 2026;


function fillBlanks() {
    console.log("fillBlanks begin")

    const nameSpan = document.getElementById("blank1")
    nameSpan.innerText = firstName;

    const yearSpan = document.getElementById("blank2")

    yearSpan.innerText = birthYear;

    console.log("fillBlanks ends")
}

function howOld() {
    console.log("howOld begins")

    let years = currentYear - birthYear;

    alert(years);

    console.log("howOld ends")
}

function changeGlobals() {
    console.log("changeGlobals begins")

    firstName = "Todd";
    birthYear = 2000;
    currentYear = 2030;

    console.log("changeGlobals ends")
}

function defaultGlobals() {
    console.log("defaultGlobals begins")

    firstName = "Jon"
    birthYear = 2005;
    currentYear = 2026;

    console.log("defaultGlobals ends")
}



console.log("File end") 