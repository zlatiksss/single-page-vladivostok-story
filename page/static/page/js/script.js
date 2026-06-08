window.addEventListener('scroll', function() {
    const hero = document.querySelector('.story-hero');
    const scrollY = window.scrollY;
    const windowHeight = window.innerHeight;
    
    const moveUp = scrollY * 1;  
    
    const opacity = 1 - (scrollY / windowHeight);
    
    if (scrollY < windowHeight) {
        hero.style.transform = `translateY(-${moveUp}px)`;
        hero.style.opacity = opacity > 0 ? opacity : 0;
    } else {
        hero.style.transform = `translateY(-${windowHeight}px)`;
        hero.style.opacity = 0;
    }
});