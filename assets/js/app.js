// const cl = console.log;
const sideBarToggleBtn = document.getElementById('sideBarToggleBtn');
const closeIcon = document.getElementById('closeIcon');
const sideBar = document.getElementById('sideBar');
const backDrop = document.getElementById('backDrop');


 const onSideBarToggle = () =>{
      sideBar.classList.toggle('active');
      backDrop.classList.toggle('active');
 }
  
 

sideBarToggleBtn.addEventListener('click', onSideBarToggle);
closeIcon.addEventListener('click', onSideBarToggle);
backDrop.addEventListener('click', onSideBarToggle);
