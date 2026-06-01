document.addEventListener('DOMContentLoaded',()=>{
  const toggle=document.getElementById('menuToggle');
  const nav=document.getElementById('nav');
  if(toggle && nav){
    toggle.addEventListener('click',()=>nav.classList.toggle('show'));
    // Close the mobile menu after tapping a link (one-page navigation)
    nav.querySelectorAll('a').forEach(link=>{
      link.addEventListener('click',()=>nav.classList.remove('show'));
    });
  }
  const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();

  // Simple lightbox / modal for gallery images and the profile picture
  document.querySelectorAll('.gallery img, .profile-pic').forEach(img=>{
    img.addEventListener('click',()=>{
      const overlay=document.createElement('div');
      overlay.style.position='fixed';overlay.style.inset=0;overlay.style.background='rgba(20,8,6,.94)';overlay.style.display='flex';overlay.style.alignItems='center';overlay.style.justifyContent='center';overlay.style.zIndex=2000;overlay.style.cursor='zoom-out';overlay.style.padding='1rem';
      const big=document.createElement('img');big.src=img.src;big.alt=img.alt||'';big.style.maxWidth='90%';big.style.maxHeight='90%';big.style.borderRadius='10px';big.style.boxShadow='0 20px 60px rgba(146,59,27,.5)';overlay.appendChild(big);
      const close=()=>{overlay.remove();document.removeEventListener('keydown',onKey)};
      const onKey=(e)=>{if(e.key==='Escape')close()};
      overlay.addEventListener('click',close);
      document.addEventListener('keydown',onKey);
      document.body.appendChild(overlay);
    });
  });
});
