const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const spinner = document.getElementById('global-spinner');
const locationEl = document.getElementById('location');
const dateEl = document.getElementById('date');
const tempValueEl = document.getElementById('temp');
const mainIcon = document.getElementById('main-icon');
const feelsEl = document.getElementById('feels-like');
const humidityEl = document.getElementById('humidity');
const windEl = document.getElementById('wind');
const precipEl = document.getElementById('precip');
const dailyContainer = document.getElementById('daily-forecast');
const hourlyList = document.getElementById('hourly-list');
const daySelect = document.getElementById('day-select');
const unitsBtn = document.getElementById('units-btn');
const unitsList = document.getElementById('units-list');

let currentData = null;
let currentGeo = null;
let currentSystem = 'metric';

function showSpinner(){ spinner.classList.remove('hidden'); spinner.setAttribute('aria-hidden','false'); }
function hideSpinner(){ spinner.classList.add('hidden'); spinner.setAttribute('aria-hidden','true'); }

function weatherCodeToIcon(code){
  if(code===0) return './images/icon-sunny.svg';
  if([1,2,3].includes(code)) return './images/icon-partly.svg';
  if([45,48].includes(code)) return './images/icon-fog.svg';
  if([51,53,55,56,57].includes(code)) return './images/icon-drizzle.svg';
  if([61,63,65,66,67,80,81,82].includes(code)) return './images/icon-rain.svg';
  if([71,73,75,77].includes(code)) return './images/icon-snow.svg';
  if([95,96,99].includes(code)) return './images/icon-storm.svg';
  return './images/icon-partly.svg';
}

function cToF(c){ return (c*9/5)+32; }
function kmhToMph(k){ return k/1.609344; }
function mmToIn(mm){ return mm/25.4; }

async function geocode(q){
  const url=`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=1`;
  const res=await fetch(url);
  if(!res.ok) throw new Error('Geocoding failed');
  const data=await res.json();
  if(!data.results || !data.results.length) return null;
  return data.results[0];
}

async function fetchForecast(lat,lon){
  const params = [
    `latitude=${lat}`,
    `longitude=${lon}`,
    'hourly=temperature_2m,relativehumidity_2m,precipitation,windspeed_10m,weathercode',
    'daily=temperature_2m_max,temperature_2m_min,weathercode,precipitation_sum',
    'current_weather=true',
    'timezone=auto'
  ].join('&');
  const url=`https://api.open-meteo.com/v1/forecast?${params}`;
  const res=await fetch(url);
  if(!res.ok) throw new Error('Forecast fetch failed');
  return await res.json();
}

function formatDateISO(iso){
  const d=new Date(iso);
  return d.toLocaleString(undefined,{weekday:'long', month:'short', day:'numeric'});
}

function renderCurrent(forecast, geo){
  const cur = forecast.current_weather;
  locationEl.textContent = `${geo.name}${geo.admin1?', '+geo.admin1:''}${geo.country?', '+geo.country:''}`;
  dateEl.textContent = formatDateISO(cur.time);
  let temp = Math.round(cur.temperature);
  if(currentSystem==='imperial') temp=Math.round(cToF(temp));
  tempValueEl.textContent=`${temp}°`;
  mainIcon.src=weatherCodeToIcon(cur.weathercode);
  mainIcon.alt='weather';

  // details
  const today = new Date().toISOString().slice(0,10);
  let humSum=0, humCount=0, precipSum=0;
  if(forecast.hourly){
    const times = forecast.hourly.time;
    const humidity = forecast.hourly.relativehumidity_2m;
    const precip = forecast.hourly.precipitation;
    for(let i=0;i<times.length;i++){
      if(times[i].startsWith(today)){
        if(typeof humidity[i]==='number'){ humSum+=humidity[i]; humCount++; }
        if(typeof precip[i]==='number'){ precipSum+=precip[i]; }
      }
    }
  }
  const avgHum=humCount?Math.round(humSum/humCount):'--';
  humidityEl.textContent=avgHum==='--'?'--':`${avgHum}%`;

  let wind = forecast.current_weather?.windspeed ?? 0;
  wind = currentSystem==='imperial'?Math.round(kmhToMph(wind))+' mph':Math.round(wind)+' km/h';
  windEl.textContent = wind;

  let precipDisplay=Math.round(precipSum*10)/10;
  precipDisplay=currentSystem==='imperial'?Math.round(mmToIn(precipDisplay)*10)/10+' in':precipDisplay+' mm';
  precipEl.textContent=precipDisplay;

  let feels = cur.temperature;
  feels = currentSystem==='imperial'?Math.round(cToF(feels))+'°':Math.round(feels)+'°';
  feelsEl.textContent=feels;
}

function renderDaily(forecast){
  const days = forecast.daily.time || [];
  const highs = forecast.daily.temperature_2m_max || [];
  const lows = forecast.daily.temperature_2m_min || [];
  const codes = forecast.daily.weathercode || [];
  dailyContainer.innerHTML='';
  for(let i=0;i<days.length;i++){
    const d = new Date(days[i]);
    const dayName=d.toLocaleString(undefined,{weekday:'short'});
    let high=highs[i], low=lows[i];
    if(currentSystem==='imperial'){ high=Math.round(cToF(high)); low=Math.round(cToF(low)); }
    const icon=weatherCodeToIcon(codes[i]??0);
    const el = document.createElement('div');
    el.className='day';
    el.innerHTML=`<div class="day-name">${dayName}</div><img src="${icon}" alt=""><div class="day-temp">${high}° | ${low}°</div>`;
    dailyContainer.appendChild(el);
  }
}

function renderHourly(forecast){
  const times = forecast.hourly.time || [];
  const map={};
  for(let i=0;i<8;i++){
    const day=times[i].slice(0,10);
    if(!map[day]) map[day]=[];
    map[day].push(i);
  }
  const days = Object.keys(map).slice(0,7);

  daySelect.innerHTML='';
  days.forEach(day=>{
    const d=new Date(day);
    const opt = document.createElement('option');
    opt.value=day;
    opt.textContent=d.toLocaleString(undefined,{weekday:'short', month:'short', day:'numeric'});
    daySelect.appendChild(opt);
  });

  if(days.length) showHourlyFor(days[0], map, forecast);
  daySelect.onchange=()=>{ showHourlyFor(daySelect.value,map,forecast); }
}

function showHourlyFor(day,map,forecast){
  hourlyList.innerHTML='';
  const idxs=map[day]||[];
  for(const i of idxs){
    let t=forecast.hourly.temperature_2m[i];
    let code=forecast.hourly.weathercode[i];
    if(currentSystem==='imperial') t=Math.round(cToF(t)); else t=Math.round(t);
    const icon=weatherCodeToIcon(code??0);
    const timeLabel=new Date(forecast.hourly.time[i]).toLocaleTimeString([], {hour:'numeric'});
    const row=document.createElement('div');
    row.className='hour';
    row.innerHTML=`<div class="hour-time">${timeLabel}</div><img src="${icon}" alt=""><div class="hour-temp">${t}°</div>`;
    hourlyList.appendChild(row);
  }
}

function renderAll(forecast,geo){
  renderCurrent(forecast,geo);
  renderDaily(forecast);
  renderHourly(forecast);
}

async function doSearch(q){
  try{
    showSpinner();
    const geo = await geocode(q);
    if(!geo){ alert('Location not found'); hideSpinner(); return; }
    const forecast = await fetchForecast(geo.latitude, geo.longitude);
    currentData=forecast; currentGeo=geo;
    renderAll(forecast,geo);
  }catch(err){ console.error(err); alert('Error fetching weather'); }
  finally{ hideSpinner(); }
}

searchBtn.addEventListener('click',()=>{ const q=searchInput.value.trim(); if(q) doSearch(q); });
searchInput.addEventListener('keydown',(e)=>{ if(e.key==='Enter'){ const q=searchInput.value.trim(); if(q) doSearch(q); } });

// units toggle
unitsBtn.addEventListener('click',()=>{ unitsList.classList.toggle('hidden'); });
unitsList.addEventListener('click',(e)=>{
  if(e.target.dataset.system){
    currentSystem=e.target.dataset.system;
    unitsList.classList.add('hidden');
    if(currentData && currentGeo) renderAll(currentData,currentGeo);
  }
});

// init
(async function init(){
  try{
    showSpinner();
    const q='Berlin';
    const geo = await geocode(q);
    if(!geo) { hideSpinner(); return; }
    const forecast = await fetchForecast(geo.latitude, geo.longitude);
    currentData=forecast; currentGeo=geo;
    renderAll(forecast,geo);
    searchInput.value=q;
  }catch(e){ console.error(e); }
  finally{ hideSpinner(); }
})();
