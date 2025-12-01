# 🎵 Music Player 

A modern dark-themed music player with glassmorphism and animations that uses the iTunes Search API for real track info and 30-second previews, plus user session support and a locally saved Liked Songs library.
---

## ✨ Key Features

* Animated Dark Theme: Features a smooth, animated gradient background and floating particle effects for a dynamic look.
* Real-time Track Data: Fetches song metadata, album art, and 30-second preview audio links using the public iTunes Search API.
* Glassmorphism UI: Key components use a semi-transparent, blurred "glass" effect for a modern feel.
* Single-Page Routing: Simple client-side routing between the Login, Search (Home), and Liked Songs views.
* Interactive Player Controls: Custom-styled volume and progress sliders with hover effects.
* Real-time Feedback: Uses custom CSS animations (pulse, spin, wave) for loading states and entrance animations (`fade-in`, `slide-in`).
* Liked Songs Management: Users can "like" songs, which are saved using local storage and displayed in a dedicated view.
* Responsive Design: Optimized for seamless use on both mobile and desktop screens.

Image of a pause button icon
, Next/Previous, Volume, Track seeking are available on both the main player and the Mini Player.

---

## 🛠️ Technology Stack
* HTML5: Structure of the application.
* Tailwind CSS (CDN): Used for rapid styling and utility classes.
* Custom CSS: Extensive use of CSS keyframes for complex animations (gradient shift, particle rise, waveform, entrance animations).
* Vanilla JavaScript: Handles all application logic, including routing, DOM manipulation, media playback, and state management.
* Font Awesome: Used for all icons in the UI (play, pause, heart, search, etc.).
---

## 🚀 Getting Started

This is a **client-side application** and does not require a local backend server to run.

### Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/your-username/music-player.git](https://github.com/your-username/music-player.git)
    cd music-player
    ```

2.  **Required Files:** Ensure the following files are present in the root directory:
    * `login.html`
    * `home.html` (The main player page)
    * `liked-songs.html`
    * `style.css`
    * `script.js` (The core JavaScript logic shared across pages)

3.  **Run the Application:**
    * Open **`login.html`** in your web browser. The application will handle the authentication check and redirection to the main player on `home.html`.

---

## 💡 Usage 

### 1. Login
* Enter a Username on the initial screen to start a session. This simulates user login and allows the application to welcome you.

### 2. Search (Home View)
* Search Bar: Enter any search query (e.g., "rock," "pop," "artist name") to fetch and display mock search results.
* Play Music: Click on any track in the results list to load it into the player and automatically start playback of the 30-second preview.
* Controls: Use the Play/Pause button, skip forward/backward buttons, and adjust the volume slider.

### 3. Liked songs
* When a song is loaded in the player, click the Heart icon (❤️) next to the control buttons to add or remove it from your liked list.
* A toast notification will confirm the action.

### 4. Liked songs view
* Click the Liked Songs navigation link in the header.
* This view displays all the tracks you have liked, saved persistently in your browser's local storage.
---

## 🏗️ Potential Enhancements

The current application focuses on core music player and library functionality. Future enhancements could include:

* About Page: A dedicated page to introduce the application, list collaborators, and detail the technologies used.
* Full CRUD Operations: Allowing users to edit or delete saved tracks.
* Volume Persistence: Saving the last used volume level in local storage.
* Full Streaming API Integration: Connecting to a dedicated streaming service API (e.g., Spotify, SoundCloud) to enable playback of full-length tracks instead of the current 30-second previews.
---

## 📄 MIT License

Copyright (c) 2025 Shruti

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE

---

