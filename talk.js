/* A0–A1 dialogues for the speaking section.
   q = what the app says, qf = Persian meaning, a = accepted answers (* = any words), m = model answer, mf = its meaning */
window.TALKS = [
{t:'آشنایی', d:[
 {q:'Hallo! Hoe heet je?',qf:'سلام! اسمت چیه؟',a:['ik heet *','mijn naam is *','ik ben *'],m:'Ik heet Sara.',mf:'اسم من سارا است.'},
 {q:'Waar kom je vandaan?',qf:'اهل کجایی؟',a:['ik kom uit *'],m:'Ik kom uit Iran.',mf:'من اهل ایران هستم.'},
 {q:'Waar woon je?',qf:'کجا زندگی می‌کنی؟',a:['ik woon in *'],m:'Ik woon in Utrecht.',mf:'من در اوترخت زندگی می‌کنم.'},
 {q:'Hoe oud ben je?',qf:'چند سالته؟',a:['ik ben * jaar','ik ben *'],m:'Ik ben dertig jaar.',mf:'من سی سالمه.'},
 {q:'Leuk je te ontmoeten!',qf:'از آشنایی‌ات خوشحالم!',a:['leuk je te ontmoeten','ook leuk *','insgelijks','aangenaam'],m:'Ook leuk je te ontmoeten.',mf:'من هم از آشنایی‌ات خوشحالم.'}]},
{t:'احوالپرسی', d:[
 {q:'Goedemorgen!',qf:'صبح بخیر!',a:['goedemorgen','goedemorgen *','hallo','hoi'],m:'Goedemorgen!',mf:'صبح بخیر!'},
 {q:'Hoe gaat het?',qf:'حالت چطوره؟',a:['goed *','het gaat goed *','prima *','goed','het gaat *'],m:'Goed, dank je. En met jou?',mf:'خوبم، ممنون. تو چطوری؟'},
 {q:'Met mij gaat het ook goed.',qf:'من هم خوبم.',a:['fijn *','mooi *','gelukkig *','oké','fijn'],m:'Fijn!',mf:'عالی!'},
 {q:'Tot ziens!',qf:'به امید دیدار!',a:['tot ziens','dag *','doei','dag','tot morgen','tot straks'],m:'Tot ziens!',mf:'به امید دیدار!'}]},
{t:'در کافه', d:[
 {q:'Goedemiddag, wat wilt u drinken?',qf:'روز بخیر، چه می‌خواهید بنوشید؟',a:['* koffie *','* thee *','* water *','* sap *','* melk *','koffie *','thee *'],m:'Een koffie, alstublieft.',mf:'یک قهوه، لطفاً.'},
 {q:'Met melk en suiker?',qf:'با شیر و شکر؟',a:['ja *','nee *','met melk *','zonder suiker *','alleen melk *'],m:'Met melk, zonder suiker.',mf:'با شیر، بدون شکر.'},
 {q:'Wilt u ook iets eten?',qf:'چیزی هم می‌خورید؟',a:['ja *','nee *','een * alstublieft'],m:'Nee, dank u.',mf:'نه، ممنون.'},
 {q:'Dat is drie euro.',qf:'سه یورو می‌شود.',a:['* pinnen *','alstublieft *','hier *','kan ik pinnen','alstublieft'],m:'Kan ik pinnen?',mf:'می‌توانم با کارت پرداخت کنم؟'},
 {q:'Ja, natuurlijk.',qf:'بله، البته.',a:['dank u *','dank je *','bedankt *','dank u wel','bedankt'],m:'Dank u wel!',mf:'خیلی ممنون!'}]},
{t:'در سوپرمارکت', d:[
 {q:'Kan ik u helpen?',qf:'می‌توانم کمکتان کنم؟',a:['ja * zoek *','waar is *','ik zoek *','nee * kijk *'],m:'Ja, ik zoek de melk.',mf:'بله، دنبال شیر هستم.'},
 {q:'De melk is daar, links.',qf:'شیر آنجاست، سمت چپ.',a:['dank u *','dank je *','bedankt *','oké *','dank u wel'],m:'Dank u wel.',mf:'خیلی ممنون.'},
 {q:'Wilt u een tas?',qf:'کیسه می‌خواهید؟',a:['ja *','nee *'],m:'Nee, dank u.',mf:'نه، ممنون.'},
 {q:'Wilt u de bon?',qf:'رسید را می‌خواهید؟',a:['ja *','nee *'],m:'Ja, graag.',mf:'بله، لطفاً.'}]},
{t:'پرسیدن راه', d:[
 {q:'Kan ik u helpen?',qf:'می‌توانم کمکتان کنم؟',a:['waar is *','ik zoek *','* station *'],m:'Waar is het station?',mf:'ایستگاه قطار کجاست؟'},
 {q:'Ga rechtdoor en dan links.',qf:'مستقیم برو و بعد سمت چپ.',a:['is het ver','is het ver *','* ver *','oké *','dank u *'],m:'Is het ver?',mf:'دور است؟'},
 {q:'Nee, het is vijf minuten lopen.',qf:'نه، پنج دقیقه پیاده است.',a:['dank u *','dank je *','bedankt *','dank u wel','fijn *'],m:'Dank u wel!',mf:'خیلی ممنون!'}]},
{t:'خانواده', d:[
 {q:'Heb je broers of zussen?',qf:'خواهر یا برادر داری؟',a:['ja * broer *','ja * zus *','nee *','ik heb *'],m:'Ja, ik heb een broer.',mf:'بله، یک برادر دارم.'},
 {q:'Heb je kinderen?',qf:'بچه داری؟',a:['ja *','nee *','ik heb *'],m:'Nee, ik heb geen kinderen.',mf:'نه، بچه ندارم.'},
 {q:'Waar wonen je ouders?',qf:'پدر و مادرت کجا زندگی می‌کنند؟',a:['* wonen in *','in *','mijn ouders *'],m:'Mijn ouders wonen in Iran.',mf:'پدر و مادرم در ایران زندگی می‌کنند.'},
 {q:'Mis je je familie?',qf:'دلت برای خانواده‌ات تنگ شده؟',a:['ja *','nee *'],m:'Ja, ik mis mijn familie.',mf:'بله، دلم برایشان تنگ شده.'}]},
{t:'کار', d:[
 {q:'Wat voor werk doe je?',qf:'چه کاری انجام می‌دهی؟',a:['ik ben *','ik werk *'],m:'Ik ben fotograaf.',mf:'من عکاسم.'},
 {q:'Waar werk je?',qf:'کجا کار می‌کنی؟',a:['ik werk *','in *','thuis','bij *'],m:'Ik werk thuis.',mf:'من در خانه کار می‌کنم.'},
 {q:'Vind je je werk leuk?',qf:'کارت را دوست داری؟',a:['ja *','nee *'],m:'Ja, ik vind mijn werk heel leuk.',mf:'بله، کارم را خیلی دوست دارم.'},
 {q:'Hoeveel dagen werk je?',qf:'چند روز کار می‌کنی؟',a:['* dagen *','ik werk *'],m:'Ik werk vijf dagen.',mf:'من پنج روز کار می‌کنم.'}]},
{t:'برنامه روزانه', d:[
 {q:'Hoe laat sta je op?',qf:'ساعت چند بیدار می‌شوی؟',a:['ik sta om * op','om * uur','* uur *','om *'],m:'Ik sta om zeven uur op.',mf:'ساعت هفت بیدار می‌شوم.'},
 {q:'Wat eet je als ontbijt?',qf:'صبحانه چی می‌خوری؟',a:['ik eet *','brood *','* brood *','yoghurt *'],m:'Ik eet brood met kaas.',mf:'نان و پنیر می‌خورم.'},
 {q:'Hoe ga je naar je werk?',qf:'چطور سر کار می‌روی؟',a:['met de *','ik ga met *','ik fiets','ik loop *','lopend'],m:'Ik ga met de fiets.',mf:'با دوچرخه می‌روم.'},
 {q:'Wat doe je in de avond?',qf:'عصرها چه کار می‌کنی؟',a:['ik *'],m:'Ik kook en ik kijk televisie.',mf:'آشپزی می‌کنم و تلویزیون می‌بینم.'}]},
{t:'نزد پزشک', d:[
 {q:'Goedemorgen, wat is het probleem?',qf:'صبح بخیر، مشکل چیست؟',a:['ik heb *','ik ben *','mijn * doet pijn'],m:'Ik heb hoofdpijn.',mf:'سردرد دارم.'},
 {q:'Sinds wanneer?',qf:'از کی؟',a:['sinds *','* dagen','gisteren','vandaag'],m:'Sinds twee dagen.',mf:'از دو روز پیش.'},
 {q:'Heeft u koorts?',qf:'تب دارید؟',a:['ja *','nee *'],m:'Nee, ik heb geen koorts.',mf:'نه، تب ندارم.'},
 {q:'Neem rust en drink veel water.',qf:'استراحت کنید و آب زیاد بنوشید.',a:['oké *','dank u *','bedankt *','dank u wel','goed *'],m:'Oké, dank u wel.',mf:'باشه، خیلی ممنون.'}]},
{t:'قرار گذاشتن', d:[
 {q:'Heb je morgen tijd?',qf:'فردا وقت داری؟',a:['ja *','nee *'],m:'Ja, morgen heb ik tijd.',mf:'بله، فردا وقت دارم.'},
 {q:'Zullen we koffie drinken?',qf:'قهوه بخوریم؟',a:['ja *','leuk *','goed idee *','nee *','graag *'],m:'Ja, leuk!',mf:'بله، عالیه!'},
 {q:'Hoe laat?',qf:'ساعت چند؟',a:['om * uur','om *','* uur'],m:'Om drie uur.',mf:'ساعت سه.'},
 {q:'Waar spreken we af?',qf:'کجا قرار بگذاریم؟',a:['bij *','in *','op *'],m:'Bij het station.',mf:'کنار ایستگاه قطار.'},
 {q:'Tot morgen!',qf:'تا فردا!',a:['tot morgen *','tot morgen','dag *','doei'],m:'Tot morgen!',mf:'تا فردا!'}]},
{t:'خرید لباس', d:[
 {q:'Kan ik u helpen?',qf:'می‌توانم کمکتان کنم؟',a:['ik zoek *','ja *','nee * kijk *'],m:'Ik zoek een jas.',mf:'دنبال یک کاپشن هستم.'},
 {q:'Welke maat heeft u?',qf:'چه سایزی دارید؟',a:['maat *','medium','small','large','* maat *'],m:'Maat medium.',mf:'سایز مدیوم.'},
 {q:'Wilt u hem passen?',qf:'می‌خواهید امتحانش کنید؟',a:['ja *','nee *'],m:'Ja, graag.',mf:'بله، لطفاً.'},
 {q:'Past hij goed?',qf:'اندازه است؟',a:['ja *','nee *','hij past *','te groot','te klein'],m:'Ja, hij past goed.',mf:'بله، اندازه است.'},
 {q:'Hij kost vijftig euro.',qf:'پنجاه یورو است.',a:['ik neem hem *','ik neem *','dat is duur *','te duur *','oké *'],m:'Ik neem hem.',mf:'آن را می‌خرم.'}]},
{t:'آخر هفته', d:[
 {q:'Wat heb je in het weekend gedaan?',qf:'آخر هفته چه کار کردی؟',a:['ik heb *','ik ben *'],m:'Ik heb een film gekeken.',mf:'یک فیلم دیدم.'},
 {q:'Was het leuk?',qf:'خوش گذشت؟',a:['ja *','nee *','het was *'],m:'Ja, het was heel leuk.',mf:'بله، خیلی خوش گذشت.'},
 {q:'Wat ga je volgend weekend doen?',qf:'آخر هفته بعد چه کار می‌کنی؟',a:['ik ga *','ik wil *','weet ik niet *','ik weet het niet'],m:'Ik ga naar Amsterdam.',mf:'به آمستردام می‌روم.'}]}
];
