class MaqamPitchTracker extends AudioWorkletProcessor{
 constructor(){
  super();this.buffer=new Float32Array(4096);this.write=0;this.filled=0;this.hop=0;
 }
 estimate(frame){
  const n=2048,x=new Float32Array(n);
  for(let i=0;i<n;i++)x[i]=(frame[i*2]+frame[i*2+1])*.5;
  const rate=sampleRate/2,minLag=Math.max(2,Math.floor(rate/700)),maxLag=Math.min(n-3,Math.floor(rate/65));
  const cmnd=new Float32Array(maxLag+1);let running=0,chosen=0;
  for(let tau=1;tau<=maxLag;tau++){
   let sum=0;for(let i=0;i<n-maxLag;i++){const d=x[i]-x[i+tau];sum+=d*d}
   if(tau>=minLag){running+=sum;cmnd[tau]=sum*tau/(running||1)}
  }
  for(let tau=minLag;tau<=maxLag;tau++){if(cmnd[tau]<.18){while(tau<maxLag&&cmnd[tau+1]<cmnd[tau])tau++;chosen=tau;break}}
  if(!chosen){let best=Infinity;for(let tau=minLag;tau<=maxLag;tau++)if(cmnd[tau]<best){best=cmnd[tau];chosen=tau}if(best>.32)return {hz:0,clarity:Math.max(0,1-best)}}
  let refined=chosen;
  if(chosen>minLag&&chosen<maxLag){const a=cmnd[chosen-1],b=cmnd[chosen],c=cmnd[chosen+1],den=a-2*b+c;if(Math.abs(den)>1e-8)refined+=.5*(a-c)/den}
  const clarity=Math.max(0,Math.min(1,1-cmnd[chosen])),hz=rate/refined;
  return {hz:hz>=65&&hz<=700&&clarity>=.68?hz:0,clarity};
 }
 process(inputs,outputs){
  const input=inputs[0],output=outputs[0];
  if(input&&input[0]){
   const src=input[0],dst=output&&output[0];
   if(dst)dst.set(src);
   for(let i=0;i<src.length;i++){
    this.buffer[this.write]=src[i];this.write=(this.write+1)%this.buffer.length;
    if(this.filled<this.buffer.length)this.filled++;
    this.hop++;
    if(this.filled===this.buffer.length&&this.hop>=2048){
     this.hop=0;const frame=new Float32Array(this.buffer.length);
     for(let j=0;j<frame.length;j++)frame[j]=this.buffer[(this.write+j)%this.buffer.length];
     let energy=0;for(let j=0;j<frame.length;j++)energy+=frame[j]*frame[j];
     const rms=Math.sqrt(energy/frame.length);
     const result=rms>.012?this.estimate(frame):{hz:0,clarity:0};
     this.port.postMessage(result);
    }
   }
  }
  return true;
 }
}
registerProcessor('maqam-pitch-tracker',MaqamPitchTracker);
