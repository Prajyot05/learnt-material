const lenis = new Lenis()

lenis.on('scroll', (e) => {
  console.log(e)
})

function raf(time) {
  lenis.raf(time)
  requestAnimationFrame(raf)
}

requestAnimationFrame(raf)

let tl = gsap.timeline({
    scrollTrigger:{
        trigger: '.two',
        start: '30% 50%',
        end: '100% 50%',
        // markers: true,
        scrub: 2
    }
})

tl.to(".text-area-hover", {
    width: "100%"
})