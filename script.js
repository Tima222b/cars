var slideIndex1 = 1;
showSlides1(slideIndex1);

function plusSlides1(n) {
  showSlides1(slideIndex1 += n);
}

function currentSlide1(n) {
  showSlides1(slideIndex1 = n);
}

function showSlides1(n) {
  var i;
  var slides1 = document.getElementsByClassName("mySlides1");
  var dots1 = document.getElementsByClassName("dot1");
  if (n > slides1.length) {slideIndex1 = 1}    
  if (n < 1) {slideIndex1 = slides1.length}
  for (i = 0; i < slides1.length; i++) {
      slides1[i].style.display = "none";  
  }
  for (i = 0; i < dots1.length; i++) {
      dots1[i].className = dots1[i].className.replace(" active1", "");
  }
  slides1[slideIndex1-1].style.display = "block";  
  dots1[slideIndex1-1].className += " active1";
}



function myFunction(x) {
  var vkladka1q = document.getElementById("vkladka1q");
  var vkladka2q = document.getElementById("vkladka2q");
  var vkladka3q = document.getElementById("vkladka3q");


  if(x==1) {
    vkladka1q.style.display = "flex";
    vkladka2q.style.display = "none";
    vkladka3q.style.display = "none";
    document.getElementsByClassName("buttonvkladka1")[0].classList.add("active1");
    document.getElementsByClassName("buttonvkladka2")[0].classList.remove("active1");
    document.getElementsByClassName("buttonvkladka3")[0].classList.remove("active1");

    document.getElementsByClassName("buttonvkladka1")[1].classList.remove("active1");
    document.getElementsByClassName("buttonvkladka2")[1].classList.remove("active1");
    document.getElementsByClassName("buttonvkladka3")[1].classList.remove("active1");

    document.getElementsByClassName("buttonvkladka1")[2].classList.remove("active1");
    document.getElementsByClassName("buttonvkladka2")[2].classList.remove("active1");
    document.getElementsByClassName("buttonvkladka3")[2].classList.remove("active1");
  }

  else if(x==2) {
    vkladka1q.style.display = "none";
    vkladka2q.style.display = "flex";
    vkladka3q.style.display = "none";
    document.getElementsByClassName("buttonvkladka1")[1].classList.remove("active1");
    document.getElementsByClassName("buttonvkladka2")[1].classList.add("active1");
    document.getElementsByClassName("buttonvkladka3")[1].classList.remove("active1");

    document.getElementsByClassName("buttonvkladka1")[0].classList.remove("active1");
    document.getElementsByClassName("buttonvkladka2")[0].classList.remove("active1");
    document.getElementsByClassName("buttonvkladka3")[0].classList.remove("active1");

    document.getElementsByClassName("buttonvkladka1")[2].classList.remove("active1");
    document.getElementsByClassName("buttonvkladka2")[2].classList.remove("active1");
    document.getElementsByClassName("buttonvkladka3")[2].classList.remove("active1");
  }

  else {
    vkladka1q.style.display = "none";
    vkladka2q.style.display = "none";
    vkladka3q.style.display = "flex";
    document.getElementsByClassName("buttonvkladka1")[2].classList.remove("active1");
    document.getElementsByClassName("buttonvkladka2")[2].classList.remove("active1");
    document.getElementsByClassName("buttonvkladka3")[2].classList.add("active1");

    document.getElementsByClassName("buttonvkladka1")[0].classList.remove("active1");
    document.getElementsByClassName("buttonvkladka2")[0].classList.remove("active1");
    document.getElementsByClassName("buttonvkladka3")[0].classList.remove("active1");

    document.getElementsByClassName("buttonvkladka1")[1].classList.remove("active1");
    document.getElementsByClassName("buttonvkladka2")[1].classList.remove("active1");
    document.getElementsByClassName("buttonvkladka3")[1].classList.remove("active1");
  }

}

function myFunc() {
  document.getElementsByClassName("buttonvkladka1")[0].classList.add("active1");
  document.getElementsByClassName("model-number")[1].click();
}







var swiper = new Swiper('.swiper-container1', {
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  loop: true, // Бесконечный цикл слайдов
});

var swiper = new Swiper('.swiper-container2', {
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  loop: true, // Бесконечный цикл слайдов
});

var swiper = new Swiper('.swiper-container3', {
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  loop: true, // Бесконечный цикл слайдов
});

var swiper = new Swiper('.swiper-container4', {
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  loop: true, // Бесконечный цикл слайдов
});

var swiper = new Swiper('.swiper-container5', {
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  loop: true, // Бесконечный цикл слайдов
});


const modelNumber1 = document.querySelector("#model-vkladka .model-number:nth-child(1)"); //Кнопка 1

const modelNumber2 = document.querySelector("#model-vkladka .model-number:nth-child(2)"); //Кнопка 2

