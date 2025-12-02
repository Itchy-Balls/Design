// script.js - simple auth with localStorage and nav control
document.addEventListener('DOMContentLoaded', ()=> {
  updateNav();
});

/* update navbar: show Logout if logged in */
function updateNav(){
  const nav = document.querySelector('nav .menu');
  if(!nav) return;
  const isLogged = localStorage.getItem('isLogged') === '1';
  // remove existing dynamic items
  const existing = nav.querySelectorAll('.dynamic');
  existing.forEach(e => e.remove());

  if(isLogged){
    const name = localStorage.getItem('userName') || 'User';
   
    const greet = document.createElement('button'); greet.classList.add('dynamic');
    greet.textContent = `Hi, ${name}`;
    greet.style.color = '#fff';
    greet.onclick = ()=> {};
    const logout = document.createElement('button'); logout.classList.add('dynamic');
    logout.textContent = 'Logout';
    logout.onclick = ()=> { localStorage.removeItem('isLogged'); localStorage.removeItem('userName'); updateNav(); window.location.href='index.html'; };
    nav.appendChild(greet);
    nav.appendChild(logout);
  } else {
  
  }
}


function signupUser(name, email, pass){
  if(!email || !pass || !name){ alert('Isi semua data!'); return false; }
  localStorage.setItem('userEmail', email);
  localStorage.setItem('userPass', pass);
  localStorage.setItem('userName', name);
  alert('Akun berhasil dibuat — silakan login.');
  return true;
}

function loginUser(email, pass){
  const savedEmail = localStorage.getItem('userEmail');
  const savedPass = localStorage.getItem('userPass');
  if(email === savedEmail && pass === savedPass){
    localStorage.setItem('isLogged','1');
 
    updateNav();
    return true;
  } else return false;
}
