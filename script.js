// =========================================
// HOME PAGE LOGIC
// =========================================
if (window.location.pathname.includes("home.html") || window.location.pathname.endsWith("home.html")) {
    if (!sessionStorage.getItem("loggedIn")) {
        window.location.href = "login.html";
    }

    const username = sessionStorage.getItem("username") || "User";
    const welcomeEl = document.getElementById("welcome-user");
    if (welcomeEl) welcomeEl.textContent = `Welcome, ${username}!`;

    // ❤️ Liked Songs Navbar Redirect
    const likedNav = document.getElementById("liked-nav");
    if (likedNav) {
        likedNav.addEventListener("click", () => {
            window.location.href = "liked.html";
        });
    }

    // =========================================
    // DOM ELEMENTS
    // =========================================
    const searchInput = document.getElementById("search-input");
    const searchButton = document.getElementById("search-button");
    const playlistResults = document.getElementById("playlist-results");
    const loadingSpinner = document.getElementById("loading-spinner");
    const searchStatus = document.getElementById("search-status");

    const audio = document.getElementById("audio-player");
    const playPauseButton = document.getElementById("play-pause-button");
    const playPauseIcon = document.getElementById("play-pause-icon");
    const prevButton = document.getElementById("prev-button");
    const nextButton = document.getElementById("next-button");

    const albumArt = document.getElementById("album-art");
    const trackTitle = document.getElementById("track-title");
    const trackArtist = document.getElementById("track-artist");

    const currentTimeEl = document.getElementById("current-time");
    const durationTimeEl = document.getElementById("duration-time");
    const progressSlider = document.getElementById("progress-slider");

    const volumeSlider = document.getElementById("volume-slider");

    const likeButton = document.getElementById("like-button");
    const likeIcon = document.getElementById("like-icon");

    // =========================================
    // STATE
    // =========================================
    let previewList = [];
    let currentIndex = -1;
    let isPlaying = false;

    let likedSongs = JSON.parse(localStorage.getItem("likedSongs") || "{}");

    // =========================================
    // FORMAT TIME
    // =========================================
    function formatTime(seconds) {
        if (!seconds || isNaN(seconds)) return "0:00";
        const m = Math.floor(seconds / 60);
        const s = Math.floor(seconds % 60);
        return `${m}:${s < 10 ? "0" : ""}${s}`;
    }

    // =========================================
    // UPDATE PLAYER HEART UI
    // =========================================
    function updatePlayerHeart() {
        if (currentIndex < 0) return;
        const currentPreview = previewList[currentIndex].preview;
        likeIcon.className = likedSongs[currentPreview] ? "fas fa-heart text-rose-500" : "far fa-heart text-gray-400";
    }

    // =========================================
    // LIKE / UNLIKE TRACK
    // =========================================
    function toggleLike(previewUrl) {
        if (!previewUrl) return;

        // Prevent multiple clicks
        if (likeButton) likeButton.disabled = true;

        if (likedSongs[previewUrl]) {
            delete likedSongs[previewUrl];
            showToast("Removed from Liked Songs");
        } else {
            likedSongs[previewUrl] = {
                title: previewList[currentIndex].title,
                artist: previewList[currentIndex].artist,
                artwork: previewList[currentIndex].artwork,
                preview: previewList[currentIndex].preview
            };
            showToast("Added to Liked Songs");
        }
        localStorage.setItem("likedSongs", JSON.stringify(likedSongs));
        updatePlayerHeart();

        // Re-enable button after a short delay
        setTimeout(() => {
            if (likeButton) likeButton.disabled = false;
        }, 300);
    }

    if (likeButton) {
        likeButton.addEventListener("click", () => {
            if (currentIndex >= 0) {
                toggleLike(previewList[currentIndex].preview);
            }
        });
    }

    // =========================================
    // PLAYLIST RENDERING
    // =========================================
    function renderPlaylist() {
        if (!playlistResults) return;
        playlistResults.innerHTML = "";

        previewList.forEach((t, i) => {
            const item = document.createElement("div");
            const isActive = i === currentIndex;

            item.className = `p-3 flex items-center space-x-3 cursor-pointer rounded-lg transition ${isActive ? 'bg-rose-500/20 border-l-4 border-rose-500' : 'hover:bg-gray-700'
                }`;
            item.dataset.index = i;

            item.innerHTML = `
                <img src="${t.artwork}" class="w-10 h-10 rounded-md object-cover">
                <div class="flex flex-col overflow-hidden">
                    <span class="text-sm font-semibold truncate ${isActive ? 'text-rose-400' : 'text-gray-200'}">${t.title}</span>
                    <span class="text-xs text-gray-400 truncate">${t.artist}</span>
                </div>
            `;

            item.addEventListener("click", () => loadTrack(i, true));
            playlistResults.appendChild(item);
        });
    }

    // =========================================
    // LOAD TRACK
    // =========================================
    function loadTrack(index, autoPlay = false) {
        if (index < 0 || index >= previewList.length) return;
        currentIndex = index;

        const tr = previewList[index];

        audio.src = tr.preview;
        albumArt.src = tr.artwork;
        trackTitle.textContent = tr.title;
        trackArtist.textContent = tr.artist;

        updatePlayerHeart();

        // Only re-render playlist if needed (not on every load)
        updateActiveTrackHighlight();

        progressSlider.value = 0;
        currentTimeEl.textContent = "0:00";
        durationTimeEl.textContent = "0:00";

        isPlaying = false;
        playPauseIcon.className = "fas fa-play text-2xl";

        if (autoPlay) playMusic();
        nextButton.disabled = currentIndex >= previewList.length - 1;
        prevButton.disabled = currentIndex <= 0;
    }

    // =========================================
    // UPDATE ACTIVE TRACK HIGHLIGHT (OPTIMIZED)
    // =========================================
    function updateActiveTrackHighlight() {
        if (!playlistResults) return;

        // Remove active class from all items
        const items = playlistResults.querySelectorAll('[data-index]');
        items.forEach((item, i) => {
            const isActive = i === currentIndex;
            if (isActive) {
                item.className = 'p-3 flex items-center space-x-3 cursor-pointer rounded-lg transition bg-rose-500/20 border-l-4 border-rose-500';
                const title = item.querySelector('span:first-of-type');
                if (title) title.className = 'text-sm font-semibold truncate text-rose-400';
            } else {
                item.className = 'p-3 flex items-center space-x-3 cursor-pointer rounded-lg transition hover:bg-gray-700';
                const title = item.querySelector('span:first-of-type');
                if (title) title.className = 'text-sm font-semibold truncate text-gray-200';
            }
        });
    }

    // =========================================
    // PLAY / PAUSE
    // =========================================
    function playMusic() {
        audio.play();
        isPlaying = true;
        playPauseIcon.className = "fas fa-pause text-2xl";
    }

    function pauseMusic() {
        audio.pause();
        isPlaying = false;
        playPauseIcon.className = "fas fa-play text-2xl";
    }

    if (playPauseButton) {
        playPauseButton.addEventListener("click", () => {
            isPlaying ? pauseMusic() : playMusic();
        });
    }

    // =========================================
    // NEXT & PREVIOUS
    // =========================================
    if (prevButton) prevButton.addEventListener("click", () => {
        if (currentIndex > 0) loadTrack(currentIndex - 1, true);
    });

    if (nextButton) nextButton.addEventListener("click", () => {
        if (currentIndex < previewList.length - 1) loadTrack(currentIndex + 1, true);
    });

    // =========================================
    // AUTO-PLAY NEXT SONG
    // =========================================
    if (audio) {
        audio.addEventListener("ended", () => {
            if (currentIndex < previewList.length - 1) {
                loadTrack(currentIndex + 1, true);
            } else {
                pauseMusic();
            }
        });
    }

    // =========================================
    // TIME + PROGRESS BAR
    // =========================================
    if (audio) {
        audio.addEventListener("timeupdate", () => {
            if (!audio.duration) return;
            progressSlider.value = (audio.currentTime / audio.duration) * 100;
            currentTimeEl.textContent = formatTime(audio.currentTime);
            durationTimeEl.textContent = formatTime(audio.duration);
        });
    }

    if (progressSlider) {
        progressSlider.addEventListener("input", () => {
            audio.currentTime = (progressSlider.value / 100) * audio.duration;
        });
    }

    // =========================================
    // VOLUME
    // =========================================
    if (volumeSlider) {
        volumeSlider.addEventListener("input", () => {
            audio.volume = volumeSlider.value / 100;
        });
    }

    // =========================================
    // SEARCH (iTunes API)
    // =========================================
    async function searchMusic(query) {
        if (!query.trim()) return;

        if (loadingSpinner) loadingSpinner.classList.remove("hidden");
        if (searchStatus) searchStatus.textContent = "";

        const url = `https://itunes.apple.com/search?term=${encodeURIComponent(query)}&entity=song&limit=20`;

        try {
            const resp = await fetch(url);
            const json = await resp.json();

            previewList = json.results
                .filter(r => r.previewUrl)
                .map(r => ({
                    title: r.trackName,
                    artist: r.artistName,
                    artwork: r.artworkUrl100.replace("100x100", "300x300"),
                    preview: r.previewUrl
                }));

            renderPlaylist();
            if (searchStatus) searchStatus.textContent = previewList.length + " songs found";
        } catch (err) {
            if (searchStatus) searchStatus.textContent = "Error loading music";
            console.error(err);
        } finally {
            if (loadingSpinner) loadingSpinner.classList.add("hidden");
        }
    }

    if (searchButton && searchInput) {
        searchButton.addEventListener("click", () => searchMusic(searchInput.value.trim()));
        searchInput.addEventListener("keypress", e => {
            if (e.key === "Enter") searchMusic(searchInput.value.trim());
        });
    }

    // =========================================
    // TOAST NOTIFICATION
    // =========================================
    function showToast(message) {
        const toast = document.getElementById("toast");
        if (toast) {
            toast.textContent = message;
            toast.classList.remove("hidden");
            toast.classList.add("toast-show");
            setTimeout(() => {
                toast.classList.add("hidden");
            }, 2000);
        }
    }

    console.log("Home page script loaded ✅");
}

