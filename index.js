const notesContainer = document.querySelector(".notes-container")
const createButton = document.querySelector(".btn")
let notes = document.querySelectorAll("inputBox")

createButton.addEventListener("click",()=>{
    let inputBox = document.createElement("p")
    let img = document.createElement("img")
    inputBox.className = "inputBox"
    inputBox.setAttribute("contenteditable","true")
    img.src = "images/delete.png"
    notesContainer.appendChild(inputBox).appendChild(img)
    saveData()
})

notesContainer.addEventListener("click",(e)=>{
    if(e.target.tagName === "IMG"){
        e.target.parentElement.remove()
        saveData()
    }
})

notesContainer.addEventListener("keyup",(e)=>{
    if(e.target.tagName === "P"){
        saveData()
    }
})

notesContainer.addEventListener("keydown",(e)=>{
    if(e.key === "Enter"){
        document.execCommand("insertLineBreak")
        e.preventDefault()
        saveData()
    }
})

function saveData(){
    localStorage.setItem("data",notesContainer.innerHTML)
}

function showData(){
    notesContainer.innerHTML = localStorage.getItem("data")
}

showData()