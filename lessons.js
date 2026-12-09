/* Grammar lessons: t=title, s=short, b=body HTML (Persian with <b lang=nl> Dutch), ex=[prompt, answer(s) separated by ' / '] */
window.LESSONS = [
{t:'الفبا و تلفظ', s:'صداهای مهم هلندی',
b:`<p>هلندی تقریباً همان‌طور که نوشته می‌شود خوانده می‌شود، ولی چند ترکیب حرفی صدای خاصی دارند. روی هر مثال بزنید تا تلفظش را بشنوید.</p>
<table><tr><th>نوشتار</th><th>صدا (تقریبی)</th><th>مثال</th></tr>
<tr><td><b lang=nl>g / ch</b></td><td>مثل «خ» فارسی</td><td><b lang=nl>goed, lachen</b></td></tr>
<tr><td><b lang=nl>ij / ei</b></td><td>بین «اِی» و «اَی»</td><td><b lang=nl>mijn, klein</b></td></tr>
<tr><td><b lang=nl>ui</b></td><td>صدایی بین «اَو» و «اُی»</td><td><b lang=nl>huis, uit</b></td></tr>
<tr><td><b lang=nl>oe</b></td><td>«او» کشیده</td><td><b lang=nl>goed, boek</b></td></tr>
<tr><td><b lang=nl>eu</b></td><td>«اُ» با لب‌های گرد؛ بین «اُ» و «اِ»</td><td><b lang=nl>neus, deur</b></td></tr>
<tr><td><b lang=nl>aa / a</b></td><td>«آ» بلند / «اَ» کوتاه</td><td><b lang=nl>maan, man</b></td></tr>
<tr><td><b lang=nl>ee / e</b></td><td>«اِی» بلند / «اِ» کوتاه</td><td><b lang=nl>been, bed</b></td></tr>
<tr><td><b lang=nl>oo / o</b></td><td>«اُو» بلند / «اُ» کوتاه</td><td><b lang=nl>boom, bot</b></td></tr>
<tr><td><b lang=nl>uu / u</b></td><td>«ای» با لب‌های گرد / «اُ» کوتاه</td><td><b lang=nl>muur, bus</b></td></tr>
<tr><td><b lang=nl>w</b></td><td>«و» نرم (لب پایین آرام به دندان)</td><td><b lang=nl>water</b></td></tr>
<tr><td><b lang=nl>v</b></td><td>بین «و» و «ف»</td><td><b lang=nl>vader</b></td></tr>
<tr><td><b lang=nl>sch</b></td><td>«س» + «خ»</td><td><b lang=nl>school</b></td></tr>
<tr><td><b lang=nl>-tje / -je</b></td><td>«چه» / «یه»</td><td><b lang=nl>kaartje, huisje</b></td></tr></table>
<p class=tip><b>قاعده املایی مهم:</b> صدای بلند در هجای باز با یک حرف نوشته می‌شود: <b lang=nl>maan → manen</b>، <b lang=nl>boom → bomen</b>. صدای کوتاه با دو حرف بی‌صدا حفظ می‌شود: <b lang=nl>bus → bussen</b>.</p>`,
ex:[['جمع boom (درخت) را بنویس','bomen'],['جمع maan (ماه) را بنویس','manen'],['جمع bus را بنویس','bussen'],['«خانه» به هلندی (با ui)','huis'],['«خوب» به هلندی (با oe)','goed'],['«کوچک» به هلندی (با ei)','klein']]},

{t:'حرف تعریف de و het', s:'معرفه، نکره و قواعد het',
b:`<p>هلندی دو حرف تعریف معرفه دارد: <b lang=nl>de</b> و <b lang=nl>het</b>. حدود دو سوم اسم‌ها <b lang=nl>de</b> هستند. نکره همیشه <b lang=nl>een</b> است.</p>
<table><tr><th></th><th>de-woord</th><th>het-woord</th></tr>
<tr><td>معرفه مفرد</td><td><b lang=nl>de man</b></td><td><b lang=nl>het huis</b></td></tr>
<tr><td>نکره</td><td><b lang=nl>een man</b></td><td><b lang=nl>een huis</b></td></tr>
<tr><td>جمع (همیشه de)</td><td><b lang=nl>de mannen</b></td><td><b lang=nl>de huizen</b></td></tr></table>
<h4>همیشه het:</h4><ul>
<li>همه اسم‌های تصغیر (‎-je‎): <b lang=nl>het meisje, het huisje</b></li>
<li>مصدر به عنوان اسم: <b lang=nl>het eten, het leven</b></li>
<li>نام زبان‌ها: <b lang=nl>het Nederlands, het Perzisch</b></li>
<li>اسم‌های دوحرفی با ‎ge-‎ و ‎be-‎ و ‎ver-‎ (اغلب): <b lang=nl>het gebouw, het begin, het verhaal</b></li>
<li>پسوندهای ‎-ment, -um, -isme‎: <b lang=nl>het moment, het museum</b></li></ul>
<h4>همیشه de:</h4><ul>
<li>جمع‌ها: <b lang=nl>de kinderen</b></li>
<li>آدم‌ها (تقریباً همیشه): <b lang=nl>de vrouw, de leraar</b> (استثنا: <b lang=nl>het kind, het meisje</b>)</li>
<li>پسوندهای ‎-heid, -ing, -tie, -teit, -ij‎: <b lang=nl>de vrijheid, de vergadering, de informatie</b></li></ul>
<p class=tip>بهترین روش: هر اسم را همراه حرف تعریفش حفظ کنید. در بخش تمرین «de یا het» همین را تمرین کنید.</p>`,
ex:[['حرف تعریف huisje؟','het'],['حرف تعریف vergadering؟','de'],['حرف تعریف kinderen (جمع)؟','de'],['حرف تعریف Nederlands (زبان)؟','het'],['حرف تعریف informatie؟','de'],['حرف تعریف museum؟','het'],['«یک خانه» را بنویس','een huis'],['«خانه‌ها» را با حرف تعریف بنویس','de huizen']]},

{t:'ضمایر فاعلی', s:'ik, jij, hij, zij ...',
b:`<p>ضمیر فاعلی می‌گوید <b>چه کسی</b> کار را انجام می‌دهد. هر ضمیر شکل خودش از فعل را می‌گیرد (ik <b>ben</b>، jij <b>bent</b>، hij <b>is</b>).</p>
<table><tr><th>کِی؟</th><th>هلندی</th><th>مثال</th></tr>
<tr><td>یک نفر: خودم (من)</td><td><b lang=nl>ik</b></td><td><b lang=nl>Ik ben Sara.</b><br>من سارا هستم.</td></tr>
<tr><td>یک نفر: کسی که با او حرف می‌زنم، خودمانی (تو)</td><td><b lang=nl>jij / je</b></td><td><b lang=nl>Jij bent aardig.</b><br>تو مهربانی.</td></tr>
<tr><td>یک نفر: رسمی و مؤدبانه (شما)</td><td><b lang=nl>u</b></td><td><b lang=nl>Hoe heet u?</b><br>اسم شما چیست؟</td></tr>
<tr><td>یک مرد (او)</td><td><b lang=nl>hij</b></td><td><b lang=nl>Hij werkt veel.</b><br>او زیاد کار می‌کند.</td></tr>
<tr><td>یک زن (او)</td><td><b lang=nl>zij / ze</b></td><td><b lang=nl>Zij is lerares.</b><br>او معلم است.</td></tr>
<tr><td>یک چیز با het (آن)</td><td><b lang=nl>het</b></td><td><b lang=nl>Het is koud.</b><br>سرد است.</td></tr>
<tr><td>چند نفر، با خودم (ما)</td><td><b lang=nl>wij / we</b></td><td><b lang=nl>Wij wonen hier.</b><br>ما اینجا زندگی می‌کنیم.</td></tr>
<tr><td>چند نفر که با آن‌ها حرف می‌زنم (شما)</td><td><b lang=nl>jullie</b></td><td><b lang=nl>Jullie zijn welkom.</b><br>شما خوش آمدید.</td></tr>
<tr><td>چند نفر یا چند چیز (آن‌ها)</td><td><b lang=nl>zij / ze</b></td><td><b lang=nl>Zij komen morgen.</b><br>آن‌ها فردا می‌آیند.</td></tr></table>
<p><b>تأکیدی یا کوتاه؟</b> jij، zij و wij شکل کوتاه هم دارند: je، ze و we. در حرف زدن معمولی بیشتر شکل کوتاه را می‌گویند: <b lang=nl>Waar woon je?</b></p>
<p class=tip><b>zij دو معنی دارد:</b> «او (زن)» و «آن‌ها». از فعل معلوم می‌شود: <b lang=nl>Zij werkt</b> (او کار می‌کند) / <b lang=nl>Zij werken</b> (آن‌ها کار می‌کنند).</p>
<p class=tip>برای اشیاء: اسم‌های <b lang=nl>de</b> با <b lang=nl>hij</b> و اسم‌های <b lang=nl>het</b> با <b lang=nl>het</b> جایگزین می‌شوند: <b lang=nl>De tafel is groot. Hij is nieuw.</b> (میز بزرگ است. آن نو است.)</p>`,
ex:[['«ما» (تأکیدی)','wij'],['«ما» (کوتاه)','we'],['«او» (زن، تأکیدی)','zij'],['«شما» رسمی، یک نفر','u'],['«شما» چند نفر','jullie'],['ضمیر برای de tafel (میز)','hij'],['ضمیر برای het boek (کتاب)','het'],['___ ben moe. (من)','ik']]},

{t:'ضمایر مفعولی', s:'mij, jou, hem, haar ...',
b:`<p>ضمیر مفعولی بعد از فعل یا بعد از حرف اضافه می‌آید: <b lang=nl>Ik zie hem.</b> (او را می‌بینم) / <b lang=nl>Dit is voor jou.</b> (این برای توست)</p>
<table><tr><th>فارسی</th><th>تأکیدی</th><th>بی‌تأکید</th></tr>
<tr><td>مرا / به من</td><td><b lang=nl>mij</b></td><td><b lang=nl>me</b></td></tr>
<tr><td>تو را</td><td><b lang=nl>jou</b></td><td><b lang=nl>je</b></td></tr>
<tr><td>شما را (رسمی)</td><td><b lang=nl>u</b></td><td><b lang=nl>u</b></td></tr>
<tr><td>او را (مرد)</td><td><b lang=nl>hem</b></td><td>('m)</td></tr>
<tr><td>او را (زن)</td><td><b lang=nl>haar</b></td><td><b lang=nl>(d)'r</b></td></tr>
<tr><td>ما را</td><td><b lang=nl>ons</b></td><td><b lang=nl>ons</b></td></tr>
<tr><td>شما را (جمع)</td><td><b lang=nl>jullie</b></td><td>-</td></tr>
<tr><td>آن‌ها را</td><td><b lang=nl>hen / hun</b></td><td><b lang=nl>ze</b></td></tr></table>
<p class=tip>در گفتار برای «آن‌ها را» بیشتر <b lang=nl>ze</b> می‌گویند: <b lang=nl>Ik ken ze.</b></p>`,
ex:[['Ik zie ___. (او را – مرد)','hem'],['Hij helpt ___. (مرا)','mij / me'],['Dit is voor ___. (تو – تأکیدی)','jou'],['Bel ___ morgen. (ما را)','ons'],['Ik ken ___ niet. (او را – زن)','haar'],['Wij bezoeken ___. (شما جمع)','jullie']]},

{t:'ضمایر ملکی', s:'mijn, jouw, zijn, haar ...',
b:`<p>ضمیر ملکی قبل از اسم می‌آید و به de/het بستگی ندارد (به جز <b lang=nl>ons/onze</b>).</p>
<table><tr><th>فارسی</th><th>هلندی</th><th>مثال</th></tr>
<tr><td>ـَم (مال من)</td><td><b lang=nl>mijn</b></td><td><b lang=nl>mijn huis</b></td></tr>
<tr><td>ـَت (مال تو)</td><td><b lang=nl>jouw / je</b></td><td><b lang=nl>jouw boek</b></td></tr>
<tr><td>مال شما (رسمی)</td><td><b lang=nl>uw</b></td><td><b lang=nl>uw naam</b></td></tr>
<tr><td>ـَش (مرد)</td><td><b lang=nl>zijn</b></td><td><b lang=nl>zijn auto</b></td></tr>
<tr><td>ـَش (زن)</td><td><b lang=nl>haar</b></td><td><b lang=nl>haar tas</b></td></tr>
<tr><td>ـِمان</td><td><b lang=nl>ons</b> (het) / <b lang=nl>onze</b> (de، جمع)</td><td><b lang=nl>ons huis, onze auto</b></td></tr>
<tr><td>ـِتان (جمع)</td><td><b lang=nl>jullie</b></td><td><b lang=nl>jullie kinderen</b></td></tr>
<tr><td>ـِشان</td><td><b lang=nl>hun</b></td><td><b lang=nl>hun ouders</b></td></tr></table>
<p class=tip><b lang=nl>ons</b> فقط برای اسم مفرد het است: <b lang=nl>ons kind</b>، ولی <b lang=nl>onze kinderen</b> و <b lang=nl>onze stad</b>.</p>`,
ex:[['«خانه‌مان» (het huis)','ons huis'],['«ماشین‌مان» (de auto)','onze auto'],['«بچه‌هایمان»','onze kinderen'],['«کیفش» (زن، de tas)','haar tas'],['«پدرش» (مرد)','zijn vader'],['«پدر و مادرشان»','hun ouders'],['«اسم شما» رسمی','uw naam'],['«کتابم»','mijn boek']]},

{t:'ضمایر انعکاسی', s:'me, je, zich, ons',
b:`<p>بعضی فعل‌ها همیشه با ضمیر انعکاسی می‌آیند (مثل «خودم را»): <b lang=nl>zich voelen, zich haasten, zich vergissen</b>.</p>
<table><tr><th>فاعل</th><th>انعکاسی</th><th>مثال</th></tr>
<tr><td><b lang=nl>ik</b></td><td><b lang=nl>me</b></td><td><b lang=nl>Ik voel me goed.</b></td></tr>
<tr><td><b lang=nl>jij</b></td><td><b lang=nl>je</b></td><td><b lang=nl>Jij haast je.</b></td></tr>
<tr><td><b lang=nl>u</b></td><td><b lang=nl>zich / u</b></td><td><b lang=nl>U vergist zich.</b></td></tr>
<tr><td><b lang=nl>hij / zij</b></td><td><b lang=nl>zich</b></td><td><b lang=nl>Hij wast zich.</b></td></tr>
<tr><td><b lang=nl>wij</b></td><td><b lang=nl>ons</b></td><td><b lang=nl>Wij vervelen ons.</b></td></tr>
<tr><td><b lang=nl>jullie</b></td><td><b lang=nl>je</b></td><td><b lang=nl>Jullie vergissen je.</b></td></tr>
<tr><td><b lang=nl>zij</b> (جمع)</td><td><b lang=nl>zich</b></td><td><b lang=nl>Ze ontspannen zich.</b></td></tr></table>`,
ex:[['Ik voel ___ niet lekker.','me'],['Wij vervelen ___.','ons'],['Hij haast ___.','zich'],['Jij vergist ___.','je'],['Zij (آن‌ها) ontspannen ___.','zich'],['«حالم خوب است» (zich voelen)','ik voel me goed']]},

{t:'ضمایر اشاره', s:'deze, die, dit, dat',
b:`<table><tr><th></th><th>نزدیک (این)</th><th>دور (آن)</th></tr>
<tr><td>اسم de و جمع</td><td><b lang=nl>deze</b></td><td><b lang=nl>die</b></td></tr>
<tr><td>اسم het مفرد</td><td><b lang=nl>dit</b></td><td><b lang=nl>dat</b></td></tr></table>
<p><b lang=nl>deze man</b> (این مرد) · <b lang=nl>die vrouw</b> (آن زن) · <b lang=nl>dit huis</b> (این خانه) · <b lang=nl>dat boek</b> (آن کتاب) · <b lang=nl>deze huizen</b> (این خانه‌ها)</p>
<p class=tip>وقتی چیزی را معرفی می‌کنید، همیشه <b lang=nl>dit/dat</b> می‌گویید، حتی برای جمع: <b lang=nl>Dit is mijn broer. Dat zijn mijn kinderen.</b></p>`,
ex:[['«این خانه» (het huis)','dit huis'],['«آن میز» (de tafel)','die tafel'],['«این کتاب‌ها»','deze boeken'],['«آن بچه» (het kind)','dat kind'],['«این مرد»','deze man'],['«این برادر من است»','dit is mijn broer']]},

{t:'فعل زمان حال', s:'صرف فعل‌های باقاعده',
b:`<p>ریشه فعل (<b lang=nl>stam</b>) = مصدر منهای ‎-en‎. سپس قواعد املایی را اعمال کنید.</p>
<table><tr><th>شخص</th><th>قاعده</th><th><b lang=nl>werken</b></th><th><b lang=nl>wonen</b></th></tr>
<tr><td><b lang=nl>ik</b></td><td>ریشه</td><td><b lang=nl>werk</b></td><td><b lang=nl>woon</b></td></tr>
<tr><td><b lang=nl>jij / u / hij / zij</b></td><td>ریشه + t</td><td><b lang=nl>werkt</b></td><td><b lang=nl>woont</b></td></tr>
<tr><td><b lang=nl>wij / jullie / zij</b></td><td>مصدر</td><td><b lang=nl>werken</b></td><td><b lang=nl>wonen</b></td></tr></table>
<h4>قواعد املایی ریشه</h4><ul>
<li>صدای بلند دوتایی می‌شود: <b lang=nl>wonen → woon</b>، <b lang=nl>maken → maak</b></li>
<li>دو حرف بی‌صدای یکسان یکی می‌شود: <b lang=nl>zitten → zit</b>، <b lang=nl>bellen → bel</b></li>
<li>‎v → f‎ و ‎z → s‎ در آخر ریشه: <b lang=nl>leven → leef</b>، <b lang=nl>reizen → reis</b></li>
<li>اگر ریشه به t ختم شود، t دوم نمی‌آید: <b lang=nl>hij zit, hij praat</b></li></ul>
<p class=tip><b>نکته مهم:</b> وقتی <b lang=nl>jij/je</b> بعد از فعل بیاید (سؤال یا جابجایی)، ‎-t‎ حذف می‌شود: <b lang=nl>Jij werkt.</b> ← <b lang=nl>Werk jij?</b></p>`,
ex:[['ik ___ (werken)','werk'],['hij ___ (wonen)','woont'],['wij ___ (maken)','maken'],['jij ___ (zitten)','zit'],['zij (او) ___ (leven)','leeft'],['ik ___ (reizen)','reis'],['___ jij Nederlands? (spreken)','spreek'],['jullie ___ (lezen)','lezen'],['u ___ (bellen)','belt'],['hij ___ (praten)','praat']]},

{t:'zijn و hebben', s:'دو فعل بی‌قاعده اصلی',
b:`<table><tr><th>شخص</th><th><b lang=nl>zijn</b> (بودن)</th><th><b lang=nl>hebben</b> (داشتن)</th></tr>
<tr><td><b lang=nl>ik</b></td><td><b lang=nl>ben</b></td><td><b lang=nl>heb</b></td></tr>
<tr><td><b lang=nl>jij</b></td><td><b lang=nl>bent</b> (bén jij?)</td><td><b lang=nl>hebt</b> (heb jij?)</td></tr>
<tr><td><b lang=nl>u</b></td><td><b lang=nl>bent</b></td><td><b lang=nl>hebt / heeft</b></td></tr>
<tr><td><b lang=nl>hij / zij / het</b></td><td><b lang=nl>is</b></td><td><b lang=nl>heeft</b></td></tr>
<tr><td><b lang=nl>wij / jullie / zij</b></td><td><b lang=nl>zijn</b></td><td><b lang=nl>hebben</b></td></tr></table>
<p>گذشته: <b lang=nl>was / waren</b> و <b lang=nl>had / hadden</b>.</p>
<p class=tip>در هلندی برای حس‌ها از <b lang=nl>hebben</b> استفاده می‌شود: <b lang=nl>Ik heb honger</b> (گرسنه‌ام)، <b lang=nl>Ik heb het koud</b> (سردم است).</p>`,
ex:[['ik ___ moe (zijn)','ben'],['hij ___ een auto (hebben)','heeft'],['wij ___ thuis (zijn)','zijn'],['___ jij tijd? (hebben)','heb'],['zij (او) ___ ziek (zijn)','is'],['«گرسنه‌ام»','ik heb honger'],['«سردم است»','ik heb het koud'],['gisteren ___ ik moe (zijn، گذشته)','was']]},

{t:'ترتیب کلمات', s:'فعل در جایگاه دوم',
b:`<p>مهم‌ترین قانون: در جمله خبری، <b>فعل صرف‌شده همیشه در جایگاه دوم</b> است (برخلاف فارسی که فعل آخر می‌آید).</p>
<table><tr><th>جایگاه ۱</th><th>جایگاه ۲ (فعل)</th><th>بقیه</th></tr>
<tr><td><b lang=nl>Ik</b></td><td><b lang=nl>werk</b></td><td><b lang=nl>vandaag thuis.</b></td></tr>
<tr><td><b lang=nl>Vandaag</b></td><td><b lang=nl>werk</b></td><td><b lang=nl>ik thuis.</b></td></tr>
<tr><td><b lang=nl>Thuis</b></td><td><b lang=nl>werk</b></td><td><b lang=nl>ik vandaag.</b></td></tr></table>
<p>اگر چیزی غیر از فاعل اول بیاید، فاعل <b>بعد از فعل</b> می‌رود (جابجایی / inversie).</p>
<p>ترتیب معمول بقیه جمله: <b>زمان – حالت – مکان</b> (Tijd – Manier – Plaats): <b lang=nl>Ik ga morgen met de trein naar Utrecht.</b></p>
<p class=tip>فعل دوم (مصدر یا صفت مفعولی) به <b>آخر جمله</b> می‌رود: <b lang=nl>Ik wil morgen naar Utrecht gaan.</b></p>`,
ex:[['جمله را با «Morgen» شروع کن: Ik ga morgen naar school.','morgen ga ik naar school'],['جمله را با «Vandaag» شروع کن: Ik werk vandaag thuis.','vandaag werk ik thuis'],['مرتب کن: naar / ik / ga / Amsterdam','ik ga naar amsterdam'],['مرتب کن: om acht uur / ik / sta / op','ik sta om acht uur op'],['«فردا با قطار به لیدن می‌روم» (morgen اول جمله)','morgen ga ik met de trein naar leiden']]},

{t:'جمله سؤالی', s:'سؤال بله/نه و کلمات پرسشی',
b:`<p><b>سؤال بله/خیر:</b> فعل اول می‌آید: <b lang=nl>Woon jij hier?</b> (اینجا زندگی می‌کنی؟)</p>
<p><b>سؤال با کلمه پرسشی:</b> کلمه پرسشی + فعل + فاعل: <b lang=nl>Waar woon je?</b></p>
<table><tr><th>هلندی</th><th>فارسی</th></tr>
<tr><td><b lang=nl>wie</b></td><td>چه کسی</td></tr><tr><td><b lang=nl>wat</b></td><td>چه</td></tr>
<tr><td><b lang=nl>waar</b></td><td>کجا</td></tr><tr><td><b lang=nl>wanneer</b></td><td>کی</td></tr>
<tr><td><b lang=nl>waarom</b></td><td>چرا</td></tr><tr><td><b lang=nl>hoe</b></td><td>چطور</td></tr>
<tr><td><b lang=nl>hoeveel</b></td><td>چند / چقدر</td></tr><tr><td><b lang=nl>welke / welk</b></td><td>کدام</td></tr></table>
<p class=tip>یادتان باشد: <b lang=nl>jij werkt</b> ولی <b lang=nl>werk jij?</b> (بدون t)</p>`,
ex:[['«کجا زندگی می‌کنی؟»','waar woon je? / waar woon jij?'],['«اسمت چیه؟»','hoe heet je? / hoe heet jij?'],['«قهوه می‌نوشی؟» (drinken)','drink je koffie? / drink jij koffie?'],['«چرا گریه می‌کنی؟» (huilen)','waarom huil je? / waarom huil jij?'],['«چند سالته؟»','hoe oud ben je? / hoe oud ben jij?'],['«کی می‌آیی؟» (komen)','wanneer kom je? / wanneer kom jij?']]},

{t:'منفی کردن: niet و geen', s:'کِی niet و کِی geen',
b:`<p><b lang=nl>geen</b> = منفی برای اسم نکره (یعنی جایی که <b lang=nl>een</b> یا اسم بدون حرف تعریف بود):</p>
<p><b lang=nl>Ik heb een auto → Ik heb geen auto.</b><br><b lang=nl>Ik drink koffie → Ik drink geen koffie.</b></p>
<p><b lang=nl>niet</b> = منفی برای بقیه (فعل، صفت، اسم معرفه، قید):</p>
<p><b lang=nl>Ik werk niet.</b> · <b lang=nl>Het is niet duur.</b> · <b lang=nl>Ik zie de man niet.</b></p>
<h4>جای niet</h4><ul>
<li>معمولاً آخر جمله: <b lang=nl>Ik begrijp het niet.</b></li>
<li>قبل از صفت: <b lang=nl>niet groot</b></li>
<li>قبل از حرف اضافه: <b lang=nl>Ik ga niet naar school.</b></li>
<li>قبل از فعل دوم آخر جمله: <b lang=nl>Ik kan niet komen.</b></li></ul>`,
ex:[['منفی کن: Ik heb een fiets.','ik heb geen fiets'],['منفی کن: Ik werk vandaag.','ik werk vandaag niet'],['منفی کن: Het is duur.','het is niet duur'],['منفی کن: Ik drink koffie.','ik drink geen koffie'],['منفی کن: Ik ga naar school.','ik ga niet naar school'],['منفی کن: Ik begrijp het.','ik begrijp het niet'],['منفی کن: Hij heeft kinderen.','hij heeft geen kinderen'],['منفی کن: Ik kan komen.','ik kan niet komen']]},

{t:'جمع اسم‌ها', s:'‎-en‎ و ‎-s‎',
b:`<p><b>‎-en‎:</b> بیشتر اسم‌ها، مخصوصاً تک‌هجایی‌ها: <b lang=nl>boek → boeken</b>، <b lang=nl>stoel → stoelen</b></p>
<p>قواعد املایی هم اعمال می‌شود: <b lang=nl>boom → bomen</b>، <b lang=nl>bus → bussen</b>، <b lang=nl>brief → brieven</b>، <b lang=nl>huis → huizen</b></p>
<p><b>‎-s‎:</b> اسم‌هایی که به ‎-el, -em, -en, -er, -je‎ ختم می‌شوند: <b lang=nl>tafel → tafels</b>، <b lang=nl>vader → vaders</b>، <b lang=nl>meisje → meisjes</b></p>
<p><b>‎'s‎:</b> اسم‌هایی که به مصوت بلند ‎a, i, o, u, y‎ ختم می‌شوند: <b lang=nl>auto → auto's</b>، <b lang=nl>foto → foto's</b></p>
<p><b>بی‌قاعده:</b> <b lang=nl>kind → kinderen</b>، <b lang=nl>ei → eieren</b>، <b lang=nl>stad → steden</b>، <b lang=nl>schip → schepen</b></p>`,
ex:[['جمع boek','boeken'],['جمع tafel','tafels'],['جمع auto','auto\'s'],['جمع huis','huizen'],['جمع kind','kinderen'],['جمع brief','brieven'],['جمع meisje','meisjes'],['جمع stad','steden']]},

{t:'صفت‌ها', s:'کِی صفت ‎-e‎ می‌گیرد',
b:`<p>صفت <b>قبل از اسم</b> معمولاً ‎-e‎ می‌گیرد: <b lang=nl>de grote man</b>، <b lang=nl>het grote huis</b>، <b lang=nl>grote huizen</b>.</p>
<p><b>استثنا:</b> اسم مفرد het با <b lang=nl>een</b> (یا بدون حرف تعریف / geen): صفت ‎-e‎ نمی‌گیرد: <b lang=nl>een groot huis</b>.</p>
<table><tr><th></th><th>de-woord</th><th>het-woord</th></tr>
<tr><td>با de/het</td><td><b lang=nl>de mooie stad</b></td><td><b lang=nl>het mooie huis</b></td></tr>
<tr><td>با een</td><td><b lang=nl>een mooie stad</b></td><td><b lang=nl>een mooi huis</b></td></tr>
<tr><td>جمع</td><td colspan=2><b lang=nl>mooie steden / mooie huizen</b></td></tr></table>
<p>صفت <b>بعد از فعل</b> هیچ‌وقت ‎-e‎ نمی‌گیرد: <b lang=nl>Het huis is groot.</b></p>
<p class=tip>قواعد املایی: <b lang=nl>groot → grote</b>، <b lang=nl>dik → dikke</b>، <b lang=nl>lief → lieve</b>، <b lang=nl>grijs → grijze</b></p>`,
ex:[['«یک خانه بزرگ» (het huis)','een groot huis'],['«خانه بزرگ» (معرفه)','het grote huis'],['«یک مرد قدبلند» (lang)','een lange man'],['«ماشین قرمز» (de auto, rood)','de rode auto'],['«یک بچه کوچک» (het kind, klein)','een klein kind'],['«کتاب‌های جدید» (nieuw)','nieuwe boeken'],['«خانه بزرگ است»','het huis is groot'],['«یک زن مهربان» (lief)','een lieve vrouw']]},

{t:'مقایسه صفت‌ها', s:'groter, grootst',
b:`<p><b>برتر (تر):</b> صفت + ‎-er‎ + <b lang=nl>dan</b>: <b lang=nl>Hij is groter dan ik.</b></p>
<p>اگر صفت به r ختم شود: ‎-der‎: <b lang=nl>duur → duurder</b>، <b lang=nl>ver → verder</b></p>
<p><b>عالی (ترین):</b> صفت + ‎-st‎: <b lang=nl>het grootst / de grootste</b></p>
<table><tr><th>صفت</th><th>برتر</th><th>عالی</th></tr>
<tr><td><b lang=nl>groot</b></td><td><b lang=nl>groter</b></td><td><b lang=nl>grootst</b></td></tr>
<tr><td><b lang=nl>klein</b></td><td><b lang=nl>kleiner</b></td><td><b lang=nl>kleinst</b></td></tr>
<tr><td><b lang=nl>goed</b></td><td><b lang=nl>beter</b></td><td><b lang=nl>best</b></td></tr>
<tr><td><b lang=nl>veel</b></td><td><b lang=nl>meer</b></td><td><b lang=nl>meest</b></td></tr>
<tr><td><b lang=nl>weinig</b></td><td><b lang=nl>minder</b></td><td><b lang=nl>minst</b></td></tr>
<tr><td><b lang=nl>graag</b></td><td><b lang=nl>liever</b></td><td><b lang=nl>liefst</b></td></tr></table>
<p>«به اندازه»: <b lang=nl>even ... als</b>: <b lang=nl>Ik ben even oud als jij.</b></p>`,
ex:[['برتر groot','groter'],['برتر duur','duurder'],['برتر goed','beter'],['عالی goed','best'],['«او از من بزرگ‌تر است»','hij is groter dan ik / hij is ouder dan ik'],['برتر graag','liever'],['«من هم‌سن تو هستم» (even oud als)','ik ben even oud als jij']]},

{t:'افعال کمکی (modale werkwoorden)', s:'kunnen, willen, moeten, mogen',
b:`<p>فعل کمکی صرف می‌شود و در جایگاه دوم است؛ فعل اصلی به صورت <b>مصدر در آخر جمله</b> می‌آید.</p>
<p><b lang=nl>Ik kan goed zwemmen.</b> · <b lang=nl>Wij moeten morgen werken.</b></p>
<table><tr><th></th><th><b lang=nl>kunnen</b></th><th><b lang=nl>willen</b></th><th><b lang=nl>moeten</b></th><th><b lang=nl>mogen</b></th></tr>
<tr><td><b lang=nl>ik</b></td><td>kan</td><td>wil</td><td>moet</td><td>mag</td></tr>
<tr><td><b lang=nl>jij</b></td><td>kunt / kan</td><td>wilt / wil</td><td>moet</td><td>mag</td></tr>
<tr><td><b lang=nl>hij</b></td><td>kan</td><td>wil</td><td>moet</td><td>mag</td></tr>
<tr><td><b lang=nl>wij</b></td><td>kunnen</td><td>willen</td><td>moeten</td><td>mogen</td></tr></table>
<p class=tip>برای مؤدبانه خواستن: <b lang=nl>Ik wil graag ...</b> یا <b lang=nl>Ik zou graag ... willen</b>.</p>`,
ex:[['«می‌توانم شنا کنم»','ik kan zwemmen'],['«باید کار کنم»','ik moet werken'],['«می‌خواهم هلندی یاد بگیرم»','ik wil nederlands leren'],['«اجازه هست بنشینم؟» (mogen, zitten)','mag ik zitten?'],['«ما باید فردا کار کنیم» (wij)','wij moeten morgen werken / we moeten morgen werken'],['hij ___ goed koken (kunnen)','kan']]},

{t:'افعال جداشدنی', s:'opstaan → ik sta op',
b:`<p>بعضی فعل‌ها یک پیشوند دارند که در زمان حال و گذشته ساده <b>جدا می‌شود و به آخر جمله می‌رود</b>.</p>
<p><b lang=nl>opstaan</b> → <b lang=nl>Ik sta om zeven uur op.</b><br><b lang=nl>meenemen</b> → <b lang=nl>Ik neem een paraplu mee.</b></p>
<p>پیشوندهای جداشدنی رایج: <b lang=nl>op, aan, uit, mee, af, in, terug, weg, voor, na, toe</b></p>
<p>در ماضی نقلی، ‎ge-‎ بین پیشوند و فعل می‌آید: <b lang=nl>opgestaan, meegenomen</b></p>
<p>با فعل کمکی، فعل جدا نمی‌شود: <b lang=nl>Ik moet vroeg opstaan.</b></p>
<p class=tip>پیشوندهای <b lang=nl>be-, ver-, ge-, her-, ont-</b> هرگز جدا نمی‌شوند: <b lang=nl>Ik vertel, ik begrijp</b>.</p>`,
ex:[['ik ___ om zeven uur ___ (opstaan)','ik sta om zeven uur op'],['hij ___ zijn vriend ___ (opbellen)','hij belt zijn vriend op'],['wij ___ een paraplu ___ (meenemen)','wij nemen een paraplu mee'],['ماضی نقلی: ik ___ (opstaan)','ben opgestaan'],['«باید زود بیدار شوم»','ik moet vroeg opstaan'],['de trein ___ om tien uur ___ (aankomen)','de trein komt om tien uur aan']]},

{t:'گذشته ساده (imperfectum)', s:'‎-te / -de‎ و افعال بی‌قاعده',
b:`<p>برای فعل‌های باقاعده: ریشه + ‎-te(n)‎ یا ‎-de(n)‎.</p>
<p>اگر آخرین حرف ریشه یکی از حروف کلمه <b lang=nl>'t kofschip</b> باشد (t, k, f, s, ch, p) ← ‎-te‎، وگرنه ← ‎-de‎.</p>
<table><tr><th>مصدر</th><th>ریشه</th><th>مفرد</th><th>جمع</th></tr>
<tr><td><b lang=nl>werken</b></td><td>werk (k)</td><td><b lang=nl>werkte</b></td><td><b lang=nl>werkten</b></td></tr>
<tr><td><b lang=nl>fietsen</b></td><td>fiets (s)</td><td><b lang=nl>fietste</b></td><td><b lang=nl>fietsten</b></td></tr>
<tr><td><b lang=nl>wonen</b></td><td>woon (n)</td><td><b lang=nl>woonde</b></td><td><b lang=nl>woonden</b></td></tr>
<tr><td><b lang=nl>leven</b></td><td>leef ← v</td><td><b lang=nl>leefde</b></td><td><b lang=nl>leefden</b></td></tr></table>
<p class=tip>دقت: <b lang=nl>leven</b> ریشه‌اش leef است ولی چون مصدر با v است ← ‎-de‎. <b lang=nl>reizen → reisde</b>.</p>
<p>بسیاری از فعل‌های پرکاربرد بی‌قاعده‌اند: <b lang=nl>gaan → ging</b>، <b lang=nl>zien → zag</b>، <b lang=nl>eten → at</b>، <b lang=nl>komen → kwam</b>. فهرست کامل در بخش «واژه‌ها ← فعل‌ها».</p>`,
ex:[['ik ___ (werken، گذشته)','werkte'],['wij ___ (wonen، گذشته)','woonden'],['hij ___ (fietsen، گذشته)','fietste'],['zij (آن‌ها) ___ (gaan، گذشته)','gingen'],['ik ___ (zien، گذشته)','zag'],['hij ___ (komen، گذشته)','kwam'],['ik ___ (leven، گذشته)','leefde'],['wij ___ (eten، گذشته)','aten']]},

{t:'ماضی نقلی (perfectum)', s:'hebben/zijn + ge...d/t',
b:`<p>رایج‌ترین زمان گذشته در گفتار. ساختار: <b lang=nl>hebben</b> یا <b lang=nl>zijn</b> (صرف‌شده) + صفت مفعولی <b>در آخر جمله</b>.</p>
<p><b lang=nl>Ik heb gisteren gewerkt.</b> · <b lang=nl>Hij is naar huis gegaan.</b></p>
<p><b>ساخت صفت مفعولی باقاعده:</b> ‎ge-‎ + ریشه + ‎-t‎ (حروف 't kofschip) یا ‎-d‎: <b lang=nl>werken → gewerkt</b>، <b lang=nl>wonen → gewoond</b></p>
<p>فعل‌هایی با پیشوند ‎be-, ver-, her-, ont-‎ نمی‌گیرند ‎ge-‎: <b lang=nl>betaald, vertaald</b></p>
<h4>کِی zijn؟</h4><ul>
<li>تغییر حالت: <b lang=nl>worden, sterven, groeien, beginnen</b></li>
<li>حرکت به یک مقصد: <b lang=nl>Ik ben naar Amsterdam gefietst.</b> (ولی <b lang=nl>Ik heb gefietst.</b>)</li>
<li>همیشه: <b lang=nl>zijn, blijven, gaan, komen, gebeuren</b></li></ul>
<p class=tip>بیشتر فعل‌ها با <b lang=nl>hebben</b> می‌آیند. در فهرست فعل‌ها کمکی هر فعل مشخص شده است.</p>`,
ex:[['ik ___ (werken، ماضی نقلی)','heb gewerkt'],['hij ___ (gaan، ماضی نقلی)','is gegaan'],['wij ___ (eten، ماضی نقلی)','hebben gegeten'],['zij (او) ___ (blijven، ماضی نقلی)','is gebleven'],['ik ___ (betalen، ماضی نقلی)','heb betaald'],['«دیروز فیلم دیدم» (kijken)','ik heb gisteren een film gekeken / gisteren heb ik een film gekeken'],['jij ___ (komen، ماضی نقلی)','bent gekomen'],['wij ___ (wonen، ماضی نقلی)','hebben gewoond']]},

{t:'آینده', s:'gaan + مصدر، zullen',
b:`<p><b>روش رایج در گفتار:</b> <b lang=nl>gaan</b> + مصدر در آخر: <b lang=nl>Ik ga morgen koken.</b> (فردا آشپزی می‌کنم)</p>
<p><b>رسمی‌تر یا قول دادن:</b> <b lang=nl>zullen</b> + مصدر: <b lang=nl>Ik zal je helpen.</b> (کمکت خواهم کرد)</p>
<p><b>خیلی رایج:</b> زمان حال + کلمه زمانی: <b lang=nl>Morgen werk ik thuis.</b></p>
<table><tr><th></th><th><b lang=nl>gaan</b></th><th><b lang=nl>zullen</b></th></tr>
<tr><td><b lang=nl>ik</b></td><td>ga</td><td>zal</td></tr><tr><td><b lang=nl>jij</b></td><td>gaat</td><td>zult / zal</td></tr>
<tr><td><b lang=nl>hij</b></td><td>gaat</td><td>zal</td></tr><tr><td><b lang=nl>wij</b></td><td>gaan</td><td>zullen</td></tr></table>
<p class=tip><b lang=nl>Zullen we ...?</b> برای پیشنهاد: <b lang=nl>Zullen we koffie drinken?</b> (قهوه بخوریم؟)</p>`,
ex:[['«فردا آشپزی می‌کنم» (gaan)','ik ga morgen koken / morgen ga ik koken'],['«کمکت می‌کنم» (zullen)','ik zal je helpen'],['«قهوه بخوریم؟»','zullen we koffie drinken?'],['wij ___ verhuizen (gaan)','gaan'],['hij ___ het doen (zullen)','zal']]},

{t:'جمله پیرو', s:'omdat, dat, als → فعل در آخر',
b:`<p>بعد از حروف ربط پیرو، <b>همه فعل‌ها به آخر جمله</b> می‌روند (درست مثل فارسی!).</p>
<p><b lang=nl>Ik blijf thuis, omdat ik ziek ben.</b> (در خانه می‌مانم چون مریضم)</p>
<p><b lang=nl>Ik denk dat hij morgen komt.</b> · <b lang=nl>Als het regent, neem ik de bus.</b></p>
<p>حروف ربط پیرو: <b lang=nl>omdat, dat, als, of, wanneer, toen, terwijl, voordat, nadat, hoewel, zodat</b></p>
<p>حروف ربط همپایه (ترتیب عادی، فعل دوم): <b lang=nl>en, maar, of, want, dus</b>:<br><b lang=nl>Ik blijf thuis, want ik ben ziek.</b></p>
<p class=tip>اگر جمله با جمله پیرو شروع شود، جمله اصلی با فعل شروع می‌شود: <b lang=nl>Als ik tijd heb, kom ik.</b></p>`,
ex:[['کامل کن: Ik blijf thuis, omdat ik ziek ___ (zijn)','ben'],['«فکر می‌کنم او فردا می‌آید»','ik denk dat hij morgen komt'],['«چون خسته‌ام» (omdat)','omdat ik moe ben'],['«اگر وقت داشته باشم، می‌آیم»','als ik tijd heb, kom ik'],['با want: Ik blijf thuis, want ik ___ ziek','ben'],['«می‌دانم که تو هلندی یاد می‌گیری» (weten, leren)','ik weet dat jij nederlands leert / ik weet dat je nederlands leert']]},

{t:'تصغیر (-je)', s:'huisje, kopje — همیشه het',
b:`<p>با افزودن ‎-je‎ اسم کوچک یا خودمانی می‌شود. همه تصغیرها <b lang=nl>het</b> هستند و جمعشان ‎-s‎ است.</p>
<table><tr><th>پسوند</th><th>کِی</th><th>مثال</th></tr>
<tr><td>‎-je‎</td><td>بیشتر اسم‌ها</td><td><b lang=nl>het huisje, het boekje</b></td></tr>
<tr><td>‎-tje‎</td><td>بعد از مصوت بلند یا ‎-el, -en, -er‎</td><td><b lang=nl>het cafeetje, het tafeltje</b></td></tr>
<tr><td>‎-pje‎</td><td>بعد از ‎-m‎ (با مصوت بلند)</td><td><b lang=nl>het boompje</b></td></tr>
<tr><td>‎-etje‎</td><td>بعد از مصوت کوتاه + ‎l, m, n, r, ng‎</td><td><b lang=nl>het balletje, het ringetje</b></td></tr></table>
<p class=tip>هلندی‌ها خیلی از تصغیر استفاده می‌کنند، نه فقط برای کوچکی: <b lang=nl>een biertje, een kopje koffie, even een momentje</b></p>`,
ex:[['تصغیر huis','huisje'],['حرف تعریف تصغیرها؟','het'],['تصغیر tafel','tafeltje'],['تصغیر boom','boompje'],['جمع huisje','huisjes'],['تصغیر kop','kopje']]},

{t:'اعداد و ساعت', s:'eenentwintig و half vier',
b:`<p>اعداد ۲۱ تا ۹۹ وارونه گفته می‌شوند (مثل فارسی قدیم «یک و بیست»): <b lang=nl>eenentwintig</b> (۲۱) = een + en + twintig. <b lang=nl>vijfendertig</b> (۳۵).</p>
<p><b>ساعت:</b> <b lang=nl>half</b> یعنی «نیم ساعت <u>قبل از</u>» ساعت بعدی!</p>
<table><tr><th>ساعت</th><th>هلندی</th></tr>
<tr><td>۳:۰۰</td><td><b lang=nl>drie uur</b></td></tr>
<tr><td>۳:۱۵</td><td><b lang=nl>kwart over drie</b></td></tr>
<tr><td>۳:۳۰</td><td><b lang=nl>half vier</b> (نه half drie!)</td></tr>
<tr><td>۳:۴۵</td><td><b lang=nl>kwart voor vier</b></td></tr>
<tr><td>۳:۱۰</td><td><b lang=nl>tien over drie</b></td></tr>
<tr><td>۳:۲۰</td><td><b lang=nl>tien voor half vier</b></td></tr>
<tr><td>۳:۳۵</td><td><b lang=nl>vijf over half vier</b></td></tr></table>`,
ex:[['۲۱ را بنویس','eenentwintig'],['۴۵ را بنویس','vijfenveertig'],['ساعت ۴:۳۰','half vijf'],['ساعت ۷:۱۵','kwart over zeven'],['ساعت ۸:۴۵','kwart voor negen'],['ساعت ۲:۲۰','tien voor half drie'],['۹۹ را بنویس','negenennegentig'],['ساعت ۱۰:۰۰','tien uur']]}
];

