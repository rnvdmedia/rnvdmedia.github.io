gsap.registerPlugin(ScrollTrigger);

// Anfangszustand

gsap.set(".about h1", {

    opacity:0,
    y:40

});

gsap.set(".about p", {

    opacity:0,
    y:40

});

const tl = gsap.timeline({

    scrollTrigger:{

        trigger:"#intro",

        start:"top top",

        end: () => "+=" + window.innerHeight * 3,

        scrub:1.2,

        pin:true,

        anticipatePin:1

    }

});

// Hintergrund wird scharf

tl.to(".bg",{

    filter:"blur(0px)",

    scale:1.08,

    duration:1

},0);

// leichter Parallax

tl.to(".bg",{

    y: () => -window.innerHeight * 0.15,

    duration:1

},0);

// Logo wächst

const logoScale = window.innerWidth < 768 ? 2.2 : 3;

tl.to(".logo-wrapper",{

    scale:logoScale,

    duration:1

},0);

// Logo verschwindet

tl.to(".logo-wrapper",{

    opacity:0,

    y:-40,

    duration:.5

},0.55);

// About Container

tl.to(".about",{

    opacity:1,

    duration:.1

},0.75);

// Überschrift

tl.to(".about h1",{

    opacity:1,

    y:0,

    duration:.4

},0.75);

// Text

tl.to(".about p",{

    opacity:1,

    y:0,

    duration:.4

},0.88);

// später wieder leicht verschwinden

tl.to(".about",{

    opacity:0,

    y:-40,

    duration:.4

},1.5);