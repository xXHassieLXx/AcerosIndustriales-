const q=(selector)=>document.querySelector(selector);

const form=q('form'), estado=q('#estado');
const {nombre,correo,telefono,mensaje}=form.elements;
const camposContacto=[nombre,correo,telefono,mensaje];
function avisarContacto(texto){
 estado.textContent=texto;
 estado.hidden=false;
}
form.addEventListener('input',({target})=>{
 if(target===telefono)telefono.value=telefono.value.replace(/[^0-9]/g,'').slice(0,10);
 if(target.validity.valid&&target.value.trim())target.removeAttribute('aria-invalid');
});
form.addEventListener('submit',evento=>{
 evento.preventDefault();
 const invalidos=camposContacto.filter(campo=>!campo.value.trim()||!campo.validity.valid);
 camposContacto.forEach(campo=>{
  if(invalidos.includes(campo))campo.setAttribute('aria-invalid','true');
  else campo.removeAttribute('aria-invalid');
 });
 if(invalidos.length){
  estado.hidden=true;
  invalidos[0].focus();
  return;
 }
 const cuerpo=[ 'Nombre: '+nombre.value.trim(), 'Correo: '+correo.value.trim(),
  'Teléfono: '+telefono.value, '', mensaje.value.trim() ].join('\r\n');
 avisarContacto('Envía la solicitud desde la aplicación de correo que se abre.');
 window.location.href='mailto:acerosil@hotmail.com?subject='+encodeURIComponent('Solicitud de información')+'&body='+encodeURIComponent(cuerpo);
});

const menu=q('.menu'),panel=q('#menu-panel');
function mostrarMenu(abierto){
 panel.hidden=!abierto;
 menu.setAttribute('aria-expanded',String(abierto));
 menu.setAttribute('aria-label',abierto?'Cerrar menú':'Abrir menú');
}
function cerrarMenu(){mostrarMenu(false);}
menu.addEventListener('click',()=>mostrarMenu(panel.hidden));
matchMedia('(max-width: 820px)').addEventListener('change',cerrarMenu);
panel.addEventListener('click',e=>{if(e.target.closest('a'))cerrarMenu();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){cerrarMenu();menu.focus();}});
const acerosNav=q('.nav');
function actualizarNavbar(){acerosNav.classList.toggle('is-scrolled',window.scrollY>12);}
window.addEventListener('scroll',actualizarNavbar,{passive:true});
actualizarNavbar();


const marquesinasOferta=document.getElementById('marquesinas-oferta');
function ajustarAnchoOferta(){
 marquesinasOferta.style.setProperty('--oferta-ancho',document.documentElement.clientWidth+'px');
}
window.addEventListener('resize',ajustarAnchoOferta);
ajustarAnchoOferta();

const carruselOferta=document.querySelector('.oferta-carrusel');
const tarjetasOferta=Array.from(carruselOferta.querySelectorAll('.oferta-imagen-card'));
const estadoOferta=carruselOferta.querySelector('output');
const totalOferta=tarjetasOferta.length;
const destacadaEscritorio=tarjetasOferta.findIndex(tarjeta=>tarjeta.hasAttribute('data-destacada-escritorio'));
let indiceOferta=matchMedia('(min-width: 761px)').matches?Math.max(0,destacadaEscritorio):0;

function mostrarTarjetasOferta(){
 tarjetasOferta.forEach((tarjeta,indice)=>{
  const distancia=(indice-indiceOferta+totalOferta)%totalOferta;
  const posicion=distancia===0?'centro':distancia===1?'derecha':distancia===totalOferta-1?'izquierda':'';
  tarjeta.hidden=!posicion;
  tarjeta.dataset.posicion=posicion;
  if(distancia===0)tarjeta.removeAttribute('aria-hidden');
  else tarjeta.setAttribute('aria-hidden','true');
 });
}

if(indiceOferta!==0)mostrarTarjetasOferta();
carruselOferta.querySelectorAll('[data-direccion]').forEach(boton=>{
 boton.addEventListener('click',()=>{
  indiceOferta=(indiceOferta+Number(boton.dataset.direccion)+totalOferta)%totalOferta;
  mostrarTarjetasOferta();
  estadoOferta.textContent=tarjetasOferta[indiceOferta].querySelector('h3').textContent;
 });
});

