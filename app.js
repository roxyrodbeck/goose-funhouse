/**
 * Fun House Photo Booth - Main Application
 * A carnival-themed photo booth web app with face filters
 */

(function() {
    'use strict';

    // DOM Element References
    let videoElement;
    let overlayCanvas;
    let photoCanvas;
    let captureBtn;
    let switchBtn;
    let downloadBtn;
    let retakeBtn;
    let filterButtons;
    let capturedPreview;
    let capturedImage;
    let loadingIndicator;

    // State
    let currentStream = null;
    let currentFacingMode = 'user';
    let currentFilter = 'none';
    let hasPhoto = false;
    let renderLoopId = null;

    // ============================================
    // CAMERA FUNCTIONS
    // ============================================

    /**
     * Initialize the camera stream
     */
    async function initCamera() {
        try {
            // Stop any existing stream
            if (currentStream) {
                currentStream.getTracks().forEach(track => track.stop());
            }

            const constraints = {
                video: {
                    facingMode: currentFacingMode,
                    width: { ideal: 640 },
                    height: { ideal: 480 }
                },
                audio: false
            };

            currentStream = await navigator.mediaDevices.getUserMedia(constraints);
            videoElement.srcObject = currentStream;

            // Wait for video to be ready
            await new Promise((resolve) => {
                videoElement.onloadedmetadata = () => {
                    videoElement.play();
                    resolve();
                };
            });

            // Set canvas sizes to match video
            overlayCanvas.width = videoElement.videoWidth;
            overlayCanvas.height = videoElement.videoHeight;

            // Start face detection if filter system is ready
            if (window.FilterSystem && window.FilterSystem.isReady()) {
                window.FilterSystem.startDetection(videoElement);
            }

            // Start render loop
            startRenderLoop();

            // Hide captured preview and enable capture
            hideCapturedPreview();

            console.log('📸 Camera initialized successfully!');
        } catch (error) {
            console.error('Camera access error:', error);
            handleCameraError(error);
        }
    }

    /**
     * Handle camera access errors
     */
    function handleCameraError(error) {
        let message = 'Unable to access camera. ';

        if (error.name === 'NotAllowedError' || error.name === 'PermissionDeniedError') {
            message += 'Please allow camera access in your browser settings and refresh the page.';
        } else if (error.name === 'NotFoundError' || error.name === 'DevicesNotFoundError') {
            message += 'No camera found on this device.';
        } else if (error.name === 'NotReadableError' || error.name === 'TrackStartError') {
            message += 'Camera is already in use by another application.';
        } else if (error.name === 'OverconstrainedError') {
            message += 'Trying with default settings...';
            tryFallbackCamera();
            return;
        } else {
            message += 'Error: ' + error.message;
        }

        alert('🎪 Oops! ' + message);
    }

    /**
     * Fallback camera initialization
     */
    async function tryFallbackCamera() {
        try {
            currentStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
            videoElement.srcObject = currentStream;
            
            await new Promise((resolve) => {
                videoElement.onloadedmetadata = () => {
                    videoElement.play();
                    resolve();
                };
            });

            overlayCanvas.width = videoElement.videoWidth;
            overlayCanvas.height = videoElement.videoHeight;

            startRenderLoop();
            console.log('📸 Camera initialized with fallback settings');
        } catch (error) {
            alert('🎪 Oops! Could not access any camera. Please check your device and permissions.');
        }
    }

    /**
     * Switch between front and back cameras
     */
    function switchCamera() {
        currentFacingMode = currentFacingMode === 'user' ? 'environment' : 'user';
        console.log('🔄 Switching to:', currentFacingMode === 'user' ? 'Front camera' : 'Back camera');
        initCamera();
    }

    // ============================================
    // RENDER LOOP
    // ============================================

    /**
     * Start the filter render loop
     */
    function startRenderLoop() {
        if (renderLoopId) {
            cancelAnimationFrame(renderLoopId);
        }

        function render() {
            if (window.FilterSystem && videoElement.readyState === 4) {
                window.FilterSystem.render(overlayCanvas, videoElement, currentFilter);
            }
            renderLoopId = requestAnimationFrame(render);
        }

        render();
    }

    /**
     * Stop the render loop
     */
    function stopRenderLoop() {
        if (renderLoopId) {
            cancelAnimationFrame(renderLoopId);
            renderLoopId = null;
        }
    }

    // ============================================
    // CAPTURE FUNCTIONS
    // ============================================

    /**
     * Capture a photo
     */
    function capturePhoto() {
        if (!videoElement.srcObject || videoElement.readyState !== 4) {
            alert('🎪 Please wait for the camera to start!');
            return;
        }

        // Flash effect
        createFlashEffect();

        // Set canvas dimensions
        photoCanvas.width = videoElement.videoWidth;
        photoCanvas.height = videoElement.videoHeight;
        const ctx = photoCanvas.getContext('2d');

        // Draw mirrored video frame
        ctx.save();
        ctx.scale(-1, 1);
        ctx.drawImage(videoElement, -photoCanvas.width, 0, photoCanvas.width, photoCanvas.height);
        ctx.restore();

        // Apply current filter to the capture
        if (window.FilterSystem && currentFilter !== 'none') {
            window.FilterSystem.applyToCapture(photoCanvas, videoElement, currentFilter);
        }

        // Show captured preview
        showCapturedPreview();

        console.log('📸 Photo captured!');
    }

    /**
     * Create flash effect
     */
    function createFlashEffect() {
        const flash = document.createElement('div');
        flash.className = 'flash-overlay';
        document.body.appendChild(flash);
        
        setTimeout(() => {
            flash.remove();
        }, 300);
    }

    /**
     * Show the captured photo preview
     */
    function showCapturedPreview() {
        hasPhoto = true;
        capturedImage.src = photoCanvas.toDataURL('image/png');
        capturedPreview.classList.remove('hidden');
        downloadBtn.disabled = false;
    }

    /**
     * Hide the captured photo preview
     */
    function hideCapturedPreview() {
        hasPhoto = false;
        capturedPreview.classList.add('hidden');
        downloadBtn.disabled = true;
    }

    /**
     * Download the captured photo
     */
    function downloadPhoto() {
        if (!hasPhoto) {
            alert('🎪 Capture a photo first!');
            return;
        }

        const timestamp = new Date().toISOString().slice(0, 19).replace(/[:-]/g, '');
        const link = document.createElement('a');
        link.href = photoCanvas.toDataURL('image/png');
        link.download = `funhouse-photo-${timestamp}.png`;
        
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        console.log('💾 Photo downloaded!');
    }

    /**
     * Retake photo (hide preview, continue camera)
     */
    function retakePhoto() {
        hideCapturedPreview();
    }

    // ============================================
    // FILTER SELECTION
    // ============================================

    /**
     * Handle filter button click
     */
    function handleFilterClick(event) {
        const button = event.target.closest('.filter-btn');
        if (!button) return;

        // Update active state
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        // Update current filter
        currentFilter = button.dataset.filter;
        console.log('✨ Filter selected:', currentFilter);
    }

    // ============================================
    // INITIALIZATION
    // ============================================

    /**
     * Initialize the application
     */
    async function init() {
        // Get DOM elements
        videoElement = document.getElementById('camera-preview');
        overlayCanvas = document.getElementById('overlay-canvas');
        photoCanvas = document.getElementById('photo-canvas');
        captureBtn = document.getElementById('capture-btn');
        switchBtn = document.getElementById('switch-btn');
        downloadBtn = document.getElementById('download-btn');
        retakeBtn = document.getElementById('retake-btn');
        capturedPreview = document.getElementById('captured-preview');
        capturedImage = document.getElementById('captured-image');
        loadingIndicator = document.getElementById('loading-indicator');
        filterButtons = document.querySelectorAll('.filter-btn');

        // Set up event listeners
        captureBtn.addEventListener('click', capturePhoto);
        switchBtn.addEventListener('click', switchCamera);
        downloadBtn.addEventListener('click', downloadPhoto);
        retakeBtn.addEventListener('click', retakePhoto);

        // Filter button delegation
        document.querySelector('.filter-buttons').addEventListener('click', handleFilterClick);

        // Initialize face detection (filter system)
        if (window.FilterSystem) {
            await window.FilterSystem.init();
        }

        // Initialize camera
        await initCamera();

        console.log('🎪 Fun House Photo Booth initialized!');
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