const modelNumber3 = document.querySelector("#model-vkladka .model-number:nth-child(3)"); //Кнопка 3

const modelNumber4 = document.querySelector("#model-vkladka .model-number:nth-child(4)"); //Кнопка 4

const modelNumber5 = document.querySelector("#model-vkladka .model-number:nth-child(5)"); //Кнопка 5



const swiperContainer1 = document.querySelector(".swiper-container1"); //Слайдер 1

const swiperContainer2 = document.querySelector(".swiper-container2"); //Слайдер 2

const swiperContainer3 = document.querySelector(".swiper-container3"); //Слайдер 2

const swiperContainer4 = document.querySelector(".swiper-container4"); //Слайдер 2

const swiperContainer5 = document.querySelector(".swiper-container5"); //Слайдер 2


modelNumber1.addEventListener("click", function(){
  swiperContainer1.style.display = "block";
  swiperContainer2.style.display = "none";
  swiperContainer3.style.display = "none";
  swiperContainer4.style.display = "none";
  swiperContainer5.style.display = "none";
  document.getElementsByClassName("model-number")[0].classList.add("active-number");
  document.getElementsByClassName("model-number")[1].classList.remove("active-number");
  document.getElementsByClassName("model-number")[2].classList.remove("active-number");
  document.getElementsByClassName("model-number")[3].classList.remove("active-number");
  document.getElementsByClassName("model-number")[4].classList.remove("active-number");
  document.getElementById("model-peugeot").innerHTML = "Peugeot 2008";
  document.getElementById("cena-peugeot").innerHTML = "800 000 000 сум";
});

modelNumber2.addEventListener("click", function(){
  swiperContainer1.style.display = "none";
  swiperContainer2.style.display = "block";
  swiperContainer3.style.display = "none";
  swiperContainer4.style.display = "none";
  swiperContainer5.style.display = "none";
  document.getElementsByClassName("model-number")[0].classList.remove("active-number");
  document.getElementsByClassName("model-number")[1].classList.add("active-number");
  document.getElementsByClassName("model-number")[2].classList.remove("active-number");
  document.getElementsByClassName("model-number")[3].classList.remove("active-number");
  document.getElementsByClassName("model-number")[4].classList.remove("active-number");
  document.getElementById("model-peugeot").innerHTML = "Peugeot 408";
  document.getElementById("cena-peugeot").innerHTML = "от 700 000 000 сум";
});

modelNumber3.addEventListener("click", function(){
  swiperContainer1.style.display = "none";
  swiperContainer2.style.display = "none";
  swiperContainer3.style.display = "block";
  swiperContainer4.style.display = "none";
  swiperContainer5.style.display = "none";
  document.getElementsByClassName("model-number")[0].classList.remove("active-number");
  document.getElementsByClassName("model-number")[1].classList.remove("active-number");
  document.getElementsByClassName("model-number")[2].classList.add("active-number");
  document.getElementsByClassName("model-number")[3].classList.remove("active-number");
  document.getElementsByClassName("model-number")[4].classList.remove("active-number");
  document.getElementById("model-peugeot").innerHTML = "Peugeot 508";
  document.getElementById("cena-peugeot").innerHTML = "750 000 000 сум";
});

modelNumber4.addEventListener("click", function(){
  swiperContainer1.style.display = "none";
  swiperContainer2.style.display = "none";
  swiperContainer3.style.display = "none";
  swiperContainer4.style.display = "block";
  swiperContainer5.style.display = "none";
  document.getElementsByClassName("model-number")[0].classList.remove("active-number");
  document.getElementsByClassName("model-number")[1].classList.remove("active-number");
  document.getElementsByClassName("model-number")[2].classList.remove("active-number");
  document.getElementsByClassName("model-number")[3].classList.add("active-number");
  document.getElementsByClassName("model-number")[4].classList.remove("active-number");
  document.getElementById("model-peugeot").innerHTML = "Peugeot 3008";
  document.getElementById("cena-peugeot").innerHTML = "900 000 000 сум";
});

modelNumber5.addEventListener("click", function(){
  swiperContainer1.style.display = "none";
  swiperContainer2.style.display = "none";
  swiperContainer3.style.display = "none";
  swiperContainer4.style.display = "none";
  swiperContainer5.style.display = "block";
  document.getElementsByClassName("model-number")[0].classList.remove("active-number");
  document.getElementsByClassName("model-number")[1].classList.remove("active-number");
  document.getElementsByClassName("model-number")[2].classList.remove("active-number");
  document.getElementsByClassName("model-number")[3].classList.remove("active-number");
  document.getElementsByClassName("model-number")[4].classList.add("active-number");
  document.getElementById("model-peugeot").innerHTML = "Peugeot 5008";
  document.getElementById("cena-peugeot").innerHTML = "950 000 000 сум";
});