const tokenMapa=document.querySelector('meta[name="mapbox-public-token"]')?.content.trim();
if(tokenMapa?.startsWith('pk.')){
 const recursosMapbox='https://api.mapbox.com/mapbox-gl-js/v3.37.0/mapbox-gl.';
 const estiloMapa=document.createElement('link');
 estiloMapa.rel='stylesheet';
 estiloMapa.href=recursosMapbox+'css';
 document.head.append(estiloMapa);
 const scriptMapa=document.createElement('script');
 scriptMapa.src=recursosMapbox+'js';
 scriptMapa.addEventListener('load',()=>{
  if(!window.mapboxgl?.supported())return;
  const ubicacion=[-101.67414124887692,21.19777685319536];
  const contenedor=document.getElementById('mapa-mapbox');
  const mapa=new mapboxgl.Map({
   container:contenedor,
   accessToken:tokenMapa,
   style:'mapbox://styles/mapbox/streets-v12',
   center:ubicacion,
   zoom:15.5,
   scrollZoom:true
  });
  mapa.addControl(new mapboxgl.NavigationControl(),'top-right');
  new mapboxgl.Marker({color:'#f88123'}).setLngLat(ubicacion)
   .setPopup(new mapboxgl.Popup({offset:24}).setText('Aceros Industriales de León')).addTo(mapa);
  mapa.once('load',()=>{
   contenedor.classList.remove('mapbox-pendiente');
   contenedor.inert=false;
   document.getElementById('mapa-respaldo').hidden=true;
  });
 });
 document.head.append(scriptMapa);
}

const visorUbicacion = document.getElementById('mapa-visor');
const imagenCercana = visorUbicacion.querySelector('img').src;
const ubicacionAceros = [21.19777685319536, -101.67414124887692];
const mapaLocal = L.map(visorUbicacion, {
 zoomControl: false,
 attributionControl: false,
 minZoom: 11,
 maxZoom: 18,
 touchZoom: true,
 scrollWheelZoom: true,
 maxBounds: [[21.00511420559151, -101.81171359830032], [21.2188088611883, -101.50628640169968]],
 maxBoundsViscosity: .8
}).setView(ubicacionAceros, 16);

const mapaCiudad = L.imageOverlay("assets/images/mapa-ciudad.webp", [[21.00511420559151, -101.81171359830032], [21.2188088611883, -101.50628640169968]]);
mapaCiudad.addTo(mapaLocal);
const mapaDetalle = L.imageOverlay(imagenCercana, [[21.19264687252442, -101.68357355936018], [21.20290665573718, -101.66470893839367]]);
function actualizarDetalleMapa(){
 if(mapaLocal.getZoom() >= 15) mapaDetalle.addTo(mapaLocal);
 else mapaDetalle.remove();
}
mapaLocal.on('zoomend', actualizarDetalleMapa);
actualizarDetalleMapa();
visorUbicacion.querySelector('.mapa-plano').remove();
L.marker(ubicacionAceros, {
 title: 'Aceros Industriales de León',
 alt: 'Aceros Industriales de León',
 icon: L.divIcon({className:'mapa-pin-leaflet',iconSize:[22,22],iconAnchor:[11,21]})
}).addTo(mapaLocal);
document.getElementById('mapa-acercar').addEventListener('click',()=>mapaLocal.zoomIn());
document.getElementById('mapa-alejar').addEventListener('click',()=>mapaLocal.zoomOut());

