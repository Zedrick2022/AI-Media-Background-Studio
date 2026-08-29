const fileInput = document.getElementById("fileInput");
const dropZone = document.getElementById("dropZone");
const editorSection = document.getElementById("editorSection");

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d", {
  willReadFrequently: true
});

const video = document.getElementById("video");

const removeBgBtn = document.getElementById("removeBgBtn");
const downloadBtn = document.getElementById("downloadBtn");
const resetBtn = document.getElementById("resetBtn");

const brightness = document.getElementById("brightness");
const contrast = document.getElementById("contrast");
const saturation = document.getElementById("saturation");
const blur = document.getElementById("blur");
const tolerance = document.getElementById("tolerance");

const backgroundColor =
  document.getElementById("backgroundColor");

const fileInfo = document.getElementById("fileInfo");
const status = document.getElementById("status");

let currentFile = null;
let currentImage = null;
let mediaType = null;

let removeBackground = false;


/* =========================
   FILE UPLOAD
========================= */

fileInput.addEventListener("change", event => {
  const file = event.target.files[0];
  if (file) {
    loadFile(file);
  }
});

dropZone.addEventListener("dragover", event => {
  event.preventDefault();
  dropZone.classList.add("dragging");
});

dropZone.addEventListener("dragleave", () => {
  dropZone.classList.remove("dragging");
});

dropZone.addEventListener("drop", event => {
  event.preventDefault();
  dropZone.classList.remove("dragging");
  const file = event.dataTransfer.files[0];
  if (file) {
    loadFile(file);
  }
});

function loadFile(file) {

  currentFile = file;

  editorSection.classList.remove("hidden");

  fileInfo.textContent =
    `${file.name} • ${formatBytes(file.size)}`;
  status.textContent = "";
  removeBackground = false;

  if (file.type.startsWith("image/")) {
    mediaType = "image";
    loadImage(file);
  }
  else if (file.type.startsWith("video/")) {
    mediaType = "video";
    loadVideo(file);
  }
  else {
    alert("Please upload an image or video.");
  }
}

/* =========================
   IMAGE
========================= */

function loadImage(file) {
  video.pause();
  video.classList.add("hidden");
  canvas.classList.remove("hidden");
  const reader = new FileReader();
  reader.onload = event => {
    const img = new Image();
    img.onload = () => {
      currentImage = img;
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      renderImage();
    };
    img.src = event.target.result;
  };
  reader.readAsDataURL(file);
}
function renderImage() {
  if (!currentImage) return;
  ctx.clearRect(
    0,
    0,
    canvas.width,
    canvas.height
  );
  ctx.filter = `
    brightness(${brightness.value}%)
    contrast(${contrast.value}%)
    saturate(${saturation.value}%)
    blur(${blur.value}px)
  `;
  ctx.drawImage(
    currentImage,
    0,
    0,
    canvas.width,
    canvas.height
  );
  ctx.filter = "none";
  if (removeBackground) {
    removeGreenPixels();
  }
}

/* =========================
   GREEN SCREEN REMOVAL
========================= */

function removeGreenPixels() {
  const imageData = ctx.getImageData(
    0,
    0,
    canvas.width,
    canvas.height
  );
  const pixels = imageData.data;
  const strength =
    Number(tolerance.value);
  for (let i = 0; i < pixels.length; i += 4) {
    const red = pixels[i];
    const green = pixels[i + 1];
    const blue = pixels[i + 2];
    /*
       Detect pixels where green is
       considerably stronger than red
       and blue.
    */
    const greenDifference =
      green - Math.max(red, blue);
    if (
      green > 70 &&
      greenDifference > strength / 3
    ) {
      /*
       Make background transparent
      */
      pixels[i + 3] = 0;
    }
  }
  ctx.putImageData(imageData, 0, 0);
}

/* =========================
   REMOVE BACKGROUND BUTTON
========================= */

