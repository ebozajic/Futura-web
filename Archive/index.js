document.addEventListener("DOMContentLoaded", init);

function init(){

    if(localStorage.getItem("count") === null){
        localStorage.setItem("count", 0);
    }

    if(localStorage.getItem("id") === null){
        localStorage.setItem("id", 1);
    }

    document.getElementById("fanForma")
    .addEventListener("submit", posalji);

    prikaziBroj();

    prikaziFanove();
}

function prikaziBroj(){

    document.getElementById("count").innerHTML =
    localStorage.getItem("count");
}

function prikaziFanove(){

    let fanovi = document.getElementById("fanovi");

    fanovi.innerHTML = "";

    let zadnjiId = Number(localStorage.getItem("id"));

    for(let i = 1; i < zadnjiId; i++){

        let fan = localStorage.getItem(i);

        if(fan != null){

            fanovi.innerHTML +=
            "<p>" + fan + "</p>";
        }
    }
}

function posalji(e){

    e.preventDefault();

    const ime =
    document.getElementById("ime").value;

    const pjesma =
    document.getElementById("pjesma").value;

    if(ime === ""){

        alert("Upiši ime!");

        return;
    }

    alert(ime + " voli pjesmu: " + pjesma);

    let id =
    Number(localStorage.getItem("id"));

    localStorage.setItem(
        id,
        ime + " - " + pjesma
    );

    localStorage.setItem(
        "id",
        id + 1
    );

    prikaziFanove();

    document.getElementById("ime").value = "";
}

function klik(){

    let broj =
    Number(localStorage.getItem("count"));

    broj++;

    localStorage.setItem("count", broj);

    prikaziBroj();
}