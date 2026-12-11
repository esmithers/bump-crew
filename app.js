// Must match the CACHE name in sw.js; both change with every release.
const APP_VER = 'bump-crew-v35';
// The app lives at babylax.app. Older addresses forward there.
// Branch previews (like fable.babylax.pages.dev) stay put so they can be tried out.
if ((location.hostname === 'babylax.pages.dev' || /\.netlify\.app$/.test(location.hostname))) location.replace('https://babylax.app' + location.pathname + location.search + location.hash);
'use strict';
{
const DAY = 864e5, $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pd = s => { const [y,m,d] = String(s).split('-').map(Number); return new Date(y, m-1, d); };
const now = () => { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); };
const ymd = d => d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const fmt = (d, o={month:'short',day:'numeric'}) => d.toLocaleDateString(undefined, o);

// ---------- Content ----------
// week: [fruit, length cm, weight g, development]
const W={4:['poppy seed',.1,0,'Implantation is done, and the tiny embryo is forming the layers that become every organ.'],5:['sesame seed',.2,0,'The heart tube forms and starts to beat.'],6:['lentil',.6,0,'Nose, mouth and ears are starting to take shape. A heartbeat may show on an early ultrasound.'],7:['blueberry',1.3,0,'Arm and leg buds sprout, and the brain is growing fast.'],8:['raspberry',1.6,1,'Fingers and toes are forming. Baby makes small movements nobody can feel yet.'],9:['cherry',2.3,2,'The embryonic tail is gone and tiny muscles are developing.'],10:['kumquat',3.1,4,'Officially a fetus now. The major organs are formed and starting to work.'],11:['fig',4.1,7,'Hands can open and close, and tooth buds are forming.'],12:['lime',5.4,14,'Reflexes are switching on: fingers curl, toes flex.'],13:['lemon',7.4,23,'Fingerprints are forming. Last week of the first trimester.'],14:['nectarine',8.7,43,'Baby can squint, frown and grimace.'],15:['apple',10.1,70,'Bones are hardening, and baby can sense light through closed eyelids.'],16:['avocado',11.6,100,'Facial muscles are working, so little expressions are possible.'],17:['pear',13,140,'Fat stores begin to build, and cartilage keeps turning into bone.'],18:['bell pepper',14.2,190,'The ears are in position and baby may start to hear sounds.'],19:['mango',15.3,240,'A protective coating called vernix forms on the skin.'],20:['banana',25.6,300,'Halfway there! Baby is swallowing and practicing for life outside. (Length is now measured head to heel.)'],21:['carrot',26.7,360,'Flutters are turning into kicks she can clearly feel.'],22:['spaghetti squash',27.8,430,'Lips and eyebrows are more defined and the grip is getting stronger.'],23:['grapefruit',28.9,500,'Baby can hear voices more clearly. Good week to start talking to the bump.'],24:['ear of corn',30,600,'The lungs are growing the branches and cells they will need to breathe.'],25:['cauliflower',34.6,660,'Baby is filling out and may respond to familiar voices.'],26:['head of lettuce',35.6,760,'The eyes are beginning to open.'],27:['rutabaga',36.6,875,'Brain activity is ramping up, with more regular sleep and wake cycles.'],28:['eggplant',37.6,1005,'Third trimester! Baby can blink and has eyelashes.'],29:['butternut squash',38.6,1150,'Muscles and lungs keep maturing, and kicks get stronger.'],30:['cabbage',39.9,1320,'Weight gain speeds up from here.'],31:['coconut',41.1,1500,'Baby can turn their head side to side.'],32:['jicama',42.4,1700,'Fingernails and toenails are in, and practice breathing continues.'],33:['pineapple',43.7,1920,'Bones are hardening, though the skull stays soft for birth.'],34:['cantaloupe',45,2150,'The nervous system and lungs are maturing.'],35:['honeydew',46.2,2380,'Most growth now is weight, and it is getting crowded in there.'],36:['romaine head',47.4,2620,'Baby may drop lower into the pelvis to get ready.'],37:['bunch of chard',48.6,2860,'Early term. Baby is practicing breathing, sucking and gripping.'],38:['leek',49.8,3080,'The organs are ready for the outside world; fat keeps building.'],39:['mini watermelon',50.7,3290,'Full term. Baby could arrive any day.'],40:['small pumpkin',51.2,3460,'Due date! Only a small share of babies arrive exactly on it.']};
// Other things the same size, weeks 4 to 40 (rough, for fun). From week 20 every item matches the baby's length.
const ANIMAL=['flea','ant','ladybug','honeybee','bumblebee','cricket','hermit crab','goldfish','hummingbird','house mouse','dwarf hamster','baby chick','gerbil','chipmunk','sparrow','hedgehog','guinea pig','chinchilla','pigeon','gray squirrel (minus the tail)','dwarf rabbit','kitten','barn owl','Chihuahua','ferret','crow','rabbit','pug','armadillo','house cat (minus the tail)','raccoon (minus the tail)','rockhopper penguin','French bulldog','snowy owl','mallard duck','beagle puppy','red fox (minus the tail)'];
const HOUSE=['grain of salt','pinhead','pencil eraser','shirt button','dime','quarter','paper clip','AA battery',"Rubik's cube",'sticky note','deck of cards','coffee mug','computer mouse','soda can','smartphone','dollar bill','dinner plate','sheet of printer paper','flip-flop','12-inch ruler','kitchen spatula','shoebox','14-inch pizza box','15-inch laptop','big cutting board','throw pillow','rolling pin','doormat','backpack','baking sheet','computer keyboard','tote bag','laptop bag','bed pillow (short side)','laundry basket','acoustic guitar body','carry-on suitcase'];
const SPORTS=['grain of sand from a bunker','dimple on a golf ball','hole in a pickleball','soft golf spike','soccer cleat stud','golf ball marker','ping-pong ball','golf ball','pool ball','baseball','golf pencil','softball','bocce ball','sleeve of golf balls','golf rangefinder','youth soccer shin guard','golf glove','driver headcover','football','rugby ball','baseball glove','football helmet','golf shoe box','bowling pin','pickleball paddle','golf cart steering wheel','baseball base','flag on a golf flagstick','row of 10 golf balls','home plate','dartboard','basketball hoop rim','row of 11 golf balls','junior tennis racket','cricket bat blade','row of 12 golf balls','toddler-size golf putter'];
const an = t => (/^[aeiou]/i.test(t) && !/^(one|uni|eu)/i.test(t) ? 'an ' : 'a ') + t;

// phase: [from week, to week, title, how she may feel, ideas for family & friends, ideas for her partner]
const P=[[0,3,'Very early days','The pregnancy is just getting started.',
  ['Celebrate quietly with her.','Let her decide who gets told and when.','Ask how she is feeling, not when she is due.'],
  ['Tell her, out loud, that you are in this together.','Read up on early pregnancy so she is not the only one researching.','Clear your calendar for the first appointment.']],
[4,8,'Early and quiet','Exhausted, maybe queasy, and possibly keeping it secret.',
  ['Keep the news to yourself until they share it.','Drop off crackers, ginger chews or her favorite bland snack.','Offer plans that are easy to cancel; she may be wiped out.','Skip the questions about drinking or "you look tired."'],
  ['Take over cooking and the trash; smells can be brutal now.','Keep crackers and water on her nightstand for queasy mornings.','Make the calls to schedule the first prenatal appointment.','Cover for her if people ask why she is skipping drinks.','Take the evening chores so she can go to bed early, guilt-free.']],
[9,13,'Getting through the first trimester','Nausea and fatigue often peak; first prenatal visits and screening.',
  ['Ask how she is feeling before asking about plans.','Send a "thinking of you" text with no reply needed.','Offer to run one specific errand this week.','Let them choose when and how to announce.'],
  ['Go to the appointments with her, in person.','Learn what the screening tests are so you can talk them through together.','Keep her prenatal vitamins and prescriptions stocked.','Plan the announcement together, on her timeline.','Ask "what would make today easier?" and then do it.']],
[14,17,'Second-trimester energy','Many people feel better now, and the bump starts to show.',
  ['Celebrate the news once it is public.','Invite her to something fun while her energy is up.','Offer hand-me-downs or a maternity clothes run.','Ask if they want help starting a registry.'],
  ['Plan a babymoon or a weekend away while she feels good.','Do the research on big registry items like the stroller and car seat.','Look up your parental leave policy and get the paperwork started.','Take bump photos every week or two.','Start talking about names, with no pressure.']],
[18,22,'Anatomy scan season','The mid-pregnancy ultrasound usually happens around weeks 18 to 22.',
  ['Ask whether they are finding out the sex, and keep it quiet until they say.','Offer to help plan a reveal only if they want one.','Ask what kind of shower, if any, they would like.','Offer to help with nursery painting or setup.'],
  ['Take the anatomy scan day off and be in the room.','Start the nursery: clear the room, measure it, pick paint.','Shortlist pediatricians together.','Ask how she wants to handle visitors after the birth.','Start reading or talking to the bump at night.']],
[23,27,'Bump and kicks','Back aches, stretching pains, and kicks you can feel from the outside.',
  ['Ask before touching the bump.','Bring a meal or treat without being asked.','Offer a ride or company for an appointment.','Talk to the baby next time you visit; they can hear you.'],
  ['Make foot or back rubs a nightly thing.','Get her a pregnancy pillow and give up some bed space.','Drive her to the glucose test and bring a snack for after.','Keep a hand on the bump in the evenings when baby is active.','Take over anything that needs bending, lifting or a ladder.']],
[28,32,'Third trimester begins','Tired again, heartburn, and harder to sleep.',
  ['Family: start planning the shower.','Ask her provider which vaccines they recommend for people who will be around the baby.','Offer to help with older kids or pets for an afternoon.','Send a care package: comfy socks, snacks, a good book.'],
  ['Sign up for a childbirth or newborn-care class and go together.','Learn the signs that mean she should call her provider.','Tour the hospital or birth center with her.','Keep antacids and cold water stocked for heartburn nights.','Ask her provider which vaccines they recommend for you.']],
[33,36,'Nesting','Getting uncomfortable, with a big urge to get ready.',
  ['Set up a meal train for after the birth.','Stock their freezer with an easy meal.','Ask what they need help with before the baby comes.','Agree on how and when you will visit after the birth.'],
  ['Install the car seat and get it inspected.','Pack your own hospital bag: chargers, snacks, a change of clothes.','Do a practice drive to the hospital, parking included.','Finish the nursery and build the furniture.','Line up work coverage so you can leave the moment she calls.']],
[37,45,'Any day now','Big, tired and impatient. Nobody wants "any news yet?" texts.',
  ['Do not text "any news?" They will tell you.','Be on call for pets, older kids or a house check.','Send encouragement with no reply needed.','Plan visits after the birth on their terms.'],
  ['Keep your phone on loud and the gas tank above half.','Learn how to time contractions and keep her provider number handy.','Be the gatekeeper: handle family texts so she does not have to.','Plan the first two weeks home: meals, visitors, night feeds.','Tell her she is doing amazing. Then tell her again.']]];
const M=[[8,'First prenatal visit (often 8 to 10 weeks)'],[11,'First-trimester screening window (about 10 to 13 weeks)'],[14,'Second trimester begins'],[20,'Anatomy scan (about 18 to 22 weeks)'],[24,'Glucose screening (about 24 to 28 weeks)'],[28,'Third trimester begins'],[32,'Hospital bag and car seat ready'],[36,'Group B strep test (about 36 to 37 weeks)'],[37,'Early term'],[39,'Full term'],[40,'Due date']];
const KIND = {update:'Update', appt:'Appointment', first:'First!', craving:'Craving'};

// ---------- State ----------
let sb = null, me = '', role = null, supFor = null, reactions = [], photos = [], photoUrls = {}, nameIdeas = [], votes = [], todos = [], myPrefs = null, picks = [], letters = [], envelopes = [], notes = [], firsts = [], momWeek = [], journal = [], ideas = [], ideaVotes = [], plReqs = [], S = null, posts = [], guesses = [], members = [], faces = [], facesOK = false, profOK = false, viewWk = null, booted = false, channel = null;
const names = () => Object.fromEntries(members.map(m => [m.email, m.display_name]));
const who = e => e === me ? 'You' : (names()[e] || String(e).split('@')[0]);
// "View as": admins can preview the app as anyone on the crew list. Only the page's layout changes;
// the database still answers as you, so nobody's private things are shown.
let viewAs = null; try { viewAs = sessionStorage.getItem('bc-viewas') || null; } catch (e) {}
const realAdmin = () => role === 'admin';
// For tour.js: who's signed in and what they can see.
window.BUMP_CTX = () => ({ me, mom: S && S.mom, partner: S && S.partner, nick: S && S.nick, rel: myRel(), admin: isAdmin(), viewing: !!viewMember() });
const PERSONAS = { '__crew': { email: '__crew', role: 'member', relation: 'crew', display_name: 'Crew member' }, '__crewadmin': { email: '__crewadmin', role: 'admin', relation: 'crew', display_name: 'Crew member (admin)' } };
const viewMember = () => (realAdmin() && viewAs && (PERSONAS[viewAs] || members.find(m => m.email === viewAs))) || null;
const isAdmin = () => { const v = viewMember(); return v ? v.role === 'admin' : realAdmin(); };
const myRel = () => (viewMember() || members.find(m => m.email === me) || {}).relation || 'crew';
const REL = {partner:'Dad', mom:'Mom', crew:'Family & friends'};
const store = { get(k){ try { return localStorage.getItem(k); } catch(e){ return null; } }, set(k,v){ try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k,v); } catch(e){} } };

const gest = due => { const lmp = pd(due).getTime() - 280*DAY, days = Math.round((now()-lmp)/DAY); return {lmp, days, w: Math.floor(days/7), d: ((days%7)+7)%7, left: Math.round((pd(due)-now())/DAY)}; };
const inch = cm => { const i = cm/2.54; return (i < 1 ? i.toFixed(2) : i.toFixed(1)) + ' in'; };
const lbs = g => { if (!g) return 'under 1 oz'; const oz = g/28.35; if (oz < 16) return (oz < 2 ? oz.toFixed(1) : Math.round(oz)) + ' oz'; const l = Math.floor(oz/16); return l + ' lb ' + Math.round(oz - l*16) + ' oz'; };
const phase = w => P.find(p => w >= p[0] && w <= p[1]) || P[P.length-1];
const show = id => ['#unconfigured','#gate','#denied','#app'].forEach(s => $(s).hidden = s !== id);
let flashT = null;
// Short messages show as a toast above the tab bar, on whatever tab you're on.
const flash = m => { const t = $('#toast'); t.textContent = m; t.hidden = false; t.classList.remove('out'); clearTimeout(flashT);
  flashT = setTimeout(() => { t.classList.add('out'); flashT = setTimeout(() => { t.hidden = true; t.classList.remove('out'); }, 250); }, Math.max(2600, Math.min(6000, m.length * 70))); };

// ---------- Rendering ----------
function drawRing(w){
  const cx=160, cy=160, r=138, seg=40, gap=1.6, rad=a=>a*Math.PI/180; let h='';
  for (let i=0;i<seg;i++){
    const a0=(i/seg)*360-90+gap/2, a1=((i+1)/seg)*360-90-gap/2;
    const x0=cx+r*Math.cos(rad(a0)), y0=cy+r*Math.sin(rad(a0)), x1=cx+r*Math.cos(rad(a1)), y1=cy+r*Math.sin(rad(a1));
    const on=i<w, cur=i===w;
    h+=`<path d="M${x0.toFixed(1)} ${y0.toFixed(1)}A${r} ${r} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}" fill="none" stroke-linecap="round" stroke-width="${cur?26:20}" stroke="${cur?'var(--sun)':on?'var(--rose)':'var(--lilac)'}"/>`;
  }
  $('#ringsvg').innerHTML = h;
}

// Measuring tape: the baby's length to scale on a 0 to 21 inch tape.
let tapeIn = 0, tapeNote = '';
function drawTape(){
  const svg = $('#tapesvg'), W = svg.clientWidth; if (!W) return;
  const max = 21, x0 = 2, sc = (W - 4) / max, step = W < 360 ? 6 : 3, len = Math.max(tapeIn * sc, 3);
  let h = `<rect x="${x0}" y="34" width="${W-4}" height="30" rx="5" fill="var(--sun)"/>`;
  for (let i = 0; i <= max * 4; i++) { const x = x0 + i/4*sc, big = i % 4 === 0; h += `<line x1="${x.toFixed(1)}" y1="34" x2="${x.toFixed(1)}" y2="${big ? 46 : 40}" stroke="#262a26" stroke-opacity="${big ? .7 : .35}" stroke-width="1"/>`;
    if (big && i/4 % step === 0 && i > 0 && i/4 < max && Math.abs(x - (x0 + len)) > 14) h += `<text x="${x.toFixed(1)}" y="59" font-size="11" font-weight="700" text-anchor="middle" fill="#262a26">${i/4}</text>`; }
  h += `<rect x="${x0}" y="10" width="${len.toFixed(1)}" height="14" rx="7" fill="var(--rose)"/><line x1="${(x0+len).toFixed(1)}" y1="6" x2="${(x0+len).toFixed(1)}" y2="64" stroke="var(--rose)" stroke-width="2"/>`;
  const lab = esc(inch(tapeIn*2.54) + ', ' + tapeNote), right = x0 + len + 8, fits = right + lab.length * 6.2 < W;
  h += `<text x="${(fits ? right : x0 + len - 8).toFixed(1)}" y="21" font-size="12" font-weight="700" text-anchor="${fits ? 'start' : 'end'}" fill="${fits ? 'var(--ink)' : 'var(--card)'}">${lab}</text>`;
  svg.innerHTML = h;
}
const tapeRO = new ResizeObserver(drawTape); tapeRO.observe($('#tapesvg'));

function renderStatus(){
  if (!S) { $('#status').textContent = 'Not set up yet'; return; }
  if (S.born) { const d = Math.round((now() - pd(S.born)) / DAY); $('#status').textContent = d <= 0 ? 'Born today!' : d < 14 ? d + (d === 1 ? ' day old' : ' days old') : d < 92 ? Math.floor(d / 7) + ' weeks old' : 'Born ' + fmt(pd(S.born), {month:'long', day:'numeric'}); return; }
  const g = gest(S.due);
  $('#status').textContent = g.left > 0 ? g.left + ' days to go' : g.left === 0 ? 'Due today!' : Math.abs(g.left) + ' days past due';
}

function render(){
  const has = !!(S && S.due);
  $('#setup').hidden = has || !isAdmin();
  $('#waiting').hidden = has || isAdmin();
  ['#hero','#weekSec','#musicSec','#wbw','#mileCard','#sysCard','#crewSec'].forEach(s => $(s).hidden = !has);
  $('#badges').hidden = !has; $('#greet').hidden = !has;
  renderCouple(); renderLists(); renderIdeas(); renderCrewFeed(); renderNotif(); renderUnread(); drawForest(); if (has) { renderBorn(); renderLetters(); renderNotes(); renderReveal(); } renderFirsts(); if (helpOK !== null) renderHelp(); if (curTab() === 'photos') renderTimeline();
  $('#detailsBox').hidden = !(has && isAdmin());
  $('#inviteForm').hidden = !isAdmin();
  $('#meEmail').textContent = me;
  renderCrew(); renderMeCard(); renderStatus(); renderViewAs(); renderSpotAdmin(); hydrateFaces();
  if (!has) return;
  const g = gest(S.due), nick = S.nick || 'Baby', mom = S.mom || '';
  document.title = mom ? (S.partner ? mom + ' & ' + S.partner : mom) + ' · Bump Crew' : 'Bump Crew';
  $('#title').innerHTML = mom ? esc(mom) + (S.partner ? ' <span class="amp">&amp;</span> ' + esc(S.partner) : '') : `${esc(nick)}'s countdown`;
  const plus = S.nick ? S.nick : 'one more';
  $('#tagline').textContent = S.born ? 'And ' + (S.baby_name || S.nick || 'baby') + ', born ' + fmt(pd(S.born), {month:'long', day:'numeric', year:'numeric'}) + '.' : '+ ' + plus + ', due ' + fmt(pd(S.due), {weekday:'long', month:'long', day:'numeric', year:'numeric'}) + '.';
  $('#p-notify-parents').textContent = 'Just ' + (mom && S.partner ? mom + ' & ' + S.partner : 'the parents');
  if (S.born) { $('#wk').textContent = 'Hello!'; $('#left').textContent = nick + ' is here'; drawRing(40); }
  else { const w = Math.max(0, g.w); $('#wk').innerHTML = `${w}<small>w ${g.d}d</small>`; $('#left').textContent = g.left >= 0 ? g.left + ' days to go' : 'Any minute now'; drawRing(Math.min(w, 40)); }
  const tw = Math.min(Math.max(g.w, 0), 40), fills = [Math.min(tw,13)/13, Math.min(Math.max(tw-13,0),14)/14, Math.min(Math.max(tw-27,0),13)/13];
  document.querySelectorAll('#tri i').forEach((el, i) => el.style.width = (fills[i]*100) + '%');
  const sw = Math.min(Math.max(tw, 4), 40);
  renderNumbers(g);
  if (viewWk === null) viewWk = sw;
  if (statWk === null) statWk = sw;
  renderStat(g);
  renderWeek(g); renderMiles(g); renderFeed(); renderJournal(); renderGuesses(); renderFun(g); hydrateFaces();
}

