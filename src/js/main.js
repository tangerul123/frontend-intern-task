" strict";

const skills = document.querySelectorAll(".skill");
let animated = false;


window.addEventListener("scroll", () => {
    const section = document.getElementById("skills");
    const sectionTop = section.getBoundingClientRect().top;
    const screenHeight = window.innerHeight;

    if (sectionTop < screenHeight - 100 && !animated) {
        animated = true;
        startAnimation();
    }
});

function startAnimation() {
    skills.forEach(skill => {
        const target = skill.getAttribute("data-percent");
        const bar = skill.querySelector(".bar");
        const percentText = skill.querySelector(".percent");

        let count = 0;

        const interval = setInterval(() => {
            if (count >= target) {
                clearInterval(interval);
            } else {
                count++;
                bar.style.width = count + "%";
                percentText.innerText = count + "%";
            }
        }, 15);
    });
}