/* Pronoun fill-in exercises: [sentence with ___, Persian hint, answers] */
window.PRON_EX = [
['___ woon in Utrecht.','من','ik'],['Waar woon ___?','تو','je / jij'],['___ is mijn broer.','او (مرد)','hij'],['___ is lerares.','او (زن)','zij / ze'],['___ gaan naar huis.','ما','wij / we'],['Komen ___ ook?','شما (جمع)','jullie'],['___ spreken Nederlands.','آن‌ها','zij / ze'],['Kunt ___ me helpen?','شما (رسمی)','u'],
['Ik zie ___ morgen.','او را (مرد)','hem'],['Hij belt ___ elke dag.','مرا','me / mij'],['Ik help ___ graag.','تو را','je / jou'],['Wij kennen ___ goed.','او را (زن)','haar'],['Zij bezoekt ___ vaak.','ما را','ons'],['Ik heb ___ gisteren gezien.','آن‌ها را','ze / hen'],['Dit cadeau is voor ___.','تو (تأکیدی)','jou'],['Kom je met ___ mee?','من (تأکیدی)','mij'],
['Dit is ___ huis.','مال من','mijn'],['Is dat ___ fiets?','مال تو','jouw / je'],['___ vader is arts.','ـَش (مرد)','zijn'],['___ moeder heet Maryam.','ـَش (زن)','haar'],['Dat is ___ kind.','ـِمان (het kind)','ons'],['Dit is ___ stad.','ـِمان (de stad)','onze'],['Waar zijn ___ kinderen?','ـِتان (جمع)','jullie'],['___ ouders wonen in Iran.','ـِشان','hun'],['Wat is ___ naam?','شما (رسمی)','uw'],['___ kinderen gaan naar school.','ـِمان (جمع)','onze'],
['Ik voel ___ goed.','انعکاسی (ik)','me'],['Hij vergist ___.','انعکاسی (hij)','zich'],['Wij haasten ___.','انعکاسی (wij)','ons'],['Jij verveelt ___.','انعکاسی (jij)','je'],['Ze ontspannen ___.','انعکاسی (آن‌ها)','zich'],
['___ huis is groot.','این (het huis)','dit'],['___ man is aardig.','آن (de man)','die'],['___ boeken zijn nieuw.','این (جمع)','deze'],['___ kind speelt.','آن (het kind)','dat'],['___ tafel is oud.','این (de tafel)','deze'],
['De tafel is mooi. ___ is nieuw.','ضمیر برای de tafel','hij'],['Het boek is dik. ___ is interessant.','ضمیر برای het boek','het'],['De kinderen spelen. ___ zijn blij.','ضمیر برای جمع','ze / zij'],['Ik heb een nieuwe telefoon. Ik heb ___ gisteren gekocht.','آن را (de telefoon)','hem']
];