removeBgBtn.addEventListener("click", () => {
  removeBackground = !removeBackground;
  if (removeBackground) {
    removeBgBtn.textContent =
      "✓ Background Removed";
  }
  else {
    removeBgBtn.textContent =
      "Remove Green Background";
  }
  if (mediaType === "image") {
    renderImage();
  }
});

/* =========================
   VIDEO
========================= */

function loadVideo(file) {
  currentImage = null;
  canvas.classList.add("hidden");
  video.classList.remove("hidden");
  video.src = URL.createObjectURL(file);
  updateVideoFilters();
}
function updateVideoFilters() {
  video.style.filter = `
    brightness(${brightness.value}%)
    contrast(${contrast.value}%)
    saturate(${saturation.value}%)
    blur(${blur.value}px)
  `;
}

/* =========================
   EDITING CONTROLS
========================= */

const controls = [
  brightness,
  contrast,
  saturation,
  blur
];
controls.forEach(control => {
  control.addEventListener("input", () => {
    updateLabels();
    if (mediaType === "image") {
      renderImage();
    }
    if (mediaType === "video") {
      updateVideoFilters();
    }
  });
});
tolerance.addEventListener("input", () => {
  document.getElementById(
    "toleranceValue"
  ).textContent = tolerance.value;
  if (
    mediaType === "image" &&
    removeBackground
  ) {
    renderImage();
  }
});
function updateLabels() {
  document.getElementById(
    "brightnessValue"
  ).textContent =
    brightness.value + "%";
  document.getElementById(
    "contrastValue"
  ).textContent =
    contrast.value + "%";
  document.getElementById(
    "saturationValue"
  ).textContent =
    saturation.value + "%";
  document.getElementById(
    "blurValue"
  ).textContent =
    blur.value + "px";
}

/* =========================
   DOWNLOAD
========================= */
downloadBtn.addEventListener("click", () => {
  if (!currentFile) {
    alert("Please upload a file first.");
    return;
  }
  if (mediaType === "image") {
    downloadImage();
  }
  else if (mediaType === "video") {
    downloadVideo();
  }
});
function downloadImage() {
  renderImage();
  status.textContent =
    "Preparing image...";
  canvas.toBlob(blob => {
    if (!blob) {
      status.textContent =
        "Unable to export image.";
      return;
    }
    const url =
      URL.createObjectURL(blob);
    const link =
      document.createElement("a");
    link.href = url;
    link.download =
      "edited-background.png";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 1000);
    status.textContent =
      "✓ Image downloaded successfully.";
  }, "image/png");

}

/*
   IMPORTANT:
   Browser CSS filters do not modify
   the original video file.
   This downloads the uploaded video.
   Actual processed video export requires
   rendering video frames to canvas,
   MediaRecorder/WebCodecs, FFmpeg WASM,
   or server-side processing.
*/
function downloadVideo() {
  status.textContent =
    "Downloading original video file...";
  const url =
    URL.createObjectURL(currentFile);
  const link =
    document.createElement("a");
  link.href = url;
  link.download =
    "video-" + currentFile.name;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1000);
  status.textContent =
    "✓ Video downloaded.";
}

/* =========================
   RESET
========================= */

resetBtn.addEventListener("click", () => {
  brightness.value = 100;
  contrast.value = 100;
  saturation.value = 100;
  blur.value = 0;
  tolerance.value = 90;
  backgroundColor.value =
    "#ffffff";
  removeBackground = false;
  removeBgBtn.textContent =
    "Remove Green Background";
  updateLabels();
  if (mediaType === "image") {
    renderImage();
  }
  if (mediaType === "video") {
    updateVideoFilters();
  }
});

/* =========================
   HELPER
========================= */

function formatBytes(bytes) {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const sizes = [
    "Bytes",
    "KB",
    "MB",
    "GB"
  ];
  const i =
    Math.floor(
      Math.log(bytes) /
      Math.log(k)
    );
  return (
    parseFloat(
      (bytes / Math.pow(k, i))
      .toFixed(2)
    )
    + " "
    + sizes[i]
  );
L
}
updateLabels();

