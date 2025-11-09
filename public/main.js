
const dataUser = [
    {
        image : './image/user one.jpeg',
        description : "Long Davis is a visionary creator who brings stories to life through expressive character design. As the founder, he leads his team with passion for originality, emotion.",
        names : "Jonh Davisson",
        job : "Founder / Character Designer",
        star : `
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
        `
    },
    {
        image : './image/user 2.jpg',
        description : "Mia crafts seamless and engaging digital experiences. With an eye for detail and user empathy, she transforms complex ideas into elegant, easy-to-use interfaces that connect technology with emotion.",
        names : "Mia Carter",
        job : "UI/UX Designer",
        star : `
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
        `
    },
    {
        image : './image/user 3.jpg',
        description : "Sofia blends traditional art and digital painting to build imaginative worlds. Her style focuses on atmosphere and emotion, emotion giving every illustration depth and storys.",
        names : "Sofia Nguyen",
        job : "Illustrator / Concept Artist",
        star : `
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
        `
    },
    {
        image : './image/user 4.avif',
        description : "Ethan brings motion and life to every frame. His background in visual effects and cinematic storytelling helps create animations that feel dynamic, immersive, and emotionally powerful.",
        names : "Ethan Reed",
        job : "3D Animator",
        star : `
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
        `
    },
    {
        image : './image/user 5.avif',
        description : "Noah is the mastermind behind the visual identity and storytelling direction of the studio. He ensures every project reflects a perfect balance of creativity, strategy, and impact.",
        names : "Noah Bennett",
        job : "Creative Director",
        star : `
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
        `
    },
]

const imageUser = document.querySelector(".image-user > img");
const Description = document.querySelector(".description");
const names = document.querySelector(".name");
const Job = document.querySelector(".job");
const Stars = document.querySelectorAll(".stars");
const btnNext = document.querySelector(".btn-next");
const btnPrev = document.querySelector(".btn-prev");

let counter = 0;

window.addEventListener("DOMContentLoaded", function() {
    const randomData = Math.floor(Math.random() * dataUser.length);
    counter = randomData;
    showUser(counter);
})

function showUser(p) {
    const user = dataUser[p];
    imageUser.src = user.image;
    Description.textContent = user.description;
    names.textContent = user.names;
    Job.textContent = user.job;
    Stars.textContent = user.star;
}

btnNext.addEventListener("click", function() {

    if(counter < dataUser.length - 1) {
        counter++;
    }
    else {
        counter = 0;
    }
    showUser(counter)
})

btnPrev.addEventListener("click", function() {

    if(counter > 0) {
        counter--;
    }
    else {
        counter = dataUser.length - 1;
    }
    showUser(counter);
})

