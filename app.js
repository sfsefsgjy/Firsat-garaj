const data=[
{make:"Toyota",model:"Corolla 1.6 Vision",year:2019,km:86500,price:1125000,market:1210000,city:"İstanbul",discount:7.0,status:"FIRSAT ADAYI"},
{make:"Renault",model:"Megane 1.5 dCi Touch",year:2018,km:124000,price:895000,market:960000,city:"Kocaeli",discount:6.8,status:"PAZARLIK"},
{make:"Volkswagen",model:"Tiguan 1.4 TSI",year:2017,km:138000,price:1390000,market:1450000,city:"Ankara",discount:4.1,status:"İNCELE"},
{make:"Dacia",model:"Duster 1.5 dCi 4x4",year:2020,km:97000,price:1275000,market:1430000,city:"Bursa",discount:10.8,status:"FIRSAT ADAYI"}];
const money=n=>new Intl.NumberFormat('tr-TR').format(n)+' TL';
function render(){let arr=[...data];if(document.querySelector('#sort').value==='price')arr.sort((a,b)=>a.price-b.price);else arr.sort((a,b)=>b.discount-a.discount);document.querySelector('#cars').innerHTML=arr.map(x=>`<article class="car"><div class="carhead"><div><h3>${x.year} ${x.make} ${x.model}</h3><div class="meta">${x.km.toLocaleString('tr-TR')} km · ${x.city} · Örnek kayıt</div></div><span class="pill">${x.status}</span></div><div class="carbottom"><div><small>İLAN FİYATI</small><b>${money(x.price)}</b></div><div><small>ÖRNEK PİYASA</small><b>${money(x.market)}</b></div><div><small>FİYAT FARKI</small><b class="adv">%${x.discount.toLocaleString('tr-TR')}</b></div></div></article>`).join('');}
document.querySelector('#sort').addEventListener('change',render);
function calc(){let b=+buy.value||0,c=+cost.value||0,s=+sell.value||0;profit.textContent=money(s-b-c);profit.style.color=s-b-c>=0?'#5bd69c':'#ff7777'}
['buy','cost','sell'].forEach(id=>document.getElementById(id).addEventListener('input',calc));render();calc();
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));