const botonMiUbicacion=document.getElementById('mapa-mi-ubicacion');
const distanciaMapa=document.getElementById('mapa-distancia');
botonMiUbicacion.addEventListener('click',()=>{
 if(!navigator.geolocation){
  distanciaMapa.textContent='La vista previa no ofrece acceso a tu ubicación. Abre el HTML en tu navegador o usa «Cómo llegar».';
  return;
 }
 botonMiUbicacion.disabled=true;
 distanciaMapa.textContent='Obteniendo ubicación…';
 navigator.geolocation.getCurrentPosition(({coords})=>{
  const rad=grados=>grados*Math.PI/180;
  const destinoLat=21.19777685319536,destinoLon=-101.67414124887692;
  const h=Math.sin(rad(destinoLat-coords.latitude)/2)**2+
   Math.cos(rad(coords.latitude))*Math.cos(rad(destinoLat))*Math.sin(rad(destinoLon-coords.longitude)/2)**2;
  const km=12742*Math.asin(Math.sqrt(Math.min(1,h)));
  const formato=new Intl.NumberFormat('es-MX',{maximumFractionDigits:km<1?0:1});
  distanciaMapa.textContent='A '+formato.format(km<1?km*1000:km)+(km<1?' m':' km')+' en línea recta.';
  botonMiUbicacion.disabled=false;
 },()=>{
  distanciaMapa.textContent='No se pudo acceder a tu ubicación. Revisa el permiso de ubicación del navegador o usa «Cómo llegar».';
  botonMiUbicacion.disabled=false;
 },{timeout:10000,maximumAge:60000});
});


const tituloPortada=document.querySelector('.hero h1');
if(tituloPortada && !matchMedia('(prefers-reduced-motion: reduce)').matches){
 const lineasOriginales=[...tituloPortada.children];
 tituloPortada.setAttribute('aria-label',lineasOriginales.map(linea=>linea.textContent).join(' '));
 for(const linea of lineasOriginales){
  const palabras=linea.textContent.trim().split(/\s+/);
  linea.setAttribute('aria-hidden','true');
  linea.replaceChildren();
  palabras.forEach((palabra,indice)=>{
   if(indice)linea.append(' ');
   const grupo=document.createElement('span');
   grupo.className='hero-palabra';
   for(const letra of palabra){
    const pieza=document.createElement('span');
    pieza.className='hero-letra';
    pieza.textContent=letra;
    grupo.append(pieza);
   }
   linea.append(grupo);
  });
 }
 const lineasVisuales=new Map();
 for(const letra of tituloPortada.querySelectorAll('.hero-letra')){
  const fila=Math.round(letra.getBoundingClientRect().top);
  if(!lineasVisuales.has(fila))lineasVisuales.set(fila,[]);
  lineasVisuales.get(fila).push(letra);
 }
 const filasDeAbajoArriba=[...lineasVisuales.entries()].sort(([arriba],[abajo])=>abajo-arriba);
 const rangoEntreFilas=filasDeAbajoArriba.length>1?200:0;
 filasDeAbajoArriba.forEach(([,letras],indiceFila)=>{
  const retrasoFila=rangoEntreFilas*indiceFila/Math.max(1,filasDeAbajoArriba.length-1);
  const mitadIzquierda=Math.floor((letras.length-1)/2);
  const mitadDerecha=Math.ceil((letras.length-1)/2);
  const distanciaMaxima=Math.max(1,mitadIzquierda);
  letras.forEach((letra,i)=>{
   const distancia=Math.max(mitadIzquierda-i,i-mitadDerecha,0);
   const retrasoLetra=(550-rangoEntreFilas)*distancia/distanciaMaxima;
   letra.style.setProperty('--retraso-letra',retrasoFila+retrasoLetra+'ms');
  });
 });
 tituloPortada.setAttribute('data-revelar','pendiente');
 requestAnimationFrame(()=>requestAnimationFrame(()=>{
  setTimeout(()=>tituloPortada.setAttribute('data-revelar','visible'),640);
 }));
}
const tarjetasEmpresa=document.querySelector('.empresa-cards');
if(tarjetasEmpresa && 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
 const entradaEmpresa=new IntersectionObserver(([entrada],observador)=>{
  if(!entrada.isIntersecting)return;
  observador.disconnect();
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
   tarjetasEmpresa.dataset.entrada='visible';
  }));
 },{threshold:.15});
 tarjetasEmpresa.dataset.entrada='pendiente';
 window.addEventListener('scroll',()=>entradaEmpresa.observe(tarjetasEmpresa),{once:true,passive:true});
}
