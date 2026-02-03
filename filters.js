/**
 * Fun House Photo Booth - Filter System
 * Real-time face detection and fun carnival filters
 */

(function() {
    'use strict';

    // Face detection state
    let faceDetectionReady = false;
    let currentFaceData = null;
    let animationFrameId = null;

    // Particle systems
    let snowflakes = [];
    let sparkles = [];

    // Models URL
    const MODELS_URL = 'https://cdn.jsdelivr.net/npm/@vladmandic/face-api@1.7.12/model';

    /**
     * Initialize face-api.js and load required models
     */
    async function initFaceDetection() {
        const loadingIndicator = document.getElementById('loading-indicator');
        
        try {
            console.log('🎭 Loading face detection models...');
            
            // Load the models we need
            await Promise.all([
                faceapi.nets.tinyFaceDetector.loadFromUri(MODELS_URL),
                faceapi.nets.faceLandmark68TinyNet.loadFromUri(MODELS_URL)
            ]);

            faceDetectionReady = true;
            console.log('✅ Face detection models loaded!');
            
            // Hide loading indicator
            if (loadingIndicator) {
                loadingIndicator.classList.add('hidden');
            }

            // Initialize particle systems
            initSnowflakes();
            initSparkles();

            return true;
        } catch (error) {
            console.error('❌ Error loading face detection models:', error);
            if (loadingIndicator) {
                loadingIndicator.innerHTML = '<p style="color: #ff6b6b;">⚠️ Face detection unavailable. Basic filters still work!</p>';
            }
            return false;
        }
    }

    /**
     * Start the face detection loop
     */
    function startFaceDetectionLoop(video) {
        if (!video || !faceDetectionReady) return;

        async function detectFaces() {
            if (video.readyState === 4) {
                try {
                    const detections = await faceapi
                        .detectAllFaces(video, new faceapi.TinyFaceDetectorOptions({
                            inputSize: 320,
                            scoreThreshold: 0.5
                        }))
                        .withFaceLandmarks(true);

                    if (detections.length > 0) {
                        currentFaceData = detections[0];
                    } else {
                        currentFaceData = null;
                    }
                } catch (error) {
                    // Silently handle detection errors
                }
            }
            animationFrameId = requestAnimationFrame(detectFaces);
        }

        detectFaces();
    }

    /**
     * Stop the face detection loop
     */
    function stopFaceDetectionLoop() {
        if (animationFrameId) {
            cancelAnimationFrame(animationFrameId);
            animationFrameId = null;
        }
    }

    // ============================================
    // PARTICLE SYSTEMS
    // ============================================

    /**
     * Initialize snowflake particles
     */
    function initSnowflakes() {
        snowflakes = [];
        for (let i = 0; i < 100; i++) {
            snowflakes.push({
                x: Math.random() * 800,
                y: Math.random() * 600,
                size: Math.random() * 4 + 2,
                speed: Math.random() * 2 + 1,
                wobble: Math.random() * Math.PI * 2,
                wobbleSpeed: Math.random() * 0.05 + 0.02
            });
        }
    }

    /**
     * Initialize sparkle particles
     */
    function initSparkles() {
        sparkles = [];
        for (let i = 0; i < 50; i++) {
            sparkles.push({
                x: Math.random() * 800,
                y: Math.random() * 600,
                size: Math.random() * 6 + 2,
                alpha: Math.random(),
                alphaSpeed: Math.random() * 0.1 + 0.05,
                color: ['#ff3366', '#ffcc00', '#9933ff', '#00ffff', '#ff6b6b', '#fff'][Math.floor(Math.random() * 6)]
            });
        }
    }

    // ============================================
    // FILTER DRAWING FUNCTIONS
    // ============================================

    /**
     * Draw falling snowflakes
     */
    function drawSnowflakes(ctx, width, height) {
        ctx.save();
        
        snowflakes.forEach(flake => {
            // Update position
            flake.y += flake.speed;
            flake.wobble += flake.wobbleSpeed;
            flake.x += Math.sin(flake.wobble) * 0.5;

            // Reset if off screen
            if (flake.y > height) {
                flake.y = -10;
                flake.x = Math.random() * width;
            }
            if (flake.x > width) flake.x = 0;
            if (flake.x < 0) flake.x = width;

            // Draw snowflake
            ctx.beginPath();
            ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
            ctx.shadowColor = '#fff';
            ctx.shadowBlur = 5;
            ctx.arc(flake.x, flake.y, flake.size, 0, Math.PI * 2);
            ctx.fill();
        });

        ctx.restore();
    }

    /**
     * Draw reindeer antlers on detected face
     */
    function drawAntlers(ctx, faceData, videoWidth) {
        if (!faceData) return;

        const box = faceData.detection.box;
        // Mirror the x coordinate
        const centerX = videoWidth - (box.x + box.width / 2);
        const topY = box.y - 20;

        ctx.save();
        ctx.strokeStyle = '#8B4513';
        ctx.fillStyle = '#A0522D';
        ctx.lineWidth = 8;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        // Left antler
        const leftBaseX = centerX - box.width * 0.25;
        ctx.beginPath();
        ctx.moveTo(leftBaseX, topY);
        ctx.lineTo(leftBaseX - 30, topY - 60);
        ctx.lineTo(leftBaseX - 50, topY - 40);
        ctx.moveTo(leftBaseX - 30, topY - 60);
        ctx.lineTo(leftBaseX - 20, topY - 100);
        ctx.lineTo(leftBaseX - 40, topY - 80);
        ctx.moveTo(leftBaseX - 20, topY - 100);
        ctx.lineTo(leftBaseX - 10, topY - 130);
        ctx.stroke();

        // Right antler
        const rightBaseX = centerX + box.width * 0.25;
        ctx.beginPath();
        ctx.moveTo(rightBaseX, topY);
        ctx.lineTo(rightBaseX + 30, topY - 60);
        ctx.lineTo(rightBaseX + 50, topY - 40);
        ctx.moveTo(rightBaseX + 30, topY - 60);
        ctx.lineTo(rightBaseX + 20, topY - 100);
        ctx.lineTo(rightBaseX + 40, topY - 80);
        ctx.moveTo(rightBaseX + 20, topY - 100);
        ctx.lineTo(rightBaseX + 10, topY - 130);
        ctx.stroke();

        ctx.restore();
    }

    /**
     * Draw Santa beard on detected face
     */
    function drawBeard(ctx, faceData, videoWidth) {
        if (!faceData) return;

        const box = faceData.detection.box;
        const landmarks = faceData.landmarks;
        
        // Mirror the x coordinate
        const centerX = videoWidth - (box.x + box.width / 2);
        const mouthY = landmarks ? videoWidth - landmarks.getMouth()[0].x : box.y + box.height * 0.65;
        const beardStartY = box.y + box.height * 0.55;

        ctx.save();

        // Draw fluffy white beard
        const gradient = ctx.createRadialGradient(
            centerX, beardStartY + 50, 10,
            centerX, beardStartY + 50, box.width * 0.8
        );
        gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
        gradient.addColorStop(0.7, 'rgba(240, 240, 240, 0.95)');
        gradient.addColorStop(1, 'rgba(220, 220, 220, 0.8)');

        ctx.fillStyle = gradient;
        ctx.shadowColor = 'rgba(0, 0, 0, 0.2)';
        ctx.shadowBlur = 10;
        ctx.shadowOffsetY = 5;

        // Main beard shape
        ctx.beginPath();
        ctx.moveTo(centerX - box.width * 0.5, beardStartY);
        ctx.quadraticCurveTo(centerX - box.width * 0.6, beardStartY + box.height * 0.3, centerX - box.width * 0.3, beardStartY + box.height * 0.7);
        ctx.quadraticCurveTo(centerX, beardStartY + box.height * 0.9, centerX + box.width * 0.3, beardStartY + box.height * 0.7);
        ctx.quadraticCurveTo(centerX + box.width * 0.6, beardStartY + box.height * 0.3, centerX + box.width * 0.5, beardStartY);
        ctx.closePath();
        ctx.fill();

        // Fluffy curls
        ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        for (let i = 0; i < 8; i++) {
            const angle = (i / 8) * Math.PI;
            const x = centerX + Math.cos(angle) * box.width * 0.35;
            const y = beardStartY + box.height * 0.6 + Math.sin(angle) * 20;
            ctx.beginPath();
            ctx.arc(x, y, 15 + Math.random() * 10, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.restore();
    }

    /**
     * Draw animated sparkles around face
     */
    function drawSparkles(ctx, faceData, videoWidth, videoHeight) {
        ctx.save();

        // If face detected, concentrate sparkles around face
        let centerX = videoWidth / 2;
        let centerY = videoHeight / 2;
        let radius = 200;

        if (faceData) {
            const box = faceData.detection.box;
            centerX = videoWidth - (box.x + box.width / 2);
            centerY = box.y + box.height / 2;
            radius = Math.max(box.width, box.height) * 0.8;
        }

        sparkles.forEach(sparkle => {
            // Update alpha for twinkling
            sparkle.alpha += sparkle.alphaSpeed;
            if (sparkle.alpha > 1 || sparkle.alpha < 0) {
                sparkle.alphaSpeed *= -1;
            }

            // Position around face area
            const angle = Math.random() * Math.PI * 2;
            const dist = Math.random() * radius + radius * 0.5;
            const x = centerX + Math.cos(angle) * dist;
            const y = centerY + Math.sin(angle) * dist;

            // Draw star sparkle
            ctx.save();
            ctx.translate(x, y);
            ctx.rotate(Math.random() * Math.PI);
            ctx.globalAlpha = Math.abs(sparkle.alpha);
            ctx.fillStyle = sparkle.color;
            ctx.shadowColor = sparkle.color;
            ctx.shadowBlur = 10;

            // Draw 4-pointed star
            ctx.beginPath();
            for (let i = 0; i < 4; i++) {
                const angle = (i * Math.PI) / 2;
                const outerX = Math.cos(angle) * sparkle.size;
                const outerY = Math.sin(angle) * sparkle.size;
                const innerAngle = angle + Math.PI / 4;
                const innerX = Math.cos(innerAngle) * sparkle.size * 0.3;
                const innerY = Math.sin(innerAngle) * sparkle.size * 0.3;
                
                if (i === 0) {
                    ctx.moveTo(outerX, outerY);
                } else {
                    ctx.lineTo(outerX, outerY);
                }
                ctx.lineTo(innerX, innerY);
            }
            ctx.closePath();
            ctx.fill();
            ctx.restore();
        });

        ctx.restore();
    }

    /**
     * Apply funhouse stretch effect (horizontal stretch)
     */
    function applyStretch(ctx, video, width, height, faceData) {
        if (!faceData) {
            // Apply to entire frame if no face
            ctx.save();
            ctx.scale(1.5, 1);
            ctx.translate(-width * 0.17, 0);
            ctx.drawImage(video, 0, 0, width, height);
            ctx.restore();
            return;
        }

        const box = faceData.detection.box;
        const padding = 50;

        // Draw normal background
        ctx.drawImage(video, 0, 0, width, height);

        // Stretch just the face area
        const faceX = box.x - padding;
        const faceY = box.y - padding;
        const faceW = box.width + padding * 2;
        const faceH = box.height + padding * 2;

        ctx.save();
        ctx.beginPath();
        ctx.ellipse(box.x + box.width/2, box.y + box.height/2, faceW/2 * 1.3, faceH/2, 0, 0, Math.PI * 2);
        ctx.clip();
        
        ctx.translate(box.x + box.width/2, 0);
        ctx.scale(1.5, 1);
        ctx.translate(-(box.x + box.width/2), 0);
        ctx.drawImage(video, 0, 0, width, height);
        ctx.restore();
    }

    /**
     * Apply funhouse squeeze effect (vertical compression)
     */
    function applySqueeze(ctx, video, width, height, faceData) {
        if (!faceData) {
            // Apply to entire frame if no face
            ctx.save();
            ctx.scale(1, 0.6);
            ctx.translate(0, height * 0.33);
            ctx.drawImage(video, 0, 0, width, height);
            ctx.restore();
            return;
        }

        const box = faceData.detection.box;
        const padding = 50;

        // Draw normal background
        ctx.drawImage(video, 0, 0, width, height);

        // Squeeze just the face area
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(box.x + box.width/2, box.y + box.height/2, box.width/2 + padding, box.height/2 * 1.5, 0, 0, Math.PI * 2);
        ctx.clip();
        
        ctx.translate(0, box.y + box.height/2);
        ctx.scale(1, 0.6);
        ctx.translate(0, -(box.y + box.height/2));
        ctx.drawImage(video, 0, 0, width, height);
        ctx.restore();
    }

    /**
     * Draw rainbow arc above head
     */
    function drawRainbow(ctx, faceData, videoWidth) {
        if (!faceData) return;

        const box = faceData.detection.box;
        const centerX = videoWidth - (box.x + box.width / 2);
        const topY = box.y - 30;

        ctx.save();
        ctx.lineWidth = 8;

        const colors = ['#ff0000', '#ff7f00', '#ffff00', '#00ff00', '#0000ff', '#4b0082', '#9400d3'];
        const baseRadius = box.width * 0.6;

        colors.forEach((color, i) => {
            ctx.beginPath();
            ctx.strokeStyle = color;
            ctx.shadowColor = color;
            ctx.shadowBlur = 10;
            ctx.arc(centerX, topY + 20, baseRadius + (i * 10), Math.PI, 0);
            ctx.stroke();
        });

        ctx.restore();
    }

    /**
     * Draw clown nose on detected face
     */
    function drawClownNose(ctx, faceData, videoWidth) {
        if (!faceData || !faceData.landmarks) return;

        const landmarks = faceData.landmarks;
        const nose = landmarks.getNose();
        
        if (nose.length > 0) {
            // Get nose tip position and mirror it
            const noseTip = nose[3] || nose[Math.floor(nose.length / 2)];
            const x = videoWidth - noseTip.x;
            const y = noseTip.y;

            ctx.save();

            // Draw red clown nose with 3D effect
            const gradient = ctx.createRadialGradient(x - 5, y - 5, 0, x, y, 25);
            gradient.addColorStop(0, '#ff6b6b');
            gradient.addColorStop(0.5, '#ff0000');
            gradient.addColorStop(1, '#cc0000');

            ctx.beginPath();
            ctx.fillStyle = gradient;
            ctx.shadowColor = 'rgba(0, 0, 0, 0.4)';
            ctx.shadowBlur = 10;
            ctx.shadowOffsetX = 3;
            ctx.shadowOffsetY = 3;
            ctx.arc(x, y, 22, 0, Math.PI * 2);
            ctx.fill();

            // Highlight
            ctx.beginPath();
            ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
            ctx.arc(x - 7, y - 7, 8, 0, Math.PI * 2);
            ctx.fill();

            ctx.restore();
        }
    }

    // ============================================
    // MAIN RENDER FUNCTION
    // ============================================

    /**
     * Render the current filter to the overlay canvas
     */
    function renderFilter(overlayCanvas, video, filterName) {
        if (!overlayCanvas || !video) return;

        const ctx = overlayCanvas.getContext('2d');
        const width = video.videoWidth || overlayCanvas.width;
        const height = video.videoHeight || overlayCanvas.height;

        // Resize canvas if needed
        if (overlayCanvas.width !== width || overlayCanvas.height !== height) {
            overlayCanvas.width = width;
            overlayCanvas.height = height;
        }

        // Clear canvas
        ctx.clearRect(0, 0, width, height);

        // Apply filter based on name
        switch (filterName) {
            case 'snowflakes':
                drawSnowflakes(ctx, width, height);
                break;
            case 'antlers':
                drawAntlers(ctx, currentFaceData, width);
                break;
            case 'beard':
                drawBeard(ctx, currentFaceData, width);
                break;
            case 'sparkles':
                drawSparkles(ctx, currentFaceData, width, height);
                break;
            case 'stretch':
                // Stretch is applied during capture, just show indicator
                if (currentFaceData) {
                    ctx.fillStyle = 'rgba(255, 204, 0, 0.3)';
                    ctx.fillText('🪞 Stretch Active', 10, 30);
                }
                break;
            case 'squeeze':
                // Squeeze is applied during capture, just show indicator
                if (currentFaceData) {
                    ctx.fillStyle = 'rgba(255, 204, 0, 0.3)';
                    ctx.fillText('🎪 Squeeze Active', 10, 30);
                }
                break;
            case 'rainbow':
                drawRainbow(ctx, currentFaceData, width);
                break;
            case 'clown':
                drawClownNose(ctx, currentFaceData, width);
                break;
            case 'none':
            default:
                // No filter
                break;
        }
    }

    /**
     * Apply filter to captured photo canvas
     */
    function applyFilterToCapture(photoCanvas, video, filterName) {
        const ctx = photoCanvas.getContext('2d');
        const width = photoCanvas.width;
        const height = photoCanvas.height;

        // For distortion filters, we need to redraw the video with effects
        if (filterName === 'stretch') {
            ctx.clearRect(0, 0, width, height);
            ctx.save();
            ctx.scale(-1, 1);
            ctx.translate(-width, 0);
            applyStretch(ctx, video, width, height, currentFaceData);
            ctx.restore();
        } else if (filterName === 'squeeze') {
            ctx.clearRect(0, 0, width, height);
            ctx.save();
            ctx.scale(-1, 1);
            ctx.translate(-width, 0);
            applySqueeze(ctx, video, width, height, currentFaceData);
            ctx.restore();
        }

        // For overlay filters, draw them on top
        switch (filterName) {
            case 'snowflakes':
                drawSnowflakes(ctx, width, height);
                break;
            case 'antlers':
                drawAntlers(ctx, currentFaceData, width);
                break;
            case 'beard':
                drawBeard(ctx, currentFaceData, width);
                break;
            case 'sparkles':
                drawSparkles(ctx, currentFaceData, width, height);
                break;
            case 'rainbow':
                drawRainbow(ctx, currentFaceData, width);
                break;
            case 'clown':
                drawClownNose(ctx, currentFaceData, width);
                break;
        }
    }

    // ============================================
    // EXPORT TO WINDOW
    // ============================================

    window.FilterSystem = {
        init: initFaceDetection,
        startDetection: startFaceDetectionLoop,
        stopDetection: stopFaceDetectionLoop,
        render: renderFilter,
        applyToCapture: applyFilterToCapture,
        isReady: () => faceDetectionReady,
        getCurrentFace: () => currentFaceData
    };

})();
