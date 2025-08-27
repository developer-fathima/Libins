document.addEventListener('DOMContentLoaded', function() {
    // --- INTRO ANIMATION ---
    const introOverlay = document.querySelector('.intro-overlay');
    const introName = document.querySelector('.intro-name');

    // Trigger the animation after a short delay
    setTimeout(() => {
        // Add classes to trigger CSS transitions
        introName.classList.add('to-header');
        introOverlay.classList.add('hidden');
    }, 2000); // 2-second delay before animation starts


    // --- PARTICLES.JS BACKGROUND CONFIG ---
    particlesJS('particles-js', {
        "particles": {
            "number": {
                "value": 60, // Number of particles
                "density": {
                    "enable": true,
                    "value_area": 800
                }
            },
            "color": {
                "value": "#00bfff" // Particle color
            },
            "shape": {
                "type": "circle",
                "stroke": {
                    "width": 0,
                    "color": "#000000"
                }
            },
            "opacity": {
                "value": 0.5,
                "random": false,
                "anim": {
                    "enable": false
                }
            },
            "size": {
                "value": 3,
                "random": true
            },
            "line_linked": {
                "enable": true,
                "distance": 150,
                "color": "#00bfff", // Line color
                "opacity": 0.4,
                "width": 1
            },
            "move": {
                "enable": true,
                "speed": 4, // Movement speed
                "direction": "none",
                "random": false,
                "straight": false,
                "out_mode": "out",
                "bounce": false
            }
        },
        "interactivity": {
            "detect_on": "canvas",
            "events": {
                "onhover": {
                    "enable": true,
                    "mode": "grab" // Grab lines on hover
                },
                "onclick": {
                    "enable": true,
                    "mode": "push" // Push particles on click
                },
                "resize": true
            },
            "modes": {
                "grab": {
                    "distance": 140,
                    "line_linked": {
                        "opacity": 1
                    }
                },
                "push": {
                    "particles_nb": 4
                }
            }
        },
        "retina_detect": true
    });
});