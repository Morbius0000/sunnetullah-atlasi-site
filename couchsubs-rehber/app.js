
(function(){
'use strict';
const brands = [
 ['Samsung',['samsung-new','samsung-old','samsung-very-old']],
 ['LG',['lg-new','lg-old']],
 ['Sony',['android','linux','unknown']],
 ['TCL',['android','roku','fire','linux','unknown']],
 ['Philips',['android','titan','saphi','linux','unknown']],
 ['Toshiba',['android','fire','linux','unknown']],
 ['Hisense',['android','vidaa','roku','unknown']],
 ['Vestel',['android','linux','unknown']],
 ['Arçelik',['android','linux','unknown']],
 ['Beko',['android','linux','unknown']],
 ['Grundig',['android','linux','unknown']],
 ['Xiaomi',['android','unknown']],
 ['Google TV',['android']],
 ['Android TV',['android']],
 ['Sharp',['android','roku','linux','unknown']],
 ['Panasonic',['android','fire','linux','unknown']],
 ['JVC',['android','fire','linux','unknown']],
 ['Hitachi',['android','linux','unknown']],
 ['Regal',['android','linux','unknown']],
 ['SEG',['android','linux','unknown']],
 ['Finlux',['android','linux','unknown']],
 ['Telefunken',['android','linux','unknown']],
 ['Sunny',['android','webos-other','linux','unknown']],
 ['Axen',['android','webos-other','linux','unknown']],
 ['Onvo',['android','webos-other','linux','unknown']],
 ['Dijitsu',['android','linux','unknown']],
 ['Awox',['android','linux','unknown']],
 ['Saba',['android','linux','unknown']],
 ['Nordmende',['android','linux','unknown']],
 ['Profilo',['android','linux','unknown']],
 ['Blaupunkt',['android','linux','unknown']],
 ['Skytech',['android','linux','unknown']],
 ['Haier',['android','linux','unknown']],
 ['Thomson',['android','fire','linux','unknown']],
 ['Loewe',['android','linux','unknown']],
 ['Metz',['android','linux','unknown']],
 ['Vizio',['linux','unknown']],
 ['Roku TV',['roku']],
 ['Amazon Fire TV',['fire']],
 ['Apple TV kutusu',['apple']],
 ['Projektör',['android','fire','linux','unknown']],
 ['Akıllı monitör',['android','samsung-new','linux','unknown']],
 ['Diğer marka',['android','samsung-new','lg-new','titan','saphi','vidaa','roku','fire','apple','webos-other','linux','unknown']]
];
const osNames = {
 'android':'Android TV / Google TV (Google Play var)',
 'samsung-new':'Samsung Tizen — 2019 ve sonrası',
 'samsung-old':'Samsung Tizen — 2016–2018 (deneysel)',
 'samsung-very-old':'Samsung Tizen / Orsay — 2015 ve öncesi',
 'lg-new':'LG webOS 4 ve sonrası',
 'lg-old':'LG webOS 1–3 (deneysel / elle)',
 'titan':'Titan OS',
 'saphi':'Philips Saphi',
 'vidaa':'VIDAA',
 'roku':'Roku TV / Roku OS',
 'fire':'Amazon Fire TV / Fire OS',
 'apple':'Apple TV / tvOS',
 'webos-other':'LG dışı webOS TV (uyumluluk doğrulanmadı)',
 'linux':'Üreticinin kendi Smart TV / Linux sistemi',
 'unknown':'Emin değilim / modeli bilmiyorum'
};
const $ = id=>document.getElementById(id);
const opt=(value,label)=>{const e=document.createElement('option');e.value=value;e.textContent=label;return e;};
const b=$('brand'),o=$('os'); brands.forEach(([name])=>b.appendChild(opt(name,name)));
const q=new URLSearchParams(location.search); let phone = q.get('telefon')==='ios'?'ios':'android';
function setPhone(next){phone=next;['android','ios'].forEach(v=>{let el=$('phone-'+v),panel=$('phone-panel-'+v);el.setAttribute('aria-pressed',String(v===next));panel.classList.toggle('hidden',v!==next);});$('phone-label').textContent=next==='ios'?'iPhone (iOS)':'Android telefon';syncUrl();}
function osOptions(){const br=brands.find(x=>x[0]===b.value);const list=br?br[1]:['unknown'];const previous=o.value;o.replaceChildren();list.forEach(k=>o.appendChild(opt(k,osNames[k])));if(list.includes(previous))o.value=previous;else if(list.length>1)o.value='unknown' in Object.fromEntries(list.map(x=>[x,1]))?'unknown':list[0];else o.value=list[0];}
function stepList(items){return '<ol class="steps">'+items.map(x=>'<li>'+x+'</li>').join('')+'</ol>';}
const prep = [
 '<strong>Telefon, TV ve PS5 aynı ev ağına bağlı olsun.</strong> Telefonun mobil verisini değil Wi-Fi bağlantısını kullanın; misafir ağına geçmeyin.',
 '<strong>TV’nin modelini ve işletim sistemini doğrulayın.</strong> Sadece marka adına göre hareket etmeyin; seçimde gösterilen platforma göre ilerleyin.',
 '<strong>Telefonunuzda CouchSubs’ı açın.</strong> Ayarlar → TV uygulaması → <strong>TV uygulamasını bu telefondan kur</strong> bölümüne gidin (bazı sürümlerde Ayarlar → Cihazlar → TV uygulamasını kur).'
];
const guide={
 'samsung-new':{
 name:'Samsung Tizen (2019+)',level:'supported',headline:'Samsung için resmi ağ üzerinden kurulum',
 info:'Samsung Apps mağazasında CouchSubs TV uygulamasını aramayın. Geliştirici modu ile TV’ye özel paket telefondaki CouchSubs tarafından kurulur.',
 steps:[
 '<strong>Samsung kumandasıyla Uygulamalar (Apps)</strong> ekranını açın. Gerekirse Uygulama Ayarları ekranına ilerleyin.',
 '<strong>12345</strong> kodunu girin. Yeni kumandada <strong>123</strong> tuşundan ekran sayı panelini açın, sırayla 1-2-3-4-5 yazıp Bitti deyin.',
 'Açılan Developer Mode penceresinde <strong>On</strong> seçin. <strong>Host PC IP</strong> alanına telefondaki CouchSubs’ın gösterdiği <em>güncel telefon IP adresini</em> yazın. Eski bir örnek IP’yi kopyalamayın.',
 '<strong>OK / Tamam</strong> deyin. TV’nin güç tuşunu Samsung logosu görünene kadar yaklaşık 5 saniye basılı tutup tam yeniden başlatın.',
 '<strong>Telefonda CouchSubs → TV uygulamasını bu telefondan kur → Samsung</strong> bölümüne geçin. Bulunan TV’yi seçin ya da TV IP’sini girin.',
 '<strong>Kur ve aç</strong> seçeneğine basın. Samsung hesap girişi açılırsa ücretsiz Samsung hesabınızla oturum açın; istenirse yerel ağ erişimine izin verin. Paket TV’ye özel imzalanarak kurulur.',
 'TV’de CouchSubs açıldığında, telefonda <strong>Deneme Altyazısı Gönder</strong> ile test edin. Gerekirse eşleştirme penceresindeki 6 haneli kodu karşılaştırıp <strong>Onayla</strong> deyin.'
 ],
 note:'Geliştirici modunu sonradan kapatırsanız dışarıdan kurulan uygulama çalışmayabilir veya yeniden kurulum gerekebilir. Bu işlem fabrika sıfırlaması değildir. Otomatik HDMI geçişi yaşanırsa TV’nin Anynet+ / Otomatik Kaynak Değiştirme ayarını kontrol edin.',
 link:'https://github.com/yorulmazsinan/couchsubs/blob/main/docs/tv-kurulum.md'
 },
 'samsung-old':{
 name:'Samsung 2016–2018',level:'experimental',headline:'Eski Samsung: deneysel yol',
 info:'Bu modellerde başarılı kullanıcı deneyimleri var, ama otomatik kurulum bütün TV’lerde doğrulanmış değil.',
 steps:[
 'Önce TV’nin model yılını ve Tizen sürümünü doğrulayın. 2016–2018 TV’lerde kurulum <strong>deneysel</strong>.',
 'Uygulamalar ekranında <strong>12345</strong> girerek Developer Mode → On yapın.',
 'Host PC IP’ye telefonun CouchSubs’ta gösterilen IP adresini girip TV’yi tam yeniden başlatın.',
 'Telefonda <strong>Samsung</strong> seçip <strong>Kur ve aç</strong> deneyin. Samsung hesabı istenirse giriş yapın.',
 'Kurulum başarısızsa kullanıcıyı yanıltan farklı kodlar denemek yerine geliştiricinin güncel manuel Tizen kurulum sayfasını izleyin.'
 ],
 note:'2015 ve daha eski Samsung cihazlarda destek çok sınırlıdır; bu seçim uygun değildir. Cihazınızdaki deneme sonucu garanti edilemez.',
 link:'https://github.com/yorulmazsinan/couchsubs/blob/main/docs/tv-kurulum.md'
 },
 'lg-new':{
 name:'LG webOS 4+',level:'supported',headline:'LG için Developer Mode + Key Server',
 info:'LG webOS TV’de ücretsiz LG geliştirici hesabı gerekir. Telefon uygulaması bağlantıyı kurup TV paketini yükler.',
 steps:[
 '<a href="https://webostv.developer.lge.com/" target="_blank" rel="noopener">LG webOS geliştirici sayfasında</a> <strong>SIGN IN → Create Account</strong> ile ücretsiz hesap oluşturun.',
 'TV’de LG Content Store’dan <strong>Developer Mode</strong> uygulamasını kurup açın.',
 'Geliştirici hesabınızla TV’de giriş yapıp <strong>Dev Mode Status → On</strong> yapın. TV yeniden başlayacaktır.',
 'TV’de Developer Mode uygulamasını tekrar açın, <strong>Key Server → On</strong> yapın. Ekrandaki <strong>6 karakterli Passphrase</strong> kodunu not edin; bu kod TV eşleştirme onayından farklıdır.',
 'Telefonda CouchSubs → <strong>TV uygulamasını bu telefondan kur → LG</strong> seçin; TV’yi bulun ya da IP’sini yazın.',
 'Key Server ekranındaki 6 karakterli parolayı telefona girin; büyük/küçük harfe dikkat edin ve <strong>Kur ve aç</strong> deyin.',
 'TV’de uygulama açıldıktan sonra demo altyazısını gönderin ve bağlantıyı doğrulayın.'
 ],
 note:'LG geliştirici oturumu en fazla 1000 saattir. Süre dolarsa uygulama kaldırılabilir. Developer Mode uygulamasındaki EXTEND ile süreyi uzatın; CouchSubs da bağlıyken süreyi uzatmayı deneyebilir.',
 link:'https://github.com/yorulmazsinan/couchsubs/blob/main/docs/tv-kurulum.md'
 },
 'lg-old':{
 name:'LG webOS 1–3',level:'experimental',headline:'Eski LG: elle kurulum gerekebilir',
 info:'Bazı eski webOS TV’lerde kullanıcıların manuel kurulum yaptığı bildirilmiş, fakat yeni sürümün tek tuş kurulumuna güvenmeyin.',
 steps:[
 'TV’nin webOS sürümünü Ayarlar → TV Hakkında ekranından kontrol edin.',
 'Önce TV mağazasında Developer Mode bulunup bulunmadığını kontrol edin.',
 'Geliştirici hesabı ve Developer Mode kullanılabiliyorsa yukarıdaki LG adımlarını deneyin.',
 'Uygulama kurulamazsa resmi proje rehberindeki <strong>elle kurulum</strong> ve webOS Dev Manager seçeneklerini inceleyin; TV’nizi desteklenmiş kabul etmeyin.'
 ],
 note:'Bu platform eski ve deneysel. TV yazılımını sıfırlamak ya da rastgele kaynaklardan paket yüklemek önerilmez.',
 link:'https://github.com/yorulmazsinan/couchsubs/blob/main/docs/tv-kurulum.md'
 },
 'android':{
 name:'Android TV / Google TV',level:'supported',headline:'Android TV / Google TV için adım adım kurulum',
 info:'Toshiba, TCL, Philips, Sony, Vestel ve onlarca markanın Google Play bulunan modelleri aynı temel yöntemi kullanır.',
 steps:[
 'TV’de <strong>Ayarlar → Cihaz Tercihleri → Hakkında</strong> (Google TV’de Ayarlar → Sistem → Hakkında) bölümüne girin.',
 '<strong>Yapı numarası</strong> üzerine kumandanın OK tuşuyla <strong>7 kez</strong> basın. Geliştirici seçenekleri açılacaktır.',
 '<strong>Geliştirici seçenekleri → USB hata ayıklama</strong> açın. “Ağ hata ayıklama” seçeneği varsa onu da açın.',
 'Telefonda CouchSubs → <strong>TV uygulamasını bu telefondan kur → Android TV</strong> seçin. TV’yi listeden seçin; yoksa yerel IP’sini yazın.',
 '<strong>Kur ve aç</strong> düğmesine basın. TV’de “USB hata ayıklamaya izin verilsin mi?” penceresi çıkarsa <strong>İzin ver</strong> deyin; isterseniz bu cihazdan her zaman izin verebilirsiniz.',
 '<strong>TV onay ekranı görünmüyorsa:</strong> Android 11+ TV’de Geliştirici seçenekleri → Kablosuz hata ayıklama bölümünü açın. TV’nin ekranda gösterdiği IP:port değerini, “Cihazı eşleme koduyla eşle” penceresindeki ikinci IP:port ve 6 haneli kodu CouchSubs’taki eşleştirme alanına girin.',
 'Uygulama yüklendikten sonra CouchSubs TV’de açılır. TV eşleştirme ekranında ayrıca 6 haneli onay kodu çıkarsa bunu telefondaki kodla karşılaştırarak <strong>Onayla</strong> seçin.',
 'PS5 görüntüsü siyah görünürse TV uygulamasında <strong>Görüntü modu: Katman</strong> seçeneğini deneyin (bu seçenek kullanılan TV paketine göre mevcut olmayabilir).'
 ],
 note:'TV mağazasında resmi CouchSubs TV sürümü görünüyorsa kurulum sizi Play Store’a yönlendirebilir. Böyle bir durumda TV’den Yükle’ye basın. Geliştirici ayarlarını sonradan kapatabilirsiniz; güncellemelerde tekrar gerekebilir.',
 link:'https://couchsubs.enmeraapps.com/android-tv-kurulumu'
 }
};
const genericWarn={
 'titan':['Titan OS','Philips Titan OS için doğrulanmış bir CouchSubs TV uygulaması yok.'],
 'saphi':['Philips Saphi','Philips Saphi için CouchSubs TV uygulaması desteklenmiyor.'],
 'vidaa':['VIDAA','VIDAA kullanan Hisense veya başka TV’lerde CouchSubs TV uygulaması yok.'],
 'roku':['Roku OS','Roku TV üzerinde doğrudan CouchSubs TV uygulaması doğrulanmış değil.'],
 'fire':['Fire OS','Amazon Fire TV için resmi CouchSubs TV kurulumu doğrulanmış değil.'],
 'apple':['tvOS','Apple TV kutusu için resmi CouchSubs TV uygulaması listelenmiyor.'],
 'linux':['Üretici Smart TV / Linux','Google Play içermeyen üreticiye özel Linux sistemlerinde TV üzerine kurulum genellikle desteklenmiyor.'],
 'webos-other':['LG dışı webOS','LG dışındaki lisanslı webOS modellerde resmi uyumluluk doğrulanmadı.'],
 'samsung-very-old':['2015 ve öncesi Samsung','Resmi güncel otomatik kurulum desteklenmiyor; eski modeller için deneysel manuel yöntemler olabilir.'],
 'unknown':['İşletim sistemi bilinmiyor','Yalnız marka adına bakarak uyumlu demek mümkün değil. TV’nin Hakkında ekranından işletim sistemini kontrol edin.']
};
function syncUrl(){const x=new URL(location.href);if(b.value)x.searchParams.set('marka',b.value);else x.searchParams.delete('marka');if(o.value)x.searchParams.set('sistem',o.value);else x.searchParams.delete('sistem');x.searchParams.set('telefon',phone);history.replaceState(null,'',x.pathname+x.search+x.hash);}
function renderGuide(){const k=o.value;const br=b.value||'Televizyonunuz';const d=guide[k];const res=$('compat');const name=$('guide-title');const content=$('tv-steps');if(d){
 const warn=d.level==='experimental';res.className='result'+(warn?' warning':'');
 $('compat-symbol').textContent=warn?'!':'✓';$('compat-status').textContent=warn?'DENEYSEL UYUMLULUK':'DESTEKLENEN PLATFORM';
 $('compat-headline').textContent=br+' — '+d.name;
 $('compat-text').textContent=d.info;
 name.textContent=br+' / '+d.headline;
 content.innerHTML=stepList(prep.concat(d.steps))+'<div class="note '+(warn?'warn':'good')+'">'+d.note+'</div><p><a class="ext" href="'+d.link+'" target="_blank" rel="noopener">Geliştiricinin bu platformla ilgili resmi rehberi</a></p>';
 }else{
 const x=genericWarn[k]||genericWarn.unknown;const isUnknown=k==='unknown';
 res.className='result '+(isUnknown?'warning':'danger');
 $('compat-symbol').textContent=isUnknown?'?':'×';
 $('compat-status').textContent=isUnknown?'ÖNCE İŞLETİM SİSTEMİNİ BELİRLEYİN':'DOĞRUDAN TV KURULUMU YOK / DOĞRULANMADI';
 $('compat-headline').textContent=br+' — '+x[0];$('compat-text').textContent=x[1];
 name.textContent=br+' / '+x[0]+' için seçenekler';
 content.innerHTML='<div class="note '+(isUnknown?'warn':'danger')+'">'+x[1]+'</div>'+stepList([
 'TV Ayarları → Hakkında ekranından işletim sistemini ve model kodunu öğrenin.',
 'Ana ekranda <strong>Google Play Store</strong> veya <strong>Google TV</strong> varsa yukarıdan <strong>Android TV / Google TV</strong> seçeneğini seçip desteklenen kurulum adımlarına geçin.',
 'TV platformu desteklenmiyorsa CouchSubs altyazılarını <strong>telefonda</strong> veya <strong>Windows/Mac bilgisayarda</strong> gösterebilirsiniz. Üçüncü taraf paketleri rastgele yüklemeyin.',
 'TV üzerinde zorunlu altyazı isterseniz, aynı TV’ye uygun <em>desteklenen bir Android/Google TV cihazı</em> bağlamak teorik bir seçenektir; HDMI üstüne katman davranışı cihaz ve görüntü moduyla ayrıca doğrulanmalıdır.'
 ])+'<p><a class="ext" href="https://couchsubs.enmeraapps.com/sss" target="_blank" rel="noopener">Resmi destek ve uyumluluk listesi</a></p>';
 }
 $('chosen-tv').textContent=br;syncUrl();
}
function init(){if(q.has('marka')&&brands.some(x=>x[0]===q.get('marka')))b.value=q.get('marka');osOptions();if(q.get('sistem') && Array.from(o.options).some(x=>x.value===q.get('sistem')))o.value=q.get('sistem');$('phone-android').addEventListener('click',()=>setPhone('android'));$('phone-ios').addEventListener('click',()=>setPhone('ios'));b.addEventListener('change',()=>{osOptions();renderGuide();});o.addEventListener('change',renderGuide);setPhone(phone);renderGuide();
 $('copylink').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(location.href);flash('Bağlantı kopyalandı.');}catch(_){window.prompt('Bağlantıyı kopyalayın:',location.href);}});
 $('sharebtn').addEventListener('click',async()=>{if(navigator.share){try{await navigator.share({title:'CouchSubs TV Kurulum Rehberi',url:location.href});}catch(_){}}else $('copylink').click();});
 $('print').addEventListener('click',()=>window.print());
 const tasks=Array.from(document.querySelectorAll('[data-task]'));let stored={};try{stored=JSON.parse(localStorage.getItem('couchsubs-guide-checks')||'{}');}catch(_){}
 tasks.forEach(n=>{n.checked=!!stored[n.dataset.task];n.addEventListener('change',()=>{stored[n.dataset.task]=n.checked;try{localStorage.setItem('couchsubs-guide-checks',JSON.stringify(stored));}catch(_){}updateProgress();});});updateProgress();
 document.querySelectorAll('[data-diag]').forEach(n=>n.addEventListener('click',()=>{document.querySelectorAll('[data-diag]').forEach(y=>y.classList.remove('active'));n.classList.add('active');const messages={
 tv:'Önce telefon, PS5 ve TV’nin aynı ağda olduğundan emin olun. Geliştirici modunu yeniden başlatmayla uygulayın. Android TV için kablosuz hata ayıklama IP:port ve eşleştirme kodunu, LG için Key Server parolasını, Samsung için güncel Host PC IP’yi kontrol edin.',
 text:'Oyunda İngilizce altyazıyı etkinleştirin. CouchSubs → Ayarlar → Altyazı Alanı / Okuma Alanı bölümünde sarı kutuyu orijinal İngilizce diyalog satırlarının üstüne alın. Demo yerine Çeviriyi Başlat kullanın.',
 screen:'TV uygulaması açık mı kontrol edin. TV eşleştirmesi gerekiyorsa iki ekrandaki 6 haneli kodları karşılaştırıp telefonda Onayla deyin. Görüntü siyahsa Android TV’de Katman modunu deneyin; diğer platformlarda HDMI kaynağı ve model sınırlarını kontrol edin.',
 voice:'Türkçe seslendirme açıksa cihazın ses çıkışını kontrol edin. Bu özellik sesli altyazı okumasıdır, bütün karakterlerin özgün sesini tamamen değiştiren kusursuz dublaj değildir. TV uygulamasında oyun sesi yoksa PS5 Ses Biçimi / Linear PCM denenebilir.',
 heat:'Sık ekran taraması, görev/menü çevirisi ve Türkçe seslendirme birlikte telefonu yorabilir. Değişmeyen Altyazı Alanını Daha Sık Oku kapalı kalsın; telefon ısınırsa ekran yazılarını otomatik çevirmeyi kapatın.',
 account:'PS5’te ikinci PSN hesabının bir kez oturum açmış olduğundan emin olun. İlk eşleştirme sırasında ikinci kullanıcı ile Ayarlar → Sistem → Uzaktan Oynatma → Cihazı Eşleştir ekranındaki 8 haneli kodu CouchSubs’a girin. Oynamadan önce ana oyuncu hesabına dönün; oyun sürerken kullanıcı değiştirmeyin.'
 };$('diag-result').innerHTML='<strong>Kontrol etmen gerekenler</strong><p>'+messages[n.dataset.diag]+'</p>'; $('diag-result').classList.remove('hidden');}));
 $('brand-search').addEventListener('input',ev=>{const term=ev.target.value.toLocaleLowerCase('tr');Array.from(b.options).slice(1).forEach(x=>{x.hidden=!x.textContent.toLocaleLowerCase('tr').includes(term);});$('brand-search-hint').textContent=term?'Markayı seçmek için aşağıdaki listeden eşleşen adı seçin.':'Listede 40’tan fazla marka bulunur.';});
}
function updateProgress(){const tasks=Array.from(document.querySelectorAll('[data-task]'));const n=tasks.filter(x=>x.checked).length;$('progbar').style.width=Math.round(100*n/tasks.length)+'%';$('progtxt').textContent=n+' / '+tasks.length+' adım tamamlandı';}
let msgTimer;function flash(m){const x=$('toast');x.textContent=m;x.classList.remove('hidden');clearTimeout(msgTimer);msgTimer=setTimeout(()=>x.classList.add('hidden'),2600);}
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',init):init();
})();
