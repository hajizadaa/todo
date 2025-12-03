let inputHeader = document.querySelector("#task-header");
let inputBody = document.querySelector("#task-body");
let button = document.querySelector("#input-btn");
let taskBody = document.querySelector("body");
let list = document.querySelector("#task-list");
let form = document.querySelector("#form");
let deleteBtn = document.createElement("button");
let editBtn = document.createElement("button");
let checkBtn = document.createElement("button");

checkBtn.innerText = "✅";
checkBtn.style.border = "none";
deleteBtn.innerText = "❌";
deleteBtn.style.border = "none";
editBtn.innerText = "✎";
editBtn.style.border = "none";
list.style.listStyleType = "none";


button.addEventListener("click", (e) => {
    function DeleteButton(){
        headerElement.remove();
    }

    function CheckButton(){
        headerElement.style.color = "green";
        headerElement.style.textDecoration = "line-through";
    }

    let deleteBtn = document.createElement("button");
    let editBtn = document.createElement("button");
    let checkBtn = document.createElement("button");

    checkBtn.innerText = "✅";
    checkBtn.style.border = "none";
    deleteBtn.innerText = "❌";
    deleteBtn.style.border = "none";
    editBtn.innerText = "✎";
    editBtn.style.border = "none";
    list.style.listStyleType = "none";

    e.preventDefault();
    let headerElement = document.createElement("li");
    headerElement.innerText = inputHeader.value;
    let bodyList = document.createElement("ul");
    let bodyElement = document.createElement("li");
    bodyElement.innerText = inputBody.value;

    deleteBtn.addEventListener("click", DeleteButton)
    checkBtn.addEventListener("click", CheckButton)
    inputBody.value = "";
    inputHeader.value = "";
    bodyList.style.listStyleType = "none";
    headerElement.style.fontSize = "17px";
    bodyElement.style.fontSize = "15px";
    bodyList.append(bodyElement);
    checkBtn.style.marginLeft = "10px";
    deleteBtn.style.marginLeft = "10px";
    editBtn.style.marginLeft = "10px";
    bodyList.append(checkBtn,editBtn,deleteBtn);
    headerElement.append(bodyList);
    list.append(headerElement);
})
