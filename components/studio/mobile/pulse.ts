// Sample the fallback stroke so both renderers follow the same path.
export function mount(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl", { alpha:true, antialias:true });
  if (!gl) return;
  const path = canvas.parentElement!.querySelector<SVGPathElement>(".tap-line path")!;
  const length = path.getTotalLength();
  const points = Array.from({ length: 801 }, (_, i) => path.getPointAtLength(length*i/800));
  const program = gl.createProgram()!;
  function shader(type:number, source:string) {
    const stage = gl!.createShader(type)!;
    gl!.shaderSource(stage,source);
    gl!.compileShader(stage);
    gl!.attachShader(program,stage);
    gl!.deleteShader(stage);
  }
  shader(gl.VERTEX_SHADER,`
    attribute vec3 position;
    varying float depth;
    void main(){
      depth=position.z;
      gl_Position=vec4((position.x-400.)/400.,(300.-position.y)/300.,depth*.001,1.+depth*.0001);
    }`);
  shader(gl.FRAGMENT_SHADER,`
    precision mediump float;
    uniform vec3 coral;
    varying float depth;
    void main(){gl_FragColor=vec4(coral*(.94+.006*depth),1.);}
  `);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  canvas.width=2000;
  canvas.height=1500;
  gl.viewport(0,0,2000,1500);
  gl.useProgram(program);
  const rgb = getComputedStyle(canvas).color.match(/\d+/g)!.map(n=>Number(n)/255);
  gl.uniform3fv(gl.getUniformLocation(program,"coral"),rgb);
  const buffer=gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
  const location=gl.getAttribLocation(program,"position");
  gl.enableVertexAttribArray(location);
  gl.vertexAttribPointer(location,3,gl.FLOAT,false,0,0);
  const strip=new Float32Array(points.length*6);
  const split=points.findIndex((p,i)=>i>0 && p.x-points[i-1].x>100);
  let speed=0, frame=0;
  function draw(){
    frame=0;
    points.forEach(({x,y},i)=>{
      const next=points[i+1]??points[i];
      const prev=points[i-1]??points[i];
      const angle=Math.atan2(next.y-prev.y,next.x-prev.x);
      const twist=i*.012+speed*.5;
      const width=2+5*Math.pow(Math.sin(twist),4);
      for(const side of [-1,1]){
        const offset=i*6+(side===1?3:0);
        strip[offset]=x-side*width*Math.sin(angle);
        strip[offset+1]=y+side*width*Math.cos(angle)+speed*12*Math.sin(i*.02);
        strip[offset+2]=Math.sin(twist)*10+side*width*Math.cos(twist);
      }
    });
    gl!.clear(gl!.COLOR_BUFFER_BIT);
    gl!.bufferData(gl!.ARRAY_BUFFER,strip,gl!.DYNAMIC_DRAW);
    gl!.drawArrays(gl!.TRIANGLE_STRIP,0,split*2);
    gl!.drawArrays(gl!.TRIANGLE_STRIP,split*2,(points.length-split)*2);
    speed*=.85;
    if(Math.abs(speed)>.005) frame=requestAnimationFrame(draw);
  }
  draw();
  canvas.dataset.ready="true";
  const fallback=()=>{delete canvas.dataset.ready};
  canvas.addEventListener("webglcontextlost",fallback);
  return {
    move(delta:number){
      speed=Math.max(-1,Math.min(1,delta/55));
      if(!frame) frame=requestAnimationFrame(draw);
    },
    dispose(){
      cancelAnimationFrame(frame);
      canvas.removeEventListener("webglcontextlost",fallback);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      fallback();
    }
  };
}