window.PRONOUNS = [
{h:'ضمایر فاعلی (چه کسی کار را انجام می‌دهد)', d:'مفرد = یک نفر، جمع = چند نفر. «اول شخص» = خودم، «دوم شخص» = کسی که با او حرف می‌زنم، «سوم شخص» = کسی که درباره‌اش حرف می‌زنم.', r:[
 ['من (یک نفر، خودم)','ik','','Ik ben Sara.','من سارا هستم.'],
 ['تو (یک نفر، خودمانی)','jij','je','Jij bent mijn vriend.','تو دوست من هستی.'],
 ['شما (یک نفر، رسمی و مؤدبانه)','u','','Bent u meneer De Vries?','شما آقای دِ فریس هستید؟'],
 ['او (یک مرد)','hij','','Hij werkt in Utrecht.','او در اوترخت کار می‌کند.'],
 ['او (یک زن)','zij','ze','Zij is lerares.','او معلم است.'],
 ['آن (یک چیز het)','het','','Het boek is nieuw. Het is leuk.','کتاب نو است. جالب است.'],
 ['ما (چند نفر، با خودم)','wij','we','Wij wonen in Leiden.','ما در لیدن زندگی می‌کنیم.'],
 ['شما (چند نفر)','jullie','','Jullie spreken goed Nederlands.','شما خوب هلندی صحبت می‌کنید.'],
 ['آن‌ها (چند نفر یا چند چیز)','zij','ze','Zij komen morgen.','آن‌ها فردا می‌آیند.']]},
{h:'ضمایر مفعولی (کار روی چه کسی انجام می‌شود)', d:'بعد از فعل یا بعد از حرف اضافه (voor, met, aan …) می‌آیند.', r:[
 ['مرا / به من','mij','me','Hij helpt mij.','او به من کمک می‌کند.'],
 ['تو را / به تو','jou','je','Ik zie jou morgen.','فردا تو را می‌بینم.'],
 ['شما را (رسمی)','u','','Ik bel u morgen.','فردا به شما زنگ می‌زنم.'],
 ['او را (مرد)','hem','','Ik ken hem.','او را می‌شناسم.'],
 ['او را (زن)','haar','','Ik bel haar.','به او زنگ می‌زنم.'],
 ['ما را / به ما','ons','','Zij bezoekt ons.','او به دیدن ما می‌آید.'],
 ['شما را (چند نفر)','jullie','','Ik help jullie.','به شما کمک می‌کنم.'],
 ['آن‌ها را','hen / hun','ze','Ik zie ze niet.','آن‌ها را نمی‌بینم.']]},
{h:'ضمایر ملکی (مال چه کسی است)', d:'قبل از اسم می‌آیند: mijn huis = خانه‌ام.', r:[
 ['ـَم (مال من)','mijn',"m'n",'Dit is mijn huis.','این خانه‌ام است.'],
 ['ـَت (مال تو)','jouw','je','Is dit jouw tas?','این کیف توست؟'],
 ['مال شما (رسمی)','uw','','Wat is uw naam?','اسم شما چیست؟'],
 ['ـَش (مال یک مرد)','zijn',"z'n",'Zijn vader is arts.','پدرش دکتر است.'],
 ['ـَش (مال یک زن)','haar',"d'r",'Haar auto is rood.','ماشینش قرمز است.'],
 ['ـِمان (مال ما)','ons / onze','','Ons huis · onze stad','خانه‌مان (het) · شهرمان (de)'],
 ['ـِتان (مال شما، چند نفر)','jullie','je','Waar is jullie auto?','ماشینتان کجاست؟'],
 ['ـِشان (مال آن‌ها)','hun','','Hun kinderen spelen.','بچه‌هایشان بازی می‌کنند.']]},
{h:'ضمایر انعکاسی (خودم، خودت…)', d:'با فعل‌هایی مثل zich voelen (احساس کردن)، zich haasten (عجله کردن).', r:[
 ['ik → خودم','me','','Ik voel me goed.','حالم خوب است.'],
 ['jij → خودت','je','','Jij haast je.','تو عجله می‌کنی.'],
 ['u → خودتان','zich / u','','U vergist zich.','شما اشتباه می‌کنید.'],
 ['hij / zij → خودش','zich','','Hij wast zich.','او خودش را می‌شوید.'],
 ['wij → خودمان','ons','','Wij vervelen ons.','حوصله‌مان سر رفته.'],
 ['jullie → خودتان','je','','Jullie vergissen je.','شما اشتباه می‌کنید.'],
 ['zij (جمع) → خودشان','zich','','Ze ontspannen zich.','آن‌ها استراحت می‌کنند.']]},
{h:'ضمایر اشاره (این، آن)', d:'deze/die برای اسم‌های de و جمع؛ dit/dat برای اسم‌های het.', r:[
 ['این (de یا جمع)','deze','','Deze tas is nieuw.','این کیف نو است.'],
 ['آن (de یا جمع)','die','','Die man is aardig.','آن مرد مهربان است.'],
 ['این (het)','dit','','Dit huis is groot.','این خانه بزرگ است.'],
 ['آن (het)','dat','','Dat boek is leuk.','آن کتاب جالب است.']]},
{h:'ضمایر ملکی مستقل (مال من، مال تو…)', d:'به جای اسم می‌آیند: Die tas is de mijne = آن کیف مال من است.', r:[
 ['مال من','de/het mijne','','Die tas is de mijne.','آن کیف مال من است.'],
 ['مال تو','de/het jouwe','','Is dit de jouwe?','این مال توست؟'],
 ['مال او (مرد)','de/het zijne','','',''],
 ['مال او (زن)','de/het hare','','',''],
 ['مال ما','de/het onze','','Het huis is het onze.','خانه مال ماست.'],
 ['مال آن‌ها','de/het hunne','','','']]}
];

