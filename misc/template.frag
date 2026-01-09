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
  float tsec = millis * 0.001;    // 1sec
  
  
  // --- GENERATORS
  float psin = sin(tms)*0.5+0.5;  // positive sine 0.0-1.0 
  float bsin = abs(sin(tms));     // bouncing sine 0.0-1.0
  float bsinSlow = abs(sin(tms * 0.2));

  
  // --- COORDINATE MAPPING
  vec2 uv = pos - 0.5;    // Center origin [-0.5, 0.5]
  uv.x *= aspect;         // Normalize X-axis to physical aspect ratio
  
  vec2 pans = offset;
  pans.x *= aspect;       // Fix Offset to match Aspect
  uv -= pans;             // Apply Pan 
  uv *= zoom * 1.0;       // Apply Zoom
  
  // Example Usage: Rotate the entire grid over time
  //uv = rotate2d(tms * 0.5) * uv;
  
  float dist = length(uv * 1.0);  // euclidean distance from the origin
  

  // --- VARS & COLORS
  vec3 c01 = vec3(0.5, 0.7, 0.2);
  vec3 color = vec3(0.0);
  
  float freq01 = 20.0;
  
  
  // --- VISUALIZATION
  
  // Test Pattern: Static Noise
  float grain = rnd(gl_FragCoord.xy * 0.01 + tsec);
    
  // Test Pattern: Map usage (modulating brightness)
  float brightness = map(sin(tsec), -1.0, 1.0, 0.2, 0.5);
    
  
  color += grain * brightness;

  
  gl_FragColor = vec4(color, 1.0);

}