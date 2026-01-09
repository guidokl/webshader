precision highp float;

attribute vec3 aPosition;   // aPosition = the 3D position (x, y, z) of each vertex
attribute vec2 aTexCoord;   // aTexCoord = texture coordinates (0-1 range) for each vertex
varying vec2 pos;           // texture coordinates passed to the fragment shader
uniform float millis;       // time in milliseconds

void main() {
  
  pos = aTexCoord;                        // pass the texture coordinates to the fragment shader
  vec4 aPosVec4 = vec4(aPosition, 1.0);   // aPosition to vec4, 1.0 is the w component
  aPosVec4.xy = aPosVec4.xy * 2. - 1.;    // transform coordinates from 0-1 range to -1 to 1 range
  gl_Position = aPosVec4;                 // gl_Position is where to draw this vertex on the screen
  
}