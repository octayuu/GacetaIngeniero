/*======================================
        NAVBAR AL HACER SCROLL
======================================*/

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        header.style.background = "#00152d";
        header.style.height = "70px";
        header.style.transition = ".3s";

    }else{

        header.style.background = "#002147";
        header.style.height = "80px";

    }

});


/*======================================
      ANIMACIONES AL HACER SCROLL
======================================*/

const elementos = document.querySelectorAll(".about, .card");

const mostrarElemento = () => {

    elementos.forEach(elemento => {

        const posicion = elemento.getBoundingClientRect().top;
        const pantalla = window.innerHeight;

        if(posicion < pantalla - 100){

            elemento.style.opacity = "1";
            elemento.style.transform = "translateY(0px)";
            elemento.style.transition = ".8s";

        }

    });

}

elementos.forEach(elemento => {

    elemento.style.opacity = "0";
    elemento.style.transform = "translateY(40px)";

});

window.addEventListener("scroll", mostrarElemento);

mostrarElemento();


/*======================================
        BOTÓN VOLVER ARRIBA
======================================*/

const boton = document.createElement("button");

boton.innerHTML = "↑";

boton.id = "subir";

document.body.appendChild(boton);

boton.style.position = "fixed";
boton.style.bottom = "30px";
boton.style.right = "30px";
boton.style.width = "55px";
boton.style.height = "55px";
boton.style.borderRadius = "50%";
boton.style.border = "none";
boton.style.background = "#002147";
boton.style.color = "white";
boton.style.fontSize = "24px";
boton.style.cursor = "pointer";
boton.style.display = "none";
boton.style.boxShadow = "0 10px 20px rgba(0,0,0,.2)";
boton.style.zIndex = "999";

window.addEventListener("scroll", ()=>{

    if(window.scrollY > 400){

        boton.style.display="block";

    }else{

        boton.style.display="none";

    }

});

boton.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});


/*======================================
      EFECTO EN TARJETAS
======================================*/

const cards = document.querySelectorAll(".card");

cards.forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.transform="translateY(-12px) scale(1.02)";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform="translateY(0px) scale(1)";

    });

});


/*======================================
        PRÓXIMAMENTE
======================================*/

const futuras = document.querySelectorAll(".futura");

futuras.forEach(caja=>{

    caja.addEventListener("click",()=>{

        alert("Esta edición estará disponible próximamente.");

    });

});


/*======================================
      EFECTO ESCRITURA HERO
======================================*/

const titulo = document.querySelector(".hero h1");

const texto = titulo.innerHTML;

titulo.innerHTML = "";

let i = 0;

function escribir(){

    if(i < texto.length){

        titulo.innerHTML += texto.charAt(i);

        i++;

        setTimeout(escribir,40);

    }

}

window.onload = escribir;


/*======================================
      EFECTO PARALLAX SUAVE
======================================*/

window.addEventListener("scroll",()=>{

    let scroll = window.scrollY;

    document.querySelector(".hero").style.backgroundPositionY = scroll * 0.4 + "px";

});

document.querySelectorAll(".revista").forEach(function(revista){

    revista.addEventListener("click",function(){

        const enlace=this.querySelector("a").href;

        window.open(enlace,"_blank");

    });

});

/*======================================
      MENSAJE DE BIENVENIDA
======================================*/

setTimeout(()=>{

    console.log("Bienvenido a la Gaceta de Ingeniería");

},1000);