// ---------- Stats ----------
let statWk = null;
function renderNumbers(g){
  const days = Math.max(0, g.days), pct = Math.min(100, Math.round(days / 280 * 100)), w = Math.max(0, g.w);
  const tri = w < 14 ? '1st' : w < 28 ? '2nd' : '3rd', wl = Math.max(0, 40 - w - (g.d ? 1 : 0));
  const tiles = S.born ? [['Born', fmt(pd(S.born), {month:'short', day:'numeric'}), fmt(pd(S.born), {year:'numeric'})], ['Due date was', fmt(pd(S.due), {month:'short', day:'numeric'}), '']]
    : [['Weeks along', `${w}w ${g.d}d`, `${days} days`], ['Days to go', g.left >= 0 ? String(g.left) : '0', g.left >= 0 ? `about ${wl} weeks` : Math.abs(g.left) + ' days past due'], ['Of the way there', pct + '%', 'out of 40 weeks'], ['Trimester', tri, w < 14 ? 'until week 14' : w < 28 ? 'until week 28' : 'home stretch'], ['Due date', fmt(pd(S.due), {month:'short', day:'numeric'}), fmt(pd(S.due), {weekday:'long'})], ['Due month', fmt(pd(S.due), {month:'long'}), fmt(pd(S.due), {year:'numeric'})]];
  $('#numgrid').innerHTML = tiles.map(([l, v, sm]) => `<div class="stat"><span class="note">${esc(l)}</span><b>${esc(v)}</b>${sm ? `<small>${esc(sm)}</small>` : ''}</div>`).join('');
}
function renderStat(g){
  const nick = S.nick || 'Baby', cur = Math.min(Math.max(g.w, 4), 40), w = statWk, f = W[w], isNow = w === cur;
  $('#sKick').textContent = isNow ? 'This week' : (w < cur ? 'Looking back' : 'Looking ahead');
  $('#sTitle').textContent = 'Week ' + w;
  $('#sLabel').textContent = 'Week ' + w;
  $('#sizeLead').textContent = (isNow && g.w < 4) ? 'Soon ' + nick + ' will be the size of' : (isNow ? nick + ' is ' : 'At week ' + w + ', ' + nick + ' is ') + (w >= 20 ? 'about as long as' : 'about the size of');
  $('#fruit').textContent = an(f[0]);
  $('#altA').textContent = an(ANIMAL[w-4]); $('#altH').textContent = an(HOUSE[w-4]); $('#altS').textContent = an(SPORTS[w-4]);
  $('#len').textContent = inch(f[1]); $('#wt').textContent = lbs(f[2]);
  tapeIn = f[1] / 2.54; tapeNote = w >= 20 ? 'head to heel' : 'head to bottom'; drawTape();
  $('#devNote').textContent = f[3];
  const DV = (window.BUMP_DEV || {}).weeks || {}, d = DV[w] || [[], []];
  $('#devTags').innerHTML = d[0].map(t => `<span>${esc(t)}</span>`).join('');
  $('#devList').innerHTML = d[1].map(t => `<li>${esc(t)}</li>`).join('');
  renderSystems(w, isNow);
  $('#sToday').hidden = isNow; $('#sPrev').disabled = w <= 4; $('#sNext').disabled = w >= 40;
}
function renderSystems(w, isNow){
  const sys = (window.BUMP_DEV || {}).systems || [], open = new Set([...document.querySelectorAll('#systems details[open]')].map(d => d.dataset.k));
  $('#sysSub').textContent = (isNow ? "Where things stand this week" : 'Where things stand at week ' + w) + '. Tap a system to see its milestones.';
  $('#systems').innerHTML = sys.map(([name, ms]) => {
    const done = ms.filter(m => m[0] <= w).length, nx = ms.find(m => m[0] > w);
    const dots = ms.map(m => `<u class="${m[0] <= w ? 'on' : ''}" style="left:${(m[0] / 40 * 100).toFixed(1)}%" title="Week ${m[0]}"></u>`).join('');
    return `<details data-k="${esc(name)}"${open.has(name) ? ' open' : ''}><summary><b>${esc(name)}</b><span class="strack" aria-hidden="true"><i style="width:${(Math.min(w,40) / 40 * 100).toFixed(1)}%"></i>${dots}</span><span class="cnt">${done} of ${ms.length}</span>${nx ? `<span class="next">Next: ${esc(nx[1])} (week ${nx[0]})</span>` : '<span class="next">All milestones reached</span>'}</summary>
      <ul>${ms.map(m => `<li class="${m[0] <= w ? 'done' : 'todo'}"><span>Week ${m[0]}</span>${esc(m[1])}</li>`).join('')}</ul></details>`;
  }).join('');
}
$('#sPrev').addEventListener('click', () => { statWk = Math.max(4, statWk - 1); renderStat(gest(S.due)); });
$('#sNext').addEventListener('click', () => { statWk = Math.min(40, statWk + 1); renderStat(gest(S.due)); });
$('#sToday').addEventListener('click', () => { statWk = null; render(); });

function renderWeek(g){
  const w = viewWk, f = W[w], p = phase(w), isNow = w === Math.min(Math.max(g.w, 4), 40);
  $('#wkLabel').textContent = 'Week ' + w;
  $('#phaseTitle').textContent = (isNow ? 'This week: ' : 'Week ' + w + ': ') + p[2];
  $('#phaseFeel').textContent = 'How she may be feeling: ' + p[3];
  renderMomWeek(w, isNow); renderSupport(w, p, isNow); renderNumber(w, g); renderPhoto(w, isNow); renderPets(w);
  $('#todayBtn').hidden = isNow; $('#prev').disabled = w <= 4; $('#next').disabled = w >= 40;
}

function renderSupport(w, p, isNow){
  const momName = (S && S.mom) || 'mom', dadName = (S && S.partner) || 'Dad', rel = myRel();
  if (!supFor) supFor = rel === 'partner' ? 'partner' : 'crew';
  const mine = (rel === 'partner') === (supFor === 'partner') && rel !== 'mom';
  $('#tabPartner').textContent = rel === 'partner' ? 'For you' : 'For ' + dadName;
  $('#tabCrew').textContent = rel === 'partner' ? 'For family & friends' : rel === 'mom' ? 'For family & friends' : 'For you';
  ['#tabPartner','#tabCrew'].forEach(t => $(t).setAttribute('aria-selected', String($(t).dataset.for === supFor)));
  const when = isNow ? 'this week' : 'in week ' + w;
  $('#supTitle').textContent = rel === 'mom' ? 'Ideas your crew has ' + when
    : mine ? 'How can I support ' + momName + ' ' + when + '?'
    : (supFor === 'partner' ? 'How ' + dadName + ' can support ' + momName : 'How family and friends can help') + ' ' + when;
  // Standing jobs show every week, before that week's ideas.
  const catNames = petList().filter(x => x.kind === 'cat').map(x => x.name);
  const STANDING = { partner: [(catNames.length ? 'Scoop ' + joinNames(catNames) + "'s litter." : 'Scoop the cat litter.') + ' It is your job for the whole pregnancy, since she should skip it.'], crew: [] };
  const items = [...(STANDING[supFor] || []), ...(supFor === 'partner' ? p[5] : p[4])];
  $('#help').innerHTML = items.map((t, i) => { const k = `bc:${me}:${supFor}:${w}:${i}`; return `<li><label><input type="checkbox" data-k="${esc(k)}"${store.get(k) ? ' checked' : ''}><span>${esc(t)}</span></label></li>`; }).join('');
  $('#supNote').hidden = !mine;
  $('#help').querySelectorAll('input').forEach(c => c.disabled = !mine);
}

// ---------- Fun ----------
const FUN = window.BUMP_FUN || {songs:{}, books:{}, dadJokes:[''], momNotes:[''], badges:[]};
const spotify = x => 'https://open.spotify.com/search/' + encodeURIComponent(x.t + ' ' + x.a);
const whoTag = x => x.who === 'auntie' ? `<span class="tag crew">${esc(FUN.auntieLabel || "Auntie's pick")}</span>` : x.who === 'mom' ? `<span class="tag">${esc(((S && S.mom) || 'Mom') + "'s pick")}</span>` : x.who === 'dad' ? `<span class="tag">${esc(((S && S.partner) || 'Dad') + "'s pick")}</span>` : '';
const pickHTML = (x, kind) => `<div class="pick"><b>${esc(x.t)}${whoTag(x)}</b><span class="by">${kind === 'book' ? 'by ' : ''}${esc(x.a)}</span>${x.note ? `<div class="note">${esc(x.note)}</div>` : ''}${kind === 'song' ? `<a href="${spotify(x)}" target="_blank" rel="noopener">Play on Spotify ›</a>` : ''}</div>`;
const curWeek = g => Math.max(0, g.w);

// ---------- Fur siblings ----------
const petList = () => (S && Array.isArray(S.pets) ? S.pets : []).filter(p => p && p.name).slice(0, 8);
const parsePets = str => String(str || '').split(',').map(x => x.trim()).filter(Boolean).slice(0, 8).map(x => {
  const m = x.match(/^(.*?)\s*\((dog|cat|pup|puppy|kitten|kitty)\)\s*$/i), kind = m ? (/^(dog|pup|puppy)$/i.test(m[2]) ? 'dog' : 'cat') : 'pet';
  return { name: (m ? m[1] : x).slice(0, 30), kind };
});
const petsText = arr => (arr || []).map(p => p.name + (p.kind === 'pet' ? '' : ' (' + p.kind + ')')).join(', ');
const joinNames = a => a.length <= 1 ? (a[0] || '') : a.slice(0, -1).join(', ') + ' & ' + a[a.length - 1];
// Drawn from photos of the real pets. Looks are matched by name, then by kind.
const PET_LOOK = { duncan: 'duncan', stan: 'orangecat', leo: 'graycat' };
const PET_ART = {
  duncan: '<svg viewBox="0 0 40 40"><path d="M25 34c7 1 12-3 11-10-.5-4-3.5-5.5-5-3.5 1.5 3 .5 7-5 8.5z" fill="#232625"/><path d="M31 21.5c1.5-1 3.2 0 3.6 1.6" stroke="#232625" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M11 39c-1-8 1-14 7-15s9 5 9 15z" fill="#232625"/><path d="M16.8 27.5c1.2-.8 2.2-.8 3.4 0l-.6 4.5-1.1 1.4-1.1-1.4z" fill="#f4f2ec"/><rect x="13" y="31" width="4" height="8" rx="2" fill="#232625"/><rect x="20" y="31" width="4" height="8" rx="2" fill="#232625"/><ellipse cx="15" cy="38.6" rx="2.4" ry="1.4" fill="#f4f2ec"/><ellipse cx="22" cy="38.6" rx="2.4" ry="1.4" fill="#f4f2ec"/><path d="M11.5 11 9.5 1.5 16 8zM25.5 11 28.5 1.5 21 8z" fill="#232625"/><path d="M11.6 8.5 10.8 4.4 13.8 7.6zM25.6 8.5 27 4.4 23.4 7.4z" fill="#7a5a55"/><circle cx="18.5" cy="14" r="7.6" fill="#232625"/><ellipse cx="18.5" cy="18.4" rx="3.2" ry="2.5" fill="#4b4e4b"/><ellipse cx="18.5" cy="16.6" rx="1.6" ry="1.1" fill="#0f1110"/><circle cx="15.6" cy="12.8" r="1.2" fill="#4a3222"/><circle cx="21.4" cy="12.8" r="1.2" fill="#4a3222"/><circle cx="15.9" cy="12.5" r=".4" fill="#fff"/><circle cx="21.7" cy="12.5" r=".4" fill="#fff"/><rect x="17" y="23" width="3" height="3" rx=".5" transform="rotate(45 18.5 24.5)" fill="#cf8a3c"/></svg>',
  orangecat: '<svg viewBox="0 0 40 40"><ellipse cx="20" cy="30" rx="15" ry="9.5" fill="#d9924a"/><ellipse cx="20" cy="31.5" rx="8.5" ry="7.5" fill="#f4f2ec"/><path d="M12.4 13 11.6 4.6 17.6 9.4zM27.6 13 28.4 4.6 22.4 9.4z" fill="#d9924a"/><path d="M13.1 10.6 12.8 6.8 15.8 9.2zM26.9 10.6 27.2 6.8 24.2 9.2z" fill="#e6a9a3"/><circle cx="20" cy="17" r="8.4" fill="#f4f2ec"/><path d="M11.8 15.4c0-6 4-8.6 8.2-8.6s8.2 2.6 8.2 8.6c-2-2.4-3.6-3-4.6-3-1.2 0-2.4 1.6-3.6 1.6s-2.4-1.6-3.6-1.6c-1 0-2.6.6-4.6 3z" fill="#d9924a"/><circle cx="16.7" cy="17" r="1.3" fill="#8f8f5a"/><circle cx="23.3" cy="17" r="1.3" fill="#8f8f5a"/><path d="M18.9 19.8h2.2L20 21.1z" fill="#e6a0a0"/><circle cx="20" cy="25.2" r="1.2" fill="#b9bcbe"/></svg>',
  graycat: '<svg viewBox="0 0 40 40"><path d="M27 37c6 1 9-2 8-6" stroke="#8a9196" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="20" cy="29" rx="9" ry="10" fill="#8a9196"/><ellipse cx="20" cy="28" rx="5.4" ry="7.2" fill="#f4f2ec"/><rect x="15" y="30" width="4" height="9.4" rx="2" fill="#f4f2ec"/><rect x="21" y="30" width="4" height="9.4" rx="2" fill="#f4f2ec"/><path d="M13.6 12 12.6 3.4 18.4 8.4zM26.4 12 27.4 3.4 21.6 8.4z" fill="#8a9196"/><path d="M14.2 9.8 13.9 5.8 16.8 8.4zM25.8 9.8 26.1 5.8 23.2 8.4z" fill="#e6a9a3"/><circle cx="20" cy="15.5" r="7.6" fill="#f4f2ec"/><path d="M12.6 13.6c.6-5 3.6-7.2 7.4-7.2s6.8 2.2 7.4 7.2c-1.4 1.6-2.4 2.6-3.4 2.6-1.6 0-2.2-2.8-4-2.8s-2.4 2.8-4 2.8c-1 0-2-1-3.4-2.6z" fill="#8a9196"/><path d="M19.2 7.2h1.6l-.8 6.4z" fill="#f4f2ec"/><circle cx="16.8" cy="15.4" r="1.2" fill="#5d6b4e"/><circle cx="23.2" cy="15.4" r="1.2" fill="#5d6b4e"/><path d="M18.9 18.2h2.2L20 19.5z" fill="#e6a0a0"/><circle cx="20" cy="23.6" r="1.5" fill="#c9463d"/></svg>'
};
function petSVG(p){
  const pet = typeof p === 'string' ? { kind: p, name: '' } : p;
  const look = PET_LOOK[String(pet.name || '').trim().toLowerCase()];
  if (look) return PET_ART[look];
  if (pet.kind === 'dog') return PET_ART.duncan;
  if (pet.kind === 'cat') return PET_ART.graycat;
  return '<svg viewBox="0 0 40 40"><g fill="currentColor"><circle cx="20" cy="26" r="8"/><circle cx="11" cy="15" r="3.6"/><circle cx="17" cy="10" r="3.6"/><circle cx="24" cy="10" r="3.6"/><circle cx="30" cy="15" r="3.6"/></g></svg>';
}
function renderPets(w){
  const pets = petList(), card = $('#petCard');
  card.hidden = !pets.length; if (!pets.length) return;
  const dogs = pets.filter(p => p.kind === 'dog').map(p => p.name), cats = pets.filter(p => p.kind === 'cat').map(p => p.name), all = pets.map(p => p.name);
  $('#petTitle').textContent = joinNames(all) + ' this week';
  $('#petIcons').innerHTML = pets.map(p => petSVG(p)).join('');
  const fill = t => t.replace('{dog}', dogs[0] || '').replace('{cat2}', cats[1] || '').replace('{cats}', joinNames(cats)).replace('{cat}', cats[0] || '').replace('{pets}', joinNames(all));
  const ok = (FUN.petLines || []).filter(t => (!/{dog}/.test(t) || dogs.length) && (!/{cat2}/.test(t) || cats.length > 1) && (!/{cats}/.test(t) || cats.length > 1) && (!/{cat}/.test(t) || cats.length) && (!/{pets}/.test(t) || all.length > 1));
  $('#petFun').textContent = ok.length ? fill(ok[w % ok.length]) : joinNames(all) + ' are getting ready too.';
  const tip = (FUN.petPrep || []).find(r => w >= r[0] && w <= r[1]);
  $('#petTip').textContent = tip ? tip[2] : '';
}

function renderNumber(w, g){
  const real = curWeek(g), n = (w === Math.min(Math.max(real,4),40) && real > 40) ? Math.min(real, 42) : w;
  const song = FUN.songs[n], book = FUN.books[n];
  $('#numBig').textContent = n;
  $('#numTitle').textContent = 'Week ' + n + ' in songs' + (book ? ' and books' : '');
  renderPicks(n);
  renderChi(n);
  const becky = (FUN.becky || {})[n];
  $('#numBody').innerHTML = (song ? pickHTML(song, 'song') + (song.bonus ? pickHTML(song.bonus, 'song') : '') : '<p class="note">No song for this week yet.</p>') + (becky ? pickHTML({...becky, who:'auntie'}, 'song') : '') + (book ? pickHTML(book, 'book') : '');
}

const TEAMC = {Bears:'#c83803', Bulls:'#ce1141', Blackhawks:'#cf0a2c', Cubs:'#0e3386'};
function renderChi(n){
  const list = (window.BUMP_CHI || {})[n] || [];
  $('#chiNum').textContent = '#' + n;
  $('#chiTitle').textContent = list.length ? 'Who made #' + n + ' famous' : 'Nobody owns #' + n + ' yet';
  $('#chiList').innerHTML = list.length ? list.map(([team, who, stat]) => `<li><span class="team"><i style="background:${TEAMC[team] || '#888'}"></i>${esc(team)}</span><b>${esc(who)}</b><p>${esc(stat)}</p></li>`).join('')
    : '<li><p>No Bears, Bulls, Blackhawks or Cubs legend made this number famous. Maybe this baby will.</p></li>';
}
function renderPicks(n){
  const mine = picks.filter(p => p.week === n && p.kind !== 'track');
  $('#pickSum').textContent = (mine.length ? 'Know another song or book with ' : 'Know a song or book with ') + n + ' in the title? Add it';
  $('#pickForm').dataset.week = n;
  $('#picks').innerHTML = mine.length ? `<p class="note" style="margin:6px 0 8px;font-weight:700">Crew picks for ${n}</p>` + mine.map(p => `<div class="pick"><b>${esc(p.title)}<span class="tag crew">${esc(who(p.email) === 'You' ? 'Your pick' : who(p.email) + "'s pick")}</span></b><span class="by">${p.kind === 'book' ? 'Book by ' : ''}${esc(p.artist)}</span>${p.kind === 'book' ? '' : `<a href="${spotify({t:p.title, a:p.artist})}" target="_blank" rel="noopener">Play on Spotify ›</a>`}${(p.email === me || isAdmin()) ? ` <button class="link rmpick" data-id="${esc(p.id)}">Remove</button>` : ''}</div>`).join('') : '';
}

function greeting(g){
  const rel = myRel(), mine = viewMember() || members.find(m => m.email === me) || {}, name = mine.display_name || '';
  const h = new Date().getHours(), hi = h < 12 ? 'Morning' : h < 17 ? 'Hey' : 'Evening', wk = curWeek(g);
  if (S && S.born) return `${hi}${name ? ', <b>' + esc(name) + '</b>' : ''}! ${esc((S.nick || 'Baby') + ' is here.')}`;
  const pick = arr => arr[wk % arr.length];
  if (rel === 'partner') return `${hi}, <b>${esc(name || 'Dad')}</b>. ${esc(pick(FUN.dadJokes))}`;
  if (rel === 'mom') { const n = notes.filter(x => x.week === wk).length; return `${hi}, <b>${esc(name || 'Mama')}</b>. ${n ? esc(n === 1 ? 'There\'s a note for you this week.' : 'There are ' + n + ' notes for you this week.') + ' <a href="#crewSec" class="jump">Read it</a>' : esc(pick(FUN.momNotes))}`; }
  const f = W[Math.min(Math.max(wk,4),40)];
  return `${hi}${name ? ', <b>' + esc(name) + '</b>' : ''}! ${esc((S.nick || 'Baby') + ' is the size of ' + an(f[0]) + ' this week.')}`;
}

function renderBadges(g){
  const wk = curWeek(g), got = FUN.badges.filter(b => wk >= b[0]), next = FUN.badges.find(b => wk < b[0]);
  $('#badges').innerHTML = got.map(b => `<span class="badge" title="Week ${b[0]}">${esc(b[1])}</span>`).join('') + (next ? `<span class="badge next">Next: ${esc(next[1])} at week ${next[0]}</span>` : '');
  const hit = got.length && got[got.length-1][0] === wk ? got[got.length-1] : null;
  if (hit && !(S && S.born)) { const k = `bc:party:${me}:${hit[0]}`; if (!store.get(k)) { store.set(k, '1'); confetti(); flash('New badge: ' + hit[1] + '!'); } }
}

