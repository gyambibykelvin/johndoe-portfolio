// script.js

document.addEventListener('DOMContentLoaded', () => {
    // Add fade-in class to sections as they come into view
    const faders = document.querySelectorAll('.hero, .about-section, .project-section, .skills-section, .contact-section, footer');

    const appearOptions = {
        threshold: 0.1, // Trigger when 10% of the item is visible
        rootMargin: "0px 0px -50px 0px" // Adjust the bottom margin to trigger earlier/later
    };

    const appearOnScroll = new IntersectionObserver((entries, appearOnScroll) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('fade-in');
                appearOnScroll.unobserve(entry.target);
            }
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

    // Simple hover effect for project cards (CSS handles most of this, but JS can add classes if needed for more complex effects)
    // For now, CSS handles the transform and shadow. No JS needed for basic hover.

    // Example of a more complex JS interactivity (optional, uncomment if needed)
     const projectCards = document.querySelectorAll('.project-card');
     projectCards.forEach(card => {
         card.addEventListener('click', () => {
             alert('Project card clicked!');
         });
    });

     /* Progress bars animation */

        /* progress bars animation for html */
        const progress = document.getElementById('html');
        let value = 0

        const interval = setInterval(() => {
            if (value >=80){
                clearInterval(interval);
            } else{
                value++
                progress.value = value;
            }
        }, 20);

        /* progress bars animation for css */
            const progress2 = document.getElementById('css');
            let value2 = 0;

            const interval2 = setInterval(() => {
                if (value2 >=70){
                    clearInterval(interval2);
                } else{
                    value2++
                    progress2.value = value2;
                }
            }, 20);

            /* progress bars animation for javascript */
            const progress3 = document.getElementById('javascript');
            let value3 = 0;

            const interval3 = setInterval(() => {
                if (value3 >=60){
                    clearInterval(interval3);
                } else{
                    value3++
                    progress3.value = value3;
                }
            }, 20);

                /* progress bars animation for python */
            const progress4 = document.getElementById('python');
            let value4 = 0;

            const interval4 = setInterval(() => {
                if (value4 >=75){
                    clearInterval(interval4);
                } else{
                    value4++
                    progress4.value = value4;
                }
            }, 20);

                /* progress bars animation for git */
            const progress5 = document.getElementById('git');
            let value5 = 0;

            const interval5 = setInterval(() => {
                if (value5 >=65){
                    clearInterval(interval5);
                } else{
                    value5++
                    progress5.value = value5;
                }
            }, 20);

                    /* progress bars animation for sql */
            const progress6 = document.getElementById('sql');
            let value6 = 0;

            const interval6 = setInterval(() => {
                if (value6 >=50){
                    clearInterval(interval6);
                } else{
                    value6++
                    progress6.value = value6;
                }
            }, 20);

            /* Project complete */
                const projectComplete = document.querySelectorAll('.counter');
                projectComplete.forEach((element) => {
                    let value = 0;
                    const target = parseInt(element.textContent);
                    const interval = setInterval(() => {
                        if (value >= target){
                            clearInterval(interval);
                        } else{
                            value++
                            element.textContent = value + '+';
                        }
                    }, 20);
                });
});
