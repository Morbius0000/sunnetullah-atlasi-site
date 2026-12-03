
(function(){
'use strict';
const $=s=>document.getElementById(s);
function fake(kind){
 if(kind==='samsung_photo')return '<div class="illustration"><img loading="lazy" src="./assets/samsung-developer.webp" alt="Samsung QN90D üzerinde açılmış gerçek geliştirici modu ekranı" style="max-width:100%;width:100%;height:auto;border-radius:11px"></div>';
 const rows={
 psn:['Kullanıcı Değiştir','Kullanıcı Ekle','Başlayın','Hesap Oluştur'],
 remote:['Ayarlar','Sistem','Uzaktan Oynatma','Cihazı Eşleştir'],
 samsung:['Uygulamalar','1 → 2 → 3 → 4 → 5','Developer Mode: ON','Host PC IP: (telefon IP adresi)'],
 android:['Ayarlar → Hakkında','Yapı numarası: 7 kez','Geliştirici seçenekleri','USB / Kablosuz hata ayıklama'],
 lg:['LG Developer Mode','Dev Mode Status: ON','Key Server: ON','6 karakterli Passphrase'],
 ios:['App Store','CouchSubs','İndir','Yerel Ağ iznini ver'],
 phone:['Google Play','CouchSubs: Türkçe Yama','Yükle','Aynı Wi-Fi ağına bağlan'],
 code:['PS5 • Cihazı Eşleştir','8 haneli kod','•••• ••••','CouchSubs’a gir'],
 position:['Çıkış Ekranları','TV’de altyazının yeri','Örtsün | Üstünde | Altında','Sabit'],
 unknown:['Televizyonun Hakkında bölümü','Marka ve model bilgisi','İşletim sistemi','Doğru platformu seç']
 }[kind]||['CouchSubs','Kurulum','Eşleştir','Çeviriyi Başlat'];
 return '<div class="illustration"><div class="mock-device"><div class="mock-head">'+(kind==='samsung'?'SAMSUNG TIZEN':kind==='lg'?'LG webOS':kind==='android'?'ANDROID / GOOGLE TV':kind==='ios'?'iPHONE':kind==='phone'?'ANDROID TELEFON':kind==='code'||kind==='psn'||kind==='remote'?'PLAYSTATION 5':'COUCHSUBS')+'</div><div class="mock-menu">'+rows.map((x,i)=>'<div class="mock-row '+(i===2?'selected':'')+'">'+x+'</div>').join('')+'</div></div><div class="mock-tv-foot"></div></div>';
}
function figure(head,kind,title,desc,num){
 return '<article class="visual-jump"><div class="visual-head"><strong>'+head+'</strong><span>'+num+'</span></div><div class="visual-body"><div class="figure-media">'+fake(kind)+'</div><div class="figure-copy"><span class="figure-label">Görsel anlatım</span><h3>'+title+'</h3><p>'+desc+'</p></div></div><div class="visual-caption">'+(kind==='samsung_photo'?'Bu görüntü önceki resimli rehberde kullanılmış gerçek Samsung TV fotoğrafıdır.':'Ekran öğelerini anlatan temsili çizim; gerçek menü görünümü modele göre değişebilir.')+'</div></article>';
}
function sections(){
 let s=$('psn'),a=s?.querySelector('.grid2');if(s&&a&&!$('psn-visual'))a.insertAdjacentHTML('afterend','<div id="psn-visual"></div>');
 s=$('telefon');a=s?.querySelector('.surface');if(s&&a&&!$('phone-graphic'))a.insertAdjacentHTML('afterend','<div id="phone-graphic"></div>');
 s=$('televizyon');a=s?.querySelector('.surface');if(s&&a&&!$('tv-gallery'))a.insertAdjacentHTML('afterend','<div id="tv-gallery"></div>');
 s=$('oyun');a=s?.querySelector('.grid2');if(s&&a&&!$('visual-guide'))a.insertAdjacentHTML('afterend','<div id="visual-guide"></div>');
}
function phone(){
 let isIos=$('phone-ios')?.getAttribute('aria-pressed')==='true';
 $('phone-graphic').innerHTML=figure(isIos?'iPhone için doğru mağaza':'Android için doğru mağaza',isIos?'ios':'phone',isIos?'App Store’dan indir':'Google Play’den indir',isIos?'App Store → CouchSubs → İndir. Daha sonra istenirse Yerel Ağ erişimini onayla.':'Google Play → CouchSubs: Türkçe Yama → Yükle. TV ve telefon aynı ev Wi-Fi ağında olsun.','TELEFON');
}
function psn(){
 $('psn-visual').innerHTML='<div class="grid3">'+
 figure('PS5 · İkinci PSN hesabı','psn','Ana hesabını koru','Kullanıcı Değiştir → Kullanıcı Ekle → Başlayın. Ayrı ve ücretsiz PSN hesabı oluştur.','01 / 03')+
 figure('PS5 · Uzaktan oynatma','remote','Özelliği etkinleştir','Ayarlar → Sistem → Uzaktan Oynatma → Uzaktan Oynatmayı Etkinleştir.','02 / 03')+
 figure('PS5 · Eşleştirme','code','8 haneli kodu gir','Cihazı Eşleştir bölümünde çıkan 8 haneli kodu telefondaki CouchSubs’a gir.','03 / 03')+
 '</div>';
}
function tv(){
 const k=$('os')?.value;
 const list={
 'samsung-new':['Samsung Tizen geliştirici modu','samsung_photo','12345 ile aç','Samsung Uygulamalar ekranında 12345 yaz; Developer Mode → ON yap. Host PC IP’ye <strong>telefonun o anda gösterilen IP adresini</strong> gir. Yeniden başlat; telefondan Samsung → Kur ve aç.','SAMSUNG'],
 'samsung-old':['Samsung Tizen eski modeller','samsung','Deneysel kurulum','2016–2018 modellerinin otomatik kurulumunda uyumluluk garanti değil. Samsung geliştirme yöntemini dene ve resmi yönergeyi izle.','DENEYSEL'],
 'lg-new':['LG webOS geliştirici modu','lg','Key Server gerekli','TV’ye Developer Mode uygulamasını kur. Dev Mode Status: ON → yeniden başlat → Key Server: ON. Parolayı telefondaki LG kurulumuna gir.','LG'],
 'lg-old':['LG webOS eski sürümler','lg','Manuel kurulum gerekebilir','webOS 1–3 modellerinde otomatik yükleme doğrulanmış değil; resmi geliştirme yönergelerine bak.','DENEYSEL'],
 'android':['Android / Google TV geliştirici seçenekleri','android','Yapı numarası ×7','Ayarlar → Hakkında → Yapı numarasına 7 kez bas. USB veya Kablosuz hata ayıklamaya izin ver. Telefonda Android TV → Kur ve aç.','ANDROID']
 };
 const cfg=list[k];
 $('tv-gallery').innerHTML=cfg?figure(...cfg):figure('Önce platformu doğrula','unknown','TV işletim sistemini seç','TV markasının yanında işletim sistemini seçmeden modeline özel kurulum varsaymayalım. Google Play olmayan bir cihaza Android TV adımlarını uygulama.','UYUMLULUK');
}
function game(){
 $('visual-guide').innerHTML=
 figure('Altyazının okunduğu bölge','position','İngilizceyi nereden okuyacak?','Ayarlar → Altyazı Alanı içinden sarı çerçeveyi oyunda İngilizce konuşma altyazısının bulunduğu bölgeye taşı.','OYUN 1')+
 figure('TV üzerinde gösterim','position','Türkçe nereye yerleşecek?','Çıkış Ekranları → TV’de altyazının yeri: Örtsün / Üstünde / Altında / Sabit. Alt ortaya almak için Sabit’i dene.','OYUN 2')+
 figure('Görev ve menü çevirisi','android','Ekran yazılarını çevir','Gelişmiş → Ekran Yazılarını Otomatik Çevir → Görev ve hedef yazısı. Başlangıçta Diğer ekran yazıları kapalı kalsın.','OYUN 3')+
 figure('Türkçe dublaj','lg','Ses çıkışı ve karakter sesleri','Türkçe Seslendirme → Türkçe dublaj açık. Ses nereden çalsın: TV veya Bu telefon. Hızlı konuşmalarda gecikme olabilir.','OYUN 4');
}
function safeSelect(){
 const b=$('brand'),o=$('os');if(!b||!o)return;
 function ensure(){if(!Array.from(o.options).some(v=>v.value==='unknown'))o.insertBefore(new Option('Model / sistem seç','unknown'),o.firstChild);}
 const params=new URL(location.href).searchParams;
 if(!params.has('sistem')&&b.value){ensure();o.value='unknown';o.dispatchEvent(new Event('change'));}
 b.addEventListener('change',()=>{ensure();o.value='unknown';o.dispatchEvent(new Event('change'));});
}
function init(){
 sections();safeSelect();phone();psn();tv();game();
 for(const id of ['phone-ios','phone-android'])$(id)?.addEventListener('click',()=>setTimeout(phone,0));
 for(const id of ['brand','os'])$(id)?.addEventListener('change',()=>setTimeout(tv,0));
 const p=$('televizyon')?.querySelector('.sectionhead p');if(p)p.textContent='Samsung seçtiğinde yalnız Tizen, LG seçtiğinde webOS, Android TV seçtiğinde yalnız Android TV yöntemleri gösterilir. Desteklenmeyen TV’lerde uyarı çıkar.';
}
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',init):init();
})();
