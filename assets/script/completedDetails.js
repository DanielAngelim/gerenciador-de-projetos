function sectionToggle(secao) {
    const infoBtn = document.querySelector("#infoBtn");
    const imagesBtn = document.querySelector("#imagesBtn");
    const infoSec = document.querySelector("#info");
    const imagesSec = document.querySelector("#images");

    const emInfo = secao === 'info';
    infoSec.classList.toggle('hidden', !emInfo);
    imagesSec.classList.toggle('hidden', emInfo);
    infoBtn.classList.toggle('active', emInfo);
    imagesBtn.classList.toggle('active', !emInfo);
}

const infoBtn = document.querySelector("#infoBtn");
const imagesBtn = document.querySelector("#imagesBtn");
infoBtn.addEventListener('click', () => sectionToggle('info'));
imagesBtn.addEventListener('click', () => sectionToggle('images'));