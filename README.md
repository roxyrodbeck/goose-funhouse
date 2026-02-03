# 🎪 Fun House Photo Booth 📸

> **Step right up!** Transform your selfies into hilarious masterpieces with real-time face filters!

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![face-api.js](https://img.shields.io/badge/face--api.js-FF6F61?style=for-the-badge&logo=tensorflow&logoColor=white)

---

## ✨ Features

### 📷 Camera Controls
- **Front/Back Camera Switching** - Flip between cameras with one tap
- **Real-time Preview** - See yourself (and your filters!) live
- **Mobile & Desktop Support** - Works on any device with a camera

### 🎭 Fun Filters

| Filter | Icon | Description |
|--------|------|-------------|
| **None** | 🚫 | Just you, no filter! |
| **Snowflakes** | ❄️ | Magical falling snowflakes all around |
| **Reindeer Antlers** | 🦌 | Majestic antlers appear on your head |
| **Santa Beard** | 🎅 | Ho ho ho! Instant fluffy white beard |
| **Sparkles** | ✨ | Colorful twinkling stars surround your face |
| **Funhouse Stretch** | 🪞 | Classic horizontal stretch distortion |
| **Funhouse Squeeze** | 🎪 | Vertical compression for a silly look |
| **Rainbow** | 🌈 | Beautiful rainbow arc above your head |
| **Clown Nose** | 🤡 | A shiny red nose on the tip of yours |

### 📸 Capture & Share
- **One-Click Photo Capture** - Snap your masterpiece instantly
- **Flash Effect** - Authentic camera flash animation
- **Preview Before Download** - See your photo before saving
- **Easy Download** - Save photos directly to your device

### 🎯 Additional Highlights
- ✅ **No Server Required** - Runs 100% in your browser
- ✅ **Privacy First** - Camera feed never leaves your device
- ✅ **Mobile Responsive** - Perfect on phones, tablets, and desktops
- ✅ **Carnival Theme** - Fun, vibrant UI with animations

---

## 📸 Demo & Screenshots

### How It Looks

```
┌─────────────────────────────────────┐
│   🎪 Fun House Photo Booth 🎪      │
│   Step right up and capture the    │
│          magic!                     │
├─────────────────────────────────────┤
│  ┌─────────────────────────────┐   │
│  │                             │   │
│  │      📹 Live Camera View    │   │
│  │      with Filter Overlay    │   │
│  │                             │   │
│  └─────────────────────────────┘   │
│                                     │
│  ✨ Choose Your Filter ✨          │
│  [🚫][❄️][🦌][🎅][✨][🪞][🎪][🌈][🤡]│
│                                     │
│  [📸 Capture] [🔄 Switch] [💾 Save] │
│                                     │
│       🎠 Made with fun & magic 🎡   │
└─────────────────────────────────────┘
```

> 💡 **Try it yourself to see the magic in action!**

---

## 🚀 Getting Started

### Prerequisites

- 🌐 A modern web browser (Chrome, Firefox, Safari, or Edge)
- 📷 A device with a camera (webcam, phone camera, etc.)
- 🔒 HTTPS connection (required for camera access on most browsers)

### Installation

#### Option 1: Quick Start (Download)

```bash
# 1. Clone or download this repository
git clone https://github.com/yourusername/funhouse-photobooth.git

# 2. Navigate to the folder
cd funhouse-photobooth

# 3. Open index.html in your browser
open index.html        # macOS
start index.html       # Windows
xdg-open index.html    # Linux
```

#### Option 2: Local Server (Recommended)

Some browsers require HTTPS or localhost for camera access:

```bash
# Python 3
python -m http.server 8000

# Node.js (npx)
npx serve

# Node.js (http-server)
npx http-server

# PHP
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

### 🎉 Start Having Fun!

1. **Allow camera access** when prompted by your browser
2. **Wait for face detection** models to load (first time only)
3. **Select a filter** from the filter bar
4. **Strike a pose!** 📸
5. **Capture & download** your creation

---

## 📖 Usage Guide

### 🎭 Selecting Filters

1. Look for the colorful filter buttons below the camera preview
2. Click/tap any filter button to apply it instantly
3. The active filter is highlighted with a glowing yellow effect
4. Filters are applied in real-time - no waiting!

### 📸 Capturing Photos

1. Position yourself in the camera view
2. For face-based filters (antlers, beard, etc.), make sure your face is visible
3. Click the **📸 Capture Photo** button
4. A flash effect confirms the capture
5. Your photo appears in the preview section

### 💾 Downloading Photos

1. After capturing, the **💾 Download** button becomes active
2. Click it to save your photo
3. The file saves to your Downloads folder as `funhouse-photo-[timestamp].png`

### 🔄 Switching Cameras

1. Click the **🔄 Switch Camera** button
2. Toggles between front (selfie) and back cameras
3. Most useful on mobile devices with multiple cameras

### 🔄 Retaking Photos

1. If you don't like your capture, click **🔄 Retake**
2. Returns to live camera view
3. Try again with a different pose or filter!

---

## 🔧 Technical Details

### Built With

- **HTML5** - Semantic structure, Video and Canvas elements
- **CSS3** - Responsive design, animations, CSS variables
- **Vanilla JavaScript** - No frameworks, pure ES6+
- **face-api.js** - TensorFlow.js-based face detection

### APIs Used

| API | Purpose |
|-----|---------|
| `MediaDevices.getUserMedia()` | Camera access and video streaming |
| `Canvas API` | Drawing filters and capturing images |
| `face-api.js` | Real-time face detection and landmarks |
| `Blob/URL API` | Image download functionality |
| `requestAnimationFrame` | Smooth filter animations |

### 📁 File Structure

```
funhouse-photobooth/
├── index.html          # Main HTML structure
├── style.css           # Carnival-themed styling
├── app.js              # Main application logic
├── filters.js          # Filter system and face detection
└── README.md           # This file!
```

### How Filters Work

1. **Face Detection**: face-api.js detects faces in real-time using TinyFaceDetector
2. **Landmark Detection**: 68 facial landmarks are identified (eyes, nose, mouth, etc.)
3. **Filter Rendering**: Filters are drawn on a transparent canvas overlay
4. **Capture Integration**: When capturing, filters are composited onto the final image

---

## 🌐 Browser Compatibility

| Browser | Status | Notes |
|---------|--------|-------|
| Chrome | ✅ Recommended | Best performance |
| Firefox | ✅ Supported | Full functionality |
| Safari | ✅ Supported | May require HTTPS |
| Edge | ✅ Supported | Chromium-based |
| Mobile Chrome | ✅ Supported | Android devices |
| Mobile Safari | ✅ Supported | iOS 11+ |
| Opera | ✅ Supported | Full functionality |
| IE 11 | ❌ Not Supported | Please upgrade! |

---

## 🔍 Troubleshooting

### 📷 Camera Not Working?

1. **Check permissions** - Click "Allow" when the browser asks for camera access
2. **Check browser settings** - Go to Settings → Privacy → Camera
3. **Use HTTPS** - Camera API requires a secure context
4. **Close other apps** - Another app might be using the camera
5. **Restart browser** - Sometimes a fresh start helps!

### 🎭 Filters Not Showing?

1. **Wait for models to load** - First load downloads ~5MB of AI models
2. **Check console** - Open DevTools (F12) and look for errors
3. **Ensure good lighting** - Face detection works best in well-lit environments
4. **Face the camera directly** - Side profiles are harder to detect

### 👤 Face Not Detected?

1. **Improve lighting** - Face a light source, avoid backlight
2. **Center your face** - Keep your face in the middle of the frame
3. **Remove obstructions** - Glasses, hats, or hair may interfere
4. **Keep still** - Rapid movement makes detection harder
5. **Adjust distance** - Not too close, not too far

### 🐌 Performance Tips

1. **Close unnecessary tabs** - Free up browser memory
2. **Use Chrome** - Generally best for WebGL/Canvas operations
3. **Good lighting** - Faster face detection
4. **Stable internet** - Initial model download needs good connection

---

## 🙏 Credits & License

### Credits

- **[face-api.js](https://github.com/justadudewhohacks/face-api.js/)** - Amazing JavaScript face detection library by Vincent Mühler
- **[@vladmandic/face-api](https://github.com/vladmandic/face-api)** - Maintained fork with updated models
- **TensorFlow.js** - The backbone powering face detection
- **Google Fonts** - Creepster, Luckiest Guy, and Bangers fonts

### License

This project is licensed under the **MIT License**.

```
MIT License

Copyright (c) 2024 Fun House Photo Booth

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
SOFTWARE.
```

---

## 🚀 Future Enhancements

Ideas for future versions:

- [ ] 🎬 **Video Recording** - Record videos with filters
- [ ] 📱 **Social Sharing** - Share directly to social media
- [ ] 🎨 **Custom Filters** - Upload your own filter assets
- [ ] 👥 **Multi-Face** - Apply filters to multiple faces
- [ ] 🖼️ **Photo Frames** - Decorative frames for captures
- [ ] 🎵 **Sound Effects** - Fun audio feedback
- [ ] 💫 **More Filters** - Sunglasses, hats, animal ears, and more!
- [ ] 🌙 **Dark/Light Mode** - Theme toggle
- [ ] ⌨️ **Keyboard Shortcuts** - Quick filter switching
- [ ] 🎥 **GIF Export** - Create animated GIFs

---

## 🤝 Contributing

Contributions are welcome! Feel free to:

1. 🍴 Fork the repository
2. 🌿 Create a feature branch (`git checkout -b feature/AmazingFilter`)
3. 💾 Commit your changes (`git commit -m 'Add AmazingFilter'`)
4. 📤 Push to the branch (`git push origin feature/AmazingFilter`)
5. 🎁 Open a Pull Request

---

<div align="center">

### 🎪 Made with ❤️ and lots of 😄

**Step right up and have fun taking silly photos!**

⭐ **Star this repo if you enjoyed it!** ⭐

</div>
