// Shader navigation
// Add per-shader aspect ratios via `aspect` (width/height).
// Example: 2/1 for wide, 1/2 for tall. Defaults to 1/1 if omitted.
const shaders = [
  { file: 's1', title: 'QuadC', aspect: 1 / 1 },
  { file: 's2', title: 'Sourid', aspect: 1 / 1.3 },
  { file: 's3', title: 'Beta', aspect: 1.2 / 1 }
];

let currentShaderIndex = 0;

function initNavigation(loadShaderCallback) {
  document.getElementById('prevBtn').addEventListener('click', (e) => {
    currentShaderIndex = (currentShaderIndex - 1 + shaders.length) % shaders.length;
    console.log('Prev clicked - now at index:', currentShaderIndex, 'shader:', getCurrentShaderName());
    loadShaderCallback();
    e.target.blur();
  });
  
  document.getElementById('nextBtn').addEventListener('click', (e) => {
    currentShaderIndex = (currentShaderIndex + 1) % shaders.length;
    console.log('Next clicked - now at index:', currentShaderIndex, 'shader:', getCurrentShaderName());
    loadShaderCallback();
    e.target.blur();
  });
  
  updateTitle();
}

function getCurrentShaderName() {
  return shaders[currentShaderIndex].file;
}

function getAllShaders() {
  return shaders;
}

function updateTitle() {
  document.getElementById('shaderTitle').textContent = shaders[currentShaderIndex].title;
}

// Provide current shader aspect ratio; fallback to square if undefined.
function getCurrentShaderAspect() {
  const a = shaders[currentShaderIndex].aspect;
  return (typeof a === 'number' && isFinite(a) && a > 0) ? a : (1 / 1);
}