function renderSoundtrack(g){
  const last = Math.min(Math.max(curWeek(g), 4), 42), list = [];
  for (let w = 4; w <= last; w++) { if (FUN.songs[w]) list.push([w, FUN.songs[w]]); if (FUN.songs[w] && FUN.songs[w].bonus) list.push([w, FUN.songs[w].bonus]); if (FUN.becky && FUN.becky[w]) list.push([w, {...FUN.becky[w], who:'auntie'}]); picks.filter(p => p.week === w && p.kind !== 'book').forEach(p => list.push([w, {t:p.title, a:p.artist, by: who(p.email), id: p.id, own: p.email === me || isAdmin()}])); }
  { const seen = new Set(); for (let i = 0; i < list.length; i++) { const k = normT(list[i][1].t); if (seen.has(k) && list.slice(0, i).some(([, y]) => normT(y.t) === k && sameArtist(y.a, list[i][1].a))) { list.splice(i, 1); i--; } else seen.add(k); } }
  $('#tracks').innerHTML = [...list].reverse().map(([w, x]) => `<li>${x.own ? `<button type="button" class="rmtrack" data-id="${esc(x.id)}" aria-label="Remove ${esc(x.t)}">×</button>` : ''}<a href="${spotify(x)}" target="_blank" rel="noopener"><span class="wn">${w}</span><span class="tt">${esc(x.t)}<span class="ar">${esc(x.a)}${x.by ? ' · ' + esc(x.by === 'You' ? 'your pick' : x.by + "'s pick") : x.who === 'auntie' ? ' · ' + esc(FUN.auntieLabel) : ''}</span></span></a></li>`).join('');
  const row = ([w, x]) => `<li><a href="${spotify(x)}" target="_blank" rel="noopener"><span class="wn">${w}</span><span class="tt">${esc(x.t)}<span class="ar">${esc(x.a)}${x.by ? ' · ' + esc(x.by === 'You' ? 'your pick' : x.by + "'s pick") : x.who === 'auntie' ? ' · ' + esc(FUN.auntieLabel) : ''}</span></span></a></li>`;
  const now = list.filter(([w]) => w === last);
  $('#nowTitle').textContent = S && S.born ? 'The soundtrack' : 'Week ' + last + "'s songs";
  $('#nowSub').textContent = list.length + ' songs in the full soundtrack so far.';
  $('#tracksNow').innerHTML = now.map(row).join('');
  $('#allSongsBtn').textContent = 'Full soundtrack (' + list.length + ') ›';
  const nx = FUN.songs[last + 1];
  if (nx && !(S && S.born)) $('#tracksNow').insertAdjacentHTML('beforeend', `<li class="soon"><a href="${spotify(nx)}" target="_blank" rel="noopener"><span class="wn">${last + 1}</span><span class="tt">Next week: ${esc(nx.t)}<span class="ar">${esc(nx.a)}</span></span></a></li>`);
  if (nx && !(S && S.born)) $('#tracks').insertAdjacentHTML('afterbegin', `<li class="soon"><a href="${spotify(nx)}" target="_blank" rel="noopener"><span class="wn">${last + 1}</span><span class="tt">Next week: ${esc(nx.t)}<span class="ar">${esc(nx.a)}</span></span></a></li>`);
  $('#copyList').dataset.text = list.map(([w, x]) => `Week ${w}: ${x.t} - ${x.a}`).join('\n');
  renderPlaylistInvite(); syncSpotify(list.map(([w, x]) => ({ t: x.t, a: x.a })));
}

