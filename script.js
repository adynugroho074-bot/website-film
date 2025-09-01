// Minimal Netflix-like interactions
const films = {
  trending: [
    { title: "Ne Zha", year: 2019, type: "movie", genres:["Animation","Action","Fantasy"], poster: "image1.jpg", trailer:"video1.mp4", desc:"Chinese animated epic about a rebellious child hero." },
    { title: "The Incredibles (2004)", year: 2004, type: "movie", genres:["Animation","Action","Comedy"], poster: "image2.jpg", trailer:"video2.mp4", desc:"Super family comeback." },
    { title: "Incredibles 2", year: 2018, type: "movie", genres:["Animation","Action","Comedy"], poster: "image3.jpg", trailer:"video3.mp4", desc:"Elastigirl on duty." },
    { title: "Milea: Suara dari Dilan", year: 2020, type: "movie", genres:["Drama","Romance"], poster: "image4.jpg", trailer:"video4.mp4", desc:"Romance drama from Indonesia." },
    { title: "The Batman", year: 2022, type:"movie", genres:["Action","Thriller"], poster:"https://via.placeholder.com/200x300?text=The+Batman", trailer:"video5.mp4", desc:"Detective noir in Gotham." },
    { title: "Spider‑Man: No Way Home", year: 2021, type:"movie", genres:["Action","Sci‑Fi"], poster:"https://via.placeholder.com/200x300?text=No+Way+Home", trailer:"video6.mp4", desc:"Multiverse unleashed." }
  ],
  action: [
    { title:"John Wick", year:2014, type:"movie", genres:["Action","Thriller"], poster:"https://via.placeholder.com/200x300?text=John+Wick", trailer:"video7.mp4", desc:"Retired hitman returns." },
    { title:"Mad Max: Fury Road", year:2015, type:"movie", genres:["Action","Sci‑Fi"], poster:"https://via.placeholder.com/200x300?text=Mad+Max", trailer:"video8.mp4", desc:"Wasteland chase." },
    { title:"The Matrix", year:1999, type:"movie", genres:["Action","Sci‑Fi"], poster:"https://via.placeholder.com/200x300?text=Matrix", trailer:"video9.mp4", desc:"What is real?" },
    { title:"Gladiator", year:2000, type:"movie", genres:["Action","Drama"], poster:"https://via.placeholder.com/200x300?text=Gladiator", trailer:"video10.mp4", desc:"A general turned slave." },
    { title:"The Raid", year:2011, type:"movie", genres:["Action","Thriller"], poster:"https://via.placeholder.com/200x300?text=The+Raid", trailer:"video12.mp4", desc:"SWAT vs crime tower." }
  ],
  animation: [
    { title:"Ne Zha", year:2019, type:"movie", genres:["Animation","Action"], poster:"image1.jpg", trailer:"video1.mp4", desc:"A rebellious child hero." },
    { title:"The Incredibles (2004)", year:2004, type:"movie", genres:["Animation","Action","Comedy"], poster:"image2.jpg", trailer:"video2.mp4", desc:"Super family comeback." },
    { title:"Incredibles 2", year:2018, type:"movie", genres:["Animation","Action","Comedy"], poster:"image3.jpg", trailer:"video3.mp4", desc:"Elastigirl on duty." },
    { title:"Toy Story", year:1995, type:"movie", genres:["Animation","Comedy"], poster:"https://via.placeholder.com/200x300?text=Toy+Story", trailer:"video16.mp4", desc:"Toys alive." },
    { title:"Frozen", year:2013, type:"movie", genres:["Animation","Family"], poster:"https://via.placeholder.com/200x300?text=Frozen", trailer:"video17.mp4", desc:"Sisters & magic." },
    { title:"Coco", year:2017, type:"movie", genres:["Animation","Family"], poster:"https://via.placeholder.com/200x300?text=Coco", trailer:"video18.mp4", desc:"Land of the Dead." }
  ],
  drama: [
    { title:"Milea: Suara dari Dilan", year:2020, type:"movie", genres:["Drama","Romance"], poster:"image4.jpg", trailer:"video4.mp4", desc:"Hope & love." },
    { title:"Forrest Gump", year:1994, type:"movie", genres:["Drama","Romance"], poster:"https://via.placeholder.com/200x300?text=Forrest+Gump", trailer:"video20.mp4", desc:"Life like a box of chocolates." },
    { title:"The Godfather", year:1972, type:"movie", genres:["Drama","Crime"], poster:"https://via.placeholder.com/200x300?text=Godfather", trailer:"video21.mp4", desc:"Crime family saga." },
    { title:"La La Land", year:2016, type:"movie", genres:["Drama","Romance"], poster:"https://via.placeholder.com/200x300?text=La+La+Land", trailer:"video22.mp4", desc:"Dreamers & love." }
  ],
  scifi: [
    { title:"Interstellar", year:2014, type:"movie", genres:["Sci‑Fi","Drama"], poster:"https://via.placeholder.com/200x300?text=Interstellar", trailer:"video24.mp4", desc:"Beyond our galaxy." },
    { title:"Inception", year:2010, type:"movie", genres:["Sci‑Fi","Action"], poster:"https://via.placeholder.com/200x300?text=Inception", trailer:"video25.mp4", desc:"Dream heists." },
    { title:"Blade Runner 2049", year:2017, type:"movie", genres:["Sci‑Fi","Neo‑noir"], poster:"https://via.placeholder.com/200x300?text=BR+2049", trailer:"video26.mp4", desc:"Replicant mystery." },
    { title:"The Martian", year:2015, type:"movie", genres:["Sci‑Fi","Adventure"], poster:"https://via.placeholder.com/200x300?text=The+Martian", trailer:"video27.mp4", desc:"Stranded on Mars." }
  ],
  comedy: [
    { title:"The Hangover", year:2009, type:"movie", genres:["Comedy"], poster:"https://via.placeholder.com/200x300?text=Hangover", trailer:"video29.mp4", desc:"Vegas gone wrong." },
    { title:"Free Guy", year:2021, type:"movie", genres:["Comedy","Action"], poster:"https://via.placeholder.com/200x300?text=Free+Guy", trailer:"video31.mp4", desc:"NPC becomes hero." },
    { title:"The Mask", year:1994, type:"movie", genres:["Comedy","Fantasy"], poster:"https://via.placeholder.com/200x300?text=The+Mask", trailer:"video32.mp4", desc:"Mischief, chaos, fun." }
  ],
  horror: [
    { title:"IT", year:2017, type:"movie", genres:["Horror"], poster:"https://via.placeholder.com/200x300?text=IT", trailer:"video34.mp4", desc:"Evil clown returns." },
    { title:"The Conjuring", year:2013, type:"movie", genres:["Horror"], poster:"https://via.placeholder.com/200x300?text=Conjuring", trailer:"video35.mp4", desc:"Warrens vs demons." }
  ],
  romance: [
    { title:"The Notebook", year:2004, type:"movie", genres:["Romance","Drama"], poster:"https://via.placeholder.com/200x300?text=Notebook", trailer:"video39.mp4", desc:"Enduring love story." },
    { title:"La La Land", year:2016, type:"movie", genres:["Romance","Drama"], poster:"https://via.placeholder.com/200x300?text=La+La+Land", trailer:"video41.mp4", desc:"Love & dreams." }
  ],
  thriller: [
    { title:"Gone Girl", year:2014, type:"movie", genres:["Thriller"], poster:"https://via.placeholder.com/200x300?text=Gone+Girl", trailer:"video44.mp4", desc:"A missing wife mystery." },
    { title:"Se7en", year:1995, type:"movie", genres:["Thriller","Crime"], poster:"https://via.placeholder.com/200x300?text=Se7en", trailer:"video45.mp4", desc:"Seven deadly sins killer." }
  ],
  documentary: [
    { title:"Free Solo", year:2018, type:"movie", genres:["Documentary","Sport"], poster:"https://via.placeholder.com/200x300?text=Free+Solo", trailer:"video49.mp4", desc:"Rope‑less climb." },
    { title:"Planet Earth", year:2006, type:"series", genres:["Documentary","Nature"], poster:"https://via.placeholder.com/200x300?text=Planet+Earth", trailer:"video51.mp4", desc:"Nature in 4K." }
  ],
  kids: [
    { title:"Finding Nemo", year:2003, type:"movie", genres:["Kids","Animation"], poster:"https://via.placeholder.com/200x300?text=Finding+Nemo", trailer:"video54.mp4", desc:"Fishy adventure." },
    { title:"Moana", year:2016, type:"movie", genres:["Kids","Animation"], poster:"https://via.placeholder.com/200x300?text=Moana", trailer:"video55.mp4", desc:"Ocean voyage." }
  ]
};

