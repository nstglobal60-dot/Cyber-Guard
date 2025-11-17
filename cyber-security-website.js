// Update footer year
document.getElementById('yr').innerText = new Date().getFullYear();

// Simple search demo
function searchSite() {
  const q = document.getElementById('q').value.trim();
  if(!q) return alert('Try searching: penetration, mdr, incident');
  alert('Searching site for: ' + q + '\nWe would return matching services and resources.');
}

// Contact form demo
document.getElementById('contactForm').addEventListener('submit', function(e){
  e.preventDefault();
  const f = e.target;
  const data = {name:f.name.value, company:f.company.value, email:f.email.value, service:f.service.value};
  alert('Thanks, ' + data.name + '! We received your request for: ' + data.service + '. We will contact ' + data.email + ' shortly.');
  f.reset();
});

// Reveal animations
window.addEventListener('load', () => {
  document.querySelectorAll('.fade-up').forEach((el,i)=>{
    el.style.animationDelay = (i*0.05)+'s';
    el.classList.add('visible');
  });
});
