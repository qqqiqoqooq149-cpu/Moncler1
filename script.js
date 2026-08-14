gsap.registerPlugin(ScrollTrigger);


gsap.to(".hero-image", {
  scale: 1.08,
  ease: "none",
  scrollTrigger: {
    trigger: ".hero",
    start: "top top",
    end: "bottom top",
    scrub: true
  }
});


const colorDots = document.querySelectorAll(".color-dot");
const productCards = document.querySelectorAll(".product-card");

colorDots.forEach(dot => {
    dot.addEventListener("click", () => {

        colorDots.forEach(item => {
            item.classList.remove("active");
        });

        dot.classList.add("active");

        const selectedColor = dot.dataset.color;

        productCards.forEach(card => {

            const cardColor = card.dataset.color;

            if (
                selectedColor === "all" ||
                cardColor === selectedColor
            ) {
                card.style.display = "";
            } else {
                card.style.display = "none";
            }

        });
    });
});


gsap.from(".products-intro span", {
    y: 20,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: {
        trigger: ".products-intro",
        start: "top 85%",
        toggleActions: "play none none reverse"
    }
});

gsap.from(".products-intro p", {
    y: 30,
    opacity: 0,
    duration: 1.2,
    delay: 0.1,
    ease: "power3.out",
    scrollTrigger: {
        trigger: ".products-intro",
        start: "top 85%",
        toggleActions: "play none none reverse"
    }
});

gsap.from(".products-header", {
    y: 25,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: {
        trigger: ".products-header",
        start: "top 88%",
        toggleActions: "play none none reverse"
    }
});


gsap.from(".product-card", {
    y: 45,
    opacity: 0,
    duration: 1.2,
    stagger: 0.16,
    ease: "power3.out",

    scrollTrigger: {
        trigger: ".products-grid",
        start: "top 82%",
        toggleActions: "play none none reverse"
    },

    delay: 0.5
});


document.querySelectorAll(".product-card").forEach(card => {

    const quickAdd = card.querySelector(".quick-add");
    const quickPanel = card.querySelector(".quick-panel");
    const closeBtn = card.querySelector(".quick-close");
const colorSwatch = card.querySelector(".color-swatch");

const jacketColors = {
    black: "#151515",
    "off-white": "#EEEAE0",
    brown: "#5A3828",
    charcoal: "#3A3A3A",
    wine: "#4A2028",
    blue: "#7890A3"
};

if (colorSwatch) {
    colorSwatch.style.background =
        jacketColors[card.dataset.color] || "#fff";
}
    
    if (!quickAdd || !quickPanel || !closeBtn) return;

    quickAdd.addEventListener("click", (e) => {

        e.preventDefault();
        e.stopPropagation();

        // Close other open cards
        document.querySelectorAll(".product-card.quick-open")
            .forEach(otherCard => {

                if (otherCard !== card) {
                    otherCard.classList.remove("quick-open");
                }

            });

        card.classList.add("quick-open");

    });


    closeBtn.addEventListener("click", (e) => {

        e.preventDefault();
        e.stopPropagation();

        card.classList.remove("quick-open");

    });


    // SIZE SELECT

    const sizes = card.querySelectorAll(".size-row button");

    sizes.forEach(size => {

        size.addEventListener("click", (e) => {

            e.preventDefault();
            e.stopPropagation();

            sizes.forEach(item => {
                item.classList.remove("selected");
            });

            size.classList.add("selected");

        });

    });


    // ADD TO BAG

    const addBag = card.querySelector(".add-bag");

    addBag.addEventListener("click", (e) => {

        e.preventDefault();
        e.stopPropagation();

        const selectedSize =
            card.querySelector(".size-row button.selected");

        if (!selectedSize) {

            sizes.forEach(size => {

                size.animate(
                    [
                        { opacity: 1 },
                        { opacity: 0.35 },
                        { opacity: 1 }
                    ],
                    {
                        duration: 300,
                        iterations: 2
                    }
                );

            });

            return;
        }

        addBag.textContent = "ADDED ✓";

        setTimeout(() => {

            addBag.textContent = "ADD TO BAG";

            card.classList.remove("quick-open");

        }, 900);

    });

});


const aboutTl = gsap.timeline({
    scrollTrigger: {
        trigger: ".about-section",
        start: "top 75%",
        once: true
    }
});

aboutTl
    .from(".about-top span", {
        y: -15,
        opacity: 0,
        duration: .6,
        stagger: .1,
        ease: "power3.out"
    })

    .from(".about-brand", {
        y: 20,
        opacity: 0,
        duration: .7,
        ease: "power3.out"
    }, "-=.2")

    .from(".about-content h2 span", {
        y: 70,
        opacity: 0,
        duration: 1,
        stagger: .12,
        ease: "power4.out"
    }, "-=.4")

    .from(".about-year", {
        y: 20,
        opacity: 0,
        duration: .6,
        ease: "power3.out"
    }, "-=.5")

    .to(".about-line", {
        height: "100%",
        duration: 1.2,
        ease: "power3.inOut"
    }, "-=.5");


    gsap.from(".footer-bg img", {
    scale: 1.12,
    duration: 1.8,
    ease: "power3.out",
    scrollTrigger: {
        trigger: ".site-footer",
        start: "top 85%",
        once: true
    }
});

gsap.from(".footer-center", {
    y: 30,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: {
        trigger: ".site-footer",
        start: "top 80%",
        once: true
    }
});

gsap.from(".footer-top, .footer-bottom", {
    opacity: 0,
    duration: .8,
    scrollTrigger: {
        trigger: ".site-footer",
        start: "top 75%",
        once: true
    }
});