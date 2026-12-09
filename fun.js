'use strict';
// Fun content for Bump Crew: songs and books with the week number, greetings, badges.
// Song lyrics are not included (copyright); titles and links only.
window.BUMP_FUN = {
  // Built-in picks tagged who:'auntie' show this label.
  auntieLabel: "Auntie Ellie's pick",
  // Laura & Ellie's playlist, linked from the soundtrack.
  playlist: { name: 'Yeahhh Becky', url: 'https://open.spotify.com/playlist/4EisdajSKWSJB0brMCFogd' },
  // who: 'mom' = one of Laura's favorites, 'dad' = one of Max's favorites
  songs: {
    4:  {t:'FourFiveSeconds', a:'Rihanna, Kanye West & Paul McCartney'},
    5:  {t:'Mambo No. 5', a:'Lou Bega'},
    6:  {t:'6 Underground', a:'Sneaker Pimps'},
    7:  {t:'seven', a:'Taylor Swift', who:'mom', note:'Track 7 on folklore.'},
    8:  {t:'Eight Days a Week', a:'The Beatles', bonus:{t:'august', a:'Taylor Swift', who:'mom', note:'Track 8 on folklore, and the month this baby is due.'}},
    9:  {t:'9 to 5', a:'Dolly Parton'},
    10: {t:'Perfect 10', a:'The Beautiful South'},
    11: {t:'Eleven', a:'Khalid'},
    12: {t:'12:51', a:'The Strokes'},
    13: {t:'Thirteen', a:'Big Star'},
    14: {t:'14 Years', a:"Guns N' Roses"},
    15: {t:'Fifteen', a:'Taylor Swift', who:'mom'},
    16: {t:'Sixteen Candles', a:'The Crests'},
    17: {t:'Edge of Seventeen', a:'Stevie Nicks'},
    18: {t:'18', a:'One Direction'},
    19: {t:'19 You + Me', a:'Dan + Shay'},
    20: {t:'20 Something', a:'SZA'},
    21: {t:'21 Guns', a:'Green Day'},
    22: {t:'22', a:'Taylor Swift', who:'mom'},
    23: {t:'23', a:'Jimmy Eat World'},
    24: {t:'24K Magic', a:'Bruno Mars'},
    25: {t:'25 or 6 to 4', a:'Chicago'},
    26: {t:'26', a:'Paramore'},
    27: {t:'#27', a:'Dave Matthews Band', who:'dad'},
    28: {t:'Twenty Eight', a:'The Weeknd'},
    29: {t:'29', a:'Gin Blossoms'},
    30: {t:'Thirty Days', a:'Chuck Berry'},
    31: {t:'Ants Marching', a:'Dave Matthews Band', who:'dad', note:'No good 31 song, so a DMB classic.'},
    32: {t:'32 Flavors', a:'Ani DiFranco'},
    33: {t:'33', a:'The Smashing Pumpkins'},
    34: {t:'#34', a:'Dave Matthews Band', who:'dad'},
    35: {t:'Stick Season', a:'Noah Kahan', who:'mom', note:'No good 35 song, so Noah.'},
    36: {t:'#36', a:'Dave Matthews Band', who:'dad'},
    37: {t:'Northern Attitude', a:'Noah Kahan', who:'mom', note:'No good 37 song, so more Noah.'},
    38: {t:'Hold On Loosely', a:'38 Special', note:'The number is in the band name this time.'},
    39: {t:"'39", a:'Queen'},
    40: {t:'#40', a:'Dave Matthews Band', who:'dad', note:'Due date week!', bonus:{t:'august', a:'Taylor Swift', who:'mom', note:'Due in August.'}},
    41: {t:'#41', a:'Dave Matthews Band', who:'dad', note:'For the week nobody wants.'},
    42: {t:'42', a:'Coldplay'}
  },
  books: {
    4:  {t:'The Sign of the Four', a:'Arthur Conan Doyle'},
    5:  {t:'Five Children and It', a:'E. Nesbit'},
    6:  {t:'Six of Crows', a:'Leigh Bardugo'},
    7:  {t:'The Seven Husbands of Evelyn Hugo', a:'Taylor Jenkins Reid'},
    8:  {t:'Eight Cousins', a:'Louisa May Alcott'},
    9:  {t:'Nine Perfect Strangers', a:'Liane Moriarty'},
    11: {t:'11/22/63', a:'Stephen King'},
    12: {t:'Cheaper by the Dozen', a:'Frank B. Gilbreth Jr. & Ernestine Gilbreth Carey', note:'A dozen is 12, and it is about a very big family.'},
    13: {t:'The 13 Clocks', a:'James Thurber'},
    14: {t:'The Fourteenth Goldfish', a:'Jennifer L. Holm'},
    15: {t:'Fifteen Dogs', a:'André Alexis'},
    20: {t:'Twenty Thousand Leagues Under the Seas', a:'Jules Verne'},
    21: {t:'The Twenty-One Balloons', a:'William Pène du Bois'},
    22: {t:'Catch-22', a:'Joseph Heller'},
    34: {t:'Miracle on 34th Street', a:'Valentine Davies'},
    39: {t:'The Thirty-Nine Steps', a:'John Buchan'},
    42: {t:"The Hitchhiker's Guide to the Galaxy", a:'Douglas Adams', note:'42 is famously the answer to everything.'}
  },
  dadJokes: [
    "I'd tell you a baby joke, but it's still in development.",
    'New dad math: one baby, zero sleep, unlimited snacks.',
    'Tee time is about to become wee time.',
    'You have started ranking produce by size. This is your life now.',
    'Dad jokes take practice. Consider this week a warm-up round.',
    'Your new handicap: one tiny human. Still counts as a birdie.',
    'Hospital bag checklist: everything. The answer is everything.',
    'Somewhere a stroller is waiting for you to over-research it.',
    'The baby is the size of a fruit. You are the size of a snack run.',
    'Practice your swaddle on a football. Same grip, fewer fumbles.',
    'Every week you get closer to buying a minivan "ironically."'
  ],
  momNotes: [
    "Feet up. Someone else can get it.",
    "Today's plan: water, a nap, folklore.",
    "Ask the crew for anything this week. They're waiting.",
    "Snack first, decide later.",
    "Week by week. You're doing it.",
    "Nobody needs anything from you today but rest.",
    "Max is on litter duty. Enjoy it."
  ],
  // Playful weekly fur-sibling updates. Tokens: {dog} {cat} {cat2} {cats} {pets}. Lines whose pets don't exist are skipped.
  petLines: [
    '{dog} is on full-time guard duty. Nobody has told him why yet.',
    '{cats} have claimed every box in the house. More boxes are coming.',
    "{dog}'s new title: future big brother and official crumb collector.",
    '{cat} has volunteered to test every new blanket. Thoroughly.',
    '{cat2} has noticed something is different and has decided to nap about it.',
    '{dog} is practicing his gentle voice. It is still a bark.',
    '{cats} would like it on record that they were here first.',
    '{dog} has started a list of toys he is willing to share. It is short.',
    '{pets} have called a family meeting. The agenda is snacks.',
    '{cat} has inspected the nursery plans and requested a window seat.',
    '{dog} would like to know if the baby likes walks. He has questions.',
    '{cat2} is already practicing sitting on anything new and important.'
  ],
  // Real tips for getting pets ready, by week range.
  petPrep: [
    [0, 13, 'Keep their routines steady for now. The bigger changes come later, and calm pets handle them better.'],
    [14, 22, 'Start playing baby sounds, like crying and cooing, at low volume while they eat or play, so the noises become old news.'],
    [23, 27, 'Decide now which rooms are off-limits, like the nursery, and start the rule early so it is not tied to the baby arriving.'],
    [28, 32, 'Set up baby gear early, like the swing, crib and bassinet, so the pets can sniff it and get bored of it. Keep the nursery door closed or use a gate.'],
    [33, 36, 'Line up who will feed and walk the pets while you are at the hospital, and leave them written instructions and a key.'],
    [37, 45, 'Send home a blanket the baby has used so the pets can sniff it first. When you get home, greet the pets before introducing the baby, calmly and with treats.']
  ],
  badges: [[5,'Sesame Squad'],[8,'Berry Good'],[10,'Double Digits'],[13,'First Trimester Done'],[20,'Halfway Club'],[22,'Feeling 22'],[28,'Third Trimester Kickoff'],[34,'The #34 Club'],[37,'Early Term'],[39,'Full Term'],[40,'Due Date Legend']]
};
