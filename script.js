const menuBtn=document.querySelector(".menuBtn")
const navStyle=document.querySelector(".navStyle")

menuBtn.addEventListener("click",()=>{
    navStyle.classList.toggle("active")
})