// =========================================
// LIKED SONGS PAGE LOGIC
// =========================================
if (window.location.pathname.includes("liked.html") || window.location.pathname.endsWith("liked.html")) {
    if (!sessionStorage.getItem("loggedIn")) {
        window.location.href = "login.html";
    }

    const username = sessionStorage.getItem("username") || "User";
    const welcomeEl = document.getElementById("welcome-user");
    if (welcomeEl) welcomeEl.textContent = `Welcome, ${username}!`;

    // DOM Elements
    const songCountEl = document.getElementById("song-count");
    const emptyState = document.getElementById("empty-state");
    const likedSongsContainer = document.getElementById("liked-songs-container");

    // Mini Player Elements
    const miniPlayer = document.getElementById("mini-player");
    const miniAlbumArt = document.getElementById("mini-album-art");
    const miniTrackTitle = document.getElementById("mini-track-title");
    const miniTrackArtist = document.getElementById("mini-track-artist");
    const miniPlayPauseButton = document.getElementById("mini-play-pause-button");
    const miniPlayPauseIcon = document.getElementById("mini-play-pause-icon");
    const miniPrevButton = document.getElementById("mini-prev-button");
    const miniNextButton = document.getElementById("mini-next-button");
    const miniProgressSlider = document.getElementById("mini-progress-slider");
    const miniCurrentTime = document.getElementById("mini-current-time");
    const miniDurationTime = document.getElementById("mini-duration-time");
    const miniVolumeButton = document.getElementById("mini-volume-button");

    const audio = document.getElementById("audio-player");

    // State
    let likedSongs = JSON.parse(localStorage.getItem("likedSongs") || "{}");
    let likedSongsArray = [];
    let currentIndex = -1;
    let isPlaying = false;

    // =========================================
    // FORMAT TIME
    // =========================================
    function formatTime(seconds) {
        if (!seconds || isNaN(seconds)) return "0:00";
        const m = Math.floor(seconds / 60);
        const s = Math.floor(seconds % 60);
        return `${m}:${s < 10 ? "0" : ""}${s}`;
    }

    // =========================================
    // LOAD LIKED SONGS
    // =========================================
    function loadLikedSongs() {
        likedSongs = JSON.parse(localStorage.getItem("likedSongs") || "{}");
        likedSongsArray = Object.values(likedSongs);

        const count = likedSongsArray.length;
        songCountEl.textContent = count;

        if (count === 0) {
            emptyState.classList.remove("hidden");
            likedSongsContainer.classList.add("hidden");
        } else {
            emptyState.classList.add("hidden");
            likedSongsContainer.classList.remove("hidden");
            renderLikedSongs();
        }
    }

    // =========================================
    // RENDER LIKED SONGS
    // =========================================
    function renderLikedSongs() {
        likedSongsContainer.innerHTML = "";

        likedSongsArray.forEach((song, index) => {
            const songCard = document.createElement("div");
            const isActive = index === currentIndex;

            songCard.className = `p-4 rounded-lg flex items-center justify-between transition-all cursor-pointer ${isActive ? 'bg-rose-500/20 border-l-4 border-rose-500' : 'hover:bg-gray-700/50'
                }`;

            songCard.innerHTML = `
                <div class="flex items-center space-x-4 flex-1 min-w-0">
                    <div class="flex-shrink-0 relative">
                        <img src="${song.artwork}" class="w-16 h-16 rounded-lg object-cover shadow-lg">
                        ${isActive && isPlaying ? '<div class="absolute inset-0 flex items-center justify-center bg-black/50 rounded-lg"><i class="fas fa-volume-up text-rose-400 text-xl"></i></div>' : ''}
                    </div>
                    <div class="flex-1 min-w-0">
                        <h4 class="font-semibold truncate ${isActive ? 'text-rose-400' : 'text-gray-200'}">${song.title}</h4>
                        <p class="text-sm text-gray-400 truncate">${song.artist}</p>
                    </div>
                </div>
                <div class="flex items-center space-x-3 flex-shrink-0">
                    <button class="play-btn text-gray-400 hover:text-rose-500 p-2 transition-all hover:scale-110" data-index="${index}">
                        <i class="fas fa-play text-xl"></i>
                    </button>
                    <button class="remove-btn text-gray-400 hover:text-red-500 p-2 transition-all hover:scale-110" data-preview="${song.preview}">
                        <i class="fas fa-heart text-xl"></i>
                    </button>
                </div>
            `;

            // Play button
            const playBtn = songCard.querySelector(".play-btn");
            playBtn.addEventListener("click", (e) => {
                e.stopPropagation();
                loadTrack(index, true);
            });

            // Remove button
            const removeBtn = songCard.querySelector(".remove-btn");
            removeBtn.addEventListener("click", (e) => {
                e.stopPropagation();
                removeSong(song.preview);
            });

            // Click on card to play
            songCard.addEventListener("click", () => {
                loadTrack(index, true);
            });

            likedSongsContainer.appendChild(songCard);
        });
    }

    // =========================================
    // REMOVE SONG
    // =========================================
    function removeSong(previewUrl) {
        delete likedSongs[previewUrl];
        localStorage.setItem("likedSongs", JSON.stringify(likedSongs));

        showToast("Removed from Liked Songs");

        // If currently playing song is removed, stop playback
        if (currentIndex >= 0 && likedSongsArray[currentIndex].preview === previewUrl) {
            audio.pause();
            miniPlayer.classList.add("hidden");
            currentIndex = -1;
            isPlaying = false;
        }

        loadLikedSongs();
    }

    // =========================================
    // LOAD TRACK
    // =========================================
    function loadTrack(index, autoPlay = false) {
        if (index < 0 || index >= likedSongsArray.length) return;

        currentIndex = index;
        const track = likedSongsArray[index];

        audio.src = track.preview;
        miniAlbumArt.src = track.artwork;
        miniTrackTitle.textContent = track.title;
        miniTrackArtist.textContent = track.artist;

        miniProgressSlider.value = 0;
        miniCurrentTime.textContent = "0:00";
        miniDurationTime.textContent = "0:30";

        miniPlayer.classList.remove("hidden");

        isPlaying = false;
        miniPlayPauseIcon.className = "fas fa-play";

        if (autoPlay) playMusic();

        // Update button states
        miniPrevButton.disabled = currentIndex <= 0;
        miniNextButton.disabled = currentIndex >= likedSongsArray.length - 1;

        renderLikedSongs();
    }

    // =========================================
    // PLAY / PAUSE
    // =========================================
    function playMusic() {
        audio.play();
        isPlaying = true;
        miniPlayPauseIcon.className = "fas fa-pause";
        renderLikedSongs();
    }

    function pauseMusic() {
        audio.pause();
        isPlaying = false;
        miniPlayPauseIcon.className = "fas fa-play";
        renderLikedSongs();
    }

    if (miniPlayPauseButton) {
        miniPlayPauseButton.addEventListener("click", () => {
            isPlaying ? pauseMusic() : playMusic();
        });
    }

    // =========================================
    // NEXT & PREVIOUS
    // =========================================
    if (miniPrevButton) {
        miniPrevButton.addEventListener("click", () => {
            if (currentIndex > 0) loadTrack(currentIndex - 1, true);
        });
    }

    if (miniNextButton) {
        miniNextButton.addEventListener("click", () => {
            if (currentIndex < likedSongsArray.length - 1) loadTrack(currentIndex + 1, true);
        });
    }

    // =========================================
    // AUTO-PLAY NEXT SONG
    // =========================================
    if (audio) {
        audio.addEventListener("ended", () => {
            if (currentIndex < likedSongsArray.length - 1) {
                loadTrack(currentIndex + 1, true);
            } else {
                pauseMusic();
            }
        });
    }

    // =========================================
    // TIME + PROGRESS BAR
    // =========================================
    if (audio) {
        audio.addEventListener("timeupdate", () => {
            if (!audio.duration) return;
            miniProgressSlider.value = (audio.currentTime / audio.duration) * 100;
            miniCurrentTime.textContent = formatTime(audio.currentTime);
            miniDurationTime.textContent = formatTime(audio.duration);
        });
    }

    if (miniProgressSlider) {
        miniProgressSlider.addEventListener("input", () => {
            audio.currentTime = (miniProgressSlider.value / 100) * audio.duration;
        });
    }

    // =========================================
    // VOLUME CONTROL
    // =========================================
    if (miniVolumeButton) {
        miniVolumeButton.addEventListener("click", () => {
            if (audio.volume > 0) {
                audio.volume = 0;
                miniVolumeButton.innerHTML = '<i class="fas fa-volume-mute"></i>';
            } else {
                audio.volume = 0.7;
                miniVolumeButton.innerHTML = '<i class="fas fa-volume-up"></i>';
            }
        });
    }

    // =========================================
    // TOAST NOTIFICATION
    // =========================================
    function showToast(message) {
        const toast = document.getElementById("toast");
        if (toast) {
            toast.textContent = message;
            toast.classList.remove("hidden");
            toast.classList.add("toast-show");
            setTimeout(() => {
                toast.classList.add("hidden");
            }, 2000);
        }
    }

    // =========================================
    // INITIALIZE
    // =========================================
    loadLikedSongs();

    console.log("Liked Songs page loaded ✅");
}