// ---------- Spotify playlist ----------
let spotMsg = '';
const inviteLive = () => !!(S && S.playlist_invite_url && S.playlist_invite_until && Date.parse(S.playlist_invite_until) > Date.now());
function renderPlaylistInvite(){
  const has = !!(S && S.playlist_url), wrap = $('#plInvWrap'); wrap.hidden = !has; if (!has) return;
  const asked = plReqs.some(r => r.email === me);
  if (realAdmin() && !viewMember()) { $('#plInvBtn').textContent = 'Open our playlist'; $('#plInvNote').textContent = 'It\'s private. Invite people from the Crew tab.'; return; }
  $('#plInvBtn').textContent = inviteLive() ? 'Join the playlist' : asked ? 'Invite requested' : 'Invite me to the playlist';
  $('#plInvBtn').disabled = !inviteLive() && asked;
  $('#plInvNote').textContent = inviteLive() ? 'Opens Spotify. Tap to accept the invite.' : asked ? "You'll be able to join here once there's a fresh invite." : "It's private, just for the crew.";
}
$('#plInvBtn').addEventListener('click', async () => {
  if (realAdmin() && !viewMember()) { window.open(S.playlist_url, '_blank', 'noopener'); return; }
  if (viewMember()) { flash("You're previewing, so nothing was saved."); return; }
  if (inviteLive()) { window.open(S.playlist_invite_url, '_blank', 'noopener'); sb.from('playlist_requests').delete().eq('email', me).then(() => reload()); return; }
  const { error } = await sb.from('playlist_requests').insert({});
  if (error) flash('Could not send the request'); else { flash('Request sent'); reload(); }
});
let lastSync = '';
async function syncSpotify(items){
  if (!S || !S.playlist_url || window.BUMP_DEMO || viewMember()) return;
  const sig = items.map(x => x.t + '|' + x.a).join('~');
  if (sig === lastSync || store.get('bc:spsig') === sig) return;
  lastSync = sig;
  try {
    const { data } = await sb.functions.invoke('spotify', { body: { action: 'sync', items, full: true } });
    if (data && data.ok && !data.more) store.set('bc:spsig', sig);
    else if (data && data.ok && data.more) { lastSync = ''; setTimeout(() => syncSpotify(items), 1500); }
  } catch (e) { lastSync = ''; }
}
function renderSpotAdmin(){
  const box = $('#spotBox'); box.hidden = !isAdmin(); if (box.hidden) return;
  const on = !!(S && S.playlist_url);
  $('#spotOff').hidden = on; $('#spotOn').hidden = !on;
  $('#spotMsg').textContent = spotMsg; $('#spotMsg').hidden = !spotMsg;
  if (!on) return;
  $('#spotOpen').href = S.playlist_url;
  $('#spotReqs').innerHTML = plReqs.length ? plReqs.map(r => `<li>${esc(who(r.email))}</li>`).join('') : '<li class="note" style="list-style:none;margin-left:-20px">Nobody right now.</li>';
  $('#spotInvState').textContent = inviteLive() ? 'Current invite link works until ' + fmt(new Date(S.playlist_invite_until), {weekday:'short', month:'short', day:'numeric'}) + '.' : 'No working invite link right now.';
}
$('#spotConnect').addEventListener('click', async () => {
  if (viewMember()) { flash("You're previewing, so nothing was saved."); return; }
  const b = $('#spotConnect'); busy(b, true, 'Opening Spotify…');
  const { data, error } = await sb.functions.invoke('spotify', { body: { action: 'connect' } });
  busy(b, false, 'Connect Spotify');
  if (error || !data || !data.url) { flash('Could not reach Spotify yet. The Spotify keys may not be set up.'); return; }
  location.href = data.url;
});
$('#spotSync').addEventListener('click', () => { store.set('bc:spsig', null); lastSync = ''; flash('Checking the playlist…'); render(); });
$('#spotInvForm').addEventListener('submit', async e => {
  e.preventDefault();
  const link = $('#sp-inv').value.trim();
  if (!/^https:\/\/(open\.spotify\.com|spotify\.link)\//.test(link)) { flash('That does not look like a Spotify link'); return; }
  const until = new Date(Date.now() + 7 * DAY - 60 * 60 * 1000).toISOString();
  const { error } = await sb.from('settings').update({ playlist_invite_url: link, playlist_invite_until: until }).eq('id', 1);
  if (error) flash('Could not save the link'); else { $('#sp-inv').value = ''; flash('Saved. Anyone waiting can join now.'); reload(); }
});
(() => { const q = new URLSearchParams(location.search).get('spotify'); if (!q) return;
  history.replaceState(null, '', location.pathname + location.hash);
  spotMsg = q === 'connected' ? 'Spotify is connected. Your playlist is filling up.' : q === 'cancelled' ? 'Spotify was cancelled before connecting.' : q === 'failed' ? "Spotify didn't accept the app's secret. Check SPOTIFY_CLIENT_SECRET in Supabase, then try again." : 'Spotify did not connect (' + q + '). Try again.';
})();

function renderNextUp(){
  const t = ymd(now()), n = posts.filter(p => p.kind === 'appt' && p.date >= t).sort((a,b) => a.date.localeCompare(b.date))[0], el = $('#nextUp');
  if (!n || (S && S.born)) { el.hidden = true; return; }
  const days = Math.round((pd(n.date) - now()) / DAY);
  el.hidden = false;
  el.innerHTML = `<span>Next up:</span><b>${esc(n.text)}</b><span>${days === 0 ? 'today!' : days === 1 ? 'tomorrow' : 'in ' + days + ' days, ' + esc(fmt(pd(n.date), {weekday:'short', month:'short', day:'numeric'}))}</span>`;
}
function renderFun(g){ $('#greet').innerHTML = greeting(g); renderBadges(g); renderSoundtrack(g); renderNextUp(); }

function confetti(){
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = document.createElement('canvas'); c.id = 'confetti'; document.body.appendChild(c);
  const ctx = c.getContext('2d'), dpr = devicePixelRatio || 1; c.width = innerWidth*dpr; c.height = innerHeight*dpr; ctx.scale(dpr, dpr);
  const cols = ['#42584b','#c3a468','#a6bfae','#8b918a','#dfe3dc'];
  const ps = Array.from({length: 140}, () => ({x: innerWidth/2 + (Math.random()-.5)*80, y: innerHeight*.35, vx: (Math.random()-.5)*12, vy: -Math.random()*12-4, r: Math.random()*6+4, c: cols[Math.floor(Math.random()*cols.length)], a: Math.random()*6, s: (Math.random()-.5)*.3}));
  const t0 = performance.now();
  (function step(t){
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    ps.forEach(p => { p.vy += .35; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.a += p.s; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.c; ctx.fillRect(-p.r/2, -p.r/4, p.r, p.r/2); ctx.restore(); });
    if (t - t0 < 3200) requestAnimationFrame(step); else c.remove();
  })(t0);
}

// ---------- Reactions ----------
const RX = [['heart','❤️'],['laugh','😂'],['aww','🥹'],['party','🎉']];
function reactBar(id){
  return `<div class="reacts">${RX.map(([k, e]) => { const all = reactions.filter(r => r.post_id === id && r.kind === k), on = all.some(r => r.email === me); return `<button class="rx${on ? ' on' : ''}" data-id="${esc(id)}" data-k="${k}" aria-pressed="${on}" aria-label="${k}">${e}${all.length ? `<span>${all.length}</span>` : ''}</button>`; }).join('')}</div>`;
}

// ---------- Bump photo ----------
async function photoUrl(path){
  if (photoUrls[path]) return photoUrls[path];
  const { data } = await sb.storage.from('bump').createSignedUrl(path, 3600);
  if (data && data.signedUrl) photoUrls[path] = data.signedUrl;
  return photoUrls[path] || '';
}
async function renderPhoto(w, isNow){
  $('#photoTitle').textContent = (isNow ? "This week's" : 'Week ' + w) + ' bump photo';
  const ph = photos.find(p => p.week === w), box = $('#photoBox');
  if (!ph) { box.innerHTML = '<p class="note" style="margin:0">No photo for this week yet. Add one!</p>'; return; }
  box.dataset.path = ph.path;
  const url = await photoUrl(ph.path);
  if (box.dataset.path !== ph.path) return;
  box.innerHTML = url && /^(https:|blob:|data:image)/.test(url) ? `<img src="${esc(url)}" alt="Bump photo, week ${w}"><div class="cap">Added by ${esc(who(ph.author_email))}${(ph.author_email === me || isAdmin()) ? ` · <button class="link delph" data-id="${esc(ph.id)}" data-path="${esc(ph.path)}">Remove</button>` : ''}</div>` : '<p class="note">Could not load the photo.</p>';
}
function shrink(file, m = 1600){
  return new Promise((res, rej) => {
    const img = new Image(), u = URL.createObjectURL(file);
    img.onload = () => { const k = Math.min(1, m / Math.max(img.width, img.height)), c = document.createElement('canvas'); c.width = Math.round(img.width*k); c.height = Math.round(img.height*k); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(u); c.toBlob(b => b ? res(b) : rej(new Error('resize')), 'image/jpeg', .85); };
    img.onerror = () => { URL.revokeObjectURL(u); rej(new Error('read')); };
    img.src = u;
  });
}

function renderMiles(g){
  $('#miles').innerHTML = M.map(([w,t]) => { const d = new Date(g.lmp + w*7*DAY), cls = w < g.w ? 'done' : w === g.w ? 'now' : ''; return `<li class="${cls}"><time>${esc(fmt(d))}</time><span>${esc(t)}</span></li>`; }).join('');
  const t = ymd(now()), up = posts.filter(p => p.kind === 'appt' && p.date >= t).sort((a,b) => a.date.localeCompare(b.date)).slice(0, 4);
  $('#planSec').hidden = !(S && S.due) || !up.length || !!(S && S.born);
  $('#upcoming').innerHTML = up.length ? up.map(p => `<li><time>${esc(fmt(pd(p.date), {weekday:'short', month:'short', day:'numeric'}))}</time><span>${esc(p.text)}</span></li>`).join('')
    : '<li><span class="note" style="grid-column:1/-1">No appointments yet. Post one below with the type set to Appointment.</span></li>';
}

function renderFeed(){
  const list = [...posts].sort((a,b) => b.date.localeCompare(a.date) || String(b.created_at).localeCompare(String(a.created_at)));
  $('#feed').innerHTML = list.length ? list.map(p => `<li><div class="meta"><span class="kind">${esc(KIND[p.kind] || 'Update')}</span><span>${esc(fmt(pd(p.date), {month:'short', day:'numeric', year:'numeric'}))}</span><span>· ${faceOf(p.author_email) ? av(faceOf(p.author_email).path, '', 'xs', '', '') : ''}${esc(who(p.author_email))}</span>${p.visibility === 'me' ? '<span class="vis">Just you</span>' : p.visibility === 'parents' ? '<span class="vis">' + esc('Just ' + (S && S.mom && S.partner ? S.mom + ' & ' + S.partner : 'the parents')) + '</span>' : ''}${(p.author_email === me || isAdmin()) ? `<button class="link del" data-id="${esc(p.id)}">Delete</button>` : ''}</div><p>${esc(p.text)}</p>${p.visibility === 'me' ? '' : reactBar(p.id)}</li>`).join('')
    : '<li class="note">No updates yet. Be the first to post!</li>';
}

function renderGuesses(){
  const pets = petList(), hasPets = pets.length > 0;
  document.querySelectorAll('.petcol').forEach(el => el.hidden = !hasPets);
  $('#g-petWrap').hidden = !hasPets;
  const sel = $('#g-pet'), want = sel.value || (guesses.find(x => x.email === me) || {}).pet_pick || '';
  sel.innerHTML = '<option value="">No guess</option>' + pets.map(p => `<option value="${esc(p.name)}">${esc(p.name)}</option>`).join('');
  sel.value = pets.some(p => p.name === want) ? want : '';
  const l = [...guesses].sort((a,b) => a.date.localeCompare(b.date));
  $('#guesses').innerHTML = l.length ? l.map(x => `<tr><td data-l="Who">${esc(who(x.email))}</td><td class="n" data-l="Date">${esc(fmt(pd(x.date), {month:'short', day:'numeric'}))}</td><td class="n" data-l="Weight">${esc(x.lb)} lb ${esc(x.oz || 0)} oz</td>${hasPets ? `<td data-l="Fur favorite">${esc(x.pet_pick || '')}</td>` : ''}<td data-l="Wild guess">${esc(x.extra || '')}</td></tr>`).join('')
    : `<tr><td colspan="${hasPets ? 5 : 4}" class="note">No guesses yet.</td></tr>`;
  const mine = guesses.find(x => x.email === me), f = $('#guessForm');
  if (mine && !f.dataset.filled) { $('#g-date').value = mine.date; $('#g-lb').value = mine.lb; $('#g-oz').value = mine.oz || 0; $('#g-extra').value = mine.extra || ''; f.dataset.filled = '1'; }
}

// ---------- Crew faces: photos, people and pets, and how everyone is related to the baby ----------
const KIN = [['grandma','Grandma'],['grandpa','Grandpa'],['great_grandma','Great-grandma'],['great_grandpa','Great-grandpa'],['aunt','Aunt'],['uncle','Uncle'],['cousin','Cousin'],['godparent','Godparent'],['friend','Family friend'],['other','Other']];
const FKIND = { pet: 'Pet', kid: 'Child', partner: 'Partner', other: 'Someone special' };
const isUrl = u => /^(https:|blob:|data:image)/.test(u || '');
const memberOf = e => members.find(m => m.email === e) || { email: e };
const dispName = m => m.display_name || String(m.email).split('@')[0];
const faceOf = e => faces.find(f => f.email === e && f.kind === 'me') || null;
const peopleOf = e => faces.filter(f => f.email === e && f.kind !== 'me');
const initials = n => { const w = String(n).replace(/\(.*?\)/g, '').trim().split(/\s+/).filter(Boolean); return ((w[0] || '?')[0] + (w.length > 1 ? w[w.length - 1][0] : '')).toUpperCase(); };
const tint = n => 't' + (1 + [...String(n)].reduce((a, c) => a + c.charCodeAt(0), 0) % 3);
// A round photo, or an initials circle until the photo is ready. hydrateFaces() swaps in photos fetched with signed URLs.
function av(path, label, cls, alt, fallback){
  const url = path && photoUrls[path], inner = fallback != null ? fallback : `<span aria-hidden="true">${esc(initials(label))}</span>`;
  if (isUrl(url)) return `<span class="av ${cls}"><img src="${esc(url)}" alt="${esc(alt || '')}" loading="lazy"></span>`;
  return `<span class="av ${cls} ${tint(label)}"${path ? ` data-fp="${esc(path)}" data-alt="${esc(alt || '')}"` : ''}>${inner}</span>`;
}
async function hydrateFaces(){
  try {
    const els = [...document.querySelectorAll('[data-fp]')], need = [...new Set(els.map(e => e.dataset.fp))].filter(x => !photoUrls[x]);
    if (need.length) { const { data } = await sb.storage.from('bump').createSignedUrls(need, 3600); (data || []).forEach(d => { if (d && d.path && d.signedUrl) photoUrls[d.path] = d.signedUrl; }); }
    els.forEach(e => { const u = photoUrls[e.dataset.fp]; if (isUrl(u)) { const i = document.createElement('img'); i.src = u; i.alt = e.dataset.alt || ''; i.loading = 'lazy'; e.replaceChildren(i); e.removeAttribute('data-fp'); } });
  } catch (err) {}
}
const relLabel = m => m.relation === 'mom' ? 'Mom' : m.relation === 'partner' ? (S && S.born ? 'Dad' : 'Dad-to-be') : '';
const sideLabel = v => v === 'mom' ? ((S && S.mom) || 'Mom') + '’s side' : v === 'dad' ? ((S && S.partner) || 'Dad') + '’s side' : v === 'both' ? 'Both sides' : '';
const kinTitle = m => m.kin === 'other' && m.kin_note ? m.kin_note : (KIN.find(k => k[0] === m.kin) || [, ''])[1];
const kinLine = m => [kinTitle(m), sideLabel(m.kin_side)].filter(Boolean).join(' · ');
const isParentM = m => m.relation === 'mom' || m.relation === 'partner';
function fillKin(kinEl, sideEl, m){
  kinEl.innerHTML = '<option value="">Not sure yet</option>' + KIN.map(([v, t]) => `<option value="${v}">${esc(t)}</option>`).join('');
  sideEl.innerHTML = '<option value="">Choose a side</option>' + ['mom', 'dad', 'both'].map(v => `<option value="${v}">${esc(sideLabel(v))}</option>`).join('');
  kinEl.value = m.kin || ''; sideEl.value = m.kin_side || '';
}
const faceOrder = (a, b) => { const r = m => m.relation === 'mom' ? 0 : m.relation === 'partner' ? 1 : 2; return r(a) - r(b) || dispName(a).localeCompare(dispName(b)); };

function renderCrew(){
  const nick = (S && S.nick) || 'Baby';
  $('#crewTitle').textContent = nick + '’s crew';
  const l = [...members].sort(faceOrder);
  $('#faces').innerHTML = l.map(m => {
    const nm = dispName(m), mine = m.email === me, f = faceOf(m.email), ppl = peopleOf(m.email), rl = relLabel(m), kl = kinLine(m);
    const shown = ppl.slice(0, 4), more = ppl.length - shown.length;
    const people = ppl.length ? `<span class="fp">${shown.map(x => `<span class="pp">${av(x.path, x.name, 'sm', x.name + (x.kind === 'pet' ? ', pet' : ''))}<i>${esc(x.name)}</i></span>`).join('')}${more > 0 ? `<span class="pp more" aria-label="${more} more">+${more}</span>` : ''}</span>` : '';
    const acts = mine ? `<div class="fmine">${facesOK ? `<button type="button" class="link" data-act="photo">${f ? 'Change photo' : 'Add your photo'}</button><button type="button" class="link" data-act="person">Add a person or pet</button>` : ''}${profOK && !isParentM(m) && !m.kin ? '<button type="button" class="link nudge" data-act="kin">Say how you’re related</button>' : ''}</div>` : '';
    return `<li class="fcard${rl ? ' first' : ''}"><button type="button" class="fopen" data-email="${esc(m.email)}" aria-label="${esc(nm + (mine ? ' (you)' : '') + ', open card')}">${av(f && f.path, nm, 'lg', f ? 'Photo of ' + nm : '')}<b class="fn">${esc(nm)}</b>${rl ? `<span class="fr">${esc(rl)}</span>` : ''}${kl ? `<span class="fk">${esc(kl)}</span>` : !rl ? '<span class="fk">Crew</span>' : ''}${people}</button>${acts}</li>`;
  }).join('');
  // The plain list is now the admin's "Manage the crew" card.
  $('#crewBox').hidden = !isAdmin();
  $('#crew').innerHTML = isAdmin() ? l.map(m => {
    const nm = esc(dispName(m));
    const sel = `<select class="rel" data-email="${esc(m.email)}" aria-label="Who ${nm} is to mom">${Object.entries(REL).map(([v,t]) => `<option value="${v}"${(m.relation||'crew') === v ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select>`;
    const kin = profOK && !isParentM(m) ? `<span class="kinsel"><select class="kinpick" data-email="${esc(m.email)}" data-f="kin" aria-label="What ${nm} is to the baby">${'<option value="">Kin: not set</option>' + KIN.map(([v, t]) => `<option value="${v}"${m.kin === v ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select><select class="kinpick" data-email="${esc(m.email)}" data-f="kin_side" aria-label="Which side ${nm} is on">${'<option value="">Side: not set</option>' + ['mom', 'dad', 'both'].map(v => `<option value="${v}"${m.kin_side === v ? ' selected' : ''}>${esc(sideLabel(v))}</option>`).join('')}</select></span>` : '';
    const rm = m.email !== me ? `<button class="link resend" data-email="${esc(m.email)}">Resend invite</button><button class="link rm" data-email="${esc(m.email)}">Remove</button>` : '<span class="you">You</span>';
    return `<li><div class="who"><b>${nm}</b>${m.role === 'admin' ? '<span class="kind">Admin</span>' : ''}<span class="e">${esc(m.email)}</span></div><div class="ctl">${sel}${kin}${rm}</div></li>`;
  }).join('') : '';
  if ($('#faceView').open) renderFaceView();
}

// The big card for one person.
let faceViewEmail = null;
function renderFaceView(){
  const m = memberOf(faceViewEmail), nm = dispName(m), f = faceOf(m.email), ppl = peopleOf(m.email), mine = m.email === me, rl = relLabel(m), kl = kinLine(m);
  const rmBtn = x => (mine || realAdmin()) && facesOK ? `<button type="button" class="link rmface" data-id="${esc(x.id)}" data-path="${esc(x.path)}" aria-label="Remove ${esc(x.name)}">Remove</button>` : '<span></span>';
  $('#faceViewBody').innerHTML = `<button type="button" class="fdx" data-close aria-label="Close">×</button>
    ${av(f && f.path, nm, 'xl', f ? 'Photo of ' + nm : '')}
    <div><h2 class="fn" id="fv-h">${esc(nm)}</h2>${rl ? `<div class="fr">${esc(rl)}</div>` : ''}${kl ? `<span class="kpill">${esc(kl)}</span>` : ''}${m.kin_note && m.kin !== 'other' ? `<div class="fk" style="margin-top:4px">${esc(m.kin_note)}</div>` : ''}</div>
    ${mine && facesOK ? `<p class="frow" style="justify-content:center;margin:0"><button type="button" class="link" data-act="photo">${f ? 'Change photo' : 'Add your photo'}</button>${f ? '<button type="button" class="link rmface" data-id="' + esc(f.id) + '" data-path="' + esc(f.path) + '">Remove my photo</button>' : ''}<button type="button" class="link" data-act="person">Add a person or pet</button></p>` : ''}
    ${ppl.length ? `<h4>${esc(nm.split(' ')[0])}’s people and pets</h4><ul class="plist">${ppl.map(x => `<li>${av(x.path, x.name, 'md', x.name + (x.kind === 'pet' ? ', pet' : ''))}<div><b>${esc(x.name)}</b><span class="s">${esc(FKIND[x.kind] || 'Someone special')}${x.note ? ' · ' + esc(x.note) : ''}</span></div>${rmBtn(x)}</li>`).join('')}</ul>` : `<p class="note" style="margin:0">${mine ? 'Add the people and pets you bring along.' : 'No people or pets added yet.'}</p>`}`;
  $('#faceView').setAttribute('aria-labelledby', 'fv-h');
  hydrateFaces();
}
function openFaceView(email){ faceViewEmail = email; renderFaceView(); const d = $('#faceView'); if (!d.open) d.showModal(); }
$('#faces').addEventListener('click', e => {
  const act = e.target.closest('[data-act]');
  if (act) { faceAct(act.dataset.act); return; }
  const o = e.target.closest('.fopen'); if (o) openFaceView(o.dataset.email);
});
$('#faceView').addEventListener('click', async e => {
  if (e.target === $('#faceView') || e.target.closest('[data-close]')) { $('#faceView').close(); return; }
  const act = e.target.closest('[data-act]'); if (act) { faceAct(act.dataset.act); return; }
  const b = e.target.closest('.rmface'); if (!b) return;
  if (!b.dataset.armed) { b.dataset.armed = '1'; b.textContent = 'Tap again to remove'; return; }
  await removeFace(b.dataset.id, b.dataset.path);
});
function faceAct(a){
  if (a === 'photo') $('#faceMeIn').click();
  else if (a === 'person') { $('#faceView').close(); $('#faceAddForm').reset(); $('#faceAdd').showModal(); $('#fa-file').focus(); }
  else if (a === 'kin') { $('#meCard').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' }); $('#mc-kin').focus({ preventScroll: true }); }
}
document.addEventListener('click', e => { if (e.target.matches('dialog.fdlg') && e.target.id !== 'welcomeDlg') e.target.close(); const c = e.target.closest('dialog [data-close]'); if (c && c.closest('dialog').id !== 'faceView') c.closest('dialog').close(); });
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : Date.now() + '-' + Math.random().toString(36).slice(2));
async function removeFace(id, path){
  await sb.storage.from('bump').remove([path]);
  const { error } = await sb.from('crew_faces').delete().eq('id', id);
  if (error) flash('Could not remove that'); else { flash('Removed'); await loadAll(); }
}
// Profile photo: one per person. Upload the new one, drop the old row, add the new row, then tidy the old file.
async function setMyPhoto(f){
  if (!f || !facesOK) return false;
  flash('Uploading…');
  try {
    const blob = await shrink(f, 800), path = `faces/${uid()}.jpg`, old = faceOf(me);
    const up = await sb.storage.from('bump').upload(path, blob, { contentType: 'image/jpeg' }); if (up.error) throw up.error;
    if (old) { const d = await sb.from('crew_faces').delete().eq('id', old.id); if (d.error) { sb.storage.from('bump').remove([path]); throw d.error; } }
    const ins = await sb.from('crew_faces').insert({ kind: 'me', name: dispName(memberOf(me)).slice(0, 40), path });
    if (ins.error) { sb.storage.from('bump').remove([path]); throw ins.error; }
    if (old) sb.storage.from('bump').remove([old.path]);
    flash('Photo updated'); await loadAll(); return true;
  } catch (err) { flash('Could not upload that photo'); return false; }
}
$('#faceMeIn').addEventListener('change', e => { const f = e.target.files && e.target.files[0]; e.target.value = ''; setMyPhoto(f); });
$('#faceAddForm').addEventListener('submit', async e => {
  e.preventDefault(); const f = $('#fa-file').files[0], name = $('#fa-name').value.trim(); if (!f || !name) return;
  const b = $('#faBtn'); busy(b, true);
  try {
    const blob = await shrink(f, 800), path = `faces/${uid()}.jpg`;
    const up = await sb.storage.from('bump').upload(path, blob, { contentType: 'image/jpeg' }); if (up.error) throw up.error;
    const ins = await sb.from('crew_faces').insert({ kind: $('#fa-kind').value, name, note: $('#fa-note').value.trim() || null, path });
    if (ins.error) { sb.storage.from('bump').remove([path]); throw ins.error; }
    $('#faceAdd').close(); flash('Added ' + name); await loadAll(); openFaceView(me);
  } catch (err) { flash('Could not add them. Try again.'); }
  busy(b, false);
});

// "You" card: your photo, name, and how you're related to the baby. Saved on your member row, so it follows you to any device.
function renderMeCard(){
  const m = memberOf(me), card = $('#meCard'), f = faceOf(me);
  card.hidden = !(facesOK || profOK) || !members.some(x => x.email === me);
  if (card.hidden) return;
  $('#mcAv').innerHTML = av(f && f.path, dispName(m), 'lg', f ? 'Your photo' : '');
  $('#mcName').textContent = dispName(m);
  $('#mcSub').textContent = relLabel(m) || kinLine(m) || 'Crew';
  $('#mcPhotoBtns').hidden = !facesOK; $('#mcPhoto').textContent = f ? 'Change photo' : 'Add your photo'; $('#mcRmPhoto').hidden = !f; if (f) { $('#mcRmPhoto').dataset.id = f.id; $('#mcRmPhoto').dataset.path = f.path; }
  $('#meForm').hidden = !profOK;
  $('#mc-kinWrap').hidden = isParentM(m);
  if (profOK && !$('#meForm').contains(document.activeElement)) { $('#mc-name').value = dispName(m); fillKin($('#mc-kin'), $('#mc-side'), m); $('#mc-note').value = m.kin_note || ''; }
}
$('#mcPhoto').addEventListener('click', () => $('#faceMeIn').click());
$('#mcRmPhoto').addEventListener('click', async e => { const b = e.currentTarget; if (!b.dataset.armed) { b.dataset.armed = '1'; b.textContent = 'Tap again to remove'; setTimeout(() => { delete b.dataset.armed; b.textContent = 'Remove photo'; }, 4000); return; } delete b.dataset.armed; b.textContent = 'Remove photo'; await removeFace(b.dataset.id, b.dataset.path); });
async function saveProfile(name, kin, side, note){
  const par = isParentM(memberOf(me));
  const { error } = await sb.rpc('set_my_profile', { name, side: par ? null : (side || null), kin: par ? null : (kin || null), note: par ? null : (note || null) });
  return !error;
}
$('#meForm').addEventListener('submit', async e => {
  e.preventDefault(); const b = $('#mcBtn'); busy(b, true);
  const ok = await saveProfile($('#mc-name').value.trim(), $('#mc-kin').value, $('#mc-side').value, $('#mc-note').value.trim());
  busy(b, false); if (ok) { flash('Saved'); await loadAll(); } else flash('Could not save that. Try again.');
});

// First-hello welcome: name, how you're related, optional photo. Skippable, shown once per person (remembered on the member row, and locally as a backup).
let welcomeOpen = false, welcomedNow = false;
window.BUMP_HOLD_TOUR = () => welcomeOpen;
const wlKey = () => 'bc:welcome:' + me;
function maybeWelcome(){
  if (welcomedNow || welcomeOpen || !profOK || viewMember() || !me) return;
  const m = memberOf(me); if (!members.some(x => x.email === me) || m.profile_done_at || store.get(wlKey())) return;
  welcomedNow = true;
  const d = $('#welcomeDlg'), par = isParentM(m), existing = !!store.get('bc:tour:' + me);
  $('#wl-name').value = dispName(m); fillKin($('#wl-kin'), $('#wl-side'), m); $('#wl-note').value = m.kin_note || '';
  $('#wl-kinWrap').hidden = par; $('#wl-photoWrap').hidden = !facesOK; $('#wl-photo').value = '';
  $('#wl-h').textContent = existing ? 'Tell the crew about you' : 'Welcome to ' + ((S && S.nick) || 'Baby') + '’s crew';
  $('#wl-sub').textContent = par ? 'Add your name and, if you like, a photo. You can change them any time on the Crew tab.' : 'Your name, how you’re related to the baby, and a photo if you like. You can change it any time on the Crew tab.';
  welcomeOpen = true; d.classList.toggle('dock', existing);
  if (existing) d.show(); else d.showModal();
  if (!existing) $('#wl-name').focus();
}
function closeWelcome(){ welcomeOpen = false; const d = $('#welcomeDlg'); d.close(); d.classList.remove('dock'); if (window.BumpTour) BumpTour.maybeAutoStart(); }
$('#wlSkip').addEventListener('click', async () => { store.set(wlKey(), '1'); closeWelcome(); await sb.rpc('skip_my_profile'); });
$('#welcomeDlg').addEventListener('cancel', e => { e.preventDefault(); $('#wlSkip').click(); });
$('#welcomeForm').addEventListener('submit', async e => {
  e.preventDefault(); const b = $('#wlBtn'); busy(b, true);
  const ok = await saveProfile($('#wl-name').value.trim(), $('#wl-kin').value, $('#wl-side').value, $('#wl-note').value.trim());
  if (!ok) { busy(b, false); flash('Could not save that. Try again.'); return; }
  store.set(wlKey(), '1');
  const f = !$('#wl-photoWrap').hidden && $('#wl-photo').files[0]; closeWelcome(); busy(b, false);
  flash('Welcome to the crew'); if (f) await setMyPhoto(f); else await loadAll();
});
$('#crew').addEventListener('change', async e => {
  const k = e.target.closest('.kinpick'); if (!k) return;
  const { error } = await sb.from('members').update({ [k.dataset.f]: k.value || null }).eq('email', k.dataset.email);
  if (error) flash('Could not update'); else { flash('Updated'); reload(); }
});

function fillEdit(){ if (!S) return; $('#e-mom').value = S.mom || ''; $('#e-partner').value = S.partner || ''; $('#e-due').value = S.due || ''; $('#e-nick').value = S.nick || ''; $('#e-born').value = S.born || ''; $('#e-pets').value = petsText(petList()); $('#e-name').value = S.baby_name || ''; $('#e-time').value = S.birth_time || ''; $('#e-lb').value = S.birth_lb ?? ''; $('#e-oz').value = S.birth_oz ?? ''; $('#e-len').value = S.birth_len ?? ''; }

// ---------- Data ----------
async function loadAll(){
  if (!sb || !me) return;
  const [r, s, p, g, m, rx, ph, nm, nv, td, np, sp, lt, le, nt, fs, mw, jr, idq, ivq, prq, cfq, prf] = await Promise.all([
    sb.rpc('my_role'),
    sb.from('settings').select('*').eq('id', 1).maybeSingle(),
    sb.from('posts').select('*').order('date', {ascending:false}).limit(500),
    sb.from('guesses').select('*'),
    sb.from('members').select('email,role,display_name,relation'),
    sb.from('reactions').select('*'),
    sb.from('photos').select('*').order('created_at', {ascending:false}),
    sb.from('names').select('*'),
    sb.from('name_votes').select('*'),
    sb.from('todos').select('*').order('created_at', {ascending:true}),
    sb.from('notif_prefs').select('*').eq('email', me).maybeSingle(),
    sb.from('song_picks').select('*').order('created_at', {ascending:true}),
    sb.from('letters').select('*').order('created_at', {ascending:true}),
    sb.rpc('letter_envelopes'),
    sb.from('notes').select('*').order('week', {ascending:true}),
    sb.from('firsts').select('*').order('happened_on', {ascending:true}),
    sb.from('mom_week').select('*').order('created_at', {ascending:true}),
    sb.from('journal').select('*').order('day', {ascending:false}).order('created_at', {ascending:false}).limit(300),
    sb.from('ideas').select('*').order('created_at', {ascending:false}),
    sb.from('idea_votes').select('*'),
    sb.from('playlist_requests').select('*').order('created_at', {ascending:true}),
    sb.from('crew_faces').select('*').order('created_at', {ascending:true}),
    sb.from('members').select('email,kin,kin_side,kin_note,profile_done_at'),
  ]);
  if (r.error) { flash('Could not connect. Check your internet.'); return; }
  role = r.data || null;
  if (!role) { $('#deniedEmail').textContent = me; show('#denied'); stopLive(); return; }
  show('#app');
  const prevDue = S && S.due;
  S = s.data || null; posts = p.data || []; guesses = g.data || []; members = m.data || []; reactions = rx.data || []; photos = ph.data || []; nameIdeas = nm.data || []; votes = nv.data || []; todos = td.data || []; myPrefs = np.data || null; picks = sp.data || []; letters = lt.data || []; envelopes = le.data || []; notes = nt.data || []; firsts = fs.data || []; momWeek = mw.data || []; journal = jr.data || []; ideas = idq.data || []; ideaVotes = ivq.data || []; plReqs = prq.data || [];
  // New in v34. If the database doesn't have these yet, the Crew page just works as it did before.
  facesOK = !cfq.error; faces = cfq.error ? [] : (cfq.data || []); profOK = !prf.error;
  if (profOK) (prf.data || []).forEach(k => { const mm = members.find(x => x.email === k.email); if (mm) { mm.kin = k.kin; mm.kin_side = k.kin_side; mm.kin_note = k.kin_note; mm.profile_done_at = k.profile_done_at; } });
  if (S && S.due !== prevDue) { viewWk = null; fillEdit(); }
  else if (S && !$('#detailsBox').open) fillEdit();
  $('#famRules').querySelectorAll('input').forEach(c => { c.checked = !S || S[c.dataset.fam] !== false; });
  render();
  maybeWelcome();
  loadHelp();
}
let loadT = null;
const reload = () => { clearTimeout(loadT); loadT = setTimeout(loadAll, 250); };

function startLive(){
  stopLive();
  channel = sb.channel('crew');
  ['posts','guesses','settings','members','reactions','photos','names','name_votes','todos','song_picks','letters','notes','firsts','mom_week','journal','ideas','idea_votes','playlist_requests'].forEach(t => channel.on('postgres_changes', {event:'*', schema:'public', table:t}, reload));
  channel.subscribe();
}
function stopLive(){ if (channel) { sb.removeChannel(channel); channel = null; } }

async function onSession(session){
  const email = session?.user?.email?.toLowerCase() || '';
  if (!email) { me = ''; role = null; stopLive(); show('#gate'); return; }
  if (email === me && booted) return;
  me = email; booted = true;
  show('#app'); $('#status').textContent = 'Loading…';
  await loadAll(); if (role) startLive();
}

// ---------- Events ----------
const busy = (btn, on, label) => { btn.disabled = on; if (label) btn.textContent = label; };
let pendingEmail = '';

$('#emailForm').addEventListener('submit', async e => {
  e.preventDefault(); $('#gateErr').textContent = '';
  const email = $('#l-email').value.trim().toLowerCase(), b = $('#emailBtn');
  busy(b, true, 'Checking…');
  try {
    const { data: ok, error } = await sb.rpc('is_invited', { e: email });
    if (error) throw error;
    if (!ok) { $('#gateErr').textContent = "That email isn't on the crew list. Ask whoever invited you to add it."; return; }
    const { error: err2 } = await sb.auth.signInWithOtp({ email, options: { shouldCreateUser: true } });
    if (err2) throw err2;
    pendingEmail = email; $('#sentTo').textContent = email;
    $('#emailForm').hidden = true; $('#codeForm').hidden = false; $('#l-code').focus();
  } catch (err) {
    $('#gateErr').textContent = /rate|seconds/i.test(err.message || '') ? 'Too many codes requested. Wait a minute and try again.' : 'Could not send a code. Try again in a moment.';
  } finally { busy(b, false, 'Send my code'); }
});
$('#codeForm').addEventListener('submit', async e => {
  e.preventDefault(); $('#gateErr').textContent = '';
  const b = $('#codeBtn'); busy(b, true, 'Signing in…');
  const { error } = await sb.auth.verifyOtp({ email: pendingEmail, token: $('#l-code').value.trim(), type: 'email' });
  busy(b, false, 'Sign in');
  if (error) $('#gateErr').textContent = 'That code did not work or has expired. Check it, or go back and send a new one.';
});
$('#backBtn').addEventListener('click', () => { $('#codeForm').hidden = true; $('#emailForm').hidden = false; $('#gateErr').textContent = ''; $('#l-code').value = ''; });
const signOut = async () => { stopLive(); await sb.auth.signOut(); booted = false; me = ''; supFor = null; S = null; posts = guesses = members = []; show('#gate'); $('#codeForm').hidden = true; $('#emailForm').hidden = false; };
$('#signOut').addEventListener('click', signOut); $('#deniedOut').addEventListener('click', signOut);

async function saveSettings(o, btn){
  busy(btn, true);
  const { error } = await sb.from('settings').upsert({ id: 1, ...o, updated_at: new Date().toISOString() });
  busy(btn, false);
  if (error) flash('Could not save. Only admins can change details.'); else { flash('Saved'); reload(); }
}
$('#setup').addEventListener('submit', e => { e.preventDefault(); saveSettings({ mom: $('#s-mom').value.trim(), partner: $('#s-partner').value.trim(), due: $('#s-due').value, nick: $('#s-nick').value.trim(), born: null, pets: parsePets($('#s-pets').value) }, e.submitter || $('#setup .btn')); });
$('#editForm').addEventListener('submit', e => { e.preventDefault(); saveSettings({ mom: $('#e-mom').value.trim(), partner: $('#e-partner').value.trim(), due: $('#e-due').value, nick: $('#e-nick').value.trim(), born: $('#e-born').value || null, pets: parsePets($('#e-pets').value), baby_name: $('#e-name').value.trim() || null, birth_time: $('#e-time').value.trim() || null, birth_lb: $('#e-lb').value === '' ? null : Number($('#e-lb').value), birth_oz: $('#e-oz').value === '' ? null : Number($('#e-oz').value), birth_len: $('#e-len').value === '' ? null : Number($('#e-len').value) }, e.submitter || $('#editForm .btn')); });

document.querySelectorAll('.tabs button').forEach(b => b.addEventListener('click', () => { supFor = b.dataset.for; renderWeek(gest(S.due)); }));
$('#help').addEventListener('change', e => { const c = e.target; if (c.dataset.k) store.set(c.dataset.k, c.checked ? '1' : null); });
// First day of last period + 280 days = estimated due date.
document.querySelectorAll('input[data-due]').forEach(inp => inp.addEventListener('change', () => {
  if (!inp.value) return; const t = pd(inp.value); t.setDate(t.getDate() + 280);
  const due = document.getElementById(inp.dataset.due); due.value = ymd(t);
}));
$('#prev').addEventListener('click', () => { viewWk = Math.max(4, viewWk-1); renderWeek(gest(S.due)); });
$('#next').addEventListener('click', () => { viewWk = Math.min(40, viewWk+1); renderWeek(gest(S.due)); });
$('#todayBtn').addEventListener('click', () => { viewWk = null; render(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#lightbox').hidden) { closeLb(); return; } if (curTab() === 'stats' && !$('#wbw').hidden && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) { if (e.key === 'ArrowLeft') $('#sPrev').click(); if (e.key === 'ArrowRight') $('#sNext').click(); return; } if (curTab() !== 'home' || $('#weekSec').hidden || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return; if (e.key === 'ArrowLeft') $('#prev').click(); if (e.key === 'ArrowRight') $('#next').click(); });

$('#p-date').value = ymd(now());
// The post box stays one line until someone starts writing, so posts show on the first screen.
const postOpen = on => $('#postForm').classList.toggle('compact', !on);
$('#postForm').addEventListener('focusin', () => postOpen(true));
$('#postForm').addEventListener('focusout', () => setTimeout(() => { if (!$('#postForm').contains(document.activeElement) && !$('#p-text').value.trim()) postOpen(false); }, 150));
$('#postForm').addEventListener('submit', async e => {
  e.preventDefault(); const text = $('#p-text').value.trim(); if (!text) return;
  const b = $('#postForm .btn'); busy(b, true);
  const who_ = $('#p-notify').value, vis = who_ === 'me' ? 'me' : who_ === 'parents' ? 'parents' : 'everyone', notify = who_ === 'quiet' || who_ === 'me' ? 'none' : who_ === 'parents' ? 'parents' : 'everyone';
  const { error } = await sb.from('posts').insert({ kind: $('#p-kind').value, date: $('#p-date').value, text, notify, visibility: vis });
  busy(b, false);
  if (error) flash('Could not post. Try again.'); else { $('#p-text').value = ''; $('#p-text').blur(); postOpen(false); flash('Posted'); reload(); }
});
$('#feed').addEventListener('click', async e => {
  const b = e.target.closest('.del'); if (!b) return;
  if (!b.dataset.armed) { b.dataset.armed = '1'; b.textContent = 'Tap again to delete'; return; }
  const { error } = await sb.from('posts').delete().eq('id', b.dataset.id);
  if (error) flash('Could not delete'); else reload();
});
$('#feed').addEventListener('click', async e => {
  const b = e.target.closest('.rx'); if (!b) return;
  const on = b.classList.contains('on'), id = b.dataset.id, k = b.dataset.k;
  const q = on ? sb.from('reactions').delete().eq('post_id', id).eq('email', me).eq('kind', k) : sb.from('reactions').insert({ post_id: id, kind: k });
  const { error } = await q; if (error) flash('Could not react'); else reload();
});
async function uploadBump(f, w){
  if (!f || !S) return;
  flash('Uploading…');
  try {
    const blob = await shrink(f), path = `week-${String(w).padStart(2,'0')}/${Date.now()}.jpg`;
    const up = await sb.storage.from('bump').upload(path, blob, { contentType: 'image/jpeg' }); if (up.error) throw up.error;
    const ins = await sb.from('photos').insert({ week: w, path }); if (ins.error) throw ins.error;
    flash('Photo added'); reload();
  } catch (err) { flash('Could not upload that photo'); }
}
$('#photoIn').addEventListener('change', e => { const f = e.target.files && e.target.files[0]; e.target.value = ''; uploadBump(f, viewWk); });
$('#tlIn').addEventListener('change', e => { const f = e.target.files && e.target.files[0]; e.target.value = ''; if (S) uploadBump(f, Number($('#tlWeek').value) || Math.min(Math.max(gest(S.due).w, 1), 45)); });
$('#tlWeek').addEventListener('change', () => { tlPicked = true; renderTlBtn(); });
$('#photoBox').addEventListener('click', async e => {
  const b = e.target.closest('.delph'); if (!b) return;
  if (!b.dataset.armed) { b.dataset.armed = '1'; b.textContent = 'Tap again to remove'; return; }
  await sb.storage.from('bump').remove([b.dataset.path]);
  const { error } = await sb.from('photos').delete().eq('id', b.dataset.id);
  if (error) flash('Could not remove'); else reload();
});
// ---------- Duplicate check for songs and books ----------
// "Here Comes the Sun (Remastered)" by "The Beatles" matches "here comes the sun" by "beatles".
const NUMW = ['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'];
const normT = x => String(x || '').normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s*[\(\[].*?[\)\]]/g, '').replace(/\s+(feat|ft)\.?\s.*$/, '').replace(/^the\s+/, '').replace(/&/g, 'and').replace(/[^a-z0-9]+/g, ' ').trim().replace(/\b(zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\b/g, w => String(NUMW.indexOf(w)));
const sameArtist = (a, b) => { a = normT(a); b = normT(b); return !a || !b || a === b || a.includes(b) || b.includes(a); };
// Returns where the song or book already is, or null.
function findDup(kind, title, artist){
  const t = normT(title), book = kind === 'book', hit = [];
  const look = (w, x, label) => { if (x && normT(x.t) === t && sameArtist(x.a, artist)) hit.push({ w, t: x.t, label }); };
  for (let w = 1; w <= 45; w++) {
    if (book) look(w, FUN.books[w], 'the weekly book');
    else { look(w, FUN.songs[w], 'the weekly song'); look(w, FUN.songs[w] && FUN.songs[w].bonus, 'the weekly song'); look(w, FUN.becky && FUN.becky[w], FUN.auntieLabel || "Auntie's pick"); }
  }
  picks.filter(p => (p.kind === 'book') === book).forEach(p => { if (normT(p.title) === t && sameArtist(p.artist, artist)) hit.push({ w: p.week, t: p.title, label: who(p.email) === 'You' ? 'your pick' : who(p.email) + "'s pick" }); });
  return hit[0] || null;
}
const dupMsg = d => `Already on the list: “${d.t}”, week ${d.w} (${d.label}).`;
// A message under a form, where the person is looking (flash only shows on Home).
function formMsg(form, m){
  let el = form.nextElementSibling;
  if (!el || !el.classList.contains('formmsg')) { el = document.createElement('p'); el.className = 'note formmsg'; el.setAttribute('role', 'status'); el.style.margin = '8px 0 0'; form.after(el); }
  el.textContent = m; clearTimeout(el._t); el._t = setTimeout(() => { el.textContent = ''; }, 6000);
}
$('#trackForm').addEventListener('submit', async e => {
  e.preventDefault(); if (!S) return;
  const title = $('#tr-title').value.trim(), artist = $('#tr-artist').value.trim(); if (!title || !artist) return;
  const dup = findDup('track', title, artist); if (dup) { formMsg(e.target, dupMsg(dup)); return; }
  const week = Math.min(Math.max(curWeek(gest(S.due)), 4), 42);
  const { error } = await sb.from('song_picks').insert({ week, title, artist, kind: 'track' });
  if (error) { flash('Could not add that song'); return; }
  $('#tr-title').value = ''; $('#tr-artist').value = ''; flash('Added to the soundtrack'); reload();
});
$('#tracks').addEventListener('click', async e => {
  const b = e.target.closest('.rmtrack'); if (!b) return;
  if (!b.dataset.armed) { b.dataset.armed = '1'; b.textContent = 'Remove?'; b.style.fontSize = '13px'; return; }
  const { error } = await sb.from('song_picks').delete().eq('id', b.dataset.id); if (error) flash('Could not remove'); else reload();
});
let pickKind = 'song';
document.querySelectorAll('.pkkind button').forEach(b => b.addEventListener('click', () => {
  pickKind = b.dataset.k; document.querySelectorAll('.pkkind button').forEach(x => x.setAttribute('aria-checked', String(x === b)));
  $('#pkTitleL').textContent = pickKind === 'book' ? 'Book title' : 'Song title'; $('#pkArtistL').textContent = pickKind === 'book' ? 'Author' : 'Artist';
}));
$('#pickForm').addEventListener('submit', async e => {
  e.preventDefault(); const title = $('#pk-title').value.trim(), artist = $('#pk-artist').value.trim(), week = Number($('#pickForm').dataset.week);
  if (!title || !artist || !week) return;
  const dup = findDup(pickKind, title, artist); if (dup) { formMsg(e.target, dupMsg(dup)); return; }
  const { error } = await sb.from('song_picks').insert({ week, title, artist, kind: pickKind });
  if (error) flash('Could not add that'); else { $('#pk-title').value = ''; $('#pk-artist').value = ''; $('.addpick').open = false; flash('Added to week ' + week); reload(); }
});
$('#picks').addEventListener('click', async e => {
  const b = e.target.closest('.rmpick'); if (!b) return;
  if (!b.dataset.armed) { b.dataset.armed = '1'; b.textContent = 'Tap again'; return; }
  const { error } = await sb.from('song_picks').delete().eq('id', b.dataset.id); if (error) flash('Could not remove'); else reload();
});
$('#copyList').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText($('#copyList').dataset.text || ''); $('#copyMsg').textContent = 'Copied. Paste it into a playlist or a text.'; }
  catch (e) { $('#copyMsg').textContent = 'Copying is blocked here; long-press the list to copy it.'; }
});
$('#guessForm').addEventListener('submit', async e => {
  e.preventDefault(); const b = $('#guessForm .btn'); busy(b, true);
  const { error } = await sb.from('guesses').upsert({ email: me, date: $('#g-date').value, lb: Number($('#g-lb').value), oz: Number($('#g-oz').value || 0), extra: $('#g-extra').value.trim() || null, pet_pick: $('#g-pet').value || null, updated_at: new Date().toISOString() });
  busy(b, false); if (error) flash('Could not save your guess'); else { flash('Guess saved'); reload(); }
});
$('#inviteForm').addEventListener('submit', async e => {
  e.preventDefault(); const b = $('#inviteForm .btn'); busy(b, true);
  const email = $('#i-email').value.trim().toLowerCase();
  const { error } = await sb.from('members').upsert({ email, display_name: $('#i-name').value.trim(), role: $('#i-role').value, relation: $('#i-rel').value });
  busy(b, false);
  if (error) { flash('Could not add them. Only admins can invite.'); return; }
  $('#i-email').value = ''; $('#i-name').value = ''; reload();
  flash('Added ' + email + '. Sending their welcome email…');
  flash(await sendWelcome(email));
});
async function sendWelcome(email){
  try {
    const { data, error } = await sb.functions.invoke('welcome', { body: { email } });
    if (error) return 'Added, but the welcome email did not send. Try Resend invite.';
    if (data && data.ok) return 'Welcome email sent to ' + email;
    if (data && data.reason === 'joined') return email + ' has already signed in, so no invite is needed.';
    if (data && data.reason === 'rate') return 'Too many emails this hour. Try again later.';
    return 'The welcome email did not send. Try Resend invite.';
  } catch (e) { return 'The welcome email did not send. Try Resend invite.'; }
}
$('#crew').addEventListener('change', async e => {
  const s2 = e.target.closest('.rel'); if (!s2) return;
  const { error } = await sb.from('members').update({ relation: s2.value }).eq('email', s2.dataset.email);
  if (error) flash('Could not update'); else { flash('Updated'); if (s2.dataset.email === me) supFor = null; reload(); }
});
$('#crew').addEventListener('click', async e => {
  const rs = e.target.closest('.resend');
  if (rs) { rs.disabled = true; rs.textContent = 'Sending…'; const msg = await sendWelcome(rs.dataset.email); flash(msg); rs.textContent = /^Welcome email sent/.test(msg) ? 'Sent' : 'Resend invite'; rs.disabled = false; return; }
  const b = e.target.closest('.rm'); if (!b) return;
  if (!b.dataset.armed) { b.dataset.armed = '1'; b.textContent = 'Tap again to remove'; return; }
  const { error } = await sb.from('members').delete().eq('email', b.dataset.email);
  if (error) flash('Could not remove'); else reload();
});

// ---------- Tabs ----------
const TABS = ['home','stats','updates','photos','lists','crew','ideas','music','feed'];
const curTab = () => { const t = location.hash.slice(1); return TABS.includes(t) ? t : 'home'; };
let lastTab = null;
function route(){
  const t = curTab();
  TABS.forEach(k => { $('#scr-' + k).hidden = k !== t; });
  document.querySelectorAll('#tabbar a').forEach(a => { if (a.dataset.tab === t) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  if (t !== lastTab) { toTop(); lastTab = t; }
  if (t === 'updates') { store.set(`bc:seen:${me}`, String(Date.now())); renderUnread(); }
  if (t === 'photos' && S) renderTimeline(); else if (flipT) flipStop();
  if (t === 'home') drawForest();
  if (t === 'feed') { feedPageN = 40; renderFeedPage(); }
  if (t === 'stats') drawTape();
  if (t === 'ideas') { store.set(`bc:ideas:${me}`, String(Date.now())); markNewsSeen(); renderIdeas(); }
}
addEventListener('hashchange', route);
// Every nav tap lands at the top of that page, including tapping the page you're already on.
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
function toTop(smooth){
  const go = () => window.scrollTo({ top: 0, left: 0, behavior: smooth ? 'smooth' : 'instant' });
  go(); requestAnimationFrame(go); setTimeout(go, 60);
}
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (!a) return;
  const t = a.getAttribute('href').slice(1);
  if (TABS.includes(t) && t === curTab()) { e.preventDefault(); toTop(true); }
});

// Unread dot on Updates: posts by other people since you last opened it.
const stamp = x => { const n = Date.parse(x); return isNaN(n) ? Number(x) || 0 : n; };
function renderUnread(){
  const seen = Number(store.get(`bc:seen:${me}`) || 0);
  $('#updDot').hidden = curTab() === 'updates' || !posts.some(p => p.author_email !== me && stamp(p.created_at) > seen);
}

// ---------- Header: forest + couple photo ----------
// Seasonal touches for the header woods. Each season has a date window (month*100+day, inclusive; a window may wrap past New Year).
// Try one any day with ?season=<id> in the address, or ?season=none to turn them off.
const SEASONS = [
  { id: 'lights', from: 1127, to: 106 } // string lights, from the day after Thanksgiving through Twelfth Night
];
function season(d = new Date()){
  const q = new URLSearchParams(location.search).get('season');
  if (q) return SEASONS.find(x => x.id === q) || null;
  const md = (d.getMonth() + 1) * 100 + d.getDate();
  return SEASONS.find(x => x.from <= x.to ? md >= x.from && md <= x.to : md >= x.from || md <= x.to) || null;
}
// A strand of bulbs draped across one tier of a tree. Apex at (x, top), base corners at x ± wd/2 on bot.
function garland(x, top, bot, wd, r, rnd, glow){
  const at = f => [top + f * (bot - top), f * wd / 2];
  const f1 = .55 + rnd() * .2, f2 = .7 + rnd() * .2, flip = rnd() < .5 ? -1 : 1;
  const [y1, h1] = at(f1), [y2, h2] = at(f2);
  const ax = x + flip * -h1 * .9, ay = y1, bx = x + flip * h2 * .9, by = y2;
  const cx = (ax + bx) / 2, cy = Math.max(ay, by) + (bot - top) * .12;
  const pt = t => [(1 - t) ** 2 * ax + 2 * (1 - t) * t * cx + t * t * bx, (1 - t) ** 2 * ay + 2 * (1 - t) * t * cy + t * t * by];
  const n = Math.max(3, Math.round(Math.hypot(bx - ax, by - ay) / (r * 4.2)));
  const cols = ['#ffcf5a', '#ff5f5f', '#5fc9ff', '#7fdc7a', '#ff9bd0', '#ffcf5a'];
  let wire = `<path d="M${ax.toFixed(1)} ${ay.toFixed(1)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)}" class="wire"/>`, b = '';
  for (let i = 0; i < n; i++) {
    const [px, py] = pt((i + .5) / n), c = cols[Math.floor(rnd() * cols.length)];
    const delay = (-rnd() * 3).toFixed(2), dur = (2.2 + rnd() * 1.8).toFixed(2);
    b += `<g class="bulb" style="animation-delay:${delay}s;animation-duration:${dur}s">` + (glow ? `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${(r * 2.6).toFixed(1)}" fill="${c}" opacity=".2"/>` : '') + `<circle cx="${px.toFixed(1)}" cy="${(py + r * .5).toFixed(1)}" r="${r}" fill="${c}"/></g>`;
  }
  return wire + b;
}
function drawForest(){
  const svg = $('#forest'), W2 = svg.clientWidth, H2 = svg.clientHeight; if (!W2) return;
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const layers = [[.16, 70, 34], [.26, 96, 46], [.42, 122, 60]];
  let h = '<defs><linearGradient id="mist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--bg)" stop-opacity="0"/><stop offset="1" stop-color="var(--bg)" stop-opacity=".9"/></linearGradient></defs>';
  const sea = season(), lit = sea && sea.id === 'lights';
  // The lights use their own random stream, so the trees stay put whether or not they're decorated.
  let seed2 = 11; const rnd2 = () => (seed2 = (seed2 * 16807) % 2147483647) / 2147483647;
  let star = null;
  layers.forEach(([op, maxH, gap], li) => {
    let x = -10 - rnd() * gap, d = '', deco = '';
    while (x < W2 + 20) {
      const th = maxH * (.55 + rnd() * .45), tw = th * (.42 + rnd() * .12), base = H2 - li * 6;
      for (let t = 0; t < 3; t++) {
        const top = base - th + t * th * .22, bot = base - th * (.5 - t * .25), wd = tw * (.55 + t * .25);
        d += `M${(x).toFixed(1)} ${top.toFixed(1)}L${(x + wd / 2).toFixed(1)} ${bot.toFixed(1)}L${(x - wd / 2).toFixed(1)} ${bot.toFixed(1)}Z`;
        if (lit && li > 0) deco += garland(x, top, bot, wd, li === 2 ? 2.3 : 1.6, rnd2, li === 2);
      }
      if (lit && li === 2 && x > W2 * .5 && x < W2 - 20 && (!star || th > star[2])) star = [x, base - th, th];
      d += `M${(x - 2).toFixed(1)} ${base}h4v-${(th * .14).toFixed(1)}h-4Z`;
      x += gap * (.6 + rnd() * .8);
    }
    h += `<path d="${d}" fill="var(--rose)" fill-opacity="${op}"/>`;
    if (deco) h += `<g class="lights${li < 2 ? ' far' : ''}">${deco}</g>`;
    if (li < 2) h += `<rect x="0" y="${H2 * .35}" width="${W2}" height="${H2 * .65}" fill="url(#mist)" opacity=".55"/>`;
  });
  // A star on the tallest tree up front.
  if (star) {
    const [sx, sy] = star, R = 7, pts = [];
    for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? R * .45 : R; pts.push(`${(sx + rr * Math.cos(a)).toFixed(1)},${(sy - 2 + rr * Math.sin(a)).toFixed(1)}`); }
    h += `<g class="lights"><circle cx="${sx.toFixed(1)}" cy="${(sy - 2).toFixed(1)}" r="${R * 2}" fill="#ffcf5a" opacity=".22"/><polygon points="${pts.join(' ')}" fill="#ffcf5a"/></g>`;
  }
  // The fur siblings, sitting at the edge of the woods.
  const pets = petList();
  if (pets.length) {
    const size = W2 < 560 ? 30 : 38, start = Math.min(W2 * .62, W2 - pets.length * (size + 4) - 16);
    pets.forEach((p, i) => {
      const sz = size * 1.2, x = start + i * (size + 8), y = H2 - sz - 1;
      const inner = petSVG(p).replace('<svg viewBox="0 0 40 40">', '').replace('</svg>', '');
      h += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(sz / 40).toFixed(3)})" style="color:var(--rose)"><title>${esc(p.name)}</title>${inner}</g>`;
    });
  }
  svg.setAttribute('viewBox', `0 0 ${W2} ${H2}`);
  svg.innerHTML = h;
}
const forestRO = new ResizeObserver(drawForest); forestRO.observe($('#forest'));

async function renderCouple(){
  const fig = $('#couple'), has = S && S.couple_path;
  fig.hidden = !(has || isAdmin()) || !S;
  if (!S) return;
  $('#coupleCap').textContent = S.mom ? (S.partner ? S.mom + ' & ' + S.partner : S.mom) : 'The parents';
  $('#coupleBtn').hidden = !isAdmin();
  $('#coupleBtn').textContent = has ? 'Change photo' : 'Add photo';
  const ph = $('#couplePh');
  if (!has) { ph.innerHTML = '<span>Add a photo of the two of them</span>'; ph.dataset.path = ''; return; }
  if (ph.dataset.path === S.couple_path) return;
  ph.dataset.path = S.couple_path;
  const url = await photoUrl(S.couple_path);
  if (ph.dataset.path !== S.couple_path) return;
  ph.innerHTML = /^(https:|blob:|data:image)/.test(url) ? `<img src="${esc(url)}" alt="${esc($('#coupleCap').textContent)}">` : '<span>Could not load the photo.</span>';
}
$('#coupleIn').addEventListener('change', async e => {
  const f = e.target.files && e.target.files[0]; e.target.value = ''; if (!f || !S) return;
  flash('Uploading…');
  try {
    const blob = await shrink(f), path = `couple/${Date.now()}.jpg`, old = S.couple_path;
    const up = await sb.storage.from('bump').upload(path, blob, { contentType: 'image/jpeg' }); if (up.error) throw up.error;
    const r = await sb.from('settings').update({ couple_path: path }).eq('id', 1); if (r.error) throw r.error;
    if (old) sb.storage.from('bump').remove([old]);
    flash('Photo updated'); reload();
  } catch (err) { flash('Could not upload that photo'); }
});

// ---------- Photo timeline ----------
let tlPicked = false, tlByWeek = {};
function renderTlBtn(){
  if (!S) return;
  const cur = Math.min(Math.max(gest(S.due).w, 1), 45), w = Number($('#tlWeek').value) || cur;
  $('#tlBtn').textContent = w === cur ? (tlByWeek[cur] ? 'Add another week ' + cur + ' photo' : "Add this week's photo") : 'Add a week ' + w + ' photo';
}
async function renderTimeline(){
  if (!S) return;
  const g = gest(S.due), cur = Math.min(Math.max(g.w, 1), 45), byWeek = {};
  photos.forEach(p => { (byWeek[p.week] = byWeek[p.week] || []).push(p); });
  const weeks = Object.keys(byWeek).map(Number).sort((a, b) => b - a);
  const sel = $('#tlWeek'), keep = tlPicked ? Number(sel.value) : cur;
  sel.innerHTML = Array.from({length: cur}, (_, i) => cur - i).map(w => `<option value="${w}"${w === keep ? ' selected' : ''}>${w === cur ? w + ' (now)' : w}</option>`).join('');
  tlByWeek = byWeek; renderTlBtn();
  const items = [];
  if (!byWeek[cur]) items.push(`<li class="todo"><button type="button" data-add="1"><span class="noimg">Week ${cur} is waiting<br>for its photo</span><span class="cap">Week ${cur}</span></button></li>`);
  weeks.forEach(w => byWeek[w].forEach((p, i) => items.push(`<li><button type="button" data-path="${esc(p.path)}" data-w="${w}"><span class="noimg" data-img="${esc(p.path)}"></span><span class="cap">Week ${w}${byWeek[w].length > 1 ? ' · ' + (i + 1) : ''}</span></button></li>`)));
  $('#timeline').innerHTML = items.join('') || '<li class="empty">No photos yet.</li>';
  const paths = photos.map(p => p.path).filter(p => !photoUrls[p]);
  if (paths.length && sb.storage.from('bump').createSignedUrls) {
    const { data } = await sb.storage.from('bump').createSignedUrls(paths, 3600);
    (data || []).forEach(d => { if (d && d.path && d.signedUrl) photoUrls[d.path] = d.signedUrl; });
  }
  for (const el of document.querySelectorAll('#timeline [data-img]')) {
    const url = photoUrls[el.dataset.img] || await photoUrl(el.dataset.img);
    if (/^(https:|blob:|data:image)/.test(url)) { const img = document.createElement('img'); img.src = url; img.alt = 'Bump photo'; img.loading = 'lazy'; el.replaceWith(img); }
  }  renderFlip();
}
// ---------- Flipbook: watch the bump grow ----------
// One photo per week (the newest from that week), oldest first. Shown once there are two weeks to flip between.
let flipFrames = [], flipI = -1, flipT = null;
function renderFlip(){
  const byW = {};
  [...photos].sort((a, b) => stamp(a.created_at) - stamp(b.created_at)).forEach(p => { if (photoUrls[p.path]) byW[p.week] = p; });
  const frames = Object.keys(byW).map(Number).sort((a, b) => a - b).map(w => ({ w, path: byW[w].path }));
  const same = frames.length === flipFrames.length && frames.every((f, i) => f.path === flipFrames[i].path);
  flipFrames = frames; $('#flipCard').hidden = frames.length < 2;
  if (frames.length < 2) { flipStop(); return; }
  if (!same || flipI < 0) flipI = frames.length - 1;
  const r = $('#flipRange'); r.max = String(frames.length - 1);
  $('#flipCount').textContent = 'Weeks ' + frames[0].w + ' to ' + frames[frames.length - 1].w;
  flipShow(Math.min(flipI, frames.length - 1));
}
function flipShow(i){
  const f = flipFrames[i]; if (!f) return; flipI = i;
  const img = $('#flipImg'), url = photoUrls[f.path] || '';
  if (/^(https:|blob:|data:image)/.test(url) && img.getAttribute('src') !== url) img.src = url;
  img.alt = 'Bump photo, week ' + f.w;
  $('#flipWk').textContent = 'Week ' + f.w;
  const r = $('#flipRange'); r.value = String(i); r.setAttribute('aria-valuetext', 'Week ' + f.w);
  $('#flipPrev').disabled = i <= 0; $('#flipNext').disabled = i >= flipFrames.length - 1;
}
function flipStop(){ clearInterval(flipT); flipT = null; $('#flipPlay').textContent = 'Play'; $('#flipPlay').setAttribute('aria-pressed', 'false'); }
function flipPlay(){
  if (flipT) { flipStop(); return; }
  if (flipI >= flipFrames.length - 1) flipShow(0);
  $('#flipPlay').textContent = 'Pause'; $('#flipPlay').setAttribute('aria-pressed', 'true');
  // Slower when someone prefers less motion, so each week can be taken in.
  const ms = matchMedia('(prefers-reduced-motion: reduce)').matches ? 1600 : 700;
  flipT = setInterval(() => { if (flipI >= flipFrames.length - 1) { flipStop(); return; } flipShow(flipI + 1); }, ms);
}
// Warm the cache so playback doesn't stutter on a phone.
const flipWarm = () => flipFrames.forEach(f => { const u = photoUrls[f.path]; if (u) { const i = new Image(); i.src = u; } });
$('#flipPlay').addEventListener('click', () => { flipWarm(); flipPlay(); });
$('#flipPrev').addEventListener('click', () => { flipStop(); flipShow(flipI - 1); });
$('#flipNext').addEventListener('click', () => { flipStop(); flipShow(flipI + 1); });
$('#flipRange').addEventListener('input', e => { flipStop(); flipShow(Number(e.target.value)); });
$('#flipCard').addEventListener('keydown', e => { if (e.target.tagName === 'INPUT') return; if (e.key === 'ArrowLeft' && flipI > 0) { e.preventDefault(); flipStop(); flipShow(flipI - 1); } if (e.key === 'ArrowRight' && flipI < flipFrames.length - 1) { e.preventDefault(); flipStop(); flipShow(flipI + 1); } });
$('#timeline').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.add) { $('#tlIn').click(); return; }
  const url = photoUrls[b.dataset.path]; if (!url) return;
  $('#lbImg').src = url; $('#lbImg').alt = 'Bump photo, week ' + b.dataset.w; $('#lbCap').textContent = 'Week ' + b.dataset.w;
  $('#lightbox').hidden = false; $('#lbClose').focus();
});
const closeLb = () => { $('#lightbox').hidden = true; $('#lbImg').removeAttribute('src'); };
$('#lbClose').addEventListener('click', closeLb);
$('#lightbox').addEventListener('click', e => { if (e.target === $('#lightbox')) closeLb(); });

