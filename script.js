const navLinks =document.querySelector(".nav-menu .nav-link");
const menuOpenButton =document.querySelector("#menu-open-btton");
const menuCloseButton =document.querySelector("#menu-close-btton");
menuOpenButton.addEventListener("click",()=>{
    document.body.classList.toggle("show-mobile-menu");
});
menuCloseButton.addEventListener("click",()=> menuOpenButton.click());
navLinks .foeEach(link =>{
    link.addEventListener("click",() => menuOpenButton.click());
});
