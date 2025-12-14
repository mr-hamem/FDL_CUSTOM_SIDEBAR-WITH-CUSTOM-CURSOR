// // password show and hide js starts here
// let passwordBtn = document.querySelector(`.password_wrapper button`)
// let passwordInput = document.querySelector(`.password_wrapper input`)
// function passwordShowAndHide() { 
//     if (passwordInput.type == "password") {
//         passwordInput.type = "text"
//         passwordBtn.innerHTML = `<i class="bi bi-eye-fill"></i>`
//     } else { 
//         passwordBtn.innerHTML=`<i class="bi bi-eye-slash-fill"></i>`
//         passwordInput.type = "password"
//     }
// }
// passwordBtn.addEventListener('click', passwordShowAndHide)
// // password show and hide js ends here
// // increase and decrease button functionality js starts here
// let increaseBtn = document.querySelector('.increaseBtn')
// let cartInput = document.querySelector('.counter input')
// function addToCart() {
//     if (cartInput.value >= 20) {

//     } else { 

//         cartInput.value = Number(cartInput.value) + 1
//     }
// }
// increaseBtn.addEventListener('click', addToCart)
// let decreaseBtn = document.querySelector('.decreaseBtn')
// function removeFromCart() { 
//     if (cartInput.value <= 1) {
//     } else {
//         cartInput.value = Number(cartInput.value) - 1
//      }
// }
// decreaseBtn.addEventListener('click', removeFromCart)
// function backToOne() { 
//     if (cartInput.value <= 0 || cartInput.value >= 20) {
//         cartInput.value= 1
//      }
// }
// cartInput.addEventListener('keyup', backToOne)
// increase and decrease button functionality js ends here
// custom cursor design js starts here
let cursor = document.querySelector('.cursor')
let cursorSmall = document.querySelector('.cursorSmall')
function cursorMove(event) {
    let top = event.clientY
    let left = event.clientX
    cursor.style.top = top + `px`;
    cursor.style.left = left + `px`;
    cursorSmall.style.top = top + `px`;
    cursorSmall.style.left = left + `px`;
 }
document.addEventListener('mousemove', cursorMove)
// custom cursor design js ends here

// nav or sidebar js starts here
let navBtn = document.querySelector('nav button')
let sideBar = document.querySelector('.sidebar')
let cancelBtn = document.querySelector(".sidebarCnt button")
function openSideBar() { 
    sideBar.classList.add('show')
}
navBtn.addEventListener('click', openSideBar)
function closeSideBar() {
    sideBar.classList.remove('show')
 }
cancelBtn.addEventListener('click', closeSideBar)
sideBar.addEventListener('click', closeSideBar)
// nav or sidebar js ends here