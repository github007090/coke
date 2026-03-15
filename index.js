let info = document.querySelector("form");
info.addEventListener("submit", (e)=>{
    e.preventDefault();
    let name = document.getElementById("name").value;
    let parol = document.getElementById("password").value;
    if(name === "admin" && parol === "12345"){
        window.location.href = "index.html";
    }else{
        alert("Invalid email or password");
    }
})