// Derive Top 10s and genre list
const allItems = Object.values(films).flat();
const top10Movies = allItems.filter(i=>i.type==='movie').slice(0,10);
const top10Series = allItems.filter(i=>i.type==='series').slice(0,10);
const allGenres = [...new Set(allItems.flatMap(i=>i.genres))].sort();

// Elements
const modal = document.getElementById('trailerModal');
const videoPlayer = document.getElementById('videoPlayer');
const filmDetails = document.getElementById('filmDetails');
const closeModal = document.getElementById('closeModal');
const fullscreenBtn = document.getElementById('fullscreenBtn');
const searchInput = document.getElementById('searchInput');

const heroVideo = document.getElementById('heroVideo');
const heroTitle = document.getElementById('heroTitle');
const heroDesc = document.getElementById('heroDesc');
const heroTags = document.getElementById('heroTags');
const heroPlay = document.getElementById('heroPlay');
const heroInfo = document.getElementById('heroInfo');
const heroSound = document.getElementById('heroSound');
const addToListBtn = document.getElementById('addToList');

const myList = new Set(JSON.parse(localStorage.getItem('mylist')||'[]'));

// Cards
function createCard(f, withRank=false, rank=0){
  const card = document.createElement('div');
  card.className = 'card';
  if(withRank) card.style.counterReset = `rank ${rank}`;
  card.title = f.title;
  card.innerHTML = `
    <img src="${f.poster}" alt="${f.title}">
    <div class="meta">${f.title}</div>
    <div class="actions">
      <button class="icon-btn play" title="Play">▶</button>
      <button class="icon-btn add" title="My List">${myList.has(f.title) ? '✓' : '+'}</button>
      <button class="icon-btn info" title="More Info">i</button>
    </div>`;
  card.querySelector('.play').addEventListener('click', (e)=>{e.stopPropagation(); playTrailer(f)});
  card.querySelector('.info').addEventListener('click', (e)=>{e.stopPropagation(); openInfo(f)});
  card.querySelector('.add').addEventListener('click', (e)=>{
    e.stopPropagation();
    toggleMyList(f.title);
    e.currentTarget.textContent = myList.has(f.title)?'✓':'+';
  });
  card.addEventListener('click', ()=> playTrailer(f));
  return card;
}

