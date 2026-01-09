let shaderCache = {};
let myShader;
let offsetX = 0;
let offsetY = 0;
// Per-shader aspect is provided by nav.js via getCurrentShaderAspect()

function preload() {
  // Preload all shaders
  const allShaders = getAllShaders();
  allShaders.forEach(s => {
    shaderCache[s.file] = loadShader('shader/' + s.file + '.vert', 'shader/' + s.file + '.frag');
    console.log('Preloaded shader:', s.file);
  });
}

function setup() {
  const c = createCanvas(1, 1, WEBGL).parent('shaderSketch');
  pixelDensity(1);
  myShader = shaderCache[getCurrentShaderName()];
  noStroke();
  resizeCanvasToContainer();
  
  // Initialize navigation
  initNavigation(switchShader);
}

function switchShader() {
  const shaderName = getCurrentShaderName();
  myShader = shaderCache[shaderName];
  console.log('Switched to shader:', shaderName);
  updateTitle();
  // Recompute canvas size using the new shader's aspect
  resizeCanvasToContainer();
}

function windowResized() {
  resizeCanvasToContainer();
}

function resizeCanvasToContainer() {
  const container = document.getElementById('shaderSketch');
  const nav = document.getElementById('nav');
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
  
  // Get navbar height
  const navHeight = nav.offsetHeight;
  // Use actual computed margin between shader and nav (margin-top on #nav)
  const navStyle = getComputedStyle(nav);
  const navMarginTop = parseFloat(navStyle.marginTop) || 16;
  
  // Calculate available viewport height
  const availableHeight = window.innerHeight - paddingTop - navHeight - navMarginTop;
  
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
