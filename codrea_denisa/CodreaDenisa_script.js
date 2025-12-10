var imagini = ["images/poza1.png","images/poza2.png","images/poza3.png","images/poza4.png","images/poza5.png"];
var index = 0;
var timer;

var monRes = document.getElementById("mon-res");
var pozeMonitorizare = document.getElementById("poze-monitorizare");
var slideshow = document.getElementById("slideshow");
var slPoza = document.getElementById("sl-poza");

monRes.addEventListener("dblclick", function() {
    pozeMonitorizare.style.display = "none";
    slideshow.style.display = "block";

    slPoza.src = imagini[index];
    slPoza.classList.add("show"); // prima poză apare cu fade

    timer = setInterval(function() {
        slPoza.classList.remove("show"); // începe să dispară
        setTimeout(function() {
            index = (index + 1) % imagini.length;
            slPoza.src = imagini[index]; // schimbă poza
            slPoza.classList.add("show"); // apare treptat
        }, 500); // jumătate de secundă pentru fade out
    }, 3000);
});