// ---------- View as (admins) ----------
function renderViewAs(){
  const v = viewMember(), box = $('#viewAsBox');
  box.hidden = !realAdmin();
  if (realAdmin()) {
    const cur = $('#va-who').value;
    $('#va-who').innerHTML = '<optgroup label="Sample people"><option value="__crew">Crew member (family &amp; friends)</option><option value="__crewadmin">Crew admin</option></optgroup><optgroup label="Real people">' + members.filter(m => m.email !== me).map(m => `<option value="${esc(m.email)}">${esc(m.display_name || m.email)} (${esc(REL[m.relation] || REL.crew)}${m.role === 'admin' ? ', admin' : ''})</option>`).join('') + '</optgroup>';
    if (cur) $('#va-who').value = cur;
  }
  document.body.classList.toggle('viewing', !!v);
  $('#viewBar').hidden = !v;
  if (v) $('#vaName').textContent = v.display_name || v.email;
}
function setViewAs(email){
  viewAs = email || null; supFor = null;
  try { email ? sessionStorage.setItem('bc-viewas', email) : sessionStorage.removeItem('bc-viewas'); } catch (e) {}
  render(); route();
}
$('#viewAsForm').addEventListener('submit', e => { e.preventDefault(); const v = $('#va-who').value; if (v) { setViewAs(v); location.hash = '#home'; } });
$('#vaExit').addEventListener('click', () => setViewAs(null));
// While previewing, nothing gets saved.
document.addEventListener('submit', e => {
  if (!viewMember() || e.target.closest('#viewAsForm')) return;
  e.preventDefault(); e.stopImmediatePropagation(); flash("You're previewing, so nothing was saved.");
}, true);

