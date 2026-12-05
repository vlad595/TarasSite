const playlist = [
    "public/audio/pyro-rising-2min.mp3",
    "public/audio/pyro-loop.mp3"
];

let currentIndex = 0;

music.src = playlist[currentIndex];
music.volume = 0.5;

music.addEventListener("ended", () => {
    currentIndex++;

    if(currentIndex === 2){
        currentIndex = 1;
    }

    music.src = playlist[currentIndex];
    music.play();
})

document.addEventListener("click", () => {
    music.play();
}, { once: true });