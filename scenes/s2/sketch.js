let myShader;
let offsetX = 0;
let offsetY = 0;

function preload() {
  myShader = loadShader('./shdr.vert', './shdr.frag');
}

function setup() {
  const c = createCanvas(1, 1, WEBGL).parent('shaderSketch');
  pixelDensity(1);
  noStroke();
  
  // Detect current shader FIRST to set correct aspect ratio
  detectCurrentShader();
  resizeCanvasToContainer();
  
  // Initialize navigation
  initNavigation();
}

function windowResized() {
  resizeCanvasToContainer();
}

function resizeCanvasToContainer() {
  const container = document.getElementById('shaderSketch');
  const header = document.getElementById('header');
  const nav = document.getElementById('nav');
  const tech = document.getElementById('tech');
  const footer = document.getElementById('footer');
  
  const computedStyle = getComputedStyle(container);
  const paddingX = parseFloat(computedStyle.paddingLeft) + parseFloat(computedStyle.paddingRight);
  const paddingTop = parseFloat(computedStyle.paddingTop);
  const paddingBottom = parseFloat(computedStyle.paddingBottom);
  
  // Account for canvas border so it isn't clipped at the bottom
  const canvasEl = container.querySelector('canvas');
  let borderY = 0;
  if (canvasEl) {
    const canvasStyle = getComputedStyle(canvasEl);
    const bt = parseFloat(canvasStyle.borderTopWidth) || 0;
    const bb = parseFloat(canvasStyle.borderBottomWidth) || 0;
    borderY = bt + bb;
  }
  
  // Calculate total height of header and nav
  const headerHeight = header ? header.offsetHeight : 0;
  const navHeight = nav ? nav.offsetHeight : 0;
  
  // On desktop, also account for footer and tech to keep them visible
  const isMobile = window.innerWidth <= 768;
  const techHeight = (isMobile || !tech) ? 0 : tech.offsetHeight;
  const footerHeight = (isMobile || !footer) ? 0 : footer.offsetHeight;
  
  // Get margins
  const containerMargin = parseFloat(getComputedStyle(container).marginBottom) || 0;
  
  // Calculate available viewport height
  const reservedHeight = headerHeight + navHeight + techHeight + footerHeight + paddingTop + paddingBottom + containerMargin + 20; // 20px buffer
  const availableHeight = window.innerHeight - reservedHeight;
  
  const cw = container.clientWidth - paddingX;
  
  // Use per-shader aspect ratio from nav.js (fallback to 1:1)
  const desiredAspect = (typeof getCurrentShaderAspect === 'function') ? getCurrentShaderAspect() : (1 / 1);
  let w = cw;
  let h = cw / desiredAspect;
  
  // Limit height to available viewport space
  if (h > availableHeight) {
    h = availableHeight;
    w = h * desiredAspect;
  }
  
  resizeCanvas(w, h);
  // Update common resolution uniforms for different shader conventions
  if (myShader) {
    setResolutionUniforms(myShader, w, h);
  }
  
  // Update shader div height to fit canvas
  container.style.height = (h + paddingTop + paddingBottom + borderY) + 'px';
  
  // Sync nav width to canvas width
  if (nav) {
    nav.style.maxWidth = w + 'px';
  }
}

function draw() {
  clear();
  blendMode(BLEND);
  
  if (myShader) {
    shader(myShader);
    // Common time uniform names
    myShader.setUniform('millis', millis());
    myShader.setUniform('time', millis() / 1000.0);
    myShader.setUniform('zoom', 1.0);
    myShader.setUniform('offset', [offsetX, offsetY]);
    setResolutionUniforms(myShader, width, height);
  }

  rect(-width / 2, -height / 2, width, height);
}

// Helper: set common resolution/aspect uniforms expected by various shaders
function setResolutionUniforms(shaderObj, w, h) {
  const aspect = w / h;
  try {
    shaderObj.setUniform('aspect', aspect);
  } catch {}
  try {
    shaderObj.setUniform('resolution', [w, h]);
  } catch {}
  try {
    shaderObj.setUniform('u_resolution', [w, h]);
  } catch {}
  try {
    shaderObj.setUniform('iResolution', [w, h]);
  } catch {}
}

function keyPressed() {
  if (key === 's') {
    saveGif('mySketch', 92, { units: 'frames' });
  }
}
