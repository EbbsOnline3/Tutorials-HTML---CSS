import {audios} from './music.js'


const slider = document.getElementById('audio-duration');
const sliderValue = document.getElementById('sliderValue');
const rollerDisc = document.getElementById('roller-disc');
const song = document.createElement("audio")


for (let i = 0; i < audios.length; i++){
    const newAudio = audios.map(audio =>{
        return audio
    })
    const Div = document.createElement('div')
    Div.classList.add('songs-list')
    Div.innerHTML = `
        <div>
            <p class='audio-name'>${newAudio[i].name}</p>
            <p class='audio-artist'>By: ${newAudio[i].artist}</p>
        </div>
        <div class="banner">
            <img src="${newAudio[i].image}" id="audio-image" alt="audio image">
        </div>
        <div class="play btn audio-btn">
            <i class="fa-solid fa-play"></i>
        </div>
    `
    document.querySelector('.audio-list-box').appendChild(Div)
}

let currentSong = 0;
let playing = false;
let looping = false;
let shuffled = false;
let isAutoPlaying = false;

const audioImage = document.querySelector('.audio-banner');
const prevBtn = document.querySelector('.previous');
const nextBtn = document.querySelector('.next');
const playPauseBtn = document.querySelector('.play');
const shuffle = document.querySelector('.shuffle');
const loop = document.querySelector('.loop');

prevBtn.addEventListener('click', ()=>{
    if (currentSong !== 0  && currentSong <=-1){
        currentSong = (audios.length - 1)
        updateSong()
        song.play()
        playing = true
        return
    }
    if (looping){
        return
    }
    currentSong--
    updateSong()
    song.play()
    playing = true
    console.log(currentSong)
        playPauseBtn.innerHTML = `<i class="fa-solid fa-pause"></i>`
})
nextBtn.addEventListener('click', ()=>{
    if (looping){return}
    if (currentSong >= (audios.length - 1)){
        updateSong()
        song.play()
        
    }
    currentSong++
    updateSong()
    song.play()
    playing = true
    playPauseBtn.innerHTML = `<i class="fa-solid fa-pause"></i>`
})



playPauseBtn.addEventListener('click', ()=>{
    if (playing){
        song.pause()
        playPauseBtn.innerHTML = `<i class="fa-solid fa-play"></i>`
        playing = false
    }else{
        song.play()
        playPauseBtn.innerHTML = `<i class="fa-solid fa-pause"></i>`
        playing = true
    }
})



loop.addEventListener('click', ()=>{
    const syncBtn = document.querySelector('.fa-sync')
    if (loop.classList.contains('looping')){
        looping = false
        syncBtn.textContent = ''
        loop.classList.remove('looping')
        return
    }
    if (playing){
        looping = true
        loop.classList.add('looping')
        return
    }
    // loopSong()
    updateSong()
    song.play()
    looping = true
    playPauseBtn.innerHTML = `<i class="fa-solid fa-pause"></i>`
    playing = true
    if (looping){
        loop.classList.add('looping')
    }
})

song.addEventListener('ended', () => {
    currentSong++
    if (looping) {
        song.currentTime = 0;
        song.play();
        return;
    }
    else if(shuffled){
        currentSong = Math.ceil(audios.length * Math.random())
        song.play()
    playPauseBtn.innerHTML = `<i class="fa-solid fa-pause"></i>`
    }
    if(!isAutoPlaying){
        autoPlay();
        return
    }
    audios[currentSong]
    song.play()
});

shuffle.addEventListener('click', ()=>{
    if (shuffle.classList.contains('shuffled')){
        shuffled = false
        shuffle.classList.remove('shuffled')
        return
    }
    shuffled = true
    shuffle.classList.add('shuffled')
    currentSong = 3*Math.random()
    playPauseBtn.innerHTML = `<i class="fa-solid fa-pause"></i>`
    song.play()
})

// function shuffling(){
//     if (shuffled){
//         setInterval(()=>{
//             currentSong = audios[Math.ceil(audios.length * Math.random())]
//             console.log(Math.ceil(audios.length * Math.random()))
//         }, 10000)
//     }
// }

function updateSong(){
    if (currentSong < 0 ) { // Check if index is valid
            console.error("Error: currentSong index is invalid or audio data is missing.", { currentSong, audios });
            currentSong = audios.length - 1; // Reset to the last song
            // might want to return or load the last song here
        }
    if (currentSong >= audios.length) { // Check if index is valid
            console.error("Error: currentSong index is invalid or audio data is missing.", { currentSong, audios });
            // Handle the error, e.g., reset to first song or stop playback
            currentSong = 0; // Reset to the first song
            // You might want to return or load the first song here
        }
        // ... rest of your updateSong logic
    
    const audio = audios[currentSong]
    if (!audio) {
            console.error("Error: currentSong index is invalid or audio data is missing.", { currentSong, audios });
            // Optionally, set default values or stop execution
            // audioImage.innerHTML = `<img src="default.jpg" alt="default image">`;
            return;
        }
        if (shuffled) {
            currentSong = Math.round(1, audios.length*Math.random())
        }
    audioImage.innerHTML = `
            <img src="${audio.image}" id="song-img" alt="audio image">
            <div class="audio-details">
                <p class="artist-name" id="artist-name">By: ${audio.artist}</p>
                <p class="audio-title">${audio.name}...</p>
            </div>
        `
        song.src = audio.audio
        song.onloadedmetadata = ()=>{
            slider.value = 0
            slider.max = song.duration
            
        }
}
updateSong()
function playSong(){
    slider.value = Math.ceil(song.currentTime)
}

setInterval(playSong, 1000)
// slider.addEventListener("change", ()=>{
//     song.currentTime = Math.ceil(slider.value)
// })


function updateSlider() {
    const percentage = (slider.value / slider.max) * 100;
    slider.style.background = 
        `linear-gradient(to right, #42394254 0%, #4caf6d73 ${percentage}%, #a044443d ${percentage}%, #be7d32a6 100%)`;
    rollerDisc.style.transform = 
        `rotate(${percentage}deg)`;
    // sliderValue.textContent = `${Math.floor(song.currentTime)} - ${Math.floor(percentage)}%`;
}

slider.addEventListener('input', updateSlider);
slider.addEventListener('change', ()=> {
    updateSlider()
    song.currentTime = Math.ceil(slider.value)
    if (playing){
        song.play()
    }
});

// Initialize on load
updateSlider();


function autoPlay(){
    song.play();
    currentSong++
    playPauseBtn.innerHTML = `<i class="fa-solid fa-pause"></i>`
    playing = true
}

sliderValue.addEventListener('click', ()=>{
    autoPlay()
})


song.addEventListener('ended',()=>{
    currentSong++;
    song.play();
})