// ---------- Ideas: feedback from the crew ----------
const IDEA_KIND = { wish: "I'd love to see", better: 'Could be better', fun: 'Fun idea', broken: "Something's off" };
const IDEA_ST = { new: 'Open', planned: 'Planned', done: 'Done', notnow: 'Not now' };
let ideaKind = 'wish', ideaFilter = 'open';
const NEWS = window.BUMP_NEWS || [];
let newsAll = false;
// ---------- Crew feed: what everyone's been up to ----------
// Built from what this person can already see (the database only sends them what they're allowed to see).
let feedPrev = null;
const feedKey = () => `bc:feed:${me}`;
const ago = t => { const m = Math.round((Date.now() - t) / 6e4); if (m < 1) return 'now'; if (m < 60) return m + 'm'; const h = Math.round(m / 60); if (h < 24) return h + 'h'; const d = Math.round(h / 24); return d < 7 ? d + 'd' : fmt(new Date(t)); };
function feedItems(){
  const mom = (S && S.mom) || 'Mom', out = [];
  const add = (t, icon, html, quote, href, e) => { const n = stamp(t); if (n) out.push({ t: n, icon, html, quote, href, e, mine: e === me }); };
  const by = e => `<b>${esc(who(e))}</b>`;
  posts.forEach(p => add(p.created_at, p.kind === 'appt' ? '📅' : p.kind === 'first' ? '⭐' : '💬', `${by(p.author_email)} posted ${p.kind === 'appt' ? 'an appointment' : p.kind === 'first' ? 'a first' : 'an update'}${p.visibility === 'me' ? ' (just you)' : p.visibility === 'parents' ? ' (just the parents)' : ''}`, p.text, '#updates', p.author_email));
  photos.forEach(p => add(p.created_at, '📷', `${by(p.author_email)} added a week ${p.week} photo`, '', '#photos', p.author_email));
  firsts.forEach(f => add(f.created_at, '⭐', `${by(f.email)} added a first`, f.title, '#photos', f.email));
  momWeek.forEach(m => { const k = (MW_KINDS.find(x => x[0] === m.kind) || [, m.kind])[1]; add(m.created_at, '🍓', `${m.email === me ? 'You' : esc(mom)} added to this week: ${esc(k)}`, m.text, '#home', m.email); });
  picks.forEach(p => add(p.created_at, p.kind === 'book' ? '📚' : '🎵', `${by(p.email)} added a ${p.kind === 'book' ? 'book' : 'song'}`, p.kind === 'book' ? p.title : `${p.title} · ${p.artist}`, p.kind === 'book' ? '#lists' : '#music', p.email));
  shownNames().forEach(n => add(n.created_at, '✏️', `${by(n.email)} suggested a name${n.private ? ' (just you two)' : ''}`, '', '#lists', n.email));
  guesses.forEach(g => add(g.updated_at, '🎲', `${by(g.email)} entered the baby pool`, '', '#lists', g.email));
  ideas.filter(i => !i.private).forEach(i => add(i.created_at, '💡', `${by(i.email)} shared an idea`, i.body, '#ideas', i.email));
  members.forEach(m => m.added_at && add(m.added_at, '👋', `${by(m.email)} joined the crew`, '', '#crew', m.email));
  const n = NEWS[0]; if (n) add(n.date + 'T12:00:00', '✨', `Bump Crew got an update: ${esc(n.title)}`, '', '#ideas');
  return out.sort((a, b) => b.t - a.t);
}
const feedRow = (x, fresh) => `<li${fresh ? ' class="new"' : ''}><a href="${x.href}"><span class="fi" aria-hidden="true">${(x.e && faceOf(x.e)) ? av(faceOf(x.e).path, '', '', '', x.icon) : x.icon}</span><span class="ft">${x.html}${x.quote ? `<span class="fq">${esc(x.quote)}</span>` : ''}</span><time>${esc(ago(x.t))}</time></a></li>`;
const isFresh = x => feedPrev && x.t > feedPrev && !x.mine;
function renderCrewFeed(){
  if (feedPrev === null) feedPrev = Number(store.get(feedKey()) || 0);
  const all = feedItems(), nNew = all.filter(isFresh).length;
  $('#feedBand').hidden = !all.length;
  $('#feedTitle').innerHTML = 'From the crew' + (nNew ? `<span class="feedn">${nNew} new</span>` : '');
  const top = all[0];
  $('#feedLast').textContent = top ? top.html.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&') : '';
  // Collapsed unless you opened it last time.
  if (store.get(`bc:feedopen:${me}`) === '1') $('#feedBox').open = true;
  $('#feedList').innerHTML = all.slice(0, 4).map(x => feedRow(x, isFresh(x))).join('');
  if (curTab() === 'feed') renderFeedPage();
  // Anything you've now seen won't count as new next time you open the app.
  if (all.length && !viewMember()) store.set(feedKey(), String(Math.max(Date.now(), all[0].t)));
}
$('#feedBox').addEventListener('toggle', () => store.set(`bc:feedopen:${me}`, $('#feedBox').open ? '1' : '0'));
let feedPageN = 40;
function renderFeedPage(){
  const all = feedItems(), list = all.slice(0, feedPageN);
  const k = x => x.toDateString(), today = new Date(), yest = new Date(); yest.setDate(yest.getDate() - 1);
  const day = t => { const d = new Date(t); return k(d) === k(today) ? 'Today' : k(d) === k(yest) ? 'Yesterday' : fmt(d, {weekday:'long', month:'long', day:'numeric'}); };
  let html = '', cur = null;
  list.forEach(x => { const d = day(x.t); if (d !== cur) { html += (cur ? '</ol>' : '') + `<h2>${esc(d)}</h2><ol class="feedlist">`; cur = d; } html += feedRow(x, isFresh(x)); });
  if (cur) html += '</ol>';
  $('#feedPage').innerHTML = html || '<p class="note">Nothing yet. Once the crew starts posting, it all shows up here.</p>';
  $('#feedPageMore').hidden = all.length <= list.length;
}
$('#feedPageMore').addEventListener('click', () => { feedPageN += 40; renderFeedPage(); });

function renderNews(){
  const seen = store.get(`bc:news:${me}`), latest = NEWS[0];
  const fresh = !!latest && seen !== latest.id;
  // Someone brand new doesn't need a "what's new" card: mark it seen the first time.
  if (latest && seen === null) store.set(`bc:news:${me}`, latest.id);
  $('#newsBand').hidden = true;
  if (latest) $('#newsCardTitle').textContent = latest.title;
  const list = newsAll ? NEWS : NEWS.slice(0, 2);
  $('#newsList').innerHTML = list.map(n => `<li><time>${esc(fmt(pd(n.date), {month:'long', day:'numeric', year:'numeric'}))}</time><b>${esc(n.title)}</b><ul>${n.items.map(t => `<li>${esc(t)}</li>`).join('')}</ul></li>`).join('');
  $('#newsMore').hidden = NEWS.length <= 2;
  $('#newsMore').textContent = newsAll ? 'Show just the latest' : `See all ${NEWS.length} updates`;
}
const markNewsSeen = () => { if (NEWS[0]) store.set(`bc:news:${me}`, NEWS[0].id); $('#newsBand').hidden = true; };
$('#newsCardX').addEventListener('click', markNewsSeen);
$('#newsMore').addEventListener('click', () => { newsAll = !newsAll; renderNews(); if (!newsAll) $('#newsTitle').scrollIntoView({ block: 'start' }); });
function renderIdeas(){
  renderNews();
  const admins = members.filter(m => m.role === 'admin' && m.email !== me).map(m => m.display_name || m.email.split('@')[0]);
  $('#ideaPrivLabel').textContent = admins.length ? 'Keep it private: only ' + joinNames(admins) + ' will see it' : 'Keep it private';
  const seen = Number(store.get(`bc:ideas:${me}`) || 0);
  $('#ideaDot').hidden = curTab() === 'ideas' || (!ideas.some(i => i.email !== me && stamp(i.created_at) > seen) && (!NEWS[0] || [null, NEWS[0].id].includes(store.get(`bc:news:${me}`))));
  const inF = i => ideaFilter === 'open' ? i.status === 'new' : ideaFilter === 'planned' ? i.status === 'planned' : (i.status === 'done' || i.status === 'notnow');
  const list = ideas.filter(inF).map(i => ({...i, v: ideaVotes.filter(v => v.idea_id === i.id)})).sort((a, b) => b.v.length - a.v.length || String(b.created_at).localeCompare(String(a.created_at)));
  $('#ideaList').innerHTML = list.length ? list.map(i => {
    const mine = i.v.some(v => v.email === me);
    const st = isAdmin() ? `<select class="ideast" data-id="${esc(i.id)}" aria-label="Status">${Object.entries(IDEA_ST).map(([k, t]) => `<option value="${k}"${i.status === k ? ' selected' : ''}>${t}</option>`).join('')}</select>` : (i.status !== 'new' ? `<span class="kind st">${esc(IDEA_ST[i.status])}</span>` : '');
    return `<li><div class="main"><span class="ik">${esc(IDEA_KIND[i.kind] || 'Idea')}${i.private ? ' · Private' : ''}</span><span class="ib">${esc(i.body)}</span><span>From ${esc(who(i.email))} · ${esc(fmt(new Date(i.created_at)))}</span></div><div class="acts"><button class="pillbtn ivote${mine ? ' on' : ''}" data-id="${esc(i.id)}" aria-pressed="${mine}" aria-label="Plus one">+1 ${i.v.length || ''}</button>${st}${(i.email === me || isAdmin()) ? `<button class="link idel" data-id="${esc(i.id)}">Remove</button>` : ''}</div></li>`;
  }).join('') : `<li class="empty">${ideaFilter === 'open' ? 'No open ideas yet. Be the first!' : ideaFilter === 'planned' ? 'Nothing planned yet.' : 'Nothing done yet.'}</li>`;
}
document.querySelectorAll('.ideakinds button').forEach(b => b.addEventListener('click', () => {
  ideaKind = b.dataset.k; document.querySelectorAll('.ideakinds button').forEach(x => x.setAttribute('aria-checked', String(x === b)));
  $('#idea-body').placeholder = { wish: 'A countdown to the baby shower', better: 'The photos load slowly for me', fun: 'A guess-the-baby-food game', broken: 'The date picker looks off on my phone' }[ideaKind];
}));
document.querySelectorAll('.ideafilter button').forEach(b => b.addEventListener('click', () => {
  ideaFilter = b.dataset.f; document.querySelectorAll('.ideafilter button').forEach(x => x.setAttribute('aria-selected', String(x === b))); renderIdeas();
}));
$('#ideaForm').addEventListener('submit', async e => {
  e.preventDefault();
  const body = $('#idea-body').value.trim(); if (!body) return;
  const b = $('#ideaForm .btn'); busy(b, true);
  const { error } = await sb.from('ideas').insert({ kind: ideaKind, body, private: $('#idea-private').checked, status: 'new' });
  busy(b, false);
  if (error) { flash('Could not send that'); return; }
  $('#idea-body').value = ''; $('#idea-private').checked = false; flash('Thanks! Sent.'); reload();
});
$('#ideaList').addEventListener('click', async e => {
  const v = e.target.closest('.ivote');
  if (v) { const on = v.classList.contains('on'); const { error } = on ? await sb.from('idea_votes').delete().eq('idea_id', v.dataset.id).eq('email', me) : await sb.from('idea_votes').insert({ idea_id: v.dataset.id }); if (error) flash('Could not vote'); else reload(); return; }
  const d = e.target.closest('.idel'); if (!d) return;
  if (!d.dataset.armed) { d.dataset.armed = '1'; d.textContent = 'Tap again to remove'; return; }
  const { error } = await sb.from('ideas').delete().eq('id', d.dataset.id);
  if (error) flash('Could not remove'); else reload();
});
$('#ideaList').addEventListener('change', async e => {
  const s2 = e.target.closest('.ideast'); if (!s2) return;
  const { error } = await sb.from('ideas').update({ status: s2.value }).eq('id', s2.dataset.id);
  if (error) flash('Could not update'); else { flash('Marked ' + IDEA_ST[s2.value].toLowerCase()); reload(); }
});

// ---------- Mom's week: cravings, can't-stands and the rest ----------
const MW_KINDS = [['craving','Craving'],['cant',"Can't stand"],['symptom','Symptom of the week'],['mood','Mood'],['loving','Loving'],['sleep','Sleep report'],['weird','Weirdest moment']];
let mwAdding = null;
function renderMomWeek(w, isNow){
  const card = $('#momWk'), isMom = myRel() === 'mom', items = momWeek.filter(x => x.week === w), mom = (S && S.mom) || 'Mom';
  card.hidden = !isMom && !items.length; if (card.hidden) return;
  $('#mwTitle').textContent = isMom ? (isNow ? "This week, you're…" : 'Week ' + w + ", you were…") : (isNow ? 'This week, ' + mom + "'s…" : 'Week ' + w + ', ' + mom + ' was…');
  $('#mwNote').textContent = isMom ? 'Only you can add to this. Everyone sees it.' : '';
  // Filled categories (and the one being added to) are tiles; the empty ones wait in one row of small buttons.
  const open = ([k]) => items.some(x => x.kind === k) || mwAdding === k;
  $('#mwMore').innerHTML = isMom ? MW_KINDS.filter(x => !open(x)).map(([k, label]) => `<button type="button" class="add" data-k="${k}">+ ${esc(label)}</button>`).join('') : '';
  $('#mwMore').hidden = !$('#mwMore').innerHTML;
  $('#mwList').hidden = !MW_KINDS.some(open);
  $('#mwList').innerHTML = MW_KINDS.map(([k, label]) => {
    const its = items.filter(x => x.kind === k);
    if (!open([k])) return '';
    const chips = its.map(x => `<span class="it">${esc(x.text)}${isMom ? `<button type="button" class="mwdel" data-id="${esc(x.id)}" aria-label="Remove ${esc(x.text)}">×</button>` : ''}</span>`).join('');
    const add = !isMom ? '' : mwAdding === k ? `<form class="addin" data-k="${k}"><input maxlength="120" required aria-label="${esc(label)}" autocomplete="off"><button class="btn">Add</button></form>` : `<button type="button" class="add" data-k="${k}">+ Add</button>`;
    return `<div><dt>${esc(label)}</dt><dd>${chips}${add}</dd></div>`;
  }).join('');
  const f = $('#mwList .addin input'); if (f) f.focus();
}
$('#mwMore').addEventListener('click', e => { const a = e.target.closest('.add'); if (!a) return; mwAdding = a.dataset.k; renderMomWeek(viewWk, S && viewWk === Math.min(Math.max(gest(S.due).w, 4), 40)); });
$('#mwList').addEventListener('click', async e => {
  const a = e.target.closest('.add'); if (a) { mwAdding = a.dataset.k; renderMomWeek(viewWk, S && viewWk === Math.min(Math.max(gest(S.due).w, 4), 40)); return; }
  const d = e.target.closest('.mwdel'); if (!d) return;
  const { error } = await sb.from('mom_week').delete().eq('id', d.dataset.id);
  if (error) flash('Could not remove'); else reload();
});
// Walking away from an empty add box folds that category back into the row of buttons.
$('#mwList').addEventListener('focusout', e => { const f = e.target.closest('.addin'); if (!f) return; setTimeout(() => { if (mwAdding && !f.contains(document.activeElement) && !f.querySelector('input').value.trim()) { mwAdding = null; renderMomWeek(viewWk, S && viewWk === Math.min(Math.max(gest(S.due).w, 4), 40)); } }, 200); });
$('#mwList').addEventListener('keydown', e => { if (e.key === 'Escape' && e.target.closest('.addin')) { e.stopPropagation(); e.target.value = ''; e.target.blur(); } });
$('#mwList').addEventListener('submit', async e => {
  e.preventDefault();
  const f = e.target.closest('.addin'), text = f.querySelector('input').value.trim(); if (!text) return;
  const { error } = await sb.from('mom_week').insert({ week: viewWk, kind: f.dataset.k, text });
  if (error) { flash('Could not add that'); return; }
  mwAdding = null; reload();
});

