document.addEventListener('DOMContentLoaded', () => {

  // 1. Loader Logic
  const loaderBar = document.getElementById('loaderBar');
  const loader = document.getElementById('loader');
  
  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.random() * 15;
    if(progress > 100) progress = 100;
    loaderBar.style.width = `${progress}%`;
    
    if(progress === 100) {
      clearInterval(interval);
      setTimeout(() => {
        gsap.to(loader, { opacity: 0, duration: 1, onComplete: () => {
          loader.style.display = 'none';
          initHeroAnimations();
        }});
      }, 500);
    }
  }, 100);

  // 2. Navbar & Mobile Menu
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    if(window.scrollY > 50) {
      navbar.classList.add('scrolled');
      backToTop.classList.add('visible');
    } else {
      navbar.classList.remove('scrolled');
      backToTop.classList.remove('visible');
    }
  });

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });

  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // 3. Three.js Setup
  function initThreeJS(canvasId, createGeometryCallback, color) {
    const canvas = document.getElementById(canvasId);
    if(!canvas) return null;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(window.devicePixelRatio);
    const parent = canvas.parentElement;
    renderer.setSize(parent.clientWidth, parent.clientHeight);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, parent.clientWidth / parent.clientHeight, 0.1, 1000);
    camera.position.z = 5;

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);
    const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
    dirLight.position.set(5, 5, 5);
    scene.add(dirLight);

    const object = createGeometryCallback(color);
    scene.add(object);

    window.addEventListener('resize', () => {
      if(!canvas.parentElement) return;
      const width = canvas.parentElement.clientWidth;
      const height = canvas.parentElement.clientHeight;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    });

    return { renderer, scene, camera, object };
  }

  // Hero Canvas
  const heroScene = initThreeJS('heroCanvas', () => {
    const group = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({ 
      color: 0xd4af37, 
      wireframe: true,
      transparent: true,
      opacity: 0.3
    });
    const geo = new THREE.IcosahedronGeometry(2, 1);
    const mesh = new THREE.Mesh(geo, mat);
    group.add(mesh);
    
    const particlesGeo = new THREE.BufferGeometry();
    const particlesCount = 200;
    const posArray = new Float32Array(particlesCount * 3);
    for(let i=0; i<particlesCount*3; i++) {
      posArray[i] = (Math.random() - 0.5) * 10;
    }
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const particlesMat = new THREE.PointsMaterial({ size: 0.02, color: 0xffffff });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    group.add(particles);

    return group;
  });



  // Services Canvases (Removed, now using CSS 3D Coins)

  // Animation Loop for Three.js
  function animate3D() {
    requestAnimationFrame(animate3D);

    if(heroScene) {
      heroScene.object.rotation.y += 0.002;
      heroScene.object.rotation.x += 0.001;
      heroScene.renderer.render(heroScene.scene, heroScene.camera);
    }

  }
  animate3D();

  // 4. GSAP Animations
  gsap.registerPlugin(ScrollTrigger);

  function initHeroAnimations() {
    gsap.from(".hero-badge", { y: -20, opacity: 0, duration: 1, ease: "power3.out" });
    gsap.from(".hero-title", { y: 50, opacity: 0, duration: 1, delay: 0.2, ease: "power3.out" });
    gsap.from(".hero-sub", { y: 30, opacity: 0, duration: 1, delay: 0.4, ease: "power3.out" });
    gsap.from(".hero-btns a", { y: 20, opacity: 0, duration: 0.8, delay: 0.6, stagger: 0.2, ease: "power3.out" });
    gsap.from(".hero-stats", { y: 50, opacity: 0, duration: 1, delay: 0.8, ease: "power3.out" });
  }

  // Scroll Reveal Animations
  const revealUp = document.querySelectorAll('.reveal-up');
  revealUp.forEach(el => {
    gsap.from(el, {
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        toggleActions: "play none none reverse"
      },
      y: 50,
      opacity: 0,
      duration: 0.8,
      delay: el.dataset.delay ? parseInt(el.dataset.delay) / 1000 : 0
    });
  });

  const revealLeft = document.querySelectorAll('.reveal-left');
  revealLeft.forEach(el => {
    gsap.from(el, {
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        toggleActions: "play none none reverse"
      },
      x: -50,
      opacity: 0,
      duration: 0.8,
      delay: el.dataset.delay ? parseInt(el.dataset.delay) / 1000 : 0
    });
  });

  const revealRight = document.querySelectorAll('.reveal-right');
  revealRight.forEach(el => {
    gsap.from(el, {
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        toggleActions: "play none none reverse"
      },
      x: 50,
      opacity: 0,
      duration: 0.8,
      delay: el.dataset.delay ? parseInt(el.dataset.delay) / 1000 : 0
    });
  });

  // Parallax Hero
  gsap.to(".hero-content", {
    yPercent: 50,
    ease: "none",
    scrollTrigger: {
      trigger: "#hero",
      start: "top top",
      end: "bottom top",
      scrub: true
    }
  });

  // Number Counter Animation
  const statNumbers = document.querySelectorAll('.stat-number');
  statNumbers.forEach(stat => {
    let target = parseInt(stat.getAttribute('data-target'));
    ScrollTrigger.create({
      trigger: stat,
      start: "top 85%",
      onEnter: () => {
        gsap.to(stat, {
          innerHTML: target,
          duration: 2,
          snap: { innerHTML: 1 },
          ease: "power2.out"
        });
      },
      once: true
    });
  });

  // 5. Lightbox Logic
  window.openLightbox = function(index) {
    const lightbox = document.getElementById('lightbox');
    const content = document.getElementById('lightboxContent');
    const icons = [
      '<img src="images/proj_villa_1777973005336.png" style="max-width:100%; max-height:60vh; border-radius:10px; margin-bottom:1rem; object-fit: cover;"><h3>Luxury Villa Build</h3><p>Adyar, Chennai</p>',
      '<img src="images/proj_interior_1777973020369.png" style="max-width:100%; max-height:60vh; border-radius:10px; margin-bottom:1rem; object-fit: cover;"><h3>Modern Interior Design</h3><p>Anna Nagar, Chennai</p>',
      '<img src="images/proj_it_office_1777973036067.png" style="max-width:100%; max-height:60vh; border-radius:10px; margin-bottom:1rem; object-fit: cover;"><h3>IT Office Complex</h3><p>Porur, Chennai</p>',
      '<img src="images/proj_apartment_1777973054138.png" style="max-width:100%; max-height:60vh; border-radius:10px; margin-bottom:1rem; object-fit: cover;"><h3>Apartment Complex</h3><p>Arumbakkam, Chennai</p>',
      '<img src="images/proj_kitchen_1777973070824.png" style="max-width:100%; max-height:60vh; border-radius:10px; margin-bottom:1rem; object-fit: cover;"><h3>Granite Kitchen</h3><p>Vadapalani, Chennai</p>',
      '<img src="images/proj_godown_1777973087618.png" style="max-width:100%; max-height:60vh; border-radius:10px; margin-bottom:1rem; object-fit: cover;"><h3>Industrial Godown</h3><p>Ambattur, Chennai</p>'
    ];
    content.innerHTML = icons[index];
    lightbox.classList.add('active');
  };

  document.getElementById('lightboxClose').addEventListener('click', () => {
    document.getElementById('lightbox').classList.remove('active');
  });

  // Filter Projects
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      
      projectCards.forEach(card => {
        if(filter === 'all' || card.dataset.category === filter) {
          card.style.display = 'block';
          gsap.fromTo(card, {opacity: 0, scale: 0.8}, {opacity: 1, scale: 1, duration: 0.4});
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // 6. Form Validation & Submission
  const contactForm = document.getElementById('contactForm');
  if(contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      let isValid = true;
      const name = document.getElementById('name').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const email = document.getElementById('email').value.trim();
      const service = document.getElementById('service').value;
      const message = document.getElementById('message').value.trim();

      // Reset errors
      document.querySelectorAll('.form-error').forEach(el => el.innerText = '');
      document.getElementById('formSuccess').style.display = 'none';
      document.getElementById('formError').style.display = 'none';

      if(!name) { document.getElementById('nameError').innerText = 'Name is required'; isValid = false; }
      if(!phone) { document.getElementById('phoneError').innerText = 'Phone is required'; isValid = false; }
      if(!service) { document.getElementById('serviceError').innerText = 'Please select a service'; isValid = false; }
      if(!message) { document.getElementById('messageError').innerText = 'Message is required'; isValid = false; }

      if(isValid) {
        const waNumber = '919282105495';
        let waMessage = `*New Inquiry from G.K Homes Website*\n\n`;
        waMessage += `*Name:* ${name}\n`;
        waMessage += `*Phone:* ${phone}\n`;
        waMessage += `*Email:* ${email || 'N/A'}\n`;
        waMessage += `*Service:* ${service}\n`;
        waMessage += `*Message:* ${message}`;
        
        const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(waMessage)}`;
        window.open(waUrl, '_blank');
        
        document.getElementById('formSuccess').style.display = 'flex';
        contactForm.reset();
      }
    });
  }

});
