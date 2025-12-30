document.addEventListener("DOMContentLoaded", () => {
    const btnAkademik = document.getElementById('btn-akademik');
    const menuAkademik = document.getElementById('menu-akademik');
    const desktopLinks = document.querySelectorAll('.desktop-link');
    const mobileBtns = document.querySelectorAll('.mobile-item');
    const mobileNav = document.getElementById('mobile-nav');
    let lastScroll = 0;

    btnAkademik.addEventListener('click', (e) => {
        e.stopPropagation();
        const isHidden = menuAkademik.classList.contains('hidden');
        menuAkademik.classList.toggle('hidden');
        
        if (isHidden) {
            btnAkademik.classList.add('after:w-full');
        } else {
            btnAkademik.classList.remove('after:w-full');
        }
    });

    window.addEventListener('click', () => {
        menuAkademik.classList.add('hidden');
    });

    desktopLinks.forEach(link => {
        link.addEventListener('click', function() {
            desktopLinks.forEach(l => {
                l.classList.remove('after:w-full');
                l.classList.add('after:w-0');
            });
            this.classList.remove('after:w-0');
            this.classList.add('after:w-full');
        });
    });

    mobileBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            mobileBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        if (currentScroll > lastScroll && currentScroll > 80) {
            mobileNav.style.transform = 'translateY(100%)';
        } else {
            mobileNav.style.transform = 'translateY(0)';
        }
        lastScroll = currentScroll;
    });
});