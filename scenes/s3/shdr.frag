precision highp float; // floating-point precision, mathematical accuracy

// --- UNIFORMS & VARYING

varying vec2 pos;      // aTexCoord, [0,0] to [1,1] ← shdr.vert
uniform float millis;  // Time in ms ← p5.js
uniform float aspect;  // w/h ← sketch.js
uniform float zoom;    // Zoom out > 1.0 > zoom in ← sketch.js
uniform vec2 offset;   // Pan/translation vector (x, y) ← sketch.js


// --- CONSTANTS

#define PI 3.14159265359
#define TWO_PI 6.28318530718


// --- UTILS

// Random (Deterministic Hash)
// Input: vec2 coordinate. Output: float [0.0, 1.0] (White Noise)
float rnd(vec2 st) {
    return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
}

// Rotation Matrix
// Usage: uv = rotate2d(angle_in_radians) * uv;
mat2 rotate2d(float _angle) {
    return mat2(cos(_angle), -sin(_angle),
                sin(_angle), cos(_angle));
}

// Map (Linear Interpolation)
// Usage: float val = map(sin(t), -1.0, 1.0, 0.0, 100.0);
float map(float value, float min1, float max1, float min2, float max2) {
    return min2 + (value - min1) * (max2 - min2) / (max1 - min1);
}


void main() {
  
  // --- TIME
  float tms  = millis;            // 1ms
  float tsec = -millis * 0.005;    // 1sec
  
  
  // --- GENERATORS
  float psin = sin(tms)*0.9+0.5;  // positive sine 0.0-1.0 
  float bsin = abs(sin(tms));     // bouncing sine 0.0-1.0
  float psinSlow = abs(sin(tms * 0.0007));

  vec2 st = pos - 0.4;
  st.x *= aspect;
  st = rotate2d(tsec * 0.6) * st;
  
  // --- COORDINATE MAPPING
  vec2 uv = fract(st*3.0) - 0.5;    // Center origin [-0.5, 0.5]

  
  vec2 pans = offset;
  pans.x *= aspect;       // Fix Offset to match Aspect
  uv -= pans;             // Apply Pan 
  uv *= zoom * psinSlow;       // Apply Zoom
  
  float dist = length(uv * psinSlow);  // euclidean distance from the origin

  

  // --- VARS & COLORS
  vec3 c01 = vec3(0.5, 0.7, 0.2);
  vec3 color = vec3(0.0);
  
  float freq01 = 20.0;
  
  
  // --- VISUALIZATION
  
  float r = 2.-(dist*st.x)*5.0;
  r = r * sin(dist*20.)+psinSlow;
  float g = 1.5*sin(dist+20.-st.y)-psinSlow;
  float b = .3-(st.y*dist)*5.0;
  b = b - sin(dist*50.)*rnd(st);

  vec3 gl = vec3(r, g, b);
  gl_FragColor = vec4(gl, 1.0);

}