function renderSection(id, list, numeric=false){
  const wrap = document.getElementById(id);
  wrap.innerHTML = '';
  list.forEach((f,idx)=> wrap.appendChild(createCard(f, numeric, idx+1)));
}

function renderAll(){
  renderSection('trending', films.trending);
  renderSection('action', films.action);
  renderSection('animation', films.animation);
  renderSection('drama', films.drama);
  renderSection('scifi', films.scifi);
  renderSection('comedy', films.comedy);
  renderSection('horror', films.horror);
  renderSection('romance', films.romance);
  renderSection('thriller', films.thriller);
  renderSection('documentary', films.documentary);
  renderSection('kids', films.kids);
  renderSection('top10Movies', top10Movies, true);
  renderSection('top10Series', top10Series, true);
}
renderAll();

// Hero
function setHeroFrom(f){
  heroTitle.textContent = f.title;
  heroDesc.textContent = f.desc;
  heroTags.textContent = [f.year, ...(f.genres||[])].filter(Boolean).join(' • ');
  heroVideo.src = f.trailer;
  heroVideo.muted = true;
  heroVideo.loop = true;
  heroVideo.play().catch(()=>{});
  heroPlay.onclick = ()=> playTrailer(f);
  heroInfo.onclick = ()=> openInfo(f);
  addToListBtn.onclick = ()=> toggleMyList(f.title);
}
setHeroFrom(films.trending[0]);

heroSound.addEventListener('click', ()=>{
  heroVideo.muted = !heroVideo.muted;
  heroSound.textContent = heroVideo.muted ? '🔇' : '🔊';
});

// Modal player & info
function playTrailer(f){
  videoPlayer.src = f.trailer;
  filmDetails.innerHTML = `<h3>${f.title}</h3><p>${f.desc}</p><p><small>${[f.year, ...(f.genres||[])].join(' • ')}</small></p>`;
  modal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
  setTimeout(()=> videoPlayer.play().catch(()=>{}), 50);
}
function openInfo(f){
  playTrailer(f);
}
function closePlayer(){
  videoPlayer.pause(); videoPlayer.currentTime = 0; videoPlayer.removeAttribute('src');
  modal.style.display = 'none';
  document.body.style.overflow = '';
}
closeModal.onclick = closePlayer;
window.addEventListener('keydown', (e)=>{
  if(e.key==='Escape') closePlayer();
  if(e.code==='Space' && modal.style.display==='flex'){ e.preventDefault(); videoPlayer.paused?videoPlayer.play():videoPlayer.pause(); }
});
window.addEventListener('click', (e)=>{ if(e.target===modal) closePlayer(); });
fullscreenBtn.onclick = ()=>{
  if(videoPlayer.requestFullscreen) videoPlayer.requestFullscreen();
  else if(videoPlayer.webkitRequestFullscreen) videoPlayer.webkitRequestFullscreen();
};

// Search
searchInput.addEventListener('input', ()=>{
  const q = searchInput.value.trim().toLowerCase();
  document.querySelectorAll('.card').forEach(card=>{
    const title = card.title.toLowerCase();
    card.style.display = title.includes(q)?'block':'none';
  });
});

// Carousel controls
document.querySelectorAll('.ctrl').forEach(btn=>{
  btn.addEventListener('click',()=>{
    const id = btn.dataset.target;
    const el = document.getElementById(id);
    const delta = el.clientWidth * 0.9 * (btn.classList.contains('right')?1:-1);
    el.scrollBy({left: delta, behavior:'smooth'});
  });
});

