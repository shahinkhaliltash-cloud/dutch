/* Approximate Dutch pronunciation written in Persian letters.
   It is a reading aid only: listening is always the real reference. */
(function(){
const FIX={ik:'ایک',het:'هِت',de:'دِه',een:'اِن',is:'ایس',en:'اِن',je:'یِه',we:'وِه',ze:'زِه',me:'مِه',u:'او',niet:'نیت',ja:'یا',nee:'نِی',
 zijn:'زِین',mijn:'مِین',van:'وَن',naar:'نار',dank:'دَنک',goed:'خوت',graag:'خراخ',ook:'اوک',euro:'اُرو','café':'کافه','oké':'اوکی',
 wij:'وِی',zij:'زِی',jij:'یِی',hij:'هِی',dag:'داخ',dat:'دَت',dit:'دیت',wat:'وَت',met:'مِت',in:'این',op:'اُپ',om:'اُم',te:'تِه',
 er:'اِر',hoe:'هو',wie:'وی',waar:'وار',zo:'زو',nu:'نو',al:'اَل',of:'اُف',maar:'مار',want:'وَنت',dus:'دوس',heb:'هِپ',hebt:'هِپت',heeft:'هِیفت',
 bent:'بِنت',ben:'بِن',was:'وَس',hallo:'هالو',hoi:'هُی',doei:'دویی',sorry:'سُری',pardon:'پاردُن',oké:'اوکی',taxi:'تاکسی',
 tram:'تْرِم',bus:'بوس',computer:'کُمپیوتِر',camera:'کامِرا',baby:'بِیبی',pizza:'پیتزا',chocolade:'شُکولادِه',yoghurt:'یُخورت',
 museum:'موزِیوم',restaurant:'رِستورانت',station:'ستاشُن',informatie:'اینفُرماسی',politie:'پولیسی',vakantie:'واکانسی',
 tv:'تِیوِی',televisie:'تِلِویزی',ov:'اووِی',wc:'وِیسِی',supermarkt:'سوپِرمارکت',bibliotheek:'بیبلیُتِیک',radio:'رادیو',video:'ویدیو',foto:'فُوتو',auto:'آوتو',pyjama:'پیجاما'};
const PRE=['be','ge','ver','her','ont'];
const V='aeiouyéëïöüè';
const isV=c=>c&&V.includes(c);
const INIT={'َ':'اَ','ا':'آ','ِ':'اِ','ِی':'اِی','ی':'ای','ُ':'اُ','ُو':'او','و':'او','ُی':'اُی','َو':'آو','ه':'اِ'};
function word(w){
 const lw=w.toLowerCase();if(FIX[lw])return FIX[lw];
 if(/^\d+$/.test(lw))return w;
 let s=lw.replace(/[^a-zéëïöüè']/g,'');if(!s)return w;
 const out=[];let i=0,firstV=true;
 const pre=PRE.find(p=>s.startsWith(p)&&s.length>p.length+2&&!isV(s[p.length]));
 const push=(fa,vowel)=>{if(vowel&&!out.length)fa=INIT[fa]||('ا'+fa);out.push(fa);if(vowel)firstV=false};
 while(i<s.length){
  const r=s.slice(i),c=s[i],end=i;
  const nextAfter=n=>s[i+n];
  // multi-letter vowels
  const vm=[['aai','ای',true],['ooi','ُی'],['oei','وی'],['eeuw','ِیو'],['ieuw','یو'],['ij','ِی'],['ei','ِی'],['ui','ُی'],['ou','َو'],['au','َو'],
    ['oe','و'],['eu','ُ'],['ie','ی'],['aa','ا'],['ee','ِی'],['oo','ُو'],['uu','و']].find(([g])=>r.startsWith(g));
  if(vm){let fa=vm[1];if(vm[0]==='aai')fa='ای';if(vm[0]==='aai'&&!out.length)fa='آی';push(fa,true);i+=vm[0].length;continue}
  if(isV(c)){
   const b=s[i+1],b2=s[i+2];
   const open=(b&&!isV(b)&&b2&&isV(b2)&&!(b==='c'&&b2==='h'))||!b;
   const inPre=pre&&i<pre.length;
   let fa;
   if(c==='a'||c==='è')fa=open?'ا':'َ';
   else if(c==='e'||c==='ë'||c==='é'){
     if(!b)fa=out.length?'ه':'اِ';
     else if(c==='é')fa='ِی';
     else if(open&&firstV&&!inPre)fa='ِی';
     else fa='ِ';
   }
   else if(c==='i'||c==='ï')fa=open?'ی':'ِ';
   else if(c==='o'||c==='ö')fa=open?'ُو':'ُ';
   else if(c==='u'||c==='ü')fa=open?'و':'ُ';
   else fa='ی';
   if(fa==='ه'){out.push('ه');i++;continue}
   push(fa,true);i++;continue;
  }
  // consonants
  const last=i===s.length-1;
  const cm=[['sch',s.length===i+3?'س':'سخ'],['tje','چِه'],['ch','خ'],['ng','نگ'],['nk','نک'],['tj','چ'],['sj','ش'],['th','ت'],['ph','ف'],['qu','کو']].find(([g])=>r.startsWith(g));
  if(cm){out.push(cm[1]);i+=cm[0].length;if(cm[0]==='tje')firstV=false;continue}
  if(c===s[i+1]&&!isV(c)){i++;continue}
  const M={b:last?'پ':'ب',c:/[eiy]/.test(s[i+1]||'')?'س':'ک',d:last||(s[i+1]==='t'&&i+2===s.length)?'ت':'د',f:'ف',g:'خ',h:'ه',j:'ی',k:'ک',l:'ل',m:'م',n:'ن',p:'پ',q:'ک',r:'ر',s:'س',t:'ت',v:'و',w:'و',x:'کس',z:'ز',"'":''};
  let fa=M[c];if(fa===undefined)fa='';
  if(c==='j'&&!out.length){out.push('ی');i++;continue}
  out.push(fa);i++;
 }
 let res=out.join('');
 if(/lijk$/.test(s))res=res.replace(/لِیک$/,'لِک');
 if(/^[^\u064E\u064F\u0650اآیو]/.test(res)&&false)res=res;
 return res;
}
function plain(x){return x.replace(/اُ/g,'او').replace(/اَ/g,'ا').replace(/اِی/g,'ای').replace(/اِ/g,'ا').replace(/ُو/g,'و').replace(/ُی/g,'وی').replace(/ُ/g,'و').replace(/َو/g,'او').replace(/َ/g,'ا').replace(/ِی/g,'ی').replace(/ِ/g,'').replace(/\u0652/g,'')}
window.pron=function(text){return plain(text.split(/(\s+)/).map(t=>/\s/.test(t)?t:word(t.replace(/[.,!?;:()"“”]/g,''))).join('').replace(/\s+/g,' ').trim())};
})();