// ---------- Journal (mom and dad) ----------
const J_PROMPTS = ['How are you feeling about all of it today?', 'What do you want to remember about this week?', 'What surprised you lately?', 'What are you most looking forward to?', "What's been hard?", 'What do you hope this baby gets from you?', 'What made you laugh this week?'];
const J_SHARE = { me: 'Private', parents: 'Just you two', crew: 'Shared with the crew' };
function renderJournal(){
  const rel = myRel(), isParent = rel === 'mom' || rel === 'partner', sec = $('#journalSec');
  sec.hidden = !isParent && !journal.length; if (sec.hidden) return;
  const mom = (S && S.mom) || 'Mom', dad = (S && S.partner) || 'Dad', other = rel === 'mom' ? dad : mom;
  $('#jSub').textContent = isParent ? 'Write for yourself. Each entry stays private unless you choose to share it with ' + other + ' or the whole crew.' : 'Entries ' + mom + ' and ' + dad + ' chose to share.';
  $('#jForm').hidden = !isParent;
  $('#j-share-parents').textContent = 'Me and ' + other;
  if (!$('#j-day').value) $('#j-day').value = ymd(now());
  $('#jPrompt').textContent = J_PROMPTS[Math.floor(now() / DAY) % J_PROMPTS.length];
  const lmp = S && S.due ? pd(S.due) - 280 * DAY : null;
  const list = [...journal].sort((a, b) => String(b.day).localeCompare(String(a.day)) || String(b.created_at).localeCompare(String(a.created_at)));
  $('#jList').innerHTML = list.length ? list.map(j => {
    const mine = j.email === me, wk = lmp ? Math.max(0, Math.floor((pd(j.day) - lmp) / (7 * DAY))) : null;
    const tag = isParent ? `<span class="tag">${esc(mine || j.share !== 'parents' ? J_SHARE[j.share] : 'Shared with you')}</span>` : '';
    return `<li><div class="jm"><span>${esc(fmt(pd(j.day), {weekday:'short', month:'long', day:'numeric'}))}${wk !== null && !(S && S.born) ? ' · week ' + wk : ''}</span><span>${esc(who(j.email))}</span>${tag}${mine ? `<button class="link jdel" data-id="${esc(j.id)}">Delete</button>` : ''}</div><p class="jb">${esc(j.body)}</p></li>`;
  }).join('') : '<li class="empty">Nothing written yet.</li>';
}
$('#jForm').addEventListener('submit', async e => {
  e.preventDefault();
  const body = $('#j-body').value.trim(); if (!body) return;
  const b = $('#jForm .btn'); busy(b, true);
  const { error } = await sb.from('journal').insert({ body, day: $('#j-day').value, share: $('#j-share').value });
  busy(b, false);
  if (error) { flash('Could not save that'); return; }
  $('#j-body').value = ''; $('#j-share').value = 'me'; flash('Saved'); reload();
});
$('#jList').addEventListener('click', async e => {
  const b = e.target.closest('.jdel'); if (!b) return;
  if (!b.dataset.armed) { b.dataset.armed = '1'; b.textContent = 'Tap again to delete'; return; }
  const { error } = await sb.from('journal').delete().eq('id', b.dataset.id);
  if (error) flash('Could not delete'); else reload();
});

// ---------- Baby's firsts ----------
function renderFirsts(){
  const list = [...firsts].sort((a, b) => String(a.happened_on).localeCompare(String(b.happened_on)) || String(a.created_at).localeCompare(String(b.created_at)));
  $('#firstList').innerHTML = list.length ? list.map(f => `<li><time>${esc(fmt(pd(f.happened_on), {month:'long', day:'numeric', year:'numeric'}))}${S && S.due && !S.born ? ' · week ' + Math.max(0, Math.floor((pd(f.happened_on) - (pd(S.due) - 280*DAY)) / (7*DAY))) : ''}</time><b>${esc(f.title)}</b>${f.note ? `<p>${esc(f.note)}</p>` : ''}<span class="by">Added by ${esc(who(f.email))}${(f.email === me || isAdmin()) ? ` · <button class="link delfirst" data-id="${esc(f.id)}">Remove</button>` : ''}</span></li>`).join('')
    : '<li class="empty">Nothing yet. The heartbeat is usually first.</li>';
  if (!$('#f-date').value) $('#f-date').value = ymd(now());
}
$('#firstForm').addEventListener('submit', async e => {
  e.preventDefault();
  const title = $('#f-title').value.trim(), date = $('#f-date').value, note = $('#f-note').value.trim();
  if (!title || !date) return;
  const { error } = await sb.from('firsts').insert({ title, happened_on: date, note: note || null });
  if (error) { flash('Could not add that'); return; }
  $('#f-title').value = ''; $('#f-note').value = ''; flash('Added'); reload();
});
$('#firstList').addEventListener('click', async e => {
  const b = e.target.closest('.delfirst'); if (!b) return;
  if (!b.dataset.armed) { b.dataset.armed = '1'; b.textContent = 'Tap again to remove'; return; }
  const { error } = await sb.from('firsts').delete().eq('id', b.dataset.id);
  if (error) flash('Could not remove'); else reload();
});

// ---------- The big reveal ----------
const revealKey = () => 'bc-reveal-' + (S && S.reveal_at);
function revealSeen(){ try { return localStorage.getItem(revealKey()) === '1'; } catch (e) { return false; } }
function renderReveal(){
  const on = !!(S && S.reveal_at && S.reveal_text), card = $('#revealCard');
  $('#revealBand').hidden = !on;
  if (on) {
    const parents = S.mom ? (S.partner ? S.mom + ' & ' + S.partner : S.mom) : 'The parents';
    $('#revealText').textContent = S.reveal_text;
    const open = revealSeen();
    card.classList.toggle('open', open);
    $('#revealKicker').textContent = open ? 'From ' + parents : parents + ' have news';
    card.setAttribute('aria-label', open ? S.reveal_text : parents + ' have news. Tap to open.');
  }
  const box = $('#revealBox'); box.hidden = !isAdmin() || !(S && S.due);
  if (!box.hidden) {
    $('#rvUndoWrap').hidden = !on;
    $('#rvBtn').textContent = on ? 'Update the news' : 'Reveal to everyone';
    if (on && document.activeElement !== $('#rv-text')) $('#rv-text').value = S.reveal_text;
  }
}
$('#revealCard').addEventListener('click', () => {
  if ($('#revealCard').classList.contains('open')) return;
  try { localStorage.setItem(revealKey(), '1'); } catch (e) {}
  confetti(); renderReveal();
});
$('#revealForm').addEventListener('submit', async e => {
  e.preventDefault();
  const text = $('#rv-text').value.trim(); if (!text) return;
  const first = !(S && S.reveal_at);
  if (first && !$('#rvBtn').dataset.armed) { $('#rvBtn').dataset.armed = '1'; $('#rvBtn').textContent = 'Tap again to tell everyone'; return; }
  delete $('#rvBtn').dataset.armed;
  const { error } = await sb.from('settings').update({ reveal_text: text, reveal_at: first ? new Date().toISOString() : S.reveal_at }).eq('id', 1);
  if (error) { flash('Could not save the reveal'); return; }
  if (first) await sb.from('posts').insert({ kind: 'update', date: ymd(now()), text: 'Big news! Open the app to see it.', notify: 'everyone' });
  flash(first ? 'Revealed!' : 'Updated'); reload();
});
$('#rvUndo').addEventListener('click', async e => {
  const b = e.currentTarget;
  if (!b.dataset.armed) { b.dataset.armed = '1'; b.textContent = 'Tap again to take it back'; return; }
  delete b.dataset.armed; b.textContent = 'Take the reveal back';
  const { error } = await sb.from('settings').update({ reveal_text: null, reveal_at: null }).eq('id', 1);
  if (error) flash('Could not undo'); else { $('#rv-text').value = ''; reload(); }
});

// ---------- Helping hands: the first weeks home ----------
// Day 1 is the day the baby is born. Before that, dates are estimated from the due date.
// Needs update 14 (help_slots). Until it runs, the Help list and the Home card stay hidden.
let helps = [], helpOK = null, helpAll = false, helpAdding = null;
async function loadHelp(){
  if (!sb || !me) return;
  const { data, error } = await sb.from('help_slots').select('*').order('created_at', {ascending:true});
  helpOK = !error; helps = error ? [] : (data || []);
  renderHelp();
}
const helpBase = () => S && (S.born || S.due) ? pd(S.born || S.due) : null;
const helpDate = d => { const b = helpBase(); return b ? new Date(b.getFullYear(), b.getMonth(), b.getDate() + d - 1) : null; };
const helpToday = () => S && S.born ? Math.round((now() - pd(S.born)) / DAY) + 1 : 0;
function helpKinds(){
  const dog = petList().find(p => p.kind === 'dog'), pets = petList();
  return [['meal', 'Dinner'], ['groceries', 'Groceries'], ['pets', dog ? 'Walk ' + dog.name : pets.length ? 'The pets' : 'Pet care'], ['chores', 'Laundry & chores'], ['visit', 'A short visit']];
}
const helpLabel = k => (helpKinds().find(x => x[0] === k) || [k, k])[1];
const canEditHelpNote = () => isAdmin() || isParentRel();
function helpChip(x){
  const rm = x.email === me || isAdmin() || isParentRel();
  return `<span class="hs"><span><b>${esc(helpLabel(x.kind))}</b> · ${esc(who(x.email))}${x.note ? ': ' + esc(x.note) : ''}</span>${rm ? `<button type="button" class="hsdel" data-id="${esc(x.id)}" aria-label="Remove ${esc(helpLabel(x.kind))} from ${esc(who(x.email))}">×</button>` : '<span style="width:8px"></span>'}</span>`;
}
function renderHelp(){
  const ok = !!(helpOK && S && S.due), tab = $('#helpTab');
  tab.hidden = !ok;
  if (!ok) { if (!$('#pane-help').hidden) $('#scr-lists .seg [data-pane=names]').click(); $('#helpBand').hidden = true; return; }
  const born = !!S.born, nick = S.nick || 'the baby', mom = S.mom || 'Mom', dad = S.partner || 'Dad', td = helpToday();
  $('#helpSub').textContent = born
    ? `Day 1 was ${fmt(pd(S.born), {weekday:'long', month:'long', day:'numeric'})}. Pick a day and sign up for dinner, groceries, the pets, chores or a visit.`
    : `Sign up now for dinner, groceries, ${helpLabel('pets').toLowerCase().replace(/^walk/, 'walking')}, chores or a visit. Days count from the day ${nick} is born. Until then the dates are a guess from the due date, and they'll shift by themselves.`;
  $('#helpNote').innerHTML = S.help_note ? `<blockquote class="helpnote"><p>${esc(S.help_note)}</p><span>${esc(mom + ' & ' + dad)}</span></blockquote>` : '';
  const ed = $('#helpNoteEdit'); ed.hidden = !canEditHelpNote();
  if (!ed.hidden) { $('#helpNoteSum').textContent = S.help_note ? 'Change the note' : 'Add a note for the crew'; if (document.activeElement !== $('#hn-text') && !ed.open) $('#hn-text').value = S.help_note || ''; }
  const start = born ? Math.min(Math.max(1, td), 42) : 1, span = helpAll ? 28 : 14, end = Math.min(42, start + span - 1);
  const rows = [];
  for (let d = start; d <= end; d++) {
    const dt = helpDate(d), its = helps.filter(x => x.day === d), mealTaken = its.some(x => x.kind === 'meal');
    const when = dt ? fmt(dt, {weekday:'short', month:'short', day:'numeric'}) + (born ? '' : ' (est.)') : '';
    const form = helpAdding === d ? `<form class="hsform" data-day="${d}"><div><label for="hk-${d}">I'll help with</label><select id="hk-${d}" name="kind">${helpKinds().map(([k, l]) => `<option value="${k}"${k === 'meal' && mealTaken ? ' disabled' : ''}${(k === 'meal' && !mealTaken) || (k === 'groceries' && mealTaken) ? ' selected' : ''}>${esc(l)}${k === 'meal' && mealTaken ? ' (taken)' : ''}</option>`).join('')}</select></div><div><label for="hn-${d}">A note (optional)</label><input id="hn-${d}" name="note" maxlength="140" autocomplete="off" placeholder="Chicken enchiladas, around 5"></div><button class="btn">Sign up</button><button type="button" class="link hscancel">Cancel</button></form>`
      : `<button type="button" class="hsadd" data-day="${d}">+ Sign up</button>`;
    rows.push(`<li${born && d === td ? ' class="today"' : ''}><div class="hdh"><b>Day ${d}</b><span>${esc(when)}</span>${born && d === td ? '<span class="now">Today</span>' : ''}</div><div class="hslots">${its.map(helpChip).join('')}${form}</div></li>`);
  }
  $('#helpDays').innerHTML = rows.join('');
  $('#helpMore').hidden = !helpAll && end >= 42;
  $('#helpMore').textContent = helpAll ? 'Show fewer days' : 'Show more days';
  const f = $('#helpDays .hsform select'); if (f && helpAdding && !$('#helpDays').dataset.focused) { f.focus(); $('#helpDays').dataset.focused = '1'; }
  // Home: once the baby is here, the next six weeks start with today's helpers.
  const band = $('#helpBand'); band.hidden = !(born && td >= 1 && td <= 42);
  if (!band.hidden) {
    const tday = helps.filter(x => x.day === td), tmw = helps.filter(x => x.day === td + 1);
    $('#htKick').textContent = (S.baby_name || S.nick || 'Baby') + ' is ' + (td === 1 ? 'one day old' : (td - 1) + (td - 1 === 1 ? ' day old' : ' days old'));
    $('#htTitle').textContent = 'Day ' + td + ' home';
    const line = (x, when) => `<li>${when} <b>${esc(helpLabel(x.kind))}</b> from ${esc(who(x.email))}${x.note ? ': ' + esc(x.note) : ''}</li>`;
    $('#htList').innerHTML = (tday.length ? tday.map(x => line(x, 'Today:')).join('') : '<li class="note">Nobody has signed up for today yet.</li>') + tmw.map(x => line(x, 'Tomorrow:')).join('');
    $('#htGo').textContent = tday.length ? 'See the sign-up' : 'Sign up to help';
  }
}
$('#helpDays').addEventListener('click', async e => {
  const a = e.target.closest('.hsadd'); if (a) { helpAdding = Number(a.dataset.day); delete $('#helpDays').dataset.focused; renderHelp(); return; }
  if (e.target.closest('.hscancel')) { const d = helpAdding; helpAdding = null; renderHelp(); const b = $(`#helpDays .hsadd[data-day="${d}"]`); if (b) b.focus(); return; }
  const x = e.target.closest('.hsdel'); if (!x) return;
  if (!x.dataset.armed) { x.dataset.armed = '1'; x.textContent = 'Remove?'; return; }
  if (viewMember()) { flash("You're previewing, so nothing was saved."); return; }
  const { error } = await sb.from('help_slots').delete().eq('id', x.dataset.id);
  if (error) flash('Could not remove that'); else { flash('Removed'); loadHelp(); }
});
$('#helpDays').addEventListener('submit', async e => {
  e.preventDefault();
  const f = e.target.closest('.hsform'); if (!f) return;
  const day = Number(f.dataset.day), kind = f.kind.value, note = f.note.value.trim();
  const { error } = await sb.from('help_slots').insert({ day, kind, note: note || null });
  if (error) { flash(/duplicate|unique/i.test(error.message || '') ? 'Someone just took dinner that day. Pick something else?' : 'Could not sign you up. Try again.'); loadHelp(); return; }
  helpAdding = null; flash(`Thank you! You're down for ${helpLabel(kind).toLowerCase()} on day ${day}.`); loadHelp();
});
$('#helpDays').addEventListener('keydown', e => { if (e.key === 'Escape' && e.target.closest('.hsform')) { e.stopPropagation(); e.target.closest('.hsform').querySelector('.hscancel').click(); } });
$('#helpMore').addEventListener('click', () => { helpAll = !helpAll; renderHelp(); });
$('#helpNoteForm').addEventListener('submit', async e => {
  e.preventDefault();
  const { error } = await sb.rpc('set_help_note', { t: $('#hn-text').value });
  if (error) { flash('Could not save the note'); return; }
  $('#helpNoteEdit').open = false; flash('Note saved'); reload();
});
// "See the sign-up" on Home opens Lists on the Help list.
document.addEventListener('click', e => { const a = e.target.closest('[data-go-pane]'); if (!a) return; const b = $('#scr-lists .seg [data-pane="' + a.dataset.goPane + '"]'); if (b) setTimeout(() => b.click(), 0); });

// ---------- Lists: names, to-do, registry ----------
const KINDN = {any:'Either', girl:'Girl', boy:'Boy'};
// Private names (Max's idea): only mom and dad see them. The database enforces it; this also keeps
// "View as" honest when a parent previews the app as someone else.
const isParentRel = () => ['mom','partner'].includes(myRel());
const shownNames = () => nameIdeas.filter(n => !n.private || isParentRel());
// null = not checked yet, true = the database has names.private, false = not yet (update 12 not run).
let namesPriv = null;
async function checkNamesPriv(){
  if (namesPriv !== null || !sb) return;
  const { error } = await sb.from('names').select('private').limit(1);
  namesPriv = !error; renderLists();
}
function renderLists(){
  if (namesPriv === null) checkNamesPriv();
  const two = S && S.mom && S.partner ? S.mom + ' & ' + S.partner : 'mom & dad';
  $('#nPrivRow').hidden = !(namesPriv && isParentRel());
  $('#nPrivLabel').textContent = 'Just us (' + two + ')';
  const sorted = shownNames().map(n => ({...n, v: votes.filter(v => v.name_id === n.id)})).sort((a, b) => b.v.length - a.v.length || String(a.name).localeCompare(String(b.name)));
  $('#names').innerHTML = sorted.length ? sorted.map(n => { const mine = n.v.some(v => v.email === me);
    return `<li${n.private ? ' class="privname"' : ''}><div class="main"><b class="nm">${esc(n.name)}${n.private ? '<span class="tag">Just you two</span>' : ''}</b><span>${esc(KINDN[n.kind] || 'Either')} · suggested by ${esc(who(n.email))}</span>${n.private && isParentRel() ? `<button class="link sharename" data-id="${esc(n.id)}">Share with the crew</button>` : ''}</div><div class="acts"><button class="pillbtn vote${mine ? ' on' : ''}" data-id="${esc(n.id)}" aria-pressed="${mine}">♥ ${n.v.length}</button>${(n.email === me || isAdmin()) ? `<button class="link delname" data-id="${esc(n.id)}">Remove</button>` : ''}</div></li>`; }).join('')
    : '<li class="empty">No name ideas yet. Suggest the first one!</li>';
  const item = (t, verb) => {
    const link = t.link && /^https:\/\//.test(t.link) ? ` <a href="${esc(t.link)}" target="_blank" rel="noopener">View ›</a>` : '';
    const claim = t.claimed_by ? `<span class="claim">${t.claimed_by === me ? "You're on it" : esc(who(t.claimed_by)) + "'s got it"}</span>${t.claimed_by === me ? ` <button class="link unclaim" data-id="${esc(t.id)}">Undo</button>` : ''}`
      : (t.done ? '' : `<button class="pillbtn claimbtn" data-id="${esc(t.id)}">${verb}</button>`);
    return `<li class="${t.done ? 'done' : ''}"><input type="checkbox" class="chk" data-id="${esc(t.id)}" aria-label="Done"${t.done ? ' checked' : ''}><div class="main"><b>${esc(t.title)}</b><span>Added by ${esc(who(t.email))}</span>${link}</div><div class="acts">${claim}${(t.email === me || isAdmin()) ? `<button class="link deltodo" data-id="${esc(t.id)}">Remove</button>` : ''}</div></li>`;
  };
  const list = k => todos.filter(t => t.list === k).sort((a, b) => (a.done - b.done));
  const td = list('todo'), rg = list('registry');
  $('#todos').innerHTML = td.length ? td.map(t => item(t, "I'll do it")).join('') : '<li class="empty">Nothing on the list yet.</li>';
  $('#registry').innerHTML = rg.length ? rg.map(t => item(t, "I'll get it")).join('') : '<li class="empty">Nothing to get yet.</li>';
}
document.querySelectorAll('#scr-lists .seg button').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('#scr-lists .seg button').forEach(x => x.setAttribute('aria-selected', String(x === b)));
  document.querySelectorAll('.pane').forEach(p => { p.hidden = p.id !== 'pane-' + b.dataset.pane; });
}));
$('#nameForm').addEventListener('submit', async e => {
  e.preventDefault(); const name = $('#n-name').value.trim(); if (!name) return;
  const priv = !$('#nPrivRow').hidden && $('#n-private').checked, row = { name, kind: $('#n-kind').value };
  if (priv) row.private = true;
  const { error } = await sb.from('names').insert(row);
  if (error) {
    // Never retry a private name as a shared one. If the database isn't ready for private names, say so.
    if (priv && /private|column|schema/i.test(error.message || '')) { namesPriv = false; renderLists(); flash("Private names aren't switched on yet, so nothing was saved."); }
    else flash('Could not add that name');
    return;
  }
  $('#n-name').value = ''; $('#n-private').checked = false; flash(priv ? 'Added. Only the two of you can see it.' : 'Added'); reload();
});
$('#names').addEventListener('click', async e => {
  const sh = e.target.closest('.sharename');
  if (sh) { if (!sh.dataset.armed) { sh.dataset.armed = '1'; sh.textContent = 'Tap again: everyone will see it'; return; } const { error } = await sb.from('names').update({ private: false }).eq('id', sh.dataset.id); if (error) flash('Could not share it'); else { flash('Shared with the crew'); reload(); } return; }
  const v = e.target.closest('.vote'), d = e.target.closest('.delname');
  if (v) { const on = v.classList.contains('on'); const { error } = on ? await sb.from('name_votes').delete().eq('name_id', v.dataset.id).eq('email', me) : await sb.from('name_votes').insert({ name_id: v.dataset.id }); if (error) flash('Could not vote'); else reload(); }
  if (d) { if (!d.dataset.armed) { d.dataset.armed = '1'; d.textContent = 'Tap again'; return; } const { error } = await sb.from('names').delete().eq('id', d.dataset.id); if (error) flash('Could not remove'); else reload(); }
});
async function addTodo(list, title, link){
  if (!title) return false;
  const row = { list, title }; if (link) row.link = link;
  const { error } = await sb.from('todos').insert(row);
  if (error) { flash(link ? 'Could not add it. Links must start with https://' : 'Could not add it'); return false; }
  reload(); return true;
}
$('#todoForm').addEventListener('submit', async e => { e.preventDefault(); if (await addTodo('todo', $('#t-title').value.trim())) $('#t-title').value = ''; });
$('#regForm').addEventListener('submit', async e => { e.preventDefault(); if (await addTodo('registry', $('#r-title').value.trim(), $('#r-link').value.trim())) { $('#r-title').value = ''; $('#r-link').value = ''; } });
['#todos','#registry'].forEach(sel => {
  $(sel).addEventListener('change', async e => { const c = e.target.closest('.chk'); if (!c) return; const { error } = await sb.from('todos').update({ done: c.checked }).eq('id', c.dataset.id); if (error) flash('Could not update'); else reload(); });
  $(sel).addEventListener('click', async e => {
    const c = e.target.closest('.claimbtn'), u = e.target.closest('.unclaim'), d = e.target.closest('.deltodo');
    if (c) { const { error } = await sb.from('todos').update({ claimed_by: me }).eq('id', c.dataset.id); if (error) flash('Could not claim'); else reload(); }
    if (u) { const { error } = await sb.from('todos').update({ claimed_by: null }).eq('id', u.dataset.id); if (error) flash('Could not update'); else reload(); }
    if (d) { if (!d.dataset.armed) { d.dataset.armed = '1'; d.textContent = 'Tap again'; return; } const { error } = await sb.from('todos').delete().eq('id', d.dataset.id); if (error) flash('Could not remove'); else reload(); }
  });
});

