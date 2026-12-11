/* Shared data + helpers for the mockups */
const MENU={
  classics:[
    ["Zombie","Secret Rum Blend, Apricot, Grapefruit, Cinnamon, Absinthe"],
    ["Mai Tai","White Rum, Aged Rum, Orgeat, Spices"],
    ["Pornstar","Vodka, Pedro Ximénez Sherry, Passion Fruit, Vanilla, Pomegranate"],
    ["Piña Colada","White Rum, Pineapple, Coconut"],
    ["Espresso Martini","Vodka, Espresso, Coffee Liqueur, Sugar Syrup"],
    ["Hemingway Daiquiri","White Rum, Lime Juice, Grapefruit Juice, Maraschino Liqueur"],
    ["Margarita","Silver Tequila, Triple Sec, Lime Juice"],
    ["Mojito","White Rum, Lime Juice, Mint, Sugar, Soda Water"]],
  signatures:[
    ["Tiki Mama","Rum, Spiced Rum, Peach, Passion Fruit"],
    ["Citrus Jam","London Dry Gin, Citrus Fruits, Red Apple, Passion Fruit"],
    ["Pineapple Margarita","Silver Tequila, Mezcal, Pineapple, Chilli"],
    ["Beet Paloma","Silver Tequila, Beetroot, Raspberry, Grapefruit Soda"],
    ["Strawberry Masticha","Masticha Liqueur, Strawberry, Rosemary"]]};
const COLORS={"Zombie":"#d9531e","Mai Tai":"#ec9440","Pornstar":"#f2b53a","Piña Colada":"#f6e3a0","Espresso Martini":"#6a3d24",
  "Hemingway Daiquiri":"#f1d79a","Margarita":"#c9e070","Mojito":"#8fd36b","Tiki Mama":"#ff8a4a","Citrus Jam":"#ffc43a",
  "Pineapple Margarita":"#f7d54a","Beet Paloma":"#d6336c","Strawberry Masticha":"#ff5a6e"};
const ABOUT="Two friends, one idea. Everything handcrafted, batch by batch. Easy: rip the pouch by hand. Fast. Cheers to big events, private parties, beach parties and yachts. Cocktails anywhere!";
const CONTACT=`<strong>EMAIL</strong>
<a href="mailto:kosmas.gkikas@gmail.com">kosmas.gkikas@gmail.com</a>
<a href="mailto:mavrpan@hotmail.com">mavrpan@hotmail.com</a>
<strong>CALL US</strong>
<a href="tel:+306934715028">+30 693 471 5028</a>
<a href="tel:+306976291902">+30 697 629 1902</a>`;

const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const rnd=(a,b)=>a+Math.random()*(b-a);
function bub(cls,css){const d=document.createElement('div');d.className=cls;d.style.cssText=css;return d}

/* static, gently wobbling foam cluster along the top edge */
function foam(el,{depth=70,n=60,min=6,max=20,color}={}){
  el.classList.add('foam');el.style.setProperty('--fd',depth*.7+'px');
  const ph=rnd(0,6);
  for(let i=0;i<n;i++){
    const x=rnd(0,100),md=depth*(.3+.7*Math.pow(Math.sin(x/100*Math.PI*1.7+ph),2));
    const y=Math.pow(Math.random(),1.6)*md-6,s=Math.max(4,rnd(min,max)*(1-y/(depth*2)));
    el.appendChild(bub('b',`left:${x}%;top:${y}px;--s:${s}px;--d:${-rnd(0,3).toFixed(2)}s;${color?`--c:${color}`:''}`));
  }
}
/* bubbles that float up through the liquid */
function rise(el,{n=22,min=6,max=22,color}={}){
  el.classList.add('rise');
  const setH=()=>el.style.setProperty('--H',el.clientHeight+'px');setH();
  new ResizeObserver(setH).observe(el);
  for(let i=0;i<n;i++)
    el.appendChild(bub('b',`--x:${rnd(2,96).toFixed(1)}%;--s:${rnd(min,max).toFixed(1)}px;--t:${rnd(7,16).toFixed(1)}s;--d:${-rnd(0,16).toFixed(1)}s;--dx:${rnd(-16,16).toFixed(0)}px;${color?`--c:${color}`:''}`));
}
/* decorative QR placeholder (swap for the real one) */
function qr(el,n=25){
  let s=`<svg viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges" fill="#191511">`;
  const f=(x,y)=>`<path fill-rule="evenodd" d="M${x} ${y}h7v7h-7zM${x+1} ${y+1}v5h5v-5z"/><rect x="${x+2}" y="${y+2}" width="3" height="3"/>`;
  s+=f(0,0)+f(n-7,0)+f(0,n-7);
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const inF=(x<8&&y<8)||(x>n-9&&y<8)||(x<8&&y>n-9);
    if(!inF&&Math.random()<.5)s+=`<rect x="${x}" y="${y}" width="1" height="1"/>`;
  }
  el.innerHTML=s+'</svg>';
}
function dash(){return document.createElement('div')}
