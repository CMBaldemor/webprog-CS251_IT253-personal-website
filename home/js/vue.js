const app = Vue.createApp({
  data() {
    return {
      drawerOpen: false,
      activeNav: '#home',
      navItems: [
        { href: '#home', label: 'Home' },
        { href: '#about', label: 'About' },
        { href: '#projects', label: 'Projects' },
        { href: '#gallery', label: 'Gallery' },
        { href: '#contact', label: 'Contact' }
      ],
      projects: [
        {
          name: 'Groove Music Shop',
          tag: 'Web Development',
          description: 'A responsive web app built with Outsystems.',
          image: 'assets/groove.png',
          url: 'https://edulab05.outsystemsenterprise.com/Groove/'
        },
        {
          name: 'Powerpoint Collection',
          tag: 'Graphic Design',
          description: 'A collection of presentations, posters, and artworks, made inside Microsoft Powerpoint',
          image: 'assets/ppt logo.webp',
          url: 'https://www.facebook.com/share/p/1EGTmqzhLY/'
        },
        {
          name: 'Seasweeper',
          tag: 'Programming',
          description: 'A reverse minesweeper style game where you collect trash from the ocean.',
          image: 'assets/seasweeper.png',
          url: 'https://www.google.com/search?q=minesweeper'
        }
      ],
      galleryItems: [
        { src: 'gallery/momprince.jpeg', caption: 'Mom Agee and Prince' },
        { src: 'gallery/it253.png', caption: 'Hangout with IT253' },
        { src: 'gallery/holden.jpg', caption: 'Pizza with Holden' },
        { src: 'gallery/cl.jpg', caption: 'Selfie with Clem and Liz' },
        { src: 'gallery/resort.jpg', caption: 'Me at Conrad Hotel' },
        { src: 'gallery/cert.jpg', caption: 'Honor Student' },
        { src: 'gallery/family.jpeg', caption: 'Baldemor Family' },
        { src: 'gallery/kids.jpg', caption: 'Me and the boys, and girl' },
        { src: 'gallery/nanay.jpg', caption: 'Nanay at Baclaran' },
        { src: 'gallery/mamdani.jpg', caption: 'Zohran Mamdani' }
      ],
      selectedPhoto: null,
      currentYear: new Date().getFullYear(),
      guestName: '',
      guestMessage: '',
      guestbookEntries: [
        {
          name: 'Visitor',
          message: 'Clean portfolio and cool projects!',
          date: 'Dec 2026'
        }
      ],
    };
  },
  methods: {
    openDrawer() {
      this.drawerOpen = true;
    },
    closeDrawer() {
      this.drawerOpen = false;
    },
    selectNav(href) {
      this.activeNav = href;
      this.closeDrawer();
    },
    openLightbox(photo) {
      this.selectedPhoto = photo;
      document.body.style.overflow = 'hidden';
    },
    closeLightbox() {
      this.selectedPhoto = null;
      document.body.style.overflow = '';
    },
    updateActiveNav() {
      let currentNav = '#home';

      this.navItems.forEach((item) => {
        const section = document.querySelector(item.href);
        if (section && section.getBoundingClientRect().top <= 140) {
          currentNav = item.href;
        }
      });

      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        currentNav = '#contact';
      }

      this.activeNav = currentNav;
    },
    addComment() {
      const name = this.guestName.trim();
      const message = this.guestMessage.trim();
      if (!name || !message) return;

      this.guestbookEntries.unshift({
        name: name,
        message: message,
        date: new Date().toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric'
        })
      });

      this.guestName = '';
      this.guestMessage = '';
    }
  }
});

const portfolio = app.mount('#app');

window.addEventListener('scroll', () => portfolio.updateActiveNav(), { passive: true });
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    portfolio.closeDrawer();
    portfolio.closeLightbox();
  }
});

portfolio.updateActiveNav();
