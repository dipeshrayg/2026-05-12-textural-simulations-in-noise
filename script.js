document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('noiseCanvas');
    const ctx = canvas.getContext('2d');

    const scaleRange = document.getElementById('scaleRange');
    const colorPicker = document.getElementById('colorPicker');
    const resetButton = document.getElementById('resetButton');
    const pauseButton = document.getElementById('pauseButton');

    const width = canvas.width;
    const height = canvas.height;
    
    let noiseScale = parseInt(scaleRange.value, 10);
    let baseColor = colorPicker.value;
    let animationFrameId;
    let isPaused = false; // Track if the animation is paused

    // Initialize Perlin noise function from noise.js
    const noise = new Noise(Math.random());

    // Function to generate and render the noise texture
    function generateTexture() {
        const imageData = ctx.createImageData(width, height);
        const data = imageData.data;

        for (let y = 0; y < height; y++) {
            for (let x = 0; x < width; x++) {
                const value = Math.abs(noise.perlin2(x / noiseScale, y / noiseScale));
                const rgb = hexToRgb(baseColor);

                const index = (y * width + x) * 4;
                data[index] = rgb.r * value;      // Red channel
                data[index + 1] = rgb.g * value;  // Green channel
                data[index + 2] = rgb.b * value;  // Blue channel
                data[index + 3] = 255;            // Alpha channel
            }
        }

        ctx.putImageData(imageData, 0, 0);
    }

    // Handle range slider input to update noise scale
    scaleRange.addEventListener('input', (event) => {
        noiseScale = parseInt(event.target.value, 10);
        render();
    });

    // Handle color picker input to update base color
    colorPicker.addEventListener('input', (event) => {
        baseColor = event.target.value;
        render(); // Ensure that the render function is called to update the texture
    });

    // Handle reset button click to reset parameters
    resetButton.addEventListener('click', () => {
        scaleRange.value = 100;
        colorPicker.value = '#ff69b4';
        noiseScale = parseInt(scaleRange.value, 10);
        baseColor = colorPicker.value;
        render();
    });

    // Handle pause button click to pause/resume animation
    pauseButton.addEventListener('click', () => {
        isPaused = !isPaused;
        if (isPaused) {
            cancelAnimationFrame(animationFrameId);
            pauseButton.textContent = 'Resume Animation';
        } else {
            render();
            pauseButton.textContent = 'Pause Animation';
        }
    });

    // Utility function to convert hex color to RGB object
    function hexToRgb(hex) {
        const bigint = parseInt(hex.slice(1), 16);
        const r = (bigint >> 16) & 255;
        const g = (bigint >> 8) & 255;
        const b = bigint & 255;

        return { r, g, b };
    }

    // Render loop
    function render() {
        if (!isPaused) {
            generateTexture();
            animationFrameId = requestAnimationFrame(render);
        }
    }

    // Start the animation
    render();

    // Cleanup animation frame on page unload
    window.addEventListener('beforeunload', () => {
        cancelAnimationFrame(animationFrameId);
    });
});