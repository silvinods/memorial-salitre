  (function(){
    // Navbar dinâmica: quando rolar, adiciona classe fixed opcional? Mantemos apenas efeito visual.
    const navbar = document.getElementById('mainNavbar');
    window.addEventListener('scroll', () => {
      if(window.scrollY > 50) {
        navbar.classList.add('navbar-scrolled');
      } else {
        navbar.classList.remove('navbar-scrolled');
      }
    });

    // Galeria com modal de clique
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => {
      item.addEventListener('click', (e) => {
        const img = item.querySelector('img');
        if(img) {
          const modal = document.createElement('div');
          modal.style.position = 'fixed';
          modal.style.top = '0';
          modal.style.left = '0';
          modal.style.width = '100%';
          modal.style.height = '100%';
          modal.style.backgroundColor = 'rgba(0,0,0,0.88)';
          modal.style.display = 'flex';
          modal.style.alignItems = 'center';
          modal.style.justifyContent = 'center';
          modal.style.zIndex = '10000';
          modal.style.cursor = 'pointer';
          const modalImg = document.createElement('img');
          modalImg.src = img.src;
          modalImg.alt = img.alt;
          modalImg.style.maxWidth = '90%';
          modalImg.style.maxHeight = '90%';
          modalImg.style.borderRadius = '20px';
          modalImg.style.boxShadow = '0 25px 45px black';
          modal.appendChild(modalImg);
          document.body.appendChild(modal);
          modal.addEventListener('click', () => modal.remove());
        }
      });
    });
  })();