(() => {
const labels={
'Work':'പദ്ധതികൾ','About':'പരിചയം','Skills':'കഴിവുകൾ','Contact':'ബന്ധപ്പെടുക','Let’s talk':'സംസാരിക്കാം',
'Full-stack developer':'ഫുൾ സ്റ്റാക്ക് ഡെവലപ്പർ',
'I build web apps for everyday life, from catching a bus to finding your next favorite song.':'ബസ് സമയം കണ്ടെത്താനും സംഗീതം കേൾക്കാനും സഹായിക്കുന്ന വെബ് ആപ്പുകൾ ഞാൻ നിർമ്മിക്കുന്നു.',
'Hey, that’s me!':'ഇത് ഞാനാണ്!',
'✳ Ask Avinash':'✳ എന്നോട് ചോദിക്കൂ','5-minute tour ↗':'അഞ്ച് മിനിറ്റ് പര്യടനം ↗','My desk ↗':'എന്റെ മേശ ↗','More +':'കൂടുതൽ +',
'Selected work':'തിരഞ്ഞെടുത്ത പദ്ധതികൾ','All repositories ↓':'എല്ലാ റിപ്പോസിറ്ററികളും ↓',
'All':'എല്ലാം','Frontend':'ഫ്രണ്ട്എൻഡ്','Backend':'ബാക്ക്എൻഡ്','Personal':'വ്യക്തിഗതം',
'Source code ↗':'കോഡ് ↗','Live site ↗':'വെബ്സൈറ്റ് ↗','Playground ↗':'പരീക്ഷിക്കാം ↗','Case study ↗':'വിശദാംശങ്ങൾ ↗','Timeline ↗':'ഘട്ടങ്ങൾ ↗',
'Show illustration':'ചിത്രം കാണുക','Show screenshot':'സ്ക്രീൻഷോട്ട് കാണുക','All public repositories':'എല്ലാ പൊതു റിപ്പോസിറ്ററികളും',
'GitHub activity ↗':'GitHub പ്രവർത്തനങ്ങൾ ↗','Recent public activity':'സമീപകാല പ്രവർത്തനങ്ങൾ',
'Behind':'കോഡിന്','the code':'പിന്നിൽ','From campus projects to a bus guide for my hometown, I build around places I know.':'കോളേജ് പ്രോജക്ടുകളും നാട്ടിലെ ബസ് സമയപ്പട്ടികയും പോലുള്ള ആപ്പുകളാണ് ഞാൻ നിർമ്മിക്കുന്നത്.',
'Explore my corner of Kerala ↗':'എന്റെ നാട് കാണാം ↗','Drag to swing · Tap to flip':'ആട്ടാൻ വലിക്കുക · മറിക്കാൻ തൊടുക',
'About me':'എന്നെക്കുറിച്ച്','EDUCATION   /   CLASS OF 2026':'വിദ്യാഭ്യാസം · 2026 ബാച്ച്',
'B.Sc. Computer Science':'ബി.എസ്‌സി. കമ്പ്യൂട്ടർ സയൻസ്','IHRD College of Applied Science, Chelakkara':'ഐ.എച്ച്.ആർ.ഡി. കോളേജ് ഓഫ് അപ്ലൈഡ് സയൻസ്, ചേലക്കര','University of Calicut':'കാലിക്കറ്റ് സർവകലാശാല',
'I’m Avinash Suresh Babu, a full-stack developer from Panjal in Thrissur, Kerala.':'ഞാൻ അവിനാശ് സുരേഷ് ബാബു. തൃശ്ശൂർ ജില്ലയിലെ പാഞ്ഞാൾ സ്വദേശിയായ ഫുൾ സ്റ്റാക്ക് ഡെവലപ്പറാണ്.',
'My final-year project began with a question. How can a teacher spot two students proposing the same idea in different words? I used sentence embeddings to compare abstracts, then built a review workflow around the results.':'രണ്ട് വിദ്യാർത്ഥികൾ ഒരേ ആശയം വ്യത്യസ്ത വാക്കുകളിൽ അവതരിപ്പിച്ചാൽ അധ്യാപകന് എങ്ങനെ തിരിച്ചറിയാം? ഈ ചോദ്യത്തിൽ നിന്നാണ് എന്റെ അവസാന വർഷ പ്രോജക്ട് തുടങ്ങിയത്. പ്രബന്ധസംഗ്രഹങ്ങൾ താരതമ്യം ചെയ്യാൻ സെന്റൻസ് എംബെഡിങ്ങുകൾ ഉപയോഗിച്ചു.',
'I work with React, TypeScript and Python. Outside of code, I’ve edited my college magazine and designed posters for campus events.':'React, TypeScript, Python എന്നിവയാണ് ഞാൻ പ്രധാനമായും ഉപയോഗിക്കുന്നത്. കോളേജ് മാഗസിൻ എഡിറ്റ് ചെയ്യുകയും പരിപാടികൾക്ക് പോസ്റ്ററുകൾ തയ്യാറാക്കുകയും ചെയ്തിട്ടുണ്ട്.',
'View résumé ↗':'റെസ്യൂമെ കാണുക ↗','My journey':'എന്റെ യാത്ര','Campus life':'ക്യാമ്പസ് ജീവിതം','Final year':'അവസാന വർഷം','2026 graduation':'ബിരുദം 2026','Now':'ഇപ്പോൾ',
'At IHRD Chelakkara, I edited the college magazine and designed posters. Those projects taught me how much a typeface or a little more space can change what people notice first.':'ചേലക്കര ഐ.എച്ച്.ആർ.ഡിയിൽ മാഗസിൻ എഡിറ്റിങ്ങും പോസ്റ്റർ ഡിസൈനും ചെയ്തു. അക്ഷരങ്ങളുടെ രൂപവും ഇടവേളകളും വായനയെ എങ്ങനെ സ്വാധീനിക്കുന്നുവെന്ന് അവിടെ പഠിച്ചു.',
'I brought React, Django and sentence embeddings together in my AI project management system. The most interesting part was deciding when two proposals were similar enough to need a second look.':'React, Django, സെന്റൻസ് എംബെഡിങ്ങുകൾ എന്നിവ ഉപയോഗിച്ച് പ്രോജക്ട് മാനേജ്മെന്റ് സംവിധാനം നിർമ്മിച്ചു. സമാനമായ ആശയങ്ങൾ വീണ്ടും പരിശോധിക്കാൻ മാനദണ്ഡം നിശ്ചയിക്കുന്നതായിരുന്നു പ്രധാന വെല്ലുവിളി.',
'I completed my B.Sc. in Computer Science at IHRD College of Applied Science, Chelakkara, affiliated with the University of Calicut.':'കാലിക്കറ്റ് സർവകലാശാലയുടെ കീഴിലുള്ള ചേലക്കര ഐ.എച്ച്.ആർ.ഡിയിൽ കമ്പ്യൂട്ടർ സയൻസിൽ ബിരുദം പൂർത്തിയാക്കി.',
'I’m exploring applied AI, Python APIs and Bluetooth navigation. One experiment looks at sending turn-by-turn directions from an iPhone to a Bajaj Freedom 125 instrument cluster.':'നിർമിതബുദ്ധി, Python API, ബ്ലൂടൂത്ത് നാവിഗേഷൻ എന്നിവ പഠിക്കുന്നു. ഐഫോണിൽ നിന്ന് ബജാജ് ഫ്രീഡം 125-ലേക്ക് വഴിനിർദ്ദേശങ്ങൾ അയയ്ക്കാനുള്ള പരീക്ഷണവും നടത്തുന്നു.',
'Field notes':'കുറിപ്പുകൾ','Education & achievements':'വിദ്യാഭ്യാസവും നേട്ടങ്ങളും','My toolkit':'എന്റെ ഉപകരണങ്ങൾ','Choose a discipline to see what I use.':'ഉപയോഗിക്കുന്ന സാങ്കേതികവിദ്യകൾ കാണാൻ ഒരു വിഭാഗം തിരഞ്ഞെടുക്കുക.',
'Applied AI':'നിർമിതബുദ്ധി','Deployment':'ഡിപ്ലോയ്‌മെന്റ്','Hire me':'ജോലി അവസരങ്ങൾ','Building a web app, Python API or AI tool? Tell me about the problem you’re solving.':'വെബ് ആപ്പോ Python API-യോ നിർമിതബുദ്ധി ഉപയോഗിച്ചുള്ള സംവിധാനമോ നിർമ്മിക്കണോ? നിങ്ങളുടെ ആശയം പങ്കുവെക്കൂ.',
'Start a conversation ↗':'സന്ദേശം അയയ്ക്കുക ↗','Save contact ↓':'കോൺടാക്ട് സേവ് ചെയ്യുക ↓','Ask about availability':'ലഭ്യത അറിയുക','Let’s talk.':'സംസാരിക്കാം.','Copy email':'ഇമെയിൽ പകർത്തുക','Back to top ↑':'മുകളിലേക്ക് ↑',
'Explore.':'കൂടുതൽ.','Ask Avinash ↗':'എന്നോട് ചോദിക്കൂ ↗','Digital desk ↗':'എന്റെ മേശ ↗','Kerala map ↗':'കേരള ഭൂപടം ↗','Résumé ↗':'റെസ്യൂമെ ↗','Hire me ↗':'ബന്ധപ്പെടുക ↗','Get in touch.':'ബന്ധപ്പെടുക.','Name':'പേര്','Email':'ഇമെയിൽ','Project or role':'പദ്ധതി അല്ലെങ്കിൽ ജോലി','Open email draft ↗':'ഇമെയിൽ തയ്യാറാക്കുക ↗'
};
const descriptions=[
'പ്രോജക്ട് ആശയങ്ങളിലെ സാമ്യം കണ്ടെത്താനും പുരോഗതി വിലയിരുത്താനും വൈവ ചോദ്യങ്ങൾ തയ്യാറാക്കാനുമുള്ള സംവിധാനം.',
'തിരുവില്വാമലയിലെ ബസ് സമയങ്ങളും യാത്രാ വിവരങ്ങളും നാട്ടുവിശേഷങ്ങളും ലഭിക്കുന്ന വെബ്സൈറ്റ്.',
'ഐഫോൺ ബ്രൗസറിനായി നിർമ്മിച്ച സംഗീത ആപ്പ്.',
'വിദ്യാർത്ഥികളുടെയും ടീമുകളുടെയും പ്രകടനം വിലയിരുത്താനും അഭിപ്രായങ്ങൾ പങ്കിടാനുമുള്ള സംവിധാനം.',
'മാർക്കറ്റിങ് ടീമുകൾക്ക് പോസ്റ്റുകൾ ആസൂത്രണം ചെയ്യാനും ജോലികൾ വിഭജിക്കാനും അംഗീകാരം പരിശോധിക്കാനുമുള്ള കലണ്ടർ.',
'വായ്പകളും തിരിച്ചടവുകളും ഓർമ്മപ്പെടുത്തലുകളും ഒരിടത്ത് കാണാൻ സഹായിക്കുന്ന ആപ്പ്.'
];
projects.forEach((p,i)=>labels[p.description]=descriptions[i]);
const translateList=(selector,values)=>document.querySelectorAll(selector).forEach((el,i)=>{
  if(values[i])labels[el.textContent.trim()]=values[i];
});
translateList('.journal summary',['01 ആശയങ്ങളിലെ സാമ്യം','02 ബസ് സ്റ്റോപ്പുകളുടെ ക്രമം','03 3,600 ബിന്ദുക്കൾ കൊണ്ട് ചിത്രം വരയ്ക്കാം','വിദ്യാഭ്യാസവും നേട്ടങ്ങളും']);
translateList('.journal p',[
'“കോളേജ് ബസ് ട്രാക്ക് ചെയ്യുക”, “ഷട്ടിൽ എവിടെയാണെന്ന് വിദ്യാർത്ഥികളെ കാണിക്കുക” എന്നീ ആശയങ്ങൾ തമ്മിലുള്ള സാമ്യം വാക്കുകൾ മാത്രം നോക്കിയാൽ തിരിച്ചറിയാൻ ബുദ്ധിമുട്ടാണ്. എന്റെ പ്രോജക്ടിൽ സെന്റൻസ് എംബെഡിങ്ങുകൾ ഉപയോഗിച്ച് അർത്ഥം താരതമ്യം ചെയ്തു. ഇടത്തരം സ്കോർ ലഭിച്ച ആശയങ്ങൾ വീണ്ടും പരിശോധിക്കുന്നു.',
'രണ്ട് സ്ഥലങ്ങളിലൂടെയും ബസ് കടന്നുപോയാലും ദിശ ശരിയാകണമെന്നില്ല. അതിനാൽ യാത്ര തുടങ്ങുന്ന സ്റ്റോപ്പിനു ശേഷമാണോ ലക്ഷ്യസ്ഥാനം എന്ന് പരിശോധിക്കുന്നു. പട്ടണത്തിന്റെ പേര് തിരയാൻ കഴിയുന്നതും ബസ് സർവീസ് ഉറപ്പായിരിക്കുന്നതും രണ്ടാണ്.',
'താഴെയുള്ള ചിത്രത്തിൽ 100 വരികളിലായി 36 ബിന്ദുക്കൾ വീതമുണ്ട്. ഓരോ ബിന്ദുവിനും നാല് രൂപങ്ങളിൽ വ്യത്യസ്ത സ്ഥാനങ്ങളുണ്ട്. മറ്റൊരു വിഭാഗം തിരഞ്ഞെടുക്കുമ്പോൾ 750 മില്ലിസെക്കൻഡിനുള്ളിൽ രൂപം മാറും. വീണ്ടും അമർത്തിയാൽ നിലവിലെ സ്ഥാനത്തു നിന്ന് ചലനം തുടരും.',
'2026-ൽ ചേലക്കര ഐ.എച്ച്.ആർ.ഡി.യിൽ കമ്പ്യൂട്ടർ സയൻസിൽ ബിരുദം പൂർത്തിയാക്കി. കോളേജ് മാഗസിൻ എഡിറ്റ് ചെയ്യുകയും പരിപാടികൾക്ക് പോസ്റ്ററുകൾ തയ്യാറാക്കുകയും ചെയ്തു.'
]);
Object.assign(labels,{
'Try the thresholds ↗':'സ്കോർ പരിശോധിക്കുക ↗','Visit the guide ↗':'യാത്രാവിവരങ്ങൾ ↗','Try the toolkit ↓':'പരീക്ഷിക്കാം ↓','Explore the case study ↗':'വിശദാംശങ്ങൾ ↗','Download résumé ↓':'റെസ്യൂമെ ഡൗൺലോഡ് ചെയ്യുക ↓',
'Development timeline':'വികസന ഘട്ടങ്ങൾ','My desk.':'എന്റെ മേശ.','Pick an object to open a project.':'ഒരു പ്രോജക്ട് കാണാൻ മേശയിലെ വസ്തു തിരഞ്ഞെടുക്കുക.','Kerala.':'കേരളം.','Thrissur district · Select a stop on this illustrated map.':'തൃശ്ശൂർ ജില്ലയിലെ ഒരു സ്ഥലം തിരഞ്ഞെടുക്കൂ.','Open in Maps ↗':'ഭൂപടത്തിൽ കാണുക ↗','Desktop':'കമ്പ്യൂട്ടർ','Phone':'ഫോൺ',
'Ask Avinash.':'എന്നോട് ചോദിക്കൂ.','My portfolio guide matches questions to answers I’ve prepared. It runs in this browser.':'ഞാൻ തയ്യാറാക്കിയ ഉത്തരങ്ങളിൽ നിന്ന് നിങ്ങളുടെ ചോദ്യത്തിന് യോജിച്ചത് കണ്ടെത്തുന്ന സംവിധാനമാണിത്. ഇംഗ്ലീഷിൽ ചോദിക്കൂ.','Ask ↗':'ചോദിക്കൂ ↗','Try a sample similarity score':'സാമ്യ സ്കോർ പരിശോധിക്കാം'
});
const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
const nodes=[];
while(walker.nextNode()){
 const n=walker.currentNode, key=n.nodeValue.trim();
 if(Object.hasOwn(labels,key)&&!n.parentElement.closest('svg,.scene,#studio'))nodes.push([n,n.nodeValue,key]);
}
function setLanguage(ml){
 document.documentElement.lang=ml?'ml':'en';
 for(const [n,original,key] of nodes)n.nodeValue=ml?original.replace(key,labels[key]):original;
 for(const b of document.querySelectorAll('.language'))b.textContent=ml?'English':'മലയാളം';
 try{localStorage.setItem('avi-ml',ml?'yes':'no')}catch{}
}
document.querySelectorAll('.language').forEach(b=>b.onclick=()=>setLanguage(document.documentElement.lang!=='ml'));
try{if(localStorage.getItem('avi-ml')==='yes')setLanguage(true)}catch{}
})();