// ---------- Notifications ----------
const pushOK = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window && !window.BUMP_DEMO;
const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const b64 = s => { const p = '='.repeat((4 - s.length % 4) % 4), r = atob((s + p).replace(/-/g, '+').replace(/_/g, '/')); return Uint8Array.from(r, c => c.charCodeAt(0)); };
let VAPID = '';
async function vapidKey(){
  if (VAPID || window.BUMP_DEMO || !sb) return VAPID;
  try {
    const r = await sb.rpc('vapid_public'); VAPID = r.data || '';
    if (!VAPID) { const { data } = await sb.functions.invoke('notify', { body: { type: 'vapid' } }); VAPID = (data && data.key) || ''; }
  } catch (e) {}
  return VAPID;
}
async function currentSub(){ try { const reg = await navigator.serviceWorker.ready; return await reg.pushManager.getSubscription(); } catch (e) { return null; } }
const PREF_DEF = { updates_how: 'push', updates_when: 'now', photos_how: 'push', photos_when: 'now', appts_how: 'push', weekly_how: 'both', ideas_how: 'push' };
function paintPrefs(){
  const p = myPrefs || {};
  document.querySelectorAll('#myPrefs select[data-pref]').forEach(s => { s.value = p[s.dataset.pref] || PREF_DEF[s.dataset.pref]; });
  syncPrefDisabled();
}
function syncPrefDisabled(){
  document.querySelectorAll('#myPrefs select[data-pref$="_when"]').forEach(w => { const h = document.querySelector('#myPrefs select[data-pref="' + w.dataset.pref.replace('_when', '_how') + '"]'); w.disabled = !!h && h.value === 'off'; });
}
async function renderNotif(){
  paintPrefs();
  $('#famRules').hidden = !isAdmin();
  const state = $('#pushState'), on = $('#pushBtn'), off = $('#pushOff');
  on.hidden = off.hidden = true;
  if (window.BUMP_DEMO) { state.textContent = 'In the real app, this is where each person turns on alerts for their phone. (Previews can\'t send notifications.)'; return; }
  if (!(CFG.vapidPublicKey || await vapidKey())) { state.textContent = 'Notifications aren\'t ready yet. Try again in a minute.'; return; }
  if (isIOS() && !standalone) { state.textContent = 'On iPhone, add Bump Crew to your Home Screen first, then open it from there to turn on notifications.'; return; }
  if (!pushOK()) { state.textContent = 'This browser can\'t receive notifications.'; return; }
  if (Notification.permission === 'denied') { state.textContent = 'Notifications are blocked for this app in your phone\'s settings.'; return; }
  const sub = await currentSub();
  state.textContent = sub ? 'Notifications are on for this phone. Pick what you want below.' : 'Notifications are off on this phone.';
  on.hidden = !!sub; off.hidden = !sub;
}
$('#pushBtn').addEventListener('click', async () => {
  try {
    const perm = await Notification.requestPermission(); if (perm !== 'granted') { renderNotif(); return; }
    const reg = await navigator.serviceWorker.ready;
    const sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64(CFG.vapidPublicKey || await vapidKey()) });
    const j = sub.toJSON();
    const { error } = await sb.from('push_subs').upsert({ endpoint: j.endpoint, p256dh: j.keys.p256dh, auth: j.keys.auth });
    if (error) throw error;
    if (!myPrefs) await sb.from('notif_prefs').upsert({ email: me });
    flash('Notifications on'); renderNotif();
  } catch (e) { flash('Could not turn on notifications'); renderNotif(); }
});
$('#pushOff').addEventListener('click', async () => {
  const sub = await currentSub();
  if (sub) { await sb.from('push_subs').delete().eq('endpoint', sub.endpoint); await sub.unsubscribe(); }
  flash('Notifications off on this phone'); renderNotif();
});
$('#pushTest').addEventListener('click', async () => {
  if (viewMember()) { flash("You're previewing, so nothing was sent."); return; }
  const b = $('#pushTest'); b.disabled = true; b.textContent = 'Sending…';
  try {
    const { data } = await sb.functions.invoke('notify', { body: { type: 'test' } });
    flash(data && data.sent ? 'Test sent. It should pop up in a few seconds.' : 'No notification-enabled devices yet. Turn notifications on above first.');
  } catch (e) { flash('Could not send a test'); }
  b.disabled = false; b.textContent = 'Send me a test notification';
});
$('#myPrefs').addEventListener('change', async e => {
  const s = e.target; if (!s.dataset || !s.dataset.pref) return;
  const was = (myPrefs && myPrefs[s.dataset.pref]) || PREF_DEF[s.dataset.pref];
  if (viewMember()) { s.value = was; syncPrefDisabled(); flash("You're previewing, so nothing was saved."); return; }
  syncPrefDisabled();
  const row = { email: me, ...(myPrefs || {}), [s.dataset.pref]: s.value };
  const { error } = await sb.from('notif_prefs').upsert(row);
  if (error) { s.value = was; flash('Could not save'); } else { myPrefs = row; flash('Saved'); }
  syncPrefDisabled();
});
$('#famRules').addEventListener('change', async e => {
  const c = e.target; if (!c.dataset.fam) return;
  const { error } = await sb.from('settings').update({ [c.dataset.fam]: c.checked }).eq('id', 1);
  if (error) { flash('Only admins can change this'); c.checked = !c.checked; } else { flash('Saved'); reload(); }
});

// ---------- Letters to the baby ----------
function renderLetters(){
  const born = !!(S && S.born), nick = (S && (S.baby_name || S.nick)) || 'the baby';
  const env = envelopes.length ? envelopes : letters.map(l => ({ id: l.id, email: l.email }));
  $('#letterNote').textContent = born ? 'Opened ' + fmt(pd(S.born), {month:'long', day:'numeric', year:'numeric'}) + '.' : 'Sealed until ' + (S && S.nick ? S.nick : 'the baby') + ' is born.';
  $('#envs').innerHTML = born ? '' : env.map(l => `<div class="env" title="Sealed"><span>From ${esc(who(l.email))}</span></div>`).join('') || '<p class="note" style="margin:0">No letters yet.</p>';
  const mine = letters.filter(l => l.email === me), shown = born ? letters : mine;
  $('#letterList').innerHTML = shown.length ? (born ? '' : '<p class="note" style="margin:0 0 4px;font-weight:700">Your letters</p>') + shown.map(l => `<div class="letter"><div class="meta"><span>From ${esc(who(l.email))} · ${esc(fmt(new Date(stamp(l.created_at) || Date.now()), {month:'short', day:'numeric', year:'numeric'}))}</span>${l.email === me && !born ? `<button class="link editlt" data-id="${esc(l.id)}">Edit</button><button class="link dellt" data-id="${esc(l.id)}">Delete</button>` : ''}</div><p>${esc(l.body)}</p></div>`).join('') : '';
  $('#letterBox').hidden = born;
  $('#letterSum').textContent = mine.length ? 'Write another letter' : 'Write a letter to ' + nick;
}
$('#letterForm').addEventListener('submit', async e => {
  e.preventDefault(); const body = $('#lt-body').value.trim(); if (!body) return;
  const id = $('#letterForm').dataset.id;
  const { error } = id ? await sb.from('letters').update({ body, updated_at: new Date().toISOString() }).eq('id', id) : await sb.from('letters').insert({ body });
  if (error) { flash('Could not save the letter'); return; }
  $('#lt-body').value = ''; delete $('#letterForm').dataset.id; $('#ltBtn').textContent = 'Seal it'; $('#ltCancel').hidden = true; $('#letterBox').open = false;
  flash(id ? 'Letter updated' : 'Letter sealed'); reload();
});
$('#ltCancel').addEventListener('click', () => { $('#lt-body').value = ''; delete $('#letterForm').dataset.id; $('#ltBtn').textContent = 'Seal it'; $('#ltCancel').hidden = true; });
$('#letterList').addEventListener('click', async e => {
  const ed = e.target.closest('.editlt'), d = e.target.closest('.dellt');
  if (ed) { const l = letters.find(x => x.id === ed.dataset.id); if (!l) return; $('#lt-body').value = l.body; $('#letterForm').dataset.id = l.id; $('#ltBtn').textContent = 'Save changes'; $('#ltCancel').hidden = false; $('#letterBox').open = true; $('#lt-body').focus(); }
  if (d) { if (!d.dataset.armed) { d.dataset.armed = '1'; d.textContent = 'Tap again to delete'; return; } const { error } = await sb.from('letters').delete().eq('id', d.dataset.id); if (error) flash('Could not delete'); else reload(); }
});

// ---------- Notes for mom ----------
function renderNotes(){
  const momName = (S && S.mom) || 'mom', rel = myRel(), g = S && S.due ? gest(S.due) : null, cur = g ? Math.max(0, g.w) : 0;
  $('#noteTitle').textContent = rel === 'mom' ? 'Notes for you' : 'Notes for ' + momName;
  $('#noteBox').hidden = rel === 'mom';
  if (rel === 'mom') {
    const mineNow = notes.filter(n => n.week <= cur).sort((a, b) => b.week - a.week || stamp(b.created_at) - stamp(a.created_at));
    const thisWeek = mineNow.filter(n => n.week === cur), earlier = mineNow.filter(n => n.week < cur);
    $('#noteBody').innerHTML = (thisWeek.length ? thisWeek.map(n => `<div class="notecard"><p>${esc(n.body)}</p><span>${esc(who(n.email))}</span></div>`).join('') : '<p class="note">Nothing new this week. Your crew is writing.</p>')
      + (earlier.length ? `<details><summary class="note" style="cursor:pointer;font-weight:700;min-height:40px;display:flex;align-items:center">Earlier notes (${earlier.length})</summary>${earlier.map(n => `<div class="notecard"><p>${esc(n.body)}</p><span>${esc(who(n.email))} · week ${n.week}</span></div>`).join('')}</details>` : '');
    return;
  }
  const mine = notes.filter(n => n.email === me).sort((a, b) => a.week - b.week);
  $('#noteBody').innerHTML = `<p class="note" style="margin:0 0 10px">She sees each note when its week arrives.</p>` + (mine.length ? `<ul class="mynotes">${mine.map(n => `<li><b>Week ${n.week}</b><span>${n.week <= cur ? 'delivered' : 'arrives ' + esc(fmt(new Date(g.lmp + n.week * 7 * DAY), {month:'short', day:'numeric'}))}</span><span class="note" style="flex-basis:100%">${esc(n.body.length > 90 ? n.body.slice(0, 89) + '…' : n.body)}</span><button class="link delnote" data-id="${esc(n.id)}">Delete</button></li>`).join('')}</ul>` : '');
  const sel = $('#nt-week'), keep = sel.value;
  sel.innerHTML = Array.from({length: Math.max(0, 42 - Math.max(cur, 1) + 1)}, (_, i) => Math.max(cur, 1) + i).map(w => `<option value="${w}">Week ${w}${w === cur ? ' (this week)' : g ? ' · ' + esc(fmt(new Date(g.lmp + w * 7 * DAY), {month:'short', day:'numeric'})) : ''}</option>`).join('');
  if (keep && [...sel.options].some(o => o.value === keep)) sel.value = keep;
  $('#noteSum').textContent = 'Leave ' + (S && S.mom ? S.mom : 'her') + ' a note';
}
$('#noteForm').addEventListener('submit', async e => {
  e.preventDefault(); const body = $('#nt-body').value.trim(), week = Number($('#nt-week').value); if (!body || !week) return;
  const { error } = await sb.from('notes').insert({ week, body });
  if (error) flash('Could not save the note'); else { $('#nt-body').value = ''; $('#noteBox').open = false; flash('Saved for week ' + week); reload(); }
});
$('#noteBody').addEventListener('click', async e => {
  const d = e.target.closest('.delnote'); if (!d) return;
  if (!d.dataset.armed) { d.dataset.armed = '1'; d.textContent = 'Tap again'; return; }
  const { error } = await sb.from('notes').delete().eq('id', d.dataset.id); if (error) flash('Could not delete'); else reload();
});

// ---------- Birth day ----------
function poolResults(){
  if (!S || !S.born) return [];
  const bornOz = S.birth_lb != null ? S.birth_lb * 16 + (S.birth_oz || 0) : null;
  return guesses.map(x => {
    const days = Math.abs(Math.round((pd(x.date) - pd(S.born)) / DAY)), oz = bornOz != null ? Math.abs((x.lb * 16 + (x.oz || 0)) - bornOz) : null;
    return { ...x, days, oz };
  }).sort((a, b) => a.days - b.days || (a.oz ?? 0) - (b.oz ?? 0));
}
async function renderBorn(){
  const card = $('#bornCard'), born = !!(S && S.born);
  card.hidden = !born; $('#bornBand').hidden = !born; if (!born) return;
  const name = S.baby_name || S.nick || 'Baby';
  $('#bornName').textContent = name;
  $('#bornCap').textContent = name;
  const facts = [['Born', fmt(pd(S.born), {month:'long', day:'numeric'})]];
  if (S.birth_time) facts.push(['Time', S.birth_time]);
  if (S.birth_lb != null) facts.push(['Weight', S.birth_lb + ' lb ' + (S.birth_oz || 0) + ' oz']);
  if (S.birth_len) facts.push(['Length', S.birth_len + ' in']);
  $('#bornFacts').innerHTML = facts.map(([l, v]) => `<div><span>${esc(l)}</span><b>${esc(v)}</b></div>`).join('');
  const r = poolResults();
  $('#poolWin').innerHTML = r.length ? `<p class="note" style="margin:0;font-weight:700">Baby pool</p><p style="margin:4px 0 0;font-size:18px"><b>${esc(who(r[0].email) === 'You' ? 'You win' : who(r[0].email) + ' wins')}</b> · off by ${r[0].days} day${r[0].days === 1 ? '' : 's'}${r[0].oz != null ? ' and ' + r[0].oz + ' oz' : ''}</p>${r.length > 1 ? `<ol>${r.slice(1, 4).map(x => `<li>${esc(who(x.email))} · ${x.days} day${x.days === 1 ? '' : 's'}${x.oz != null ? ', ' + x.oz + ' oz' : ''}</li>`).join('')}</ol>` : ''}` : '';
  $('#bornBtn').hidden = !isAdmin(); $('#bornBtn').textContent = S.birth_photo ? 'Change photo' : 'Add photo';
  const k = `bc:born:${me}`; if (!store.get(k)) { store.set(k, '1'); confetti(); }
  const ph = $('#bornPh');
  if (!S.birth_photo) { ph.innerHTML = '<span>Baby\'s first photo goes here</span>'; ph.dataset.path = ''; return; }
  if (ph.dataset.path === S.birth_photo) return;
  ph.dataset.path = S.birth_photo;
  const url = await photoUrl(S.birth_photo);
  if (ph.dataset.path === S.birth_photo && /^(https:|blob:|data:image)/.test(url)) ph.innerHTML = `<img src="${esc(url)}" alt="${esc(name)}">`;
}
$('#bornIn').addEventListener('change', async e => {
  const f = e.target.files && e.target.files[0]; e.target.value = ''; if (!f || !S) return;
  flash('Uploading…');
  try {
    const blob = await shrink(f), path = `birth/${Date.now()}.jpg`, old = S.birth_photo;
    const up = await sb.storage.from('bump').upload(path, blob, { contentType: 'image/jpeg' }); if (up.error) throw up.error;
    const r = await sb.from('settings').update({ birth_photo: path }).eq('id', 1); if (r.error) throw r.error;
    if (old) sb.storage.from('bump').remove([old]);
    flash('Photo added'); reload();
  } catch (err) { flash('Could not upload that photo'); }
});

$('#greet').addEventListener('click', e => { const j = e.target.closest('.jump'); if (!j) return; e.preventDefault(); $('#crewSec').scrollIntoView({ behavior: 'smooth', block: 'start' }); });
// ---------- Auto refresh ----------
let lastDay = ymd(now());
const tick = () => { const d = ymd(now()); if (d !== lastDay) { lastDay = d; viewWk = null; statWk = null; $('#p-date').value = d; render(); } };
setInterval(tick, 60000);
setInterval(() => { if (!document.hidden && role) loadAll(); }, 5 * 60000); // safety net if the live connection dropped
document.addEventListener('visibilitychange', () => { if (!document.hidden && role) { tick(); loadAll(); } });

// ---------- Install ----------
let deferred = null;
const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
if (!standalone) {
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  $('#installBox').hidden = false;
  $('#installHow').textContent = ios ? 'In Safari, tap the Share button, then "Add to Home Screen."' : 'Use your browser menu and choose "Install app" or "Add to Home screen."';
}
addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; $('#installBtn').hidden = false; });
$('#installBtn').addEventListener('click', async () => { if (!deferred) return; deferred.prompt(); await deferred.userChoice; deferred = null; $('#installBtn').hidden = true; });
// Updates: when a new version of the app is published, offer a one-tap update.
if ('serviceWorker' in navigator && !window.BUMP_DEMO) addEventListener('load', async () => {
  const hadController = !!navigator.serviceWorker.controller;
  let reg = null; try { reg = await navigator.serviceWorker.register('sw.js'); } catch (e) { return; }
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (hadController) $('#updBar').hidden = false; });
  // Also compare version names directly: iPhones don't always report a new service worker.
  const ver = async () => { try { const t = await (await fetch('sw.js', { cache: 'no-store' })).text(); return (t.match(/bump-crew-v\d+/) || [''])[0]; } catch (e) { return ''; } };
  const mine = APP_VER;
  const check = async () => { if (reg) reg.update().catch(() => {}); const live = await ver(); liveVer = live || liveVer; if (mine && live && live !== mine) $('#updBar').hidden = false; renderVer(); };
  check();
  addEventListener('focus', check);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') check(); });
  setInterval(() => { if (document.visibilityState === 'visible') check(); }, 2 * 60 * 1000);
});
$('#updGo').addEventListener('click', () => location.reload());
let liveVer = '';
function renderVer(){
  const n = v => (v.match(/\d+$/) || [''])[0], old = liveVer && liveVer !== APP_VER;
  $('#verLine').innerHTML = `You're on version ${esc(n(APP_VER))}. ` + (old ? `Version ${esc(n(liveVer))} is out. <button type="button" class="link" id="verGo">Update now</button>` : "That's the latest.");
  const g = $('#verGo'); if (g) g.addEventListener('click', () => location.reload());
}

// ---------- Start ----------
const CFG = window.BUMP_CONFIG || {};
if (!CFG.url || !CFG.key || /YOUR-/.test(CFG.url + CFG.key) || !window.supabase) { show('#unconfigured'); }
else {
  sb = window.supabase.createClient(CFG.url, CFG.key, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false } });
  route();
  sb.auth.getSession().then(({ data }) => onSession(data.session));
  sb.auth.onAuthStateChange((_ev, session) => { setTimeout(() => onSession(session), 0); });
}
}
