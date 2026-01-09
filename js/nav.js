// Shader navigation - Page-based approach
// Each shader lives on its own HTML page
const shaders = [
  { file: 's1', title: 'QuadC', aspect: 1 / 1, page: 'scenes/s1/s1.html' },
  { file: 's2', title: 'Sourid', aspect: 1 / 1.3, page: 'scenes/s2/s2.html' },
  { file: 's3', title: 'Beta', aspect: 1.2 / 1, page: 'scenes/s3/s3.html' },
  { file: 's4', title: 'Wawawiwa', aspect: 1.2 / 1, page: 'scenes/s4/s4.html' }
];

let currentShaderIndex = 0;

// Detect which page we're on and set current shader
function detectCurrentShader() {
  const currentPath = window.location.pathname;
  const index = shaders.findIndex(s => currentPath.includes(s.file + '.html'));
  if (index !== -1) {
    currentShaderIndex = index;
  }
}

function initNavigation() {
  detectCurrentShader();
  updateTitle();
  
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  
  // Calculate prev and next indices with wrapping
  const prevIndex = (currentShaderIndex - 1 + shaders.length) % shaders.length;
  const nextIndex = (currentShaderIndex + 1) % shaders.length;
  
  // Make buttons navigate to pages (use relative path from root)
  prevBtn.onclick = () => {
    window.location.href = '../../' + shaders[prevIndex].page;
  };
  
  nextBtn.onclick = () => {
    window.location.href = '../../' + shaders[nextIndex].page;
  };
}

function getCurrentShaderName() {
  return shaders[currentShaderIndex].file;
}

function getCurrentShaderInfo() {
  return shaders[currentShaderIndex];
}

function updateTitle() {
  const titleEl = document.getElementById('shaderTitle');
  if (titleEl) {
    titleEl.textContent = shaders[currentShaderIndex].title;
  }
}

// Provide current shader aspect ratio; fallback to square if undefined.
function getCurrentShaderAspect() {
  const a = shaders[currentShaderIndex].aspect;
  return (typeof a === 'number' && isFinite(a) && a > 0) ? a : (1 / 1);
}
