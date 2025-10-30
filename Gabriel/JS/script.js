let menu = document.querySelector('#menu-btn');
let navbar = document.querySelector('.navbar');

menu.onclick = () => {
    menu.classList.toggle('fa-times');
    navbar.classList.toggle('active');
}
document.querySelector('#login-btn').onclick = () =>{
    document.querySelector('.login-form-container').classList.toggle('active');

}
document.querySelector('#close-login-form').onclick = () =>{
    document.querySelector('.login-form-container').classList.remove('active');
}
window.onscroll = () => {

    if(window.scrollY > 0){
        document.querySelector('.header').classList.add('active');
    }else{
         document.querySelector('.header').classList.remove('active');
    }


    menu.classList.remove('fa-times');
    navbar.classList.remove('active');
}
window.onload = () => {

    if(window.scrollY > 0){
        document.querySelector('.header').classList.add('active');
    }else{
         document.querySelector('.header').classList.remove('active');
    }

}
document.querySelector('.home').onmousemove = (e) =>{
    document.querySelectorAll('.home-parallax').forEach(elm =>{
      let speed = elm.getAttribute('data-speed');

      let x = (window.innerWidth - e.pageX * speed ) / 90;
      let y = (window.innerHeight - e.pageY * speed ) / 90;

      elm.style.transform = 'translateX(${y}px) translateY(${x}px)';

    });

};
document.querySelector('.home').onmouseleave = () =>{
    document.querySelectorAll('.home-parallax').forEach(elm =>{

      elm.style.transform = 'translateX(0px) translateY(0px)';

    });

};
var swiper = new Swiper(".vehicles-slider", {
      slidesPerView: 1,
      spaceBetween: 20, 
      loop: true,
      grabCursor: true,
      centeredSlides: true,
      autoplay: {
        delay: 9500,
        disableOnInteraction: false,
      },
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      breakpoints: {
        0: {
          slidesPerView: 1,
        },
        768: {
          slidesPerView: 2,
        },
        991: {
          slidesPerView: 3,
        },
      },
    });

var swiper = new Swiper(".featured-slider", {
      slidesPerView: 1,
      spaceBetween: 20,
      loop: true,
      grabCursor: true,
      centeredSlides: true,
      autoplay: {
        delay: 9500,
        disableOnInteraction: false,
      },
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      breakpoints: {
        0: {
          slidesPerView: 1,
        },
        768: {
          slidesPerView: 2,
        },
        991: {
          slidesPerView: 3,
        },
      },
    });


    (function(){
    emailjs.init("2sJyn4BXp4uLV-VB2"); // Your Public Key
})();

document.getElementById("contact-form").addEventListener("submit", function(e) {
    e.preventDefault();

    emailjs.sendForm("service_jdkrkp7", "template_v85ovgc", this)
    .then(() => {
        alert("✅ Message sent successfully!");
        this.reset();
    }, (error) => {
        alert("❌ Failed to send message. Please try again later.");
        console.error("EmailJS error:", error);
    });
});