/* Example sentences shown with each lesson (before its exercises) and as a reminder inside drills */
window.LEX = [
[['Goedemorgen!','صبح بخیر!'],['Het huis is groot.','خانه بزرگ است.'],['Ik drink thee.','من چای می‌نوشم.'],['Mijn deur is blauw.','در من آبی است.'],['De muur is wit.','دیوار سفید است.'],['Ik zie een boom.','من یک درخت می‌بینم.']],
[['de man → een man','مرد ← یک مرد'],['het huis → een huis','خانه ← یک خانه'],['de mannen, de huizen','مردها، خانه‌ها (جمع همیشه de)'],['het meisje','دختر (تصغیر ‎-je‎ همیشه het)'],['het Nederlands','زبان هلندی (زبان‌ها het)'],['de vergadering','جلسه (‎-ing‎ همیشه de)']],
[['Ik ben Sara.','من سارا هستم.'],['Jij bent mijn vriend.','تو دوست من هستی.'],['Hij werkt veel.','او (مرد) زیاد کار می‌کند.'],['Zij is lerares.','او (زن) معلم است.'],['Wij wonen in Utrecht.','ما در اوترخت زندگی می‌کنیم.'],['De tafel is groot. Hij is nieuw.','میز بزرگ است. آن نو است. (de ← hij)'],['Het boek is dik. Het is leuk.','کتاب قطور است. جالب است. (het ← het)']],
[['Ik zie hem.','او (مرد) را می‌بینم.'],['Hij helpt mij.','او به من کمک می‌کند.'],['Dit is voor jou.','این برای توست.'],['Ik bel haar morgen.','فردا به او (زن) زنگ می‌زنم.'],['Bel ons!','به ما زنگ بزن!'],['Ik ken ze niet.','آن‌ها را نمی‌شناسم.']],
[['Dit is mijn huis.','این خانه من است.'],['Is dat jouw fiets?','آن دوچرخه توست؟'],['Zijn vader is arts.','پدرش (مال او، مرد) دکتر است.'],['Haar moeder heet Mina.','اسم مادرش (مال او، زن) میناست.'],['Ons kind is vijf.','بچه‌مان پنج سالش است. (het → ons)'],['Onze stad is mooi.','شهرمان زیباست. (de → onze)'],['Hun ouders wonen in Iran.','پدر و مادرشان در ایران‌اند.']],
[['Ik voel me goed.','حالم خوب است.'],['Jij haast je.','تو عجله می‌کنی.'],['Hij wast zich.','او خودش را می‌شوید.'],['Wij vervelen ons.','حوصله‌مان سر رفته.'],['Ze ontspannen zich.','آن‌ها استراحت می‌کنند.']],
[['Deze man is aardig.','این مرد مهربان است. (de)'],['Die vrouw is mijn tante.','آن زن خاله من است. (de)'],['Dit huis is oud.','این خانه قدیمی است. (het)'],['Dat boek is leuk.','آن کتاب جالب است. (het)'],['Deze boeken zijn nieuw.','این کتاب‌ها نو هستند. (جمع)'],['Dit is mijn broer.','این برادر من است.']],
[['Ik werk in Amsterdam.','من در آمستردام کار می‌کنم.'],['Jij werkt thuis.','تو در خانه کار می‌کنی.'],['Hij woont hier.','او اینجا زندگی می‌کند.'],['Wij maken eten.','ما غذا درست می‌کنیم.'],['Werk jij vandaag?','امروز کار می‌کنی؟ (jij بعد از فعل → بدون t)'],['Zij zit op de bank.','او روی مبل نشسته. (zit + t = zit)']],
[['Ik ben moe.','خسته‌ام.'],['Jij bent aardig.','تو مهربانی.'],['Hij is thuis.','او خانه است.'],['Wij zijn klaar.','ما آماده‌ایم.'],['Ik heb een auto.','من یک ماشین دارم.'],['Zij heeft twee kinderen.','او دو بچه دارد.'],['Ik heb honger.','گرسنه‌ام.']],
[['Ik werk vandaag thuis.','امروز در خانه کار می‌کنم.'],['Vandaag werk ik thuis.','امروز در خانه کار می‌کنم. (فعل باز هم دوم)'],['Morgen ga ik naar school.','فردا به مدرسه می‌روم.'],['Ik wil morgen koken.','می‌خواهم فردا آشپزی کنم. (فعل دوم آخر)'],['In het weekend slaap ik lang.','آخر هفته زیاد می‌خوابم.']],
[['Woon jij hier?','اینجا زندگی می‌کنی؟'],['Waar woon je?','کجا زندگی می‌کنی؟'],['Wat drink je?','چی می‌نوشی؟'],['Wanneer kom je?','کی می‌آیی؟'],['Hoeveel kost het?','چقدر است؟'],['Waarom huil je?','چرا گریه می‌کنی؟']],
[['Ik heb geen auto.','ماشین ندارم. (een → geen)'],['Ik drink geen koffie.','قهوه نمی‌نوشم.'],['Ik werk niet.','کار نمی‌کنم.'],['Het is niet duur.','گران نیست.'],['Ik begrijp het niet.','نمی‌فهمم.'],['Ik ga niet naar school.','به مدرسه نمی‌روم.']],
[['een boek → twee boeken','یک کتاب ← دو کتاب'],['een tafel → twee tafels','یک میز ← دو میز'],["een auto → twee auto's",'یک ماشین ← دو ماشین'],['een huis → twee huizen','یک خانه ← دو خانه'],['een boom → twee bomen','یک درخت ← دو درخت'],['een kind → twee kinderen','یک بچه ← دو بچه']],
[['de grote man','مرد بزرگ'],['het grote huis','خانه بزرگ'],['een groot huis','یک خانه بزرگ (het + een → بدون e)'],['een grote auto','یک ماشین بزرگ'],['Het huis is groot.','خانه بزرگ است. (بعد از فعل → بدون e)'],['mooie bloemen','گل‌های زیبا']],
[['Hij is groter dan ik.','او از من بزرگ‌تر است.'],['De trein is sneller dan de bus.','قطار از اتوبوس سریع‌تر است.'],['Dit is duurder.','این گران‌تر است.'],['Koffie is lekkerder dan thee.','قهوه از چای خوشمزه‌تر است.'],['Zij is de oudste.','او بزرگ‌ترین است.'],['Ik ben even oud als jij.','من هم‌سن تو هستم.']],
[['Ik kan zwemmen.','شنا بلدم.'],['Ik wil koffie drinken.','می‌خواهم قهوه بنوشم.'],['Ik moet werken.','باید کار کنم.'],['Mag ik hier zitten?','اجازه هست اینجا بنشینم؟'],['Wij kunnen morgen komen.','ما فردا می‌توانیم بیاییم.']],
[['Ik sta om zeven uur op.','ساعت هفت بیدار می‌شوم. (opstaan)'],['Ik neem een paraplu mee.','یک چتر با خودم می‌برم. (meenemen)'],['De trein komt om tien uur aan.','قطار ساعت ده می‌رسد. (aankomen)'],['Ik bel je morgen op.','فردا به تو زنگ می‌زنم. (opbellen)'],['Ik moet vroeg opstaan.','باید زود بیدار شوم. (با فعل کمکی جدا نمی‌شود)']],
[['Ik werkte gisteren.','دیروز کار کردم.'],['Wij woonden in Teheran.','ما در تهران زندگی می‌کردیم.'],['Hij fietste naar huis.','او با دوچرخه به خانه رفت.'],['Ik ging naar de markt.','به بازار رفتم. (gaan بی‌قاعده)'],['Zij zag een film.','او یک فیلم دید. (zien بی‌قاعده)']],
[['Ik heb gewerkt.','کار کرده‌ام / کار کردم.'],['Ik heb koffie gedronken.','قهوه نوشیدم.'],['Hij is naar huis gegaan.','او به خانه رفت. (gaan با zijn)'],['Wij hebben gegeten.','ما غذا خوردیم.'],['Ik ben thuis gebleven.','در خانه ماندم. (blijven با zijn)'],['Ik heb betaald.','پرداخت کردم. (be- بدون ge)']],
[['Ik ga morgen koken.','فردا آشپزی می‌کنم.'],['Wij gaan verhuizen.','ما اسباب‌کشی می‌کنیم.'],['Ik zal je helpen.','کمکت خواهم کرد.'],['Zullen we koffie drinken?','قهوه بخوریم؟'],['Morgen werk ik thuis.','فردا در خانه کار می‌کنم.']],
[['Ik blijf thuis, omdat ik ziek ben.','در خانه می‌مانم، چون مریضم.'],['Ik denk dat hij komt.','فکر می‌کنم او می‌آید.'],['Als het regent, neem ik de bus.','اگر باران ببارد، اتوبوس می‌گیرم.'],['Ik blijf thuis, want ik ben ziek.','در خانه می‌مانم، چون مریضم. (want → ترتیب عادی)'],['Ik weet niet of hij thuis is.','نمی‌دانم او خانه است یا نه.']],
[['het huis → het huisje','خانه ← خانه کوچک'],['de kop → het kopje','فنجان ← فنجان کوچک'],['de tafel → het tafeltje','میز ← میز کوچک'],['de boom → het boompje','درخت ← درخت کوچک'],['Een kopje koffie, alstublieft.','یک فنجان قهوه، لطفاً.']],
[['eenentwintig','بیست و یک (۲۱)'],['vijfendertig','سی و پنج (۳۵)'],['Het is drie uur.','ساعت سه است.'],['Het is half vier.','ساعت سه و نیم است. (نیم ساعت مانده به چهار)'],['Het is kwart over twee.','ساعت دو و ربع است.'],['Het is kwart voor acht.','یک ربع به هشت است.']]
];
window.PRON_SAMPLES_UNUSED = [
[['Ik woon in Leiden.','من در لیدن زندگی می‌کنم.'],['Jij bent mijn vriend.','تو دوست من هستی.'],['Zij werkt hier.','او (زن) اینجا کار می‌کند.'],['Wij leren Nederlands.','ما هلندی یاد می‌گیریم.']],
[['Ik zie hem.','او را (مرد) می‌بینم.'],['Help mij!','به من کمک کن!'],['Ik bel haar.','به او (زن) زنگ می‌زنم.'],['Dit is voor jullie.','این برای شماست.']],
[['Dit is mijn tas.','این کیف من است.'],['Waar is jouw jas?','کتت کجاست؟'],['Zijn auto is rood.','ماشینش (مرد) قرمز است.'],['Onze kinderen spelen.','بچه‌هایمان بازی می‌کنند.']],
[['Ik voel me goed.','حالم خوب است.'],['Hij wast zich.','او خودش را می‌شوید.'],['Wij haasten ons.','ما عجله می‌کنیم.']],
[['Deze tas is nieuw.','این کیف نو است.'],['Dit huis is groot.','این خانه بزرگ است.'],['Die man is aardig.','آن مرد مهربان است.'],['Dat boek is leuk.','آن کتاب جالب است.']],
[['Die tas is de mijne.','آن کیف مال من است.'],['Het huis is het onze.','خانه مال ماست.']]
];
