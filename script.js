const $ = (sel, el=document) => el.querySelector(sel);

const textEl = $('#text');
const bg = $('#bg'); const bgHex = $('#bgHex');
const fg = $('#fg'); const fgHex = $('#fgHex');
const blur = $('#blur'); const blurVal = $('#blurVal');
const scaleX = $('#scaleX'); const scaleXVal = $('#scaleXVal');
const spacing = $('#spacing'); const spacingVal = $('#spacingVal');
const fontSize = $('#fontSize'); const fontSizeVal = $('#fontSizeVal');
const autoFit = $('#autoFit');
const sizeSel = $('#size');
const resetBtn = $('#resetDefaults');
const stage = $('#stage'); const bratSpan = $('#bratDom span');
const tray = $('#tray');
const saveCurrent = $('#saveCurrent');
const downloadCurrent = $('#downloadCurrent');
const downloadAll = $('#downloadAll');

// Nuevos elementos
const fontWeight = $('#fontWeight');
const shadowEnabled = $('#shadowEnabled');
const shadowX = $('#shadowX'); const shadowXVal = $('#shadowXVal');
const shadowY = $('#shadowY'); const shadowYVal = $('#shadowYVal');
const shadowBlur = $('#shadowBlur'); const shadowBlurVal = $('#shadowBlurVal');
const shadowColor = $('#shadowColor'); const shadowColorHex = $('#shadowColorHex');
const shadowControls = $('#shadowControls');
const gradientColor2 = $('#gradientColor2'); const gradientColor2Hex = $('#gradientColor2Hex');
const gradientAngle = $('#gradientAngle'); const gradientAngleVal = $('#gradientAngleVal');
const gradientControls = $('#gradientControls');

// Estados
let currentFont = 'Arial';
let currentTransform = 'lowercase';
let currentGradientType = 'solid';

const defaults = { 
  bg:'#8ACE00', fg:'#000000', blur:1.2, scaleX:1.00, spacing:-0.02, 
  text:'brat', size:3000, fontWeight:'400', transform:'lowercase',
  font:'Arial', shadowEnabled:false, gradientType:'solid'
};

function syncColorInputs(input, hexInput){
  input.addEventListener('input', ()=>{ hexInput.value = input.value; update(); });
  hexInput.addEventListener('change', ()=>{ 
    const v = hexInput.value.trim();
    if (/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(v)) { input.value = v; update(); }
  });
}
syncColorInputs(bg, bgHex); 
syncColorInputs(fg, fgHex);
syncColorInputs(shadowColor, shadowColorHex);
syncColorInputs(gradientColor2, gradientColor2Hex);

// Event listeners para los controles existentes
[textEl, blur, scaleX, spacing, fontSize, autoFit, sizeSel, fontWeight].forEach(el=> el.addEventListener('input', update));

// Event listeners para nuevos controles
shadowEnabled.addEventListener('change', ()=>{
  shadowControls.style.display = shadowEnabled.checked ? 'block' : 'none';
  update();
});

[shadowX, shadowY, shadowBlur, gradientAngle].forEach(el=> el.addEventListener('input', update));

// Event listeners para botones de fuente
document.querySelectorAll('.font-btn').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.font-btn').forEach(b=> b.classList.remove('active'));
    btn.classList.add('active');
    currentFont = btn.dataset.font;
    update();
  });
});

// Event listeners para botones de transformación
document.querySelectorAll('.transform-btn').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.transform-btn').forEach(b=> b.classList.remove('active'));
    btn.classList.add('active');
    currentTransform = btn.dataset.transform;
    update();
  });
});

// Event listeners para botones de gradiente
document.querySelectorAll('.gradient-btn').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.gradient-btn').forEach(b=> b.classList.remove('active'));
    btn.classList.add('active');
    currentGradientType = btn.dataset.type;
    gradientControls.style.display = currentGradientType === 'solid' ? 'none' : 'block';
    update();
  });
});

// Event listeners para presets
document.querySelectorAll('.preset').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    bg.value = btn.dataset.bg; bgHex.value = btn.dataset.bg;
    fg.value = btn.dataset.fg; fgHex.value = btn.dataset.fg;
    currentGradientType = 'solid';
    document.querySelectorAll('.gradient-btn').forEach(b=> b.classList.remove('active'));
    document.querySelector('.gradient-btn[data-type="solid"]').classList.add('active');
    gradientControls.style.display = 'none';
    update();
  });
});

function applyTextTransform(text) {
  switch(currentTransform) {
    case 'uppercase': return text.toUpperCase();
    case 'lowercase': return text.toLowerCase();
    case 'capitalize': return text.split(' ').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join(' ');
    case 'none': return text;
    default: return text.toLowerCase();
  }
}

function getBackgroundStyle() {
  switch(currentGradientType) {
    case 'linear':
      return `linear-gradient(${gradientAngle.value}deg, ${bg.value}, ${gradientColor2.value})`;
    case 'radial':
      return `radial-gradient(circle, ${bg.value}, ${gradientColor2.value})`;
    default:
      return bg.value;
  }
}

