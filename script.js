
// Page load animation

window.addEventListener("load", () => {

    document.body.style.opacity = "1";

});




// Scroll Reveal Animation


const sections = document.querySelectorAll(".section, .card, .hero-content");


const reveal = () => {

    sections.forEach((item)=>{


        const top = item.getBoundingClientRect().top;


        if(top < window.innerHeight - 100){

            item.classList.add("show");

        }


    });


}



window.addEventListener("scroll", reveal);


reveal();





// Button hover effect

const buttons = document.querySelectorAll(".btn");


buttons.forEach(btn=>{


    btn.addEventListener("mouseenter",()=>{

        btn.style.transform="translateY(-5px)";

    });



    btn.addEventListener("mouseleave",()=>{

        btn.style.transform="translateY(0)";

    });



});