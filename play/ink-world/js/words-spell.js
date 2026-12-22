/* Ink World — Spell Yard: spelling rules, homophones, plurals, verb endings. */
(function (I) {
  'use strict';
  const { pick, multi, sort, order, build, spot, match } = I.Q;

  I.add({
    n: 1, name: 'The Letter Garage', topic: 'Spelling rules', color: '#FF6B4A', about: 'Why hoping and hopping are different',
    sound: { bpm: 88, root: 60, lead: 'marimba', beat: 'soft' },
    hook: [['Rubout has been in the garage. Every word that comes in for an **-ing** drives out broken!', 'worry'], ['**Hop** became “hoping”. Now the rabbit just stands there, wishing. Can you fix the engine?', 'think']],
    lab: 'Pick a word and an ending, then pull the lever. Watch what happens to the **last letter**.',
    predict: { p: 'What will **shop + ing** turn into?', o: ['shopping', 'shoping', 'shoppeing'], yes: 'Yes! One short vowel, one last consonant, so the consonant doubles.', no: 'It is **shopping**. The o is short, so the p doubles to protect it.' },
    rule: { title: 'Look at the end of the word before you add anything.', steps: [['Short vowel, then one consonant? **Double it.**', 'hop → hopping'], ['Ends in a silent **e**? **Drop the e** before a vowel ending.', 'hope → hoping'], ['Ends in consonant + **y**? **Change y to i.** But keep the y before -ing.', 'cry → cried → crying'], ['Some words just need a memory trick.', 'There is **a rat** in sep**arat**e']] },
    fact: 'Most English words that sound like “eed” at the end use -ceed or -cede. Only one common word ends in -sede: supersede.',
    make: { title: 'Invent a memory trick', prompt: 'Pick a word you often spell wrong. Write a silly trick that helps you remember it.', starter: 'I will never misspell ________ again, because ' },
    gen: ['form', 'spell', 'gap', 'form', 'spell', 'mean'], formTag: 'Forgets a spelling rule',
    ask: { form: () => 'Which spelling is right?', formWhy: (v, w) => `Close! Compare **${v}** with how the word is built. Which letter is missing, extra or swapped?`, formHint: w => `The right one has ${w.length} letters.` },
    words: { 1: `
hopping|v|jumping on one foot|The rabbit went {} across the grass.|move||hoping,hopeing,hoppping
hoping|v|wishing for something to happen|We are {} for sunshine on sports day.|||hopeing,hopping,hopeng
cried|v|had tears falling from the eyes|The baby {} until her bottle was warm.|||cryed,cride,cryied
friend|n|a person you like and trust|My best {} saves me a seat on the bus.|||freind,frend,friened
field|n|an open area of grass or crops|Cows were eating grass in the {}.|||feild,feald,fielde
knife|n|a tool with a sharp blade|Cut the bread with a {}, not a spoon.|||nife,knive,knief
running|v|moving very fast on foot|He was {} so fast that his hat flew off.|move||runing,runnning,runneing
believe|v|to think that something is true|I {} you, because you always tell the truth.|||beleive,belive,beleave`,
      2: `
receive|v|to get something that is given or sent|You will {} your certificate by post.|||recieve,receeve,receve
beginning|n|the start of something|At the {} of the story, the king is young.|||begining,beggining,beginng
noticeable|a|easy to see|The stain was so {} that everyone pointed at it.|||noticable,notisable,noticeble
argument|n|an angry talk between people who disagree|They had an {} about whose turn it was.|||arguement,argumant,arguemint
separate|a|not joined; apart|Keep the clean socks and dirty socks in {} bags.|||seperate,separete,seprate
definitely|r|without any doubt|I will {} be there. You can count on me.|||definately,definatly,defiantly
necessary|a|needed; that you must have|A helmet is {} if you ride a motorbike.|||neccessary,necesary,neccesary
island|n|land with water all around it|You can only reach the {} by boat.|||iland,ireland,isleand`,
      3: `
conscience|n|the inner voice that tells you right from wrong|His {} bothered him until he gave the money back.|||concience,consience,conscince
embarrass|v|to make someone feel shy or silly|Please don't {} me by dancing at the school gate.|||embarass,embarras,emberrass
accommodate|v|to have enough room for|The hall can {} five hundred guests.|||accomodate,acommodate,accomadate
mischievous|a|playfully naughty|The {} puppy hid every left shoe in the house.|||mischievious,mischeivous,mischevous
occurrence|n|something that happens|Snow in the desert is a very rare {}.|||occurence,ocurrence,occurrance
privilege|n|a special right that only some people have|Using the staff lift is a {} for senior students.|||priviledge,privelege,privilage
questionnaire|n|a list of questions used to collect answers|Every parent filled in a {} about school lunches.|||questionaire,questionnare,questionairre
maintenance|n|the work of keeping something in good condition|The lift is closed for {} until Friday.|||maintainance,maintenence,maintanance` },
    qs: [
      pick(1, 'What happens to **run** when you add **-ing**?', ['The n doubles: running', 'Nothing: runing', 'You drop the n: ruing', 'You add an e: runeing'], ['With one n, the u would sound long, like “rooning”.', 'We never drop a consonant here. We add one.', 'The e does not belong. Look at the short vowel.'], ['Is the u in *run* short or long?', 'A short vowel and one last consonant means double it.'], ['*Run* has a short vowel and ends in one consonant.', 'So the n doubles: run + n + ing = **running**.'], 'Forgets to double'),
      sort(1, 'Which rule does each word use when you add **-ing**?', ['Double the last letter', 'Drop the e'], [['swim', 'clap', 'sit'], ['bake', 'dance', 'ride']], ['Look at the last letter of each word.', 'Silent e at the end? Drop it.'], ['swimming, clapping, sitting: short vowel, so double.', 'baking, dancing, riding: silent e, so drop it.'], 'Mixes up doubling and dropping'),
      pick(1, 'Which word has a letter you **cannot hear**?', ['knee', 'king', 'kite', 'nest'], ['You can hear the k in *king*.', 'You can hear the k in *kite*.', 'You can hear every letter in *nest*.'], ['Say each word slowly.', 'Look for **kn** at the start.'], ['In **knee**, the k is silent. You say “nee”.', 'The same happens in knife, knock and knot.'], 'Forgets silent letters'),
      build(1, 'Build the past of **carry**: “Yesterday I ___ the bags.”', ['carr', 'i', 'ed'], ['y', 'd'], ['The word ends in consonant + y.', 'Swap the **y** for an **i**.'], ['*Carry* ends in r + y.', 'Change y to i, then add -ed: **carried**.'], '', 'Forgets y to i'),
      multi(2, 'Tap **every** word that is spelled correctly.', ['ceiling', 'thief', 'receipt'], ['recieve', 'peice', 'decieve'], 'Listen for the “ee” sound. After c, it is usually **ei**.', ['Use the rhyme: i before e, except after c.', 'Check the letter just before the pair. Is it a c?'], ['After c, write **ei**: ceiling, receipt, receive, deceive.', 'Otherwise, for the “ee” sound, write **ie**: thief, piece.'], 'ie and ei swapped'),
      pick(2, 'Why does **noticeable** keep its e?', ['To keep the c sounding like s', 'Because it has three vowels', 'Because every word keeps its e', 'To make the word longer'], ['Lots of words have three vowels and still drop the e.', 'Think of *baking*. The e has gone!', 'Letters have jobs. This e has one too.'], ['Try to read “noticable” aloud.', 'Before **a**, the letter c sounds like k, as in *cat*.'], ['Without the e, **ca** would sound like “ka”.', 'The e keeps the c soft. *Manageable* does the same for g.'], 'Forgets the soft c rule'),
      spot(2, 'One word is spelled wrong. **Tap it.**', 'We had an *arguement* about the separate rooms on the island.', 'That one is spelled correctly. Check the longer words.', ['One word kept an e it should have lost.', 'What is the base word: argue + ment?'], ['*Argue* loses its e here: **argument**.', '*Separate* and *island* are both right.'], 'Forgets to drop the e'),
      sort(2, 'Is the vowel before the double letter **short**, or does the word need **no doubling**?', ['Double before -ed', 'Just add -ed'], [['stop', 'plan', 'drop'], ['jump', 'rain', 'look']], ['Count the letters after the vowel, and count the vowels.', 'Double only for one short vowel + one consonant.'], ['stopped, planned, dropped: one vowel, one consonant.', 'jumped has two consonants. rained and looked have two vowels.'], 'Doubles too often'),
      pick(3, 'A hotel must have room for everyone. Which spelling of the word is right?', ['accommodate', 'accomodate', 'acommodate', 'acomodate'], ['It has room for two c’s **and** two m’s.', 'The c needs a partner too.', 'This hotel is too small. It needs two of each!'], ['A good hotel has room for two c’s…', '…and room for two m’s.'], ['Think: it can **accommodate** two c’s and two m’s.'], 'Misses a double letter'),
      spot(3, '**Two** words are spelled wrong. Tap both.', 'It is a *priviledge* to visit, so your behaviour must not *embarass* the school.', 'That word is fine. One wrong word has an extra letter, and the other has lost one.', ['One has a letter that you think you can hear, but it is not there.', 'The other should have two r’s and two s’s.'], ['**Privilege** has no d.', '**Embarrass** has two r’s and two s’s: really red, super shy.'], 'Misses a double letter'),
      pick(3, '*Refer* becomes **referred**, but *offer* becomes **offered**. Why?', ['The stress is on the last beat of refer', 'Refer is a shorter word', 'Offer already has a double letter', 'Refer comes from French'], ['Both have two beats and five letters.', 'Already having a double letter does not stop another, as in *cancelled*.', 'Where a word comes from does not decide this.'], ['Say both words aloud. Which beat is louder?', 're-**FER**, but **OFF**-er.'], ['re**FER**: stress on the last beat, so double the r.', '**OFF**er: stress on the first beat, so leave it alone.', 'Test it: be**GIN** → beginning, but **O**pen → opening.'], 'Ignores word stress'),
      match(3, 'Join each tricky word to its memory trick.', [['necessary', 'one collar, two sleeves'], ['separate', 'there is a rat in it'], ['conscience', 'con + science'], ['definitely', 'has the word finite inside']], ['Look for small words hiding inside.', 'Collar starts with c, and sleeves starts with s.'], ['ne**c**e**ss**ary: one c, two s’s.', 'sep**arat**e, con**science**, de**finite**ly.'], 'Misses a double letter')
    ]
  });

  I.add({
    n: 2, name: 'Echo Street', topic: 'Homophones', color: '#23B5E8', about: 'Words that sound the same but are not',
    sound: { bpm: 84, root: 62, lead: 'pluck', beat: 'brush', chords: [[0, 3, 7, 10], [5, 8, 12, 15], [10, 14, 17, 20], [3, 7, 10, 14]] , scale: [0, 3, 5, 7, 10] },
    hook: [['Two houses, one doorbell. I asked for a **pear** and got a **pair** of angry geese.', 'worry'], ['They sound **exactly** the same! So how does anyone know which is which?', 'think']],
    lab: 'Press the radio to hear a word. Then open the door that fits the picture.',
    predict: { p: 'You hear: “The **?** ate a carrot in the stable.” Which spelling?', o: ['horse', 'hoarse'], yes: 'Yes! Your ears could not tell you. The **meaning** did.', no: 'It is **horse**. *Hoarse* is how your voice feels after shouting. Only the meaning can tell you.' },
    rule: { title: 'Homophones sound the same. Your ears can’t choose, so let the meaning choose.', steps: [['Same sound, different spelling, different meaning. That is a **homophone**.', 'flour · flower'], ['Read the **whole** sentence. What is it about?', 'I baked with ____ .'], ['Hook the spelling to the meaning.', 'You h**ear** with your **ear**'], ['Test **their, there, they’re** one at a time: owning, place, or “they are”?', 'They’re over there with their dog']] },
    fact: '“Homo” means same and “phone” means sound in Greek. So a telephone is a “far sound”.',
    make: { title: 'Write a mix-up story', prompt: 'Write two or three sentences where someone hears the wrong homophone and it all goes wrong.', starter: 'I asked for a new pair of shoes, but ' },
    gen: ['form', 'gap', 'partner', 'spell', 'mean'], formTag: 'Picks the wrong twin',
    ask: { form: () => 'Which spelling fits this sentence?', formWhy: (v, w, p) => v === p ? `**${v}** sounds right, but it means something else. Read the whole sentence again.` : `**${v}** is not the one. Say it aloud, then think about the meaning.`, formHint: (w, p, e) => `Here it means “${e.mean}”.`, partner: w => `Which word sounds **exactly** like **${w}**?`, partnerWhy: (v, x) => `**${v}** sounds like **${x}**. Say them both aloud.`, partnerLine: (w, p) => `It sounds the same as **${p}**.` },
    words: { 1: `
flour|n|white powder used for baking|Mix the {} with eggs and sugar.||flower|flower,flouer,floor
pear|n|a sweet green fruit|He took a bite of the juicy {}.||pair|pair,pare,peer
knight|n|a soldier in armour long ago|The {} rode his horse to the castle.||night|night,nite,knite
hole|n|an empty space in something|The mouse ran into a {} in the wall.||whole|whole,holl,howl
tail|n|the part at the back end of an animal|The dog wagged its {}.||tale|tale,tall,teil
plane|n|a machine that flies|The {} landed in Mumbai at noon.||plain|plain,plan,plaine
meat|n|food that comes from an animal|Vegetarians do not eat {}.||meet|meet,mete,meate
hear|v|to notice a sound|Can you {} the rain on the roof?||here|here,heer,hare`,
      2: `
weather|n|the sun, rain, wind or snow outside|The {} turned cold and windy.||whether|whether,wether,wheather
brake|n|the part that stops a bike or car|Press the {} to stop the car.||break|break,brack,braik
piece|n|one part of something|May I have a {} of cake?||peace|peace,peice,pice
aisle|n|a path between rows of seats or shelves|The milk is in the second {} of the shop.||isle|isle,aile,aysle
allowed|v|given permission|Phones are not {} in the exam.||aloud|aloud,alowed,allowd
waist|n|the middle part of your body|Tie the belt around your {}.||waste|waste,wast,wayst
steel|n|a strong metal|The bridge is made of {}.||steal|steal,stele,steil
cereal|n|a breakfast food made from grain|She poured milk on her {}.||serial|serial,ceriel,cerial`,
      3: `
stationary|a|not moving|The bus hit a {} car that was parked by the road.||stationery|stationery,stationry,stashionary
principal|n|the head of a school or college|The {} spoke to the whole school.||principle|principle,prinsiple,princepal
complement|v|to go well with something and make it better|A blue scarf would {} that white dress.||compliment|compliment,compleament,complament
council|n|a group chosen to make decisions|The town {} voted to build a park.||counsel|counsel,counsil,councel
descent|n|a movement downwards|The plane began its {} towards the runway.||dissent|dissent,decent,desent
discreet|a|careful not to draw attention or share secrets|Be {}. Nobody must know about the party.||discrete|discrete,discreat,descreet
colonel|n|a senior army officer|The {} gave orders to his soldiers.||kernel|kernel,cornel,colonal
cite|v|to name a source as proof|In your essay, {} the book you got the fact from.||site|site,sight,syte` },
    qs: [
      match(1, 'Join the twins that sound the same.', [['see', 'sea'], ['son', 'sun'], ['write', 'right'], ['blue', 'blew']], ['Say each word aloud.', 'What did the wind do? It rhymes with *too*.'], ['see and sea, son and sun, write and right, blue and blew.', 'Same sound every time, but a different meaning.']),
      pick(1, 'Which sentence is right?', ['They left their bags there.', 'They left there bags their.', 'They left they’re bags there.', 'They left their bags they’re.'], ['*Their* shows owning. Whose bags?', '*They’re* means “they are”. Try saying that.', 'Say “they are” at the end. Does it make sense?'], ['*Their* is for owning. *There* is a place.', 'Whose bags? Then: where?'], ['**Their** bags: the bags belong to them.', 'Left them **there**: in that place.'], 'their, there, they’re'),
      spot(1, 'Tap the word that should be spelled a **different** way.', 'I have *too* cats and one big dog.', 'That word is fine. Look for a number that isn’t spelled like a number.', ['How many cats?', 'The number 2 is spelled with a w.'], ['*Too* means “also” or “more than enough”.', 'The number is **two**.'], 'to, too, two'),
      sort(1, 'What is each word about?', ['Water and weather', 'Not water at all'], [['sea', 'rain', 'dew'], ['see', 'reign', 'due']], ['Kings and queens **reign**.', '**Dew** is the wet stuff on morning grass.'], ['sea, rain and dew are all wet.', 'see = look, reign = rule, due = expected.']),
      pick(2, '**Your** or **you’re**? Which sentence is right?', ['You’re late, and your shoes are muddy.', 'Your late, and you’re shoes are muddy.', 'Your late, and your shoes are muddy.', 'You’re late, and you’re shoes are muddy.'], ['Swap in “you are” and read it again.', '“Your late” is missing its *are*.', '“You are shoes”? Not unless you have laces!'], ['*You’re* = you are.', 'Say “you are” in both places. Where does it work?'], ['“**You are** late” works, so **you’re**.', '“**You are** shoes” does not work, so **your**.'], 'your, you’re'),
      build(2, 'Finish the trick: “You can hear with your…” Build **hear** around the small word inside it.', ['h', 'ear'], ['ere', 'eer'], ['Which part of your head hears?', 'The small word is a part of your body.'], ['**h + ear = hear**. You hear with your ear.', '*Here* and *there* are both places, and both have **ere**.'], '', 'here, hear'),
      spot(2, '**Two** words are the wrong twin. Tap both.', 'The *night* wore armour and ate a *peace* of pie.', 'That word is the right twin. Look for a soldier and a part of something.', ['Who wears armour? Not the dark!', 'A **pie**ce of **pie**.'], ['The **knight** wore armour.', 'He ate a **piece** of pie. There is a *pie* in *piece*.'], 'Picks the wrong twin'),
      pick(2, 'What is the best way to remember **stationery** (paper and pens)?', ['It has an e, like envelope', 'It is longer than stationary', 'It has an a, like paper', 'It sounds different'], ['They are both ten letters long.', 'Careful! *Stationary* with an **a** means not moving, like a p**a**rked c**a**r.', 'They sound the same. That is the whole problem.'], ['Which vowel is near the end?', 'Station**e**ry. What do you put a letter in?'], ['Station**e**ry has an **e**, like **e**nvelope.', 'Station**a**ry has an **a**, like p**a**rked.'], 'Picks the wrong twin'),
      pick(3, '“The coach gave me a **?**, and I felt proud all day.”', ['compliment', 'complement', 'compleament', 'complyment'], ['With an e, it means “to go well with”, like blue shoes and a blue hat.', 'Check the middle vowel.', 'Check the middle vowel.'], ['Did the coach say something nice?', '**I** like to get a compl**i**ment.'], ['A compl**i**ment is kind words. **I** like them!', 'A compl**e**ment compl**e**tes something.'], 'Picks the wrong twin'),
      multi(3, 'Tap every pair that are **true homophones** in most accents.', ['kernel / colonel', 'profit / prophet', 'mussel / muscle'], ['desert / dessert', 'affect / effort', 'quiet / quite'], 'Say both words aloud. They must sound exactly the same.', ['Say each pair aloud, slowly.', 'The stress in *DE-sert* and *de-SSERT* is not the same.'], ['kernel and colonel, profit and prophet, mussel and muscle sound the same.', '*Desert* and *dessert* only **look** alike. So do *quiet* and *quite*.'], 'Looks alike, sounds different'),
      pick(3, 'A computer spell-checker says this is perfect: “I can’t **bare** the **weight**.” What went wrong?', ['Bare is a real word, so it was not flagged', 'Weight should be wait', 'Bare is spelled wrong in every sentence', 'Nothing is wrong'], ['*Weight* is how heavy something is. That fits.', '*Bare* feet is fine. It is only wrong here.', 'Look at *bare*. Is the writer talking about no clothes?'], ['Look up *bare* and *bear* in your memory.', 'Spell-checkers look at letters. Who looks at meaning?'], ['“Can’t **bear**” means can’t stand or carry.', '*Bare* is a real word, so a basic checker stays silent. **You** have to check the meaning.'], 'Picks the wrong twin'),
      match(3, 'Join each word to the right clue.', [['discreet', 'good at keeping secrets'], ['discrete', 'separate, not joined'], ['principle', 'a rule you believe in'], ['principal', 'the head of a school']], ['The princi**pal** wants to be your **pal**.', 'In discr**ete**, the t **separates** the two e’s.'], ['discr**ete**: the e’s are kept apart. Separate!', 'princip**al** = pal. princip**le** = rule.'], 'Picks the wrong twin')
    ]
  });

  I.add({
    n: 3, name: 'The Copy Zoo', topic: 'Unusual plurals', color: '#7BD63B', about: 'One mouse, two… mouses?',
    sound: { bpm: 96, root: 65, lead: 'marimba', beat: 'four' },
    hook: [['Welcome to the Copy Zoo. I put one **mouse** in the copier and pressed “more”.', 'happy'], ['It printed “two **mouses**” and the machine started smoking. What did it want?', 'worry']],
    lab: 'Turn the dial from 1 to 5. Watch the word **and** the picture change.',
    predict: { p: 'One **sheep** goes in the copier. Five come out. What does the label say?', o: ['five sheep', 'five sheeps', 'five sheepes'], yes: 'Yes! Some animals keep the very same word.', no: 'It says **five sheep**. The word does not change at all!' },
    rule: { title: 'Most words just add -s. The rest belong to small gangs.', steps: [['The **-f to -ves** gang.', 'leaf → leaves · wolf → wolves'], ['The **change-inside** gang.', 'mouse → mice · foot → feet'], ['The **never-change** gang.', 'sheep → sheep · deer → deer'], ['The **old Greek and Latin** gang: **-is → -es**, **-on → -a**, **-us → -i**.', 'crisis → crises · cactus → cacti']] },
    fact: '“Children” is a double plural. The old plural was “childer”, and then people added -en on top!',
    make: { title: 'Open your own zoo', prompt: 'Write a zoo sign that uses at least four unusual plurals.', starter: 'WARNING! Our wolves ' },
    gen: ['form', 'form', 'spell', 'word', 'match'], formTag: 'Adds -s to everything',
    ask: { form: (w, p) => `One **${p}**. Two **?**`, formWhy: (v, w, p) => v === p + 's' ? `Good try! Most words do add -s, but **${p}** belongs to a different gang.` : `Not quite. Which gang does **${p}** belong to?`, formHint: (w, p) => w === p ? 'This one never changes.' : `It ends with **${w.slice(-2)}**.`, partnerLine: (w, p) => `One **${p}**, two **${w}**.` },
    words: { 1: `
children|n|young people|The {} played in the park after school.||child|childs,childes,childrens
mice|n|small animals with long tails that love cheese|Two {} squeaked behind the cupboard.||mouse|mouses,mices,mise
teeth|n|the white things you chew with|Brush your {} twice a day.||tooth|tooths,teeths,toothes
feet|n|the parts of the body you stand on|My {} hurt after the long walk.||foot|foots,feets,footes
leaves|n|the flat green parts of a plant|In autumn, the {} fall from the trees.||leaf|leafs,leafes,leavs
sheep|n|woolly farm animals|A dog chased forty {} into the pen.||sheep|sheeps,sheepes,shep
knives|n|tools with sharp blades|Put the forks on the left and the {} on the right.||knife|knifes,knifs,knivs
geese|n|large birds that honk|A line of {} honked at us by the pond.||goose|gooses,geeses,goosen`,
      2: `
wolves|n|wild animals that howl and hunt in packs|A pack of {} howled at the moon.||wolf|wolfs,wolfes,wolvs
heroes|n|very brave people|The firefighters were called {} for saving the family.||hero|heros,heroos,heroe
potatoes|n|round vegetables used to make chips|Peel the {} before you boil them.||potato|potatos,potatoe,potati
oxen|n|strong animals that pull carts|Two {} pulled the heavy cart.||ox|oxes,oxs,oxens
dice|n|small cubes with dots, used in games|Roll both {} and add up the dots.||die|dies,dices,dis
deer|n|wild animals with antlers|We saw three {} at the edge of the forest.||deer|deers,deeres,dear
shelves|n|flat boards that hold books|The library has tall {} full of books.||shelf|shelfs,shelfes,shelvs
thieves|n|people who steal|The {} climbed in through the window.||thief|thiefs,thiefes,theives`,
      3: `
cacti|n|spiky desert plants|The {} store water in their thick stems.||cactus|cactis,cactusses,cactae
criteria|n|the standards used to judge something|Your project must meet all five {}.||criterion|criterions,criterias,criterium
phenomena|n|remarkable events that can be seen or studied|Lightning and rainbows are natural {}.||phenomenon|phenomenons,phenomenas,phenomeni
crises|n|times of great danger or trouble|The leader stayed calm through two {}.||crisis|crisises,crisis,crisi
bacteria|n|tiny living things, some of which cause disease|Washing your hands kills harmful {}.||bacterium|bacteriums,bacterias,bacteries
oases|n|places in a desert with water and trees|Camel trains stopped at {} to drink.||oasis|oasises,oasis,oasi
passers-by|n|people who happen to walk past|Several {} stopped to help the injured cyclist.||passer-by|passer-bys,passers-bys,passer-byes
stimuli|n|things that cause a reaction|Plants react to {} such as light and touch.||stimulus|stimulus,stimulae,stimulises` },
    qs: [
      sort(1, 'Which gang does each word belong to?', ['Changes inside', 'Never changes'], [['tooth', 'man', 'goose'], ['sheep', 'deer', 'fish']], ['Say “two” in front of each word.', 'Two sheep. Two… mans?'], ['teeth, men, geese: the middle changes.', 'sheep, deer and fish stay the same.'], 'Adds -s to everything'),
      pick(1, 'Which sentence is right?', ['Two women pushed two buses.', 'Two womans pushed two buses.', 'Two womens pushed two bus.', 'Two woman pushed two busses.'], ['*Woman* changes inside. Think of *man* and *men*.', '*Women* is already plural, so it needs no s.', 'Two of them, so *woman* must change.'], ['One man, two men. One woman, two…', 'Bus ends in s, so it adds -es.'], ['One woman, two **women**.', 'One bus, two **buses**.'], 'Adds -s to everything'),
      build(1, 'Build the plural of **leaf**.', ['lea', 'ves'], ['fs', 'f'], ['The f turns into a different letter.', 'leaf → lea + ?'], ['f changes to v, then add -es: **leaves**.', 'It works for loaf, half, wolf and shelf too.'], '', 'f to ves'),
      multi(1, 'Tap every word that means **more than one**.', ['feet', 'children', 'geese'], ['tooth', 'mouse', 'leaf'], 'Put “one” in front. If “one ___” sounds right, it is not a plural.', ['Try “one” in front of each word.', '“One feet” sounds wrong, so feet is plural.'], ['feet, children and geese are all plurals.', 'Their singulars are foot, child and goose.'], 'Adds -s to everything'),
      pick(2, 'Which word breaks the **-f to -ves** pattern?', ['roof', 'wolf', 'shelf', 'loaf'], ['One wolf, two wolves. It follows the pattern.', 'One shelf, two shelves. It follows the pattern.', 'One loaf, two loaves. It follows the pattern.'], ['Say “two” and the plural of each one.', 'What do you see when you look down on a town?'], ['Two **roofs**, not “rooves”.', '*Chiefs*, *cliffs* and *beliefs* also just add -s.'], 'f to ves'),
      sort(2, 'Add **-s** or **-es**?', ['Add -es', 'Add -s'], [['tomato', 'potato', 'hero'], ['piano', 'photo', 'video']], ['Which ones do you eat?', 'Music and picture words usually just take -s.'], ['tomatoes, potatoes, heroes.', 'pianos, photos and videos came later, and they just add -s.'], 'o to oes'),
      spot(2, 'Find the **wrong** plural.', 'The thieves hid three *deers* and two oxen behind the shelves.', 'That plural is right. One animal should not have changed.', ['Two of these are animals.', 'Which animal never changes?'], ['One deer, three **deer**.', '*Thieves*, *oxen* and *shelves* are all right.'], 'Adds -s to everything'),
      pick(2, 'Your friend has one **mother-in-law**. How do you write two?', ['mothers-in-law', 'mother-in-laws', 'mothers-in-laws', 'mother-ins-law'], ['Are there two laws, or two mothers?', 'Only one thing needs the s.', 'There are not two “ins”!'], ['Which part is the person?', 'Put the s on the word you are counting.'], ['You count the mothers, so **mothers**-in-law.', 'It works for passers-by and runners-up too.'], 'Pluralises the wrong part'),
      sort(3, 'What does the ending turn into?', ['-is becomes -es', '-on becomes -a', '-us becomes -i'], [['crisis', 'oasis'], ['criterion', 'phenomenon'], ['cactus', 'stimulus']], ['Look only at the last two letters.', 'One crisis, two crises.'], ['crises and oases.', 'criteria and phenomena.', 'cacti and stimuli.'], 'Greek and Latin plurals'),
      pick(3, 'Which sentence is right?', ['This criterion is hard to meet.', 'This criteria is hard to meet.', 'These criterion are hard to meet.', 'This phenomena is rare.'], ['*Criteria* is plural, so it cannot follow *this*.', '*Criterion* is just one, so it cannot follow *these*.', '*Phenomena* is plural. One of them is a phenomenon.'], ['*This* needs one. *These* needs more than one.', '-on is one. -a is many.'], ['One criteri**on**, many criteri**a**.', '“This” needs one, so **this criterion is**.'], 'Greek and Latin plurals'),
      pick(3, '“**Data**” used to be only a plural. What was its singular?', ['datum', 'dat', 'dataus', 'datas'], ['Think of *bacterium* and *bacteria*.', 'That is not a Latin pattern we use.', 'Adding s makes more, not one.'], ['It works like bacteria.', 'One bacteri**um**, many bacteri**a**.'], ['One dat**um**, many dat**a**.', 'Today many people say “the data **is**”. In science writing you will still see “the data **are**”.'], 'Greek and Latin plurals'),
      match(3, 'Join one to many.', [['analysis', 'analyses'], ['medium', 'media'], ['nucleus', 'nuclei'], ['runner-up', 'runners-up']], ['Match the ending patterns.', '-is → -es, -um → -a, -us → -i.'], ['analysis → analyses, medium → media, nucleus → nuclei.', 'You count the runners, so runners-up.'], 'Greek and Latin plurals')
    ]
  });

  I.add({
    n: 4, name: 'The Time Tram', topic: 'Verb endings', color: '#FFC21A', about: 'go, goes, going, went, gone',
    sound: { bpm: 100, root: 60, lead: 'arcade', beat: 'four', scale: [0, 2, 4, 7, 9] },
    hook: [['All aboard the Time Tram! But Rubout rubbed out the endings, and now nobody knows **when** they are.', 'worry'], ['The driver says, “I **go** yesterday.” Was that before breakfast or after tomorrow?', 'think']],
    lab: 'Push the tram along the track. Watch the **ending** change with the time.',
    predict: { p: 'Today I **swim**. Yesterday I **swam**. Many times I have **?**', o: ['swum', 'swam', 'swimmed'], yes: 'Yes! After *have*, swim has its own special form.', no: 'It is **swum**. After *have* or *had*, some verbs change again.' },
    rule: { title: 'The ending of a verb tells you when it happens.', steps: [['He, she or it? Add **-s**.', 'I walk · she walk**s**'], ['Happening right now? **-ing**, with a helper.', 'She **is** walk**ing**'], ['Finished? Usually **-ed**.', 'Yesterday she walk**ed**'], ['Rebels change completely. Learn all three parts together.', 'go · went · gone']] },
    fact: '“Went” was really the past of another verb, “wend”. English stole it for “go”, and never gave it back.',
    make: { title: 'Three stops, one story', prompt: 'Write three sentences about the same thing: one in the past, one happening now and one in the future.', starter: 'Yesterday I ' },
    gen: ['form', 'form', 'form', 'spell', 'match'], formTag: 'Wrong verb form',
    ask: { form: (w, p) => `Which form of **${p}** fits?`, formWhy: v => `Read it aloud with **${v}**. Look for time words such as yesterday, now or have.`, formHint: (w, p, e) => `You need ${e.mean}.`, partnerLine: (w, p) => `It comes from **${p}**.` },
    words: { 1: `
went|v|the past of go|Yesterday we {} to the zoo.||go|goed,gone,wented
ate|v|the past of eat|Last night the dog {} my homework.||eat|eated,eaten,eats
swam|v|the past of swim|Last summer she {} across the lake.||swim|swimmed,swum,swims
caught|v|the past of catch|The goalkeeper {} the ball just in time.||catch|catched,catch,caughted
tries|v|the he or she form of try|Every morning he {} to touch his toes.||try|trys,trying,try
stopped|v|the past of stop|The bus {} suddenly, and we all fell over.||stop|stoped,stoppt,stops
slept|v|the past of sleep|I was so tired that I {} for ten hours last night.||sleep|sleeped,sleept,sleeps
broke|v|the past of break|Who {} the window yesterday?||break|breaked,broken,breaks`,
      2: `
swum|v|the form of swim used after have|She has {} in three oceans.||swim|swam,swimmed,swimming
thrown|v|the form of throw used after have or was|He has {} the ball over the fence again.||throw|threw,throwed,throwing
written|v|the form of write used after have or was|I have {} three pages already.||write|wrote,writed,writen
taught|v|the past of teach|Mrs Rao {} me to play chess last year.||teach|teached,tought,teaches
forgotten|v|the form of forget used after have|Oh no, I have {} my keys!||forget|forgot,forgetted,forgeted
chosen|v|the form of choose used after have or was|She was {} as team captain.||choose|chose,choosed,choosen
frozen|v|the form of freeze used after have or was|By morning, the pond had {} solid.||freeze|froze,freezed,frozed
rung|v|the form of ring used after have|The bell has already {}, so you are late.||ring|rang,ringed,ringing`,
      3: `
lain|v|the form of lie (rest flat) used after have|The treasure had {} on the sea bed for centuries.||lie|laid,lay,lied
laid|v|the past of lay (put down)|She {} the baby gently in the cot.||lay|lain,layed,lied
sought|v|the past of seek|The king {} advice from the wisest woman in the land.||seek|seeked,saught,seeken
woven|v|the form of weave used after have or was|The carpet was {} by hand.||weave|weaved,wove,weaven
shrunk|v|the form of shrink used after have|My jumper has {} in the wash!||shrink|shrank,shrinked,shrinken
arisen|v|the form of arise used after have|A new problem has {} since we last spoke.||arise|arose,arised,arosen
forsaken|v|the form of forsake (abandon) used after have or was|The village was {} after the well dried up.||forsake|forsook,forsaked,forsooken
strode|v|the past of stride (walk with long steps)|The captain {} confidently onto the pitch.||stride|strided,stridden,strod` },
    qs: [
      sort(1, 'When does it happen?', ['Already finished', 'Happening now'], [['she jumped', 'they sang', 'I ran'], ['she is jumping', 'they are singing', 'I am running']], ['Look for a helper word: am, is, are.', 'Helper + -ing means now.'], ['jumped, sang and ran are finished.', 'is jumping, are singing and am running are still going on.']),
      pick(1, 'Which sentence is right?', ['She goes to school by bus.', 'She go to school by bus.', 'She going to school by bus.', 'She gos to school by bus.'], ['With *she*, the verb needs an ending.', '*Going* needs a helper: she **is** going.', 'Verbs that end in o add -es.'], ['He, she and it need an -s sound.', 'go + es'], ['I go, you go, but she **goes**.'], 'Forgets the -s'),
      build(1, 'Build the **now** form of **dance**: “Look, she is ___!”', ['danc', 'ing'], ['e', 'ed'], ['Drop the silent e.', 'danc + ?'], ['Drop the e, then add -ing: **dancing**.'], '', 'Forgets to drop the e'),
      match(1, 'Join each verb to its past.', [['fly', 'flew'], ['bring', 'brought'], ['think', 'thought'], ['drink', 'drank']], ['Say “Yesterday I…” before each one.', 'Yesterday the bird **flew**.'], ['fly → flew, bring → brought, think → thought, drink → drank.', 'All four are rebels, so none of them add -ed.'], 'Adds -ed to rebels'),
      order(2, 'Put these in time order, from **earliest** to **latest**.', ['I had packed my bag', 'I left the house', 'I am walking to the station', 'I will catch the train'], ['earliest', 'latest'], ['*Had* + verb is the past before the past.', '*Will* has not happened yet.'], ['**had packed** happened first.', 'Then **left**, then **am walking** (now), then **will catch** (future).'], 'Mixes up tenses'),
      pick(2, '“By the time we arrived, the film **?**”', ['had started', 'has started', 'starts', 'was start'], ['*Has* links to now. This whole story is in the past.', 'That is for things that happen every day.', '*Was* needs -ing or a finished form after it.'], ['Which happened first: arriving, or the film starting?', 'For the earlier of two past events, use **had**.'], ['Two past events. The film started **first**.', 'The earlier one takes had: **had started**.'], 'Mixes up tenses'),
      spot(2, 'Tap the verb that is **wrong**.', 'I have *wrote* a song and she has sung it twice.', 'That one is fine. Look right after the first *have*.', ['After *have*, which part do you need: write, wrote or…?', 'write · wrote · ?'], ['write, wrote, **written**.', 'After have: I have **written**.'], 'Past form after have'),
      multi(2, 'Tap the verbs that **do not change** in the past.', ['cut', 'put', 'hit'], ['get', 'sit', 'run'], 'Say “Yesterday I…” before it. Does it change?', ['Say “Yesterday I ___ the paper.”', 'Three of them are short, sharp actions.'], ['Yesterday I cut, put, hit. No change at all.', 'get → got, sit → sat, run → ran.'], 'Adds -ed to rebels'),
      pick(3, '**Lie** or **lay**? “Yesterday I felt ill, so I **?** in bed all day.”', ['lay', 'laid', 'lied', 'lain'], ['*Laid* needs an object: she laid **the table**.', '*Lied* means did not tell the truth.', '*Lain* only comes after have or had.'], ['The past of *lie* is a surprise.', 'lie · **?** · lain'], ['lie (rest) → **lay** → lain.', 'lay (put something down) → laid → laid.', 'So yesterday I **lay** in bed.'], 'lie and lay'),
      pick(3, 'Which sentence tells you the shop is **still** hers?', ['She has owned the shop for ten years.', 'She owned the shop for ten years.', 'She had owned the shop for ten years.', 'She did own the shop for ten years.'], ['*Owned* alone sounds finished.', '*Had owned* puts it before another past event.', '*Did own* is still finished.'], ['Which helper links the past to now?', 'has / have + past form'], ['**Has owned** starts in the past and reaches now.', '*Owned* tells us it is over.'], 'Mixes up tenses'),
      spot(3, 'Tap the word that breaks the pattern of the paragraph.', 'She opened the door, stepped inside and *sees* a stranger.', 'That one matches. Check each verb: is it past or present?', ['Find all three verbs.', 'Two are past. One is not.'], ['opened, stepped and **saw** should all be past.', 'Jumping between tenses confuses the reader.'], 'Mixes up tenses'),
      pick(3, '“If I **?** you, I would say sorry.” Which is best in formal English?', ['were', 'was', 'am', 'be'], ['Many people say this, but formal English has a special form for imagining.', 'You are not that person. This is imaginary.', '*Be* needs a helper here.'], ['This is not real. It is imagined.', 'If I **?** a bird, I would fly.'], ['For things that are not real, formal English uses **were** with everyone.', 'If I were you. If she were taller.'], 'Mixes up tenses')
    ]
  });
})(typeof INK !== 'undefined' ? INK : this.INK);
