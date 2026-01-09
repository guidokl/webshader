precision highp float;

// --- UNIFORMS & VARYING
varying vec2 pos;      // Texture coordinates [0,0] to [1,1]
uniform float time;    // Time in seconds ← p5.js
uniform float aspect;  // Aspect ratio w/h
uniform float zoom;    // Zoom factor
uniform vec2 offset;   // Pan/offset

// Helper functions
float normalSin(float val) {
  return sin(val) * 0.5 + 0.5;
}

vec3 palette(in float t, in vec3 a, in vec3 b, in vec3 c, in vec3 d) {
  return a + b*cos(6.28318*(c*t+d));
}

float square(vec2 uv, float size) {
  float halfSize = size/2.;
  float left   = step(0.5 - halfSize, uv.x);
  float right  = step(uv.x, 0.5 + halfSize);
  float top    = step(0.5 - halfSize, uv.y);
  float bottom = step(uv.y, 0.5 + halfSize);
  return left * right * top * bottom;
}

vec3 backgroundSketch(vec2 uv, float t) {
  float gridSize = 20.;
  vec2 gridUv = uv;
  gridUv *= gridSize;
  gridUv = fract(gridUv);
  
  vec2 gridIndex = floor(uv * gridSize);
  float distToCenter = distance(vec2(gridSize/2. - 0.5), gridIndex);
  float size = 0.3 + 0.3 * sin(distToCenter - t * 4.);
  float sq = square(gridUv, size);
  
  float paletteOffset = uv.x * 0.2 + t * 0.2;
  return sq * palette(paletteOffset, vec3(0.8,0.5,0.4), vec3(0.2,0.4,0.2), vec3(2.0,1.0,1.0), vec3(0.0,0.25,0.25));
}

void main() {
  vec2 uv = pos;
  float t = time;
  
  vec3 color = vec3(1.);
  float result = 0.;
  
  uv.x = normalSin(uv.x * 10.);
  uv.y = normalSin(uv.y * 10.);
  
  float gridSize = 10.;
  uv *= gridSize;
  uv = fract(uv);
  
  vec2 gridIndex = floor(pos * gridSize);
  
  float angle = t + gridIndex.x + gridIndex.y;
  vec2 circlePos = vec2(cos(angle), sin(angle)) * 0.2;
  float sizeChange = sin(t * 4. + distance(vec2(gridSize / 2. - 0.5), gridIndex) * 1.) * 0.4;
  
  float circle = smoothstep(0.2 + sizeChange, 0.4 + sizeChange, distance(vec2(0.5), uv + circlePos));
  result += circle;
  
  float paletteOffset = distance(vec2(gridSize/2.-0.5), gridIndex) * 0.1 + t * 0.2;
  result = 1. - result;
  
  vec3 sketch1 = palette(paletteOffset, vec3(0.8,0.5,0.4), vec3(0.2,0.4,0.2), vec3(2.0,1.0,1.0), vec3(0.0,0.25,0.25));
  
  color = mix(backgroundSketch(pos, t), sketch1, result);
  
  gl_FragColor = vec4(color, 1.0);
}