const showDialog = document.querySelector(".fa-bars")
const hideDialog = document.querySelector(".fa-x")
const Dialog = document.querySelector("dialog")

showDialog.addEventListener('click', ()=>{
  Dialog.showModal()
})
hideDialog.addEventListener('click', ()=>{
  Dialog.close()
})

const navMenu = document.querySelectorAll('.nav-links')
console.log(navMenu)

navMenu.forEach(clickedNav => {
  clickedNav.addEventListener('click', () => {
    const clickedHref = clickedNav.getAttribute('href');
    navMenu.forEach(nav => {
      nav.classList.remove('active');
    });
    navMenu.forEach(nav => {
      if (nav.getAttribute('href') === clickedHref) {
        nav.classList.add('active');
      }
    });
  });
});

window.addEventListener('resize', ()=>{
  if (window.innerWidth > 800) {
    Dialog.close()
  }
})