// Menu filtering like Netflix
const mainMenu = document.getElementById('mainMenu');
mainMenu.addEventListener('click',(e)=>{
  const a = e.target.closest('a');
  if(!a) return;
  const view = a.dataset.view;
  if(!view) return;
  e.preventDefault();
  mainMenu.querySelectorAll('a').forEach(x=>x.classList.remove('active'));
  a.classList.add('active');
  applyView(view);
});
function applyView(view){
  // Show/Hide rows by type
  const sections = document.querySelectorAll('main .row');
  sections.forEach(sec=> sec.style.display = '');
  if(view==='movies'){
    hideByType('series');
  } else if(view==='series'){
    hideByType('movie');
  } else if(view==='new'){
    // simulate by showing only trending and top10
    sections.forEach(sec=>{
      const id = sec.querySelector('.carousel')?.id || '';
      if(!['trending','top10Movies','top10Series'].includes(id)) sec.style.display='none';
    });
  } else if(view==='mylist'){
    sections.forEach(sec=>sec.style.display='none');
    renderMyListSection();
  } else {
    // home
    document.getElementById('mylistSection')?.remove();
  }
}
function hideByType(typeToHide){
  document.getElementById('mylistSection')?.remove();
  const secMap = {
    action:'action', animation:'animation', drama:'drama', scifi:'scifi',
    comedy:'comedy', horror:'horror', romance:'romance', thriller:'thriller',
    documentary:'documentary', kids:'kids', trending:'trending', top10Movies:'top10Movies', top10Series:'top10Series'
  };
  Object.entries(secMap).forEach(([key,id])=>{
    const list = document.getElementById(id);
    const hasType = Array.from(list.children).some(()=>true); // placeholder
    const sectionEl = list.closest('.row');
    // Decide visibility based on sample data (allItems already tagged); simple rule:
    const sample = (films[key]||[])[0];
    if(id==='top10Movies' && typeToHide==='series') sectionEl.style.display='';
    else if(id==='top10Series' && typeToHide==='movie') sectionEl.style.display='';
    else if(sample && sample.type===typeToHide) sectionEl.style.display='none';
    else sectionEl.style.display='';
  });
}

// My List (localStorage)
function toggleMyList(title){
  if(myList.has(title)) myList.delete(title);
  else myList.add(title);
  localStorage.setItem('mylist', JSON.stringify([...myList]));
}
function renderMyListSection(){
  let sec = document.getElementById('mylistSection');
  if(!sec){
    sec = document.createElement('section');
    sec.className = 'row'; sec.id = 'mylistSection';
    sec.innerHTML = `<h2>My List</h2><div class="carousel" id="mylistWrap"></div>`;
    document.getElementById('sections').prepend(sec);
  }
  const wrap = document.getElementById('mylistWrap');
  wrap.innerHTML='';
  const items = allItems.filter(i=> myList.has(i.title));
  if(items.length===0){
    wrap.innerHTML = '<p style="color:#bbb">Your list is empty. Add some titles with the + button.</p>';
  }else{
    items.forEach(i=> wrap.appendChild(createCard(i)));
  }
}

// Genres dropdown
const genreBtn = document.getElementById('genreBtn');
const genrePanel = document.getElementById('genrePanel');
genrePanel.innerHTML = allGenres.map(g=>`<a href="#" data-genre="${g}">${g}</a>`).join('');
genreBtn.addEventListener('click', ()=>{
  genrePanel.style.display = genrePanel.style.display==='grid' ? 'none' : 'grid';
});
document.addEventListener('click', (e)=>{
  if(!genrePanel.contains(e.target) && !genreBtn.contains(e.target)){
    genrePanel.style.display='none';
  }
});
genrePanel.addEventListener('click', (e)=>{
  const link = e.target.closest('a[data-genre]');
  if(!link) return;
  e.preventDefault();
  filterByGenre(link.dataset.genre);
});
function filterByGenre(genre){
  document.getElementById('mylistSection')?.remove();
  document.querySelectorAll('main .row').forEach(sec=>{
    const list = sec.querySelector('.carousel');
    if(!list) return;
    const id = list.id;
    // show rows whose data-genre matches, or rows that contain at least one item of that genre
    const sectionGenre = sec.dataset.genre;
    if(sectionGenre){
      sec.style.display = sectionGenre===genre ? '' : 'none';
    }else{
      // for mixed rows like Trending/Top10, show if any item matches
      const items = (id==='top10Movies') ? top10Movies :
                    (id==='top10Series') ? top10Series :
                    films[id] || [];
      const has = (items||[]).some(i=> (i.genres||[]).includes(genre));
      sec.style.display = has ? '' : 'none';
    }
  });
}
