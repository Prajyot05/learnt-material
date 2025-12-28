const parallax_el = document.querySelectorAll(".parallax");

let xValue = 0, yValue = 0;

let rotateDegree = 0;

window.addEventListener("mousemove", (e) => {
    xValue = e.clientX - window.innerWidth / 2;
    yValue = e.clientY - window.innerHeight / 2;

    rotateDegree = (xValue / (window.innerWidth / 2)) * 10;

    parallax_el.forEach(el => {
        let speedx = el.dataset.speedx;
        let speedy = el.dataset.speedy;
        let speedz = el.dataset.speedz;

        const forTest = document.querySelector(".mountain-2");
        let zValue = (e.clientX - parseFloat(getComputedStyle(el).left)) * 0.1;

        let isInLeft = parseFloat(getComputedStyle(el).left) < window.innerWidth / 2 ? 1 : -1;

        el.style.transform = `translate(calc(-50% - ${xValue * speedx}px), calc(-50% - ${yValue * speedy}px)) perspective(2300px) translateZ(${zValue * isInLeft * speedz}px) rotateY(${rotateDegree}deg)`;
        // el.style.transform = `translateX(calc(-50% + ${xValue}px)) translateY(calc(-50% + ${yValue}px))`


    })
});