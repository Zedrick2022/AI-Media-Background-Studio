# 🎨 BGStudio — Photo & Video Background Editor

BGStudio is a browser-based photo and video editing application built with **HTML, CSS, and JavaScript**. It allows users to upload media from their device, preview it, apply visual adjustments, remove green-screen backgrounds from images, and download edited images directly to their device.

The project is designed as the foundation for a more advanced **AI-powered background removal and media editing platform**.

---

## 🚀 Live Demo

Add your GitHub Pages link here:

`https://yourusername.github.io/BGStudio/`

---

## 📸 Project Overview

BGStudio provides a simple editing workspace where users can upload a photo or video and make basic visual adjustments without installing desktop editing software.

The current version focuses on browser-based image processing and provides the foundation for future AI background segmentation, advanced video processing, and media export.

---

## ✨ Features

### 📤 Media Upload

* Upload photos from your device
* Upload videos from your device
* Drag-and-drop file support
* Automatic detection of image and video files
* Displays uploaded file name and size

### 🖼️ Photo Editing

Users can adjust:

* Brightness
* Contrast
* Saturation
* Blur
* Background removal strength

Changes are previewed directly inside the browser.

### 🟢 Green-Screen Background Removal

BGStudio includes a JavaScript-based chroma-key system that detects dominant green pixels and makes them transparent.

The removal-strength slider allows users to control how aggressively the green background is removed.

This feature works best with photos taken against a clear and evenly lit green background.

### 🎬 Video Preview

Users can upload and preview video files directly inside the application.

The editor provides preview adjustments for:

* Brightness
* Contrast
* Saturation
* Blur

> **Note:** Video adjustments in the current version are preview effects. They are not yet encoded into the downloaded video.

### 📥 Download

Edited images can be exported and downloaded as transparent **PNG files**.

The browser automatically creates the edited image without requiring the media to be manually saved from the preview.

---

# 🛠️ Technologies Used

The project was created using:

* **HTML5** — application structure
* **CSS3** — responsive interface and styling
* **JavaScript** — media processing and application logic
* **HTML Canvas API** — image manipulation and pixel processing
* **FileReader API** — local image loading
* **Blob API** — image export
* **Object URLs** — local video preview and download

No framework is required for the current version.

---

# 📂 Project Structure

```text
BGStudio/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

### `index.html`

Contains the application interface including the upload area, editor, preview canvas, video player, editing controls, and download button.

### `style.css`

Controls the visual appearance of BGStudio, including the responsive layout, upload interface, editor panels, buttons, sliders, and mobile design.

### `script.js`

Handles the main application functionality including file uploads, image rendering, chroma-key background removal, visual adjustments, reset controls, and image downloads.

---

# 💻 How to Use BGStudio

1. Open BGStudio in your browser.
2. Click **Choose File** or drag a photo/video into the upload area.
3. Wait for your media to appear in the preview.
4. Adjust brightness, contrast, saturation, or blur.
5. For green-screen photos, click **Remove Green Background**.
6. Adjust the removal strength if necessary.
7. Preview your result.
8. Click **Download Edited Media** to save your image.

---

# 🌐 Running the Project Locally

Download or clone the repository:

```bash
git clone https://github.com/yourusername/BGStudio.git
```

Open the project folder:

```bash
cd BGStudio
```

You can then open:

```text
index.html
```

directly in your browser.

For development, you can also run the project using a local development server such as the **Live Server** extension in Visual Studio Code.

---

# 🚀 Deploying on GitHub Pages

1. Upload the project files to a GitHub repository.
2. Open the repository.
3. Go to **Settings**.
4. Select **Pages**.
5. Under **Build and deployment**, select **Deploy from a branch**.
6. Select the `main` branch.
7. Select `/root`.
8. Click **Save**.

GitHub will generate a public URL for the application.

Example:

```text
https://yourusername.github.io/BGStudio/
```

---

# 🤖 Planned AI Background Removal

The current background removal system is designed primarily for green-screen images.

A future version can use AI segmentation to detect people and foreground objects automatically, allowing users to remove backgrounds from ordinary photos without requiring a green screen.

The planned processing workflow is:

```text
Upload Media
     ↓
AI Subject Detection
     ↓
Background Segmentation
     ↓
Transparent Foreground
     ↓
Background Replacement
     ↓
Media Editing
     ↓
Export
     ↓
Download
```

---

# 🔮 Future Improvements

Planned features include:

* 🤖 AI photo background removal
* 🎬 AI video background removal
* 🏞️ Background image replacement
* 🎥 Background video replacement
* 🎨 Custom background colors
* ✂️ Video trimming
* 🔄 Rotate and flip
* 📐 Crop and resize
* 📝 Text overlays
* 🏷️ Logo and watermark support
* 🔊 Video volume controls
* ⏩ Playback-speed controls
* 🎵 Background music
* 🎞️ Video transitions
* ↩️ Undo and redo
* 📱 9:16 TikTok/Reels format
* 🖥️ 16:9 YouTube format
* ⬜ 1:1 social-media format
* 📥 Processed video export
* 📱 Improved mobile editing
* 🌙 Professional editing workspace

---

# 🎥 Future Video Processing

A future version may use technologies such as:

```text
FFmpeg / FFmpeg.wasm
WebCodecs API
MediaRecorder API
Canvas API
AI segmentation models
```

These technologies would allow BGStudio to process individual video frames, apply background removal and editing effects, encode the processed frames, and export a new video file.

---

# 🔐 Privacy Goal

One of the goals of BGStudio is to perform as much media processing as possible directly inside the user's browser.

Browser-based processing can reduce the need to upload personal photos and videos to an external server.

If cloud-based AI processing is introduced later, users should be clearly informed when media needs to be uploaded for processing.

---

# ⚠️ Current Limitations

BGStudio is currently an early-stage media editing project.

The current version has the following limitations:

* Automatic background removal is primarily designed for green-screen images.
* Complex backgrounds cannot yet be removed reliably without AI segmentation.
* Video filters currently affect the preview only.
* Edited video export is not yet implemented.
* Processing very large images may use significant browser memory.
* Browser capabilities may differ between devices.

These limitations are targets for future development.

---

# 💡 Project Purpose

I created BGStudio to explore how modern browser technologies can be used for practical photo and video editing.

The project combines **web development, creative design, image processing, and future AI integration** into one application.

It also demonstrates my ability to turn an idea into a functional digital product using front-end technologies.

---

# 🧠 Skills Demonstrated

This project demonstrates practical experience with:

* HTML
* CSS
* JavaScript
* Responsive Web Design
* DOM Manipulation
* Canvas API
* Image Processing
* File Handling
* UI/UX Design
* Media Processing
* Chroma Keying
* Front-End Development
* Product Development
* AI Integration Planning

---

# 🤝 Contributions

Suggestions, improvements, and contributions are welcome.

If you discover a bug or have an idea for a new feature, you can open an issue or submit a pull request through GitHub.

---

# 📄 License

This project can be released under the **MIT License**, allowing others to use, modify, and contribute to the project while maintaining the original copyright notice.

---

## ⭐ Support the Project

If you find BGStudio useful or interesting, consider giving the repository a **star ⭐ on GitHub**.

---

### BGStudio

**Remove. Edit. Create. Download.**

A browser-based media editing project built with HTML, CSS and JavaScript.

