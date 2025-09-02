// ================== Songs Array ==================
const songs = [
    { id: 1, songName: `Bejaara Anaan <br><div class="subtitle">Bejaara Anaan</div>`, poster: "image/1.webp" },
    { id: 2, songName: `Gaana Karunguyile <br><div class="subtitle">Gaana Karunguyile</div>`, poster: "image/2.jpg" },
    { id: 3, songName: `Kondukulla Enna Vechi <br><div class="subtitle">Kondukulla Enna Vechi</div>`, poster: "image/3.jpg" },
    { id: 4, songName: `Nane Indiran <br><div class="subtitle">Nane Indiran</div>`, poster: "image/4.jpg" },
    { id: 5, songName: `Nan Pudicha Mosakuttiyae <br><div class="subtitle">Nan Pudicha Mosakuttiyae</div>`, poster: "image/5.jpg" },
    { id: 6, songName: `Nangai <br><div class="subtitle">Nangai</div>`, poster: "image/6.png" },
    { id: 7, songName: `Oru Pathi Kathavu Neeyadi <br><div class="subtitle">Oru Pathi Kathavu Neeyadi</div>`, poster: "image/7.jpg" },
    { id: 8, songName: `Oruthi Melae <br><div class="subtitle">Oruthi Melae</div>`, poster: "image/8.jpg" },
    { id: 9, songName: `Pookal Pokkum Tharunam <br><div class="subtitle">Pookal Pokkum Tharunam</div>`, poster: "image/9.jpg" },
    { id: 10, songName: `Varaha Nadhikara Oram <br><div class="subtitle">Varaha Nadhikara Oram</div>`, poster: "image/10.webp" },
    { id: 11, songName: `Vennilave vennilave <br><div class="subtitle">Vennilave vennilave</div>`, poster: "image/11.jpg" },
    { id: 12, songName: `Power Pandi <br><div class="subtitle">Power Pandi</div>`, poster: "image/12.jpeg" },
    { id: 13, songName: `Nelavattam Nethiyila <br><div class="subtitle">Nelavattam Nethiyila</div>`, poster: "image/13.jpg" },
    { id: 14, songName: `Jal Jal osai <br><div class="subtitle">Jal Jal osai</div>`, poster: "image/14.jpeg" }
];

// ================== Audio Instance ==================
let music = new Audio('audio/1.mp3');
let index = 1;
let lastSeen = [];

// ================== Elements ==================
const masterplay = document.getElementById('masterplay');
const wave = document.getElementById('wave');
const poster_master_play = document.getElementById('poster_master_play');
const title = document.getElementById('title');
const seek = document.getElementById('seek');
const currentstart = document.getElementById('currentstart');
const currentEnd = document.getElementById('currentEnd');
const vol_icon = document.getElementById('vol_icon');
const vol = document.getElementById('vol');
const bar2 = document.querySelector('.bar2');
const dot = document.querySelector('.bar .dot');
const nextBtn = document.querySelector('.bi-skip-end-fill');
const prevBtn = document.querySelector('.bi-skip-start-fill');

// ================== Initialize Playlist ==================
const leftListItems = document.querySelectorAll('.menu_song .songItem');
leftListItems.forEach((li, i) => {
    li.querySelector('img').src = songs[i].poster;
    li.querySelector('h5').innerHTML = songs[i].songName;
});

// ================== Play/Pause UI ==================
function setPlayUI(playing) {
    if (playing) {
        wave.classList.add('active1');
        masterplay.classList.remove('bi-play-fill');
        masterplay.classList.add('bi-pause-fill');
    } else {
        wave.classList.remove('active1');
        masterplay.classList.add('bi-play-fill');
        masterplay.classList.remove('bi-pause-fill');
    }
}

// ================== Load and Play Song ==================
function loadAndPlayById(id) {
    const song = songs.find(s => s.id == id);
    if (!song) return;

    index = id;
    music.src = `audio/${id}.mp3`;
    poster_master_play.src = song.poster;
    title.innerHTML = song.songName;

    // ✅ Track last seen songs
    lastSeen = [song, ...lastSeen.filter(s => s.id !== id)].slice(0, 5);
    renderLastSeen();

    music.play()
        .then(() => setPlayUI(true))
        .catch(err => {
            console.error("Autoplay blocked or failed:", err);
            setPlayUI(false);
        });
}

// ================== Render Last Seen Songs ==================
function renderLastSeen() {
    const container = document.querySelector('.last-seen-container');
    if (!container) return;

    container.innerHTML = lastSeen.map(song => `
        <div class="song-card" onclick="loadAndPlayById(${song.id})">
            <img src="${song.poster}" alt="${song.songName}
        </div>
    `).join('');
}


// ================== Master Play Button ==================
masterplay.addEventListener('click', () => {
    if (music.paused || music.currentTime <= 0) {
        music.play().then(() => setPlayUI(true));
    } else {
        music.pause();
        setPlayUI(false);
    }
});

// ================== Playlist Song Click ==================
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.playlistsplay').forEach(btn => {
        btn.addEventListener('click', () => {
            loadAndPlayById(Number(btn.id));
        });
    });

    document.querySelectorAll('.pop_song .bi-play-circle-fill').forEach(btn => {
        btn.addEventListener('click', () => {
            loadAndPlayById(Number(btn.id));
        });
    });
});

// ================== Next / Previous Buttons ==================
nextBtn.addEventListener('click', () => {
    index = index >= songs.length ? 1 : index + 1;
    loadAndPlayById(index);
});
prevBtn.addEventListener('click', () => {
    index = index <= 1 ? songs.length : index - 1;
    loadAndPlayById(index);
});

// ================== Volume Control ==================
vol.addEventListener('input', () => {
    let volVal = vol.value;
    music.volume = volVal / 100;
    document.querySelector('.vol_bar').style.width = `${volVal}%`;
    document.querySelector('.vol .dot').style.left = `${volVal}%`;
});

// ================== Seek Bar ==================
music.addEventListener('timeupdate', () => {
    let current = music.currentTime;
    let duration = music.duration;

    if (!isNaN(duration) && duration > 0) {
        let progress = (current / duration) * 100;
        seek.value = progress;
        bar2.style.width = `${progress}%`;
        dot.style.left = `${progress}%`;

        let minCurrent = Math.floor(current / 60);
        let secCurrent = Math.floor(current % 60);
        if (secCurrent < 10) secCurrent = '0' + secCurrent;
        currentstart.innerText = `${minCurrent}:${secCurrent}`;

        let minDuration = Math.floor(duration / 60);
        let secDuration = Math.floor(duration % 60);
        if (secDuration < 10) secDuration = '0' + secDuration;
        currentEnd.innerText = `${minDuration}:${secDuration}`;
    }
});

seek.addEventListener('input', () => {
    music.currentTime = (seek.value / 100) * music.duration;
    bar2.style.width = `${seek.value}%`;
    dot.style.left = `${seek.value}%`;
});

// ================== Scroll Popular Songs ==================
const pop_song = document.querySelector('.pop_song');
document.getElementById('pop_song_right').addEventListener('click', () => { pop_song.scrollLeft += 330; });
document.getElementById('pop_song_left').addEventListener('click', () => { pop_song.scrollLeft -= 330; });

// ================== Scroll Popular Artists ==================
const Artists_bx = document.querySelector('.Artists_bx');
document.getElementById('pop_art_right').addEventListener('click', () => { Artists_bx.scrollLeft += 330; });
document.getElementById('pop_art_left').addEventListener('click', () => { Artists_bx.scrollLeft -= 330; });
