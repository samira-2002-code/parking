

let input = document.getElementById("im");
let option = document.getElementById("options");
let button = document.getElementById("A");
let duration = document.getElementById("duration");
let vehicules = JSON.parse(localStorage.getItem("vehicules")) || [];

button.addEventListener("click", () => {
    let immatriculation = input.value;
    let type = option.value;

    let vehicule = {
        plateNumber: immatriculation,
        type: type,
        enteryTime: new Date().toLocaleString("en-CA"),
        exitTime: duration,
    };
    vehicules.push(vehicule);


    localStorage.setItem("vehicules",JSON.stringify(vehicules))
    

     window.location="index2.html"
});
