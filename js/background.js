// Copy shader canvas to body background with blur and darkening effect
(function() {
  let bgCanvas, bgCtx;
  let sourceCanvas;
  
  function init() {
    // Create background canvas
    bgCanvas = document.createElement('canvas');
    bgCanvas.id = 'bgCanvas';
    
    // Detect if mobile and adjust brightness accordingly
    const isMobile = window.innerWidth <= 768;
    const brightness = isMobile ? '0.5' : '0.3';
    
    bgCanvas.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      z-index: -1;
      filter: blur(20px) brightness(${brightness});
      opacity: 0.6;
      object-fit: cover;
    `;
    document.body.insertBefore(bgCanvas, document.body.firstChild);
    bgCtx = bgCanvas.getContext('2d');
    
    // Set canvas to viewport size
    bgCanvas.width = window.innerWidth;
    bgCanvas.height = window.innerHeight;
    
    // Find source canvas
    findSourceCanvas();
    
    // Start animation loop
    animate();
  }
  
  function findSourceCanvas() {
    const sketch = document.getElementById('shaderSketch');
    if (sketch) {
      sourceCanvas = sketch.querySelector('canvas');
    }
  }
  
  function animate() {
    if (!sourceCanvas) {
      findSourceCanvas();
    }
    
    if (sourceCanvas && bgCtx) {
      // Clear and draw scaled shader to background
      bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
      
      // Calculate scaling to cover background
      const scaleX = bgCanvas.width / sourceCanvas.width;
      const scaleY = bgCanvas.height / sourceCanvas.height;
      const scale = Math.max(scaleX, scaleY);
      
      const scaledWidth = sourceCanvas.width * scale;
      const scaledHeight = sourceCanvas.height * scale;
      const x = (bgCanvas.width - scaledWidth) / 2;
      const y = (bgCanvas.height - scaledHeight) / 2;
      
      bgCtx.drawImage(sourceCanvas, x, y, scaledWidth, scaledHeight);
    }
    
    requestAnimationFrame(animate);
  }
  
  // Handle window resize
  window.addEventListener('resize', () => {
    bgCanvas.width = window.innerWidth;
    bgCanvas.height = window.innerHeight;
  });
  
  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