function update(){
  document.documentElement.style.setProperty('--brat-green', bg.value);
  
  // Aplicar fondo (sólido o gradiente)
  stage.style.background = getBackgroundStyle();
  
  // Aplicar estilos de texto
  bratSpan.style.color = fg.value;
  bratSpan.style.letterSpacing = spacing.value+'em';
  bratSpan.style.transform = `scaleX(${scaleX.value})`;
  bratSpan.style.filter = `blur(${blur.value}px)`;
  bratSpan.style.fontFamily = `${currentFont}, Arial, sans-serif`;
  bratSpan.style.fontWeight = fontWeight.value;
  
  // Aplicar transformación de texto
  bratSpan.textContent = applyTextTransform(textEl.value);

  // Aplicar sombra si está habilitada
  if (shadowEnabled.checked) {
    bratSpan.style.textShadow = `${shadowX.value}px ${shadowY.value}px ${shadowBlur.value}px ${shadowColor.value}`;
  } else {
    bratSpan.style.textShadow = 'none';
  }

  // font size handling
  if (autoFit.checked){
    bratSpan.style.fontSize = 'clamp(32px, 18vw, 240px)';
    fontSizeVal.textContent = 'auto';
  } else {
    bratSpan.style.fontSize = fontSize.value+'px';
    fontSizeVal.textContent = fontSize.value+'px';
  }

  // Actualizar valores mostrados
  blurVal.textContent = `${Number(blur.value).toFixed(1)}px`;
  spacingVal.textContent = `${Number(spacing.value).toFixed(3)}em`;
  scaleXVal.textContent = `${Number(scaleX.value).toFixed(2)}×`;
  shadowXVal.textContent = `${Number(shadowX.value).toFixed(1)}px`;
  shadowYVal.textContent = `${Number(shadowY.value).toFixed(1)}px`;
  shadowBlurVal.textContent = `${Number(shadowBlur.value).toFixed(1)}px`;
  gradientAngleVal.textContent = `${gradientAngle.value}°`;
}

resetBtn.addEventListener('click', ()=>{ 
  bg.value=defaults.bg; bgHex.value=defaults.bg;
  fg.value=defaults.fg; fgHex.value=defaults.fg;
  blur.value=defaults.blur; scaleX.value=defaults.scaleX; spacing.value=defaults.spacing;
  sizeSel.value=String(defaults.size); textEl.value=defaults.text;
  fontWeight.value=defaults.fontWeight;
  autoFit.checked=true; shadowEnabled.checked=defaults.shadowEnabled;
  shadowControls.style.display='none';
  currentFont=defaults.font; currentTransform=defaults.transform;
  currentGradientType=defaults.gradientType;
  gradientControls.style.display='none';
  
  // Resetear botones activos
  document.querySelectorAll('.font-btn').forEach(b=> b.classList.remove('active'));
  document.querySelector('.font-btn[data-font="Arial"]').classList.add('active');
  document.querySelectorAll('.transform-btn').forEach(b=> b.classList.remove('active'));
  document.querySelector('.transform-btn[data-transform="lowercase"]').classList.add('active');
  document.querySelectorAll('.gradient-btn').forEach(b=> b.classList.remove('active'));
  document.querySelector('.gradient-btn[data-type="solid"]').classList.add('active');
  
  update();
});

// Función simple para capturar la vista previa tal como se ve
async function capturePreview() {
  const stageElement = document.getElementById('stage');
  
  try {
    const canvas = await html2canvas(stageElement, {
      useCORS: true,
      allowTaint: true,
      backgroundColor: null,
      logging: false,
      scale: 1
    });
    
    return canvas;
  } catch (error) {
    console.error('Error capturando la vista previa:', error);
    return null;
  }
}

function downloadBlob(blob,filename){
  const url=URL.createObjectURL(blob); const a=document.createElement('a');
  a.href=url; a.download=filename; a.click(); setTimeout(()=>URL.revokeObjectURL(url),1000);
}

downloadCurrent.addEventListener('click', async ()=>{
  const canvas = await capturePreview();
  if (canvas) {
    canvas.toBlob(b=>downloadBlob(b,`brat-${Date.now()}.png`),'image/png');
  }
});

const trayItems=[];
saveCurrent.addEventListener('click', async ()=>{
  const canvas = await capturePreview();
  if (canvas) {
    trayItems.push(canvas); 
    const cell=document.createElement('div'); 
    cell.className='thumb'; 
    cell.appendChild(canvas);
    const btn=document.createElement('button'); 
    btn.className='x'; 
    btn.textContent='×';
    btn.addEventListener('click',()=>{ 
      tray.removeChild(cell); 
      const idx=trayItems.indexOf(canvas); 
      if(idx>-1) trayItems.splice(idx,1); 
    });
    cell.appendChild(btn); 
    tray.appendChild(cell);
  }
});

downloadAll.addEventListener('click', async ()=>{
  if(!trayItems.length){ alert('Primero añade imágenes a la bandeja.'); return; }
  const zip=new JSZip(); trayItems.forEach((cv,i)=>{
    const dataUrl=cv.toDataURL('image/png'); const b64=dataUrl.split(',')[1];
    zip.file(`brat-${i+1}.png`,b64,{base64:true});
  });
  const blob=await zip.generateAsync({type:'blob'}); downloadBlob(blob,'brats.zip');
});

update();