/* Ink World — Word Works: prefixes and suffixes, compounds, foreign roots, isms, abbreviations, internet words. */
(function (I) {
  'use strict';
  const { pick, multi, sort, order, build, spot, match } = I.Q;

  I.add({
    n: 5, name: 'The Word Train', topic: 'Prefixes and suffixes', color: '#F4486B', about: 'Couple the carriages, change the meaning',
    sound: { bpm: 92, root: 57, lead: 'pluck', beat: 'four' },
    hook: [['This train only had one carriage: **help**. I hooked **-less** on the back, and everyone panicked.', 'worry'], ['Then I swapped it for **-ful** and they cheered. How can one little carriage change **everything**?', 'think']],
    lab: 'Hook a carriage on the front, the back, or both. Find real words and the whistle blows!',
    predict: { p: '**un-** goes on the front of *lock*. What happens to the meaning?', o: ['It turns around', 'It gets stronger', 'It turns into a person'], yes: 'Yes! Unlock is the opposite of lock.', no: 'It turns around: **unlock** undoes *lock*. That is the job of un-.' },
    rule: { title: 'Small parts, big jobs.', steps: [['The **root** carries the main meaning.', 'break'], ['A **prefix** goes in front and changes the meaning.', 'un + break'], ['A **suffix** goes on the end. It often changes the **job** of the word.', 'break + able'], ['Read a long word by uncoupling it.', 'un + break + able = cannot be broken']] },
    fact: '“Flammable” and “inflammable” mean the same thing: it burns easily! Here in- means “into”, not “not”.',
    make: { title: 'Build a word nobody has used', prompt: 'Join a prefix, a root and a suffix to make a brand-new word. Give its meaning and use it in a sentence.', starter: 'My new word is ' },
    words: { 1: `
unhappy|a|not happy; sad|Rohan was {} when rain stopped the match.
replay|v|to play something again|Can we {} the last goal in slow motion?
fearless|a|without any fear|The {} firefighter ran straight into the smoke.
helpful|a|ready to give help|Our {} neighbour carried the heavy bags upstairs.
disagree|v|to have a different opinion|The twins often {} about which film to watch.
preheat|v|to heat something before you use it|You should {} the oven before the cake goes in.
kindness|n|being good and caring to others|Sharing her lunch was an act of {}.
painter|n|a person who paints|The {} mixed blue and yellow to make green.`,
      2: `
misunderstand|v|to get the wrong meaning|Speak clearly, or people may {} you.
impossible|a|not able to be done|Without a ladder, reaching the roof was {}.
careless|a|not taking enough care|One {} push, and the whole tower of cards fell down.|care
replacement|n|a thing that takes the place of another|My charger broke, so I bought a {}.
submarine|n|a ship that travels under water|The {} dived below the waves without a sound.
international|a|between or among many countries|Players from thirty countries came to the {} games.
enjoyable|a|giving pleasure; fun|The picnic was so {} that nobody wanted to go home.
antisocial|a|annoying to other people, or not wanting their company|Playing loud drums at midnight is {}.|care`,
      3: `
irresponsible|a|not showing proper care for your duties|Leaving a campfire burning in dry grass is {}.|care
interchangeable|a|able to be swapped with each other|The two batteries are {}, so either one will work.
counterproductive|a|having the opposite effect to the one you want|Shouting at a crying baby is {}.|care
miscommunication|n|a failure to pass on a message correctly|Because of a {}, half the team went to the wrong stadium.
autobiography|n|the story of a person’s life, written by that person|In her {}, the athlete writes about her own childhood.
transcontinental|a|crossing a whole continent|The {} railway carries people from one coast to the other.
hypersensitive|a|reacting much too strongly|His {} skin turns red at the lightest touch.
disproportionate|a|too large or too small compared with something else|Losing a whole year of pocket money for one late book felt {}.` },
    qs: [
      build(1, 'Build a word that means **not kind**.', ['un', 'kind'], ['re', 'ful'], ['Which small part means “not”?', '? + kind'], ['un- means not.', 'un + kind = **unkind**.'], '', 'Wrong prefix or suffix'),
      pick(1, 'rewrite · refill · rebuild. What does **re-** mean?', ['again', 'not', 'before', 'badly'], ['*Un-* means not. Refilling a cup is not “not filling”.', '*Pre-* means before.', '*Mis-* means badly or wrongly.'], ['When you refill a glass, what do you do?', 'You write once. Then you rewrite.'], ['rewrite = write again, refill = fill again.', 'So **re-** means again.'], 'Wrong prefix or suffix'),
      sort(1, 'Front carriage or back carriage?', ['Prefix (front)', 'Suffix (back)'], [['un', 'dis', 'pre'], ['ful', 'less', 'ness']], ['Try each one with *kind* or *care*.', 'careful, careless, kindness.'], ['un-, dis- and pre- go on the front.', '-ful, -less and -ness go on the back.'], 'Mixes up prefix and suffix'),
      build(1, 'Build a word for **a person who teaches**.', ['teach', 'er'], ['ful', 'un'], ['A person who paints is a paint**er**.', 'teach + ?'], ['-er often means “a person who does this”.', 'teach + er = **teacher**.'], '', 'Wrong prefix or suffix'),
      build(2, 'Build a word that means **cannot be broken**.', ['un', 'break', 'able'], ['ing', 'mis', 'ful'], ['You need three carriages.', '-able means “can be done”.'], ['break + able = can be broken.', 'un + breakable = cannot be broken.'], '', 'Wrong prefix or suffix'),
      sort(2, 'The “not” prefix changes to suit the next letter. Sort these.', ['im-', 'il-', 'ir-'], [['possible', 'polite'], ['legal', 'logical'], ['regular', 'responsible']], ['Look at the first letter of each word.', 'l likes l. r likes r. p likes m.'], ['Before **p** or m: impossible, impolite.', 'Before **l**: illegal, illogical. Before **r**: irregular, irresponsible.'], 'Wrong “not” prefix'),
      multi(2, 'In which words is the start **really** a prefix?', ['unlock', 'reuse', 'dishonest'], ['uncle', 'reading', 'dishes'], 'Take the front part off. Is a real word left behind?', ['Cover the first letters. What is left?', '“cle” is not a word, so *uncle* has no prefix.'], ['lock, use and honest are real words, so those have prefixes.', '“cle”, “ading” and “hes” are not words.'], 'Sees prefixes that are not there'),
      pick(2, 'What does the suffix **-ness** do to **dark**?', ['Turns it into a thing: darkness', 'Turns it into a person', 'Makes it mean “not dark”', 'Turns it into an action'], ['A person is usually -er or -ist.', '“Without” would be -less, and “not” is un-.', 'To make an action, add -en: *darken*.'], ['Fill the gap: “The ____ frightened me.”', 'Is *darkness* a thing, a person or an action?'], ['*Dark* describes. *Darkness* names a thing.', '-ness turns an adjective into a noun.'], 'Wrong prefix or suffix'),
      pick(3, 'Your friend says a film is **unrewatchable**. What do they mean?', ['It can’t be watched again', 'It was never watched', 'It should be watched before others', 'It is worth watching twice'], ['There is a **re-** in the middle.', 'That would need **pre-**.', 'Look at the very first carriage. It turns the meaning around.'], ['Uncouple it: un + re + watch + able.', 'Start with *watchable*, then add re-, then un-.'], ['watchable = can be watched.', 'rewatchable = can be watched again.', '**un**rewatchable = cannot be watched again.'], 'Reads word parts in the wrong order'),
      pick(3, 'In which word does **in-** NOT mean “not”?', ['inhale', 'inactive', 'incorrect', 'invisible'], ['inactive = not active.', 'incorrect = not correct.', 'invisible = not visible.'], ['Put “not” in front of what is left.', 'You ex-hale out and in-hale…'], ['*Inhale* means breathe **in**.', 'The same letters can be two different prefixes.'], 'One prefix, one meaning'),
      build(3, 'Build a noun for **a failure to understand properly**.', ['mis', 'understand', 'ing'], ['dis', 'able', 'less'], ['Which prefix means wrongly?', 'mis + understand + ?'], ['mis- = wrongly.', '-ing makes the noun: **misunderstanding**.'], '', 'Wrong prefix or suffix'),
      match(3, 'Join each Greek or Latin prefix to its meaning.', [['hyper-', 'too much'], ['sub-', 'under'], ['trans-', 'across'], ['auto-', 'self']], ['A **sub**marine goes under the sea.', 'You write an **auto**graph yourself.'], ['hyperactive, submarine, transport, autograph.', 'too much, under, across, self.'], 'Wrong prefix or suffix')
    ]
  });

  I.add({
    n: 6, name: 'The Snap Factory', topic: 'Compound words', color: '#FF9F1C', about: 'Two words go in, one comes out',
    sound: { bpm: 104, root: 60, lead: 'marimba', beat: 'four' },
    hook: [['I put **sun** and **flower** on the belt. SNAP! Out came a sunflower. Easy.', 'happy'], ['So I tried **butter** and **fly**. I was expecting a flying breakfast. What on earth came out?', 'think']],
    lab: 'Drag two blocks together. How many real words can you snap?',
    predict: { p: 'What is a **butterfly** made of?', o: ['It has nothing to do with butter now', 'Butter that can fly', 'A fly that eats butter'], yes: 'Yes! Some compounds drift far away from their parts.', no: 'None of the parts help! Some compounds keep their meaning (*raincoat*), and some drift away (*butterfly*).' },
    rule: { title: 'Two whole words can join to make a new one.', steps: [['Both halves can stand alone. That is the test.', 'rain · coat'], ['The **last** half usually says what it is.', 'a rain**coat** is a coat'], ['Some compounds drift away from their parts.', 'a **dead**line is not dead'], ['Some stay apart, and some use a hyphen.', 'ice cream · well-known']] },
    fact: 'A “deadline” was once a real line in a prison yard that nobody was allowed to cross. Newspapers later borrowed the word.',
    make: { title: 'Patent office', prompt: 'Invent a machine and give it a compound name. Say what it does, and describe how it looks.', starter: 'Introducing the Homework' },
    gen: ['join', 'mean', 'gap', 'join', 'word', 'spell'],
    ask: { partnerLine: (w, p) => `${p} = **${w}**.` },
    words: { 1: `
sunflower|n|a tall yellow flower|The {} turned its big yellow face to the light.||sun + flower
raincoat|n|a coat that keeps you dry|Wear your {}, because it is pouring outside.||rain + coat
football|n|a team game played by kicking a ball|Eleven players make a {} team.||foot + ball
bedroom|n|the room you sleep in|Go to your {} and get some sleep.||bed + room
toothbrush|n|a tool for cleaning your teeth|Squeeze some paste on your {}.||tooth + brush
rainbow|n|bands of colour in the sky|After the storm, a {} curved across the sky.||rain + bow
notebook|n|a book of blank pages to write in|She wrote the date at the top of her {}.||note + book
butterfly|n|an insect with large, colourful wings|A caterpillar turns into a {}.||butter + fly`,
      2: `
lighthouse|n|a tower with a bright lamp that guides ships|The {} warned ships about the rocks.||light + house
earthquake|n|a sudden shaking of the ground|The {} cracked walls all over the city.|shake|earth + quake
headache|n|a pain in your head|The loud music gave him a {}.||head + ache
waterfall|n|a river dropping over a cliff|We stood behind the {} and got soaked.||water + fall
thunderstorm|n|a storm with loud bangs and flashes of light|The dog hid under the bed during the {}.|shake|thunder + storm
fingerprint|n|the mark left by the tip of a finger|The detective found a {} on the glass.||finger + print
newspaper|n|printed sheets that report daily events|Grandad reads the {} with his morning tea.||news + paper
daydream|v|to imagine nice things while awake|I sometimes {} about flying in the middle of a lesson.||day + dream`,
      3: `
breakthrough|n|an important discovery after a long effort|The new vaccine was a medical {}.|big|break + through
masterpiece|n|an outstanding work of art or skill|The painting is the artist’s {}.||master + piece
underestimate|v|to think something is smaller or weaker than it is|Never {} a quiet opponent.||under + estimate
loophole|n|a gap in a rule that lets people avoid it|He found a {} in the law and paid nothing.||loop + hole
landmark|n|a famous or easily seen building or place|The Gateway of India is a well-known {}.|big|land + mark
whistleblower|n|a person who reports wrongdoing inside a company|The {} told the newspapers about the secret waste.||whistle + blower
outspoken|a|saying what you think openly, even if it upsets people|She is an {} critic who never hides her opinion.||out + spoken
framework|n|a basic structure that supports something|The bridge has a steel {}.||frame + work` },
    qs: [
      match(1, 'Snap the halves together.', [['cup', 'cake'], ['snow', 'man'], ['hand', 'bag'], ['star', 'fish']], ['Start with the one you can eat.', 'Which one lives in the sea?'], ['cupcake, snowman, handbag, starfish.']),
      pick(1, 'A **raincoat** is a kind of…', ['coat', 'rain', 'weather', 'umbrella'], ['It is **for** rain, but you do not wear rain!', 'You wear it. You cannot wear weather.', 'An umbrella is a different thing.'], ['Look at the last half.', 'Is a bookshop a book or a shop?'], ['The **last** part says what it is.', 'A raincoat is a **coat**, and the rain part tells us which kind.'], 'Reads the wrong half'),
      multi(1, 'Tap every **compound** word.', ['goldfish', 'sandcastle', 'homework'], ['garden', 'carpet', 'yellow'], 'Split it. Both halves must be whole words that make sense together.', ['Split each word into two smaller ones.', 'car + pet are both words… but is a carpet a kind of pet?'], ['gold + fish, sand + castle, home + work.', '*Carpet* tricks people. It never came from *car* and *pet*.'], 'Sees compounds that are not there'),
      build(1, 'Build a word for **the day you were born**.', ['birth', 'day'], ['sun', 'time'], ['There is cake!', 'birth + ?'], ['birth + day = **birthday**.']),
      sort(2, 'Can you guess the meaning from the parts?', ['Parts tell you', 'Parts trick you'], [['snowball', 'bookshop', 'teapot'], ['deadline', 'butterfly', 'honeymoon']], ['A snowball is a ball of snow.', 'Is a honeymoon a moon?'], ['snowball, bookshop and teapot mean what they say.', 'deadline, butterfly and honeymoon have drifted away.']),
      pick(2, '**Houseboat** and **boathouse** use the same parts. What is a boathouse?', ['A building for boats', 'A boat you live on', 'A house shaped like a boat', 'A very fast boat'], ['That is a house**boat**.', 'It might be, but that is not what the word tells us.', 'The last half is *house*.'], ['The last half says what it is.', 'boat**house**: what is it?'], ['boat**house** = a house for boats.', 'house**boat** = a boat you live on.', 'Swap the order and you swap the meaning.'], 'Reads the wrong half'),
      build(2, 'Riddle: I have a **key** in my name, but I open no doors. You tap me all day. What am I?', ['key', 'board'], ['hole', 'ring', 'lock'], ['You might be using one now.', 'Think of typing.'], ['key + board = **keyboard**.', 'You tap its keys to type.']),
      match(2, 'One word fits in the middle of both. Join the pairs.', [['fire ___ shop', 'work'], ['foot ___ point', 'ball'], ['book ___ down', 'mark'], ['sun ___ house', 'light']], ['The middle word ends one compound and starts another.', 'fire**work**, **work**shop.'], ['firework / workshop. sunlight / lighthouse.', 'football / ballpoint. bookmark / markdown.']),
      pick(3, 'Which sentence uses the compound correctly?', ['He was a well-known actor.', 'He was a well known-actor.', 'He was a wellknown actor.', 'He was a well-known-actor.'], ['The hyphen should join the two describing words.', 'These two do not fuse into one word.', '*Actor* is not part of the description.'], ['Which two words work together to describe the actor?', 'Join only those two.'], ['*Well* and *known* describe together, so they are joined: **well-known** actor.', 'After the noun you can write: the actor was well known.'], 'Hyphen in the wrong place'),
      pick(3, '“The company used a **loophole** to avoid tax.” What did it use?', ['A gap in the rules', 'A hidden door', 'A circle of string', 'A broken window'], ['Not a real door, but close. Think about rules.', 'Do not read the parts too literally.', 'Nobody climbed in anywhere.'], ['It is about the law, not a building.', 'The rule had a hole in it.'], ['A loophole is a gap in a law or rule.', 'It began as a narrow slit in a castle wall.'], 'Takes compounds literally'),
      spot(3, 'One compound is in the **wrong** sentence. Tap it.', 'The scientist made a *breakdown* : after ten years she finally found a cure.', 'That word is fine. Which compound means the opposite of what the sentence needs?', ['Is finding a cure good or bad?', '*Break* + another small word means a great discovery.'], ['A **breakdown** is when something stops working.', 'A **breakthrough** is a great discovery.'], 'Mixes up similar compounds'),
      match(3, 'Join each compound to its meaning.', [['outbreak', 'a sudden start of disease or war'], ['outcome', 'the result'], ['outlook', 'what is likely to happen'], ['outcast', 'a person nobody accepts']], ['They all begin with *out*, so look at the second half.', 'What **came out** at the end? The out-come.'], ['outbreak = breaks out suddenly. outcome = how it came out.', 'outlook = looking ahead. outcast = cast out by others.'], 'Mixes up similar compounds')
    ]
  });

  I.add({
    n: 7, name: 'Passport Control', topic: 'Words with foreign roots', color: '#1FBF8F', about: 'English is full of travellers',
    sound: { bpm: 90, root: 58, lead: 'pluck', beat: 'brush', scale: [0, 2, 3, 7, 8], chords: [[0, 3, 7, 10], [8, 12, 15, 19], [5, 8, 12, 15], [7, 10, 14, 17]] },
    hook: [['Next! Name? **Shampoo**. Nationality? “English,” it said. Its stamp said something else!', 'wow'], ['I checked the queue. **Robot. Pyjamas. Tsunami.** Not one of them was born in England. So where are they from?', 'think']],
    lab: 'Open each suitcase for clues. Then send the word to the right gate.',
    predict: { p: 'Where did English get the word **shampoo**?', o: ['Hindi', 'French', 'Japanese'], yes: 'Yes! It comes from *chāmpo*, “press!” or “massage!”', no: 'It came from **Hindi**: *chāmpo* means press or massage.' },
    rule: { title: 'Words travel, and roots stay useful.', steps: [['English borrows whole words.', 'Hindi *pyjama* · Japanese *tsunami*'], ['It also borrows **parts** from Greek and Latin.', 'tele = far · phone = sound'], ['One root can open many words.', 'graph: **auto**graph, **photo**graph, **bio**graphy'], ['Meet a new word? Hunt for a root you know.', 'bibliophile = book + lover']] },
    fact: '“Robot” was first used in a 1920 Czech play. It comes from *robota*, which means forced work.',
    make: { title: 'Stamp a passport', prompt: 'Pick a word your family uses from another language. Explain it to an English speaker, then use it in an English sentence.', starter: 'The word is ' },
    ask: { partner: w => `Where did English get the word **${w}**?`, partnerWhy: (v, x) => `**${x}** came from ${v}. Think about the sound of this one.`, partnerLine: (w, p) => `Its passport: ${p}.` },
    gen: ['mean', 'gap', 'word', 'spell', 'match'],
    words: { 1: `
pyjamas|n|loose clothes for sleeping in|She put on her striped {} and went to bed.||Hindi
shampoo|n|liquid soap for washing hair|Rinse the {} out of your hair.||Hindi
robot|n|a machine that can do jobs by itself|The {} built the car without any help.||Czech
tsunami|n|a giant sea wave caused by an earthquake|The {} flooded the coast after the earthquake.|disaster|Japanese
umbrella|n|a folding cover that keeps the rain off|Open your {}, because it is starting to rain.||Italian
kindergarten|n|a school for very young children|My little sister is four and goes to {}.||German
telephone|n|a device for talking to people far away|Answer the {}, please. It is ringing.||Greek
jungle|n|a thick tropical forest|Tigers and monkeys live in the {}.||Hindi`,
      2: `
bungalow|n|a house with only one floor|Grandma lives in a {} because she hates stairs.||Hindi
algebra|n|maths that uses letters for numbers|In {}, we use x for the number we do not know.||Arabic
tornado|n|a violent, spinning column of wind|The {} spun across the plain and tore off roofs.|disaster|Spanish
microscope|n|a tool that makes tiny things look big|Under the {}, the drop of water was full of life.||Greek
aquarium|n|a glass tank for fish|The fish swam in circles in the {}.||Latin
ballet|n|a graceful kind of dance done on the toes|She wears pink shoes to her {} class.||French
karaoke|n|singing along to recorded music|Dad sang loudly and badly at the {} party.||Japanese
safari|n|a trip to watch wild animals|On {} in Kenya, we saw lions and elephants.||Swahili`,
      3: `
chronological|a|in the order in which things happened|List the events in {} order, starting with the earliest.||Greek
entrepreneur|n|a person who starts a business and takes risks|The young {} started her company in a garage.||French
philanthropist|n|a rich person who gives money to help others|A {} paid for the new children’s hospital.||Greek
juggernaut|n|a huge, powerful force that cannot be stopped|The team was a {} that crushed every opponent.||Hindi
catastrophe|n|a sudden and terrible disaster|The oil spill was a {} for sea life.|disaster|Greek
bibliophile|n|a person who loves books|A true {}, he owns four thousand novels.||Greek
metamorphosis|n|a complete change of form|The {} from tadpole to frog takes weeks.||Greek
avatar|n|a picture or figure that represents a person|She chose a purple dragon as her {} in the game.||Sanskrit` },
    qs: [
      match(1, 'Match each food to the language it came from.', [['pizza', 'Italian'], ['sushi', 'Japanese'], ['taco', 'Spanish'], ['croissant', 'French']], ['Which country is famous for it?', 'Tacos come from Mexico. Which language is spoken there?'], ['pizza: Italian. sushi: Japanese. taco: Mexican Spanish. croissant: French.']),
      pick(1, '**Tele** means *far* and **phone** means *sound*. So what does **tele + vision** mean?', ['seeing far', 'hearing far', 'a big box', 'seeing at night'], ['*Vision* is about eyes, not ears.', 'Use the parts, not the picture in your head.', 'Nothing here says night.'], ['What does vision mean?', 'far + seeing'], ['tele = far, vision = seeing.', 'A television lets you see things that are far away.'], 'Misreads a root'),
      sort(1, 'Where did English borrow these from?', ['From India', 'From Japan'], [['bungalow', 'jungle', 'shampoo'], ['karate', 'origami', 'emoji']], ['Which ones are a sport, a paper craft and a tiny picture?', 'Three of them were picked up by English speakers in India.'], ['bungalow, jungle and shampoo came from Hindi.', 'karate, origami and emoji came from Japanese.']),
      build(1, 'Build a word for **a tool that makes tiny things look big**: small + look.', ['micro', 'scope'], ['tele', 'phone'], ['*Micro* means small.', 'A tele**scope** looks far. This one looks at small things.'], ['micro = small, scope = look.', 'micro + scope = **microscope**.'], '', 'Misreads a root'),
      pick(2, 'biology · biography · antibiotic. What does **bio** mean?', ['life', 'book', 'water', 'two'], ['*Biblio* means book.', '*Aqua* means water.', '*Bi* means two, as in bicycle. This is **bio**.'], ['Biology is the study of…', 'A biography is the story of a…'], ['Biology studies living things. A biography tells a life.', '**bio** = life.'], 'Misreads a root'),
      build(2, '**Auto** means self. **Graph** means write. Build the word for a **signature by a famous person**.', ['auto', 'graph'], ['photo', 'bio', 'phone'], ['They write it themselves.', 'self + write'], ['auto + graph = **autograph**, written by the person themself.'], '', 'Misreads a root'),
      multi(2, '**Aqua** means water. Which words belong to its family?', ['aquarium', 'aquatic', 'aqueduct'], ['equal', 'acquire', 'square'], 'Look for the root **aqu**, then check that the meaning has water in it.', ['Think of fish tanks and water sports.', 'An aqueduct is a bridge that carries…'], ['aquarium: a fish tank. aquatic: living in water. aqueduct: a water bridge.', '*Acquire* looks close, but means to get.'], 'Misreads a root'),
      pick(2, 'A word ends in **-phobia**. What must it be about?', ['a strong fear', 'a deep love', 'a kind of science', 'an illness of the skin'], ['Love is **-philia** or **-phile**.', 'Science is usually **-ology**.', '*Derma* is the root for skin.'], ['Arachnophobia: some people scream at spiders.', 'Claustrophobia: small spaces make them panic.'], ['-phobia comes from the Greek for fear.', 'arachnophobia = fear of spiders.'], 'Misreads a root'),
      pick(3, '**Chron** = time and **syn** = together. What does **synchronise** mean?', ['make things happen at the same time', 'put things in a list', 'slow something down', 'write a history'], ['That is closer to *chronological*.', 'There is no root for slow here.', 'That would be to *chronicle*.'], ['Think of synchronised swimmers.', 'together + time'], ['syn = together, chron = time.', '**synchronise** = make happen together in time.'], 'Misreads a root'),
      match(3, 'Unlock these with their roots.', [['philosophy', 'love of wisdom'], ['democracy', 'rule by the people'], ['geography', 'writing about the earth'], ['monologue', 'speech by one person']], ['phil = love, demo = people, geo = earth, mono = one.', 'Take each word apart first.'], ['philo + sophy, demo + cracy, geo + graphy, mono + logue.'], 'Misreads a root'),
      pick(3, 'What would a **chronophobe** be afraid of?', ['time passing', 'loud sounds', 'crowds of people', 'very old books'], ['Sound is *phon*.', 'People is *demo* or *anthrop*.', 'Books is *biblio*.'], ['chron, as in chronological.', '-phobe = a person who fears.'], ['chrono = time, phobe = one who fears.', 'You worked out a rare word from two roots!'], 'Misreads a root'),
      pick(3, 'Why do we say **cow** for the animal but **beef** for the meat?', ['French-speaking lords ate it, English farmers raised it', 'Beef is a type of cow', 'Cow is a newer word', 'Beef comes from Greek'], ['Beef is meat from any cattle.', '*Cow* is very old English.', 'It has a link to French *bœuf*.'], ['After 1066, England’s rulers spoke French.', 'Who looked after the animals? Who ate them?'], ['After 1066, the rulers spoke French, and the farm workers spoke English.', 'So we have cow / beef, pig / pork, sheep / mutton.'])
    ]
  });

  I.add({
    n: 8, name: 'The Museum of Isms', topic: '“Ism” words', color: '#8A5CF6', about: 'Big ideas with a tiny ending',
    sound: { bpm: 72, root: 57, lead: 'glass', beat: 'soft', chords: [[0, 4, 7, 11], [5, 9, 12, 16], [9, 12, 16, 19], [7, 11, 14, 17]] },
    hook: [['Ssh! This museum has no paintings of kings. Every portrait here is of an **idea**.', 'happy'], ['But the name plates have fallen off. This one keeps saying, “My glass is **half full**!” What is his plate?', 'think']],
    lab: 'Listen to each portrait. Then hang the right name plate under it.',
    predict: { p: 'A person who shows **optimism** is called an…', o: ['optimist', 'optimismer', 'optimal'], yes: 'Yes! Swap -ism for **-ist** and the idea becomes a person.', no: 'It is **optimist**. Swap -ism for -ist and the idea becomes a person.' },
    rule: { title: 'Three letters that turn a word into a big idea.', steps: [['**-ism** names a belief, a way of acting or a system.', 'hero → heroism'], ['**-ist** names the person.', 'optimism → optimist'], ['**-istic** describes.', 'an optimistic coach'], ['Some isms are kind, some are cruel and some are just facts.', 'altruism · racism · magnetism']] },
    fact: 'The word “ism” is a word on its own now. People say “I don’t follow any isms.”',
    make: { title: 'Found your own ism', prompt: 'Invent an ism, such as napism or biscuitism. What do its followers believe? Write their three rules.', starter: 'Followers of ' },
    words: { 1: `
heroism|n|great bravery|The medal was for {} in the fire.
tourism|n|the business of holidays and travel|Hotels and beaches need {} to earn money.
optimism|n|the belief that good things will happen|Full of {}, she packed sunglasses on a cloudy day.
pessimism|n|the belief that bad things will happen|“We’re sure to lose,” he said with his usual {}.
vandalism|n|breaking or spoiling things on purpose|Smashing the bus stop was an act of {}.
magnetism|n|the force that pulls iron and steel|The pins jumped to the bar because of {}.
criticism|n|saying what is wrong with something|Good {} tells you how to improve your work.
journalism|n|the work of reporting news|She studied {} and now writes for a newspaper.`,
      2: `
realism|n|seeing things as they really are|The film shows poverty with {}, not like a fairy tale.
patriotism|n|love for your own country|Singing the anthem filled them with {}.
perfectionism|n|the need to make everything perfect|His {} meant he rewrote one line fifty times.
plagiarism|n|copying someone’s work and saying it is yours|Pasting a website into your essay is {}.
symbolism|n|using one thing to stand for an idea|The dove is an example of {}, because it stands for peace.
professionalism|n|the skill and good behaviour expected at work|The nurse stayed calm and showed great {}.
racism|n|treating people unfairly because of their race|The law protects people against {}.
egotism|n|thinking and talking about yourself too much|His {} was so great that every story was about himself.`,
      3: `
altruism|n|caring about others without wanting anything back|Giving away the prize money in secret was pure {}.
capitalism|n|a system where private owners run businesses for profit|Under {}, companies compete to make money.|system
socialism|n|a system where key industries are owned or controlled by the public|Under {}, the public shares ownership of key industries.|system
scepticism|n|doubt about whether something is true|Scientists met the amazing claim with {} and asked for proof.
stoicism|n|staying calm through pain or trouble without complaining|She bore the long illness with {}.|calm
pragmatism|n|dealing with problems in a practical way|With typical {}, he fixed the leak with tape until the plumber came.|calm
euphemism|n|a mild phrase used instead of a harsh one|“Passed away” is a {} for “died”.
nepotism|n|giving jobs to your own family unfairly|Hiring his son, who had no training, was clear {}.` },
    qs: [
      match(1, 'Join the idea to the person.', [['tourism', 'tourist'], ['journalism', 'journalist'], ['heroism', 'hero'], ['cycling', 'cyclist']], ['Swap the ending.', 'One of them is not an ism word at all, but it still has an -ist!'], ['tourism → tourist, journalism → journalist.', 'heroism goes back to hero. cycling → cyclist.']),
      pick(1, '“It will rain. We will lose. The bus will break down.” What is this?', ['pessimism', 'optimism', 'heroism', 'tourism'], ['Optimism expects **good** things.', 'Nobody has been brave yet.', 'They are not on holiday, just gloomy!'], ['Is this person expecting good or bad things?', 'Half empty, or half full?'], ['Always expecting the worst is **pessimism**.', 'Its opposite is optimism.'], 'Mixes up two isms'),
      sort(1, 'Which are ideas or systems, and which are people?', ['Ideas', 'People'], [['optimism', 'criticism', 'realism'], ['optimist', 'critic', 'realist']], ['Look at the last three letters.', '-ism is an idea. -ist is a person.'], ['optimism, criticism and realism are ideas.', 'optimist, critic and realist are people.'], 'Mixes up -ism and -ist'),
      build(1, 'Build a word for **the bravery of a hero**.', ['hero', 'ism'], ['ist', 'ful'], ['An idea ends in…', 'hero + ?'], ['hero + ism = **heroism**.'], '', 'Mixes up -ism and -ist'),
      pick(2, 'Arjun copies a paragraph from a website and puts his name on it. What is this?', ['plagiarism', 'journalism', 'criticism', 'symbolism'], ['Journalists must name their sources too!', 'He has not judged anything.', 'Nothing stands for anything else here.'], ['Whose words are they?', 'It is a kind of cheating.'], ['Using someone else’s work as your own is **plagiarism**.', 'To avoid it, use your own words and name the source.'], 'Mixes up two isms'),
      spot(2, 'Tap the word that should end in **-ist**, not -ism.', 'The famous *journalism* wrote about tourism and vandalism in the city.', 'That one is an idea, so -ism is right. Which word is doing something a person does?', ['Who wrote the story?', 'Ideas can’t hold a pen.'], ['A person wrote it, so it must be **journalist**.'], 'Mixes up -ism and -ist'),
      match(2, 'What would each person say?', [['optimist', 'It will all work out!'], ['pessimist', 'It is bound to go wrong.'], ['realist', 'Let’s look at the facts.'], ['perfectionist', 'It’s not ready. One more try.']], ['Who sees things as they really are?', 'Who can never stop fixing?'], ['Optimists expect good, and pessimists expect bad.', 'Realists look at facts. Perfectionists never feel finished.'], 'Mixes up two isms'),
      pick(2, 'In a story, a **broken clock** hangs in the house of a woman who cannot move on. This is…', ['symbolism', 'realism', 'magnetism', 'vandalism'], ['It may be realistic too, but the clock stands for something.', 'Nothing is being pulled by a magnet.', 'Nobody broke it on purpose.'], ['What does the clock stand for?', 'It is more than just a clock.'], ['The stopped clock stands for time stopping in her life.', 'One thing standing for an idea is **symbolism**.'], 'Mixes up two isms'),
      multi(3, 'Which of these are **euphemisms**?', ['He passed away.', 'We are letting you go.', 'It is pre-owned.'], ['He was dead tired.', 'You are fired.', 'It is second-hand.'], 'A euphemism makes something harsh sound **softer**.', ['Which phrases hide a harsher truth?', 'Letting you go… where?'], ['passed away = died. letting you go = firing you. pre-owned = used.', 'The other three say it plainly.'], 'Mixes up two isms'),
      pick(3, 'Someone gives a kidney to a stranger and asks for nothing. Which ism fits best?', ['altruism', 'pragmatism', 'stoicism', 'egotism'], ['Pragmatism is about being practical.', 'Stoicism is about bearing pain without complaint.', 'That is the exact opposite!'], ['They want nothing in return.', 'The Latin root *alter* means “other”.'], ['*Alter* = other. **Altruism** puts others first.', 'Egotism puts *ego*, the self, first.'], 'Mixes up two isms'),
      pick(3, '“I’m not saying it’s false. Show me the evidence.” Is this person a **sceptic** or a **pessimist**?', ['A sceptic: they want proof', 'A pessimist: they expect the worst', 'A sceptic: they know it is false', 'Neither: they believe everything'], ['They have not said anything bad will happen.', 'Read it again. They have not decided yet.', 'If they believed everything, they would not ask for proof.'], ['Do they expect something bad, or do they want proof?', 'Doubt is not the same as gloom.'], ['Scepticism is **doubt until there is proof**.', 'Pessimism is expecting a bad result.'], 'Mixes up two isms'),
      sort(3, 'Sort these by **what kind** of ism they are.', ['Way of behaving', 'Economic system'], [['stoicism', 'altruism', 'nepotism'], ['capitalism', 'socialism']], ['Can one person do it alone?', 'Which ones decide who owns the factories?'], ['A person can show stoicism, altruism or nepotism.', 'Capitalism and socialism are ways to organise a whole economy.'], 'Mixes up two isms')
    ]
  });

  I.add({
    n: 9, name: 'The Squash Press', topic: 'Abbreviations', color: '#38C6C6', about: 'Big phrases, flattened',
    sound: { bpm: 108, root: 60, lead: 'arcade', beat: 'four' },
    hook: [['This press squashes long names flat. In goes **automated teller machine**. BAM! Out comes **ATM**.', 'wow'], ['I squashed **self-contained underwater breathing apparatus** and got a real word. Which one?', 'think']],
    lab: 'Pull the press down and watch the extra letters drop off. Then choose how you **say** what is left.',
    predict: { p: '**NASA** and **ATM** are both made of first letters. What is different?', o: ['You say NASA as a word', 'NASA has more letters', 'ATM is not real English'], yes: 'Yes! “Nassa”, but “A, T, M”. They even have different names.', no: 'Say them aloud. You say **NASA** as a word, but you spell out **A-T-M**.' },
    rule: { title: 'Four ways to squash.', steps: [['**Cut it short.**', 'Doctor → Dr · kilometre → km'], ['**First letters, said one by one.** That is an initialism.', 'ATM · CEO · FAQ'], ['**First letters, said as a word.** That is an acronym.', 'NASA · scuba · laser'], ['**Latin shorthand.** Learn these three well.', 'e.g. = for example · i.e. = that is · etc. = and the rest']] },
    fact: '“OK” may be the most used abbreviation on Earth. It began as a joke spelling in 1839: “oll korrect”.',
    make: { title: 'Name a secret club', prompt: 'Invent a club whose name squashes into a real word, such as B.L.O.T. Write what each letter stands for and what the club does.', starter: 'Our club is called ' },
    gen: ['mean', 'word', 'gap', 'match'],
    ask: { noun: 'abbreviation', mean: w => `What does **${w}** stand for?` },
    words: { 1: `
Dr|n|Doctor|{} Mehta checked my heartbeat.
TV|n|television|Turn off the {} and come to dinner.
km|n|kilometres|We ran five {} on Sunday.
ATM|n|automated teller machine|Dad took some cash out of the {}.
UFO|n|unidentified flying object|A strange light crossed the sky, and people said it was a {}.
etc.|r|and the rest|Bring pens, pencils, rulers, {}
vs|r|versus; against|Tonight’s match is India {} Australia.
PIN|n|personal identification number|Never tell anyone the {} for your bank card.`,
      2: `
GPS|n|global positioning system|The {} in the car told us to turn left.
ASAP|r|as soon as possible|This is urgent, so please reply {}.
e.g.|r|for example|Some birds cannot fly, {} the ostrich and the penguin.|latin
i.e.|r|that is; in other words|She is my mother’s sister, {} my aunt.|latin
DIY|n|do it yourself|Dad loves {}, so he built the shelves at home.
FAQ|n|frequently asked questions|Look at the {} page before you email us with a question.
NASA|n|National Aeronautics and Space Administration|In 1969, {} landed people on the Moon.|space
CEO|n|chief executive officer|The {} runs the whole company.`,
      3: `
RSVP|v|please reply (from French)|Please {} by Friday, so we know how many guests to expect.
scuba|n|self-contained underwater breathing apparatus|With {} gear, she stayed underwater for an hour.
radar|n|radio detection and ranging|The storm showed up on the {} long before it arrived.
laser|n|light amplification by stimulated emission of radiation|The surgeon used a {}, a thin beam of light, to fix the eye.
GDP|n|gross domestic product|A country’s {} measures the value of all it produces in a year.
ISRO|n|Indian Space Research Organisation|In 2023, {} landed a craft near the Moon’s south pole.|space
P.S.|r|postscript; written after the end|{} I forgot to say happy birthday!
et al.|r|and the other people|The study by Rao {} was written by six scientists.|latin` },
    qs: [
      match(1, 'Join each short form to its full form.', [['Mon', 'Monday'], ['kg', 'kilogram'], ['Rd', 'Road'], ['Feb', 'February']], ['Look for the letters inside the long word.', '**R**oa**d**'], ['Mon = Monday, kg = kilogram, Rd = Road, Feb = February.']),
      sort(1, 'How do you **say** it?', ['Letter by letter', 'As one word'], [['ATM', 'UFO', 'TV'], ['NASA', 'laser', 'scuba']], ['Read each one aloud.', 'Do you say “N, A, S, A”?'], ['A-T-M, U-F-O, T-V: initialisms.', 'NASA, laser, scuba: acronyms.'], 'Acronym or initialism'),
      pick(1, 'What does **etc.** save you from writing?', ['the rest of a list', 'the end of a story', 'the date', 'your name'], ['Not a story. Look for things with commas.', 'The date has its own short forms.', 'That would be your initials.'], ['“Apples, pears, plums, etc.”', 'It is Latin: *et cetera*.'], ['*Et cetera* = and the rest.', 'You use it after a few examples from a list.'], 'Mixes up Latin short forms'),
      build(1, 'Squash **personal identification number**.', ['P', 'I', 'N'], ['E', 'S'], ['Take the first letter of each word.', 'It keeps your bank card safe.'], ['**P**ersonal **I**dentification **N**umber = PIN.', 'That is why “PIN number” says number twice!']),
      pick(2, '**e.g.** or **i.e.**? “I love citrus fruit, **?** lemons and oranges.”', ['e.g.', 'i.e.', 'etc.', 'vs'], ['i.e. means “that is”. Are lemons and oranges the *only* citrus fruit?', 'etc. goes at the **end** of a list.', 'The fruit are not fighting.'], ['Are these examples, or is it the whole meaning?', '**e**.g. = **e**xample.'], ['Lemons and oranges are **examples**, so e.g.', 'i.e. would mean “in other words, exactly these”.'], 'Mixes up Latin short forms'),
      spot(2, 'Tap the part that says the same thing **twice**.', 'Type your *PIN number* and press the green button.', 'That part is fine. Look at what the letters stand for.', ['What does the N in PIN stand for?', 'Personal identification…'], ['PIN = personal identification **number**.', 'So “PIN number” is “personal identification number number”! *ATM machine* is the same.'], 'Repeats a word'),
      multi(2, 'Which of these started life as **acronyms**?', ['laser', 'scuba', 'radar'], ['tiger', 'sugar', 'solar'], 'An acronym is built from the first letters of other words.', ['Three of them are machines or gear.', 'One of them is a beam of light.'], ['laser, scuba and radar were all squashed from long phrases.', 'We use them so often that we forgot!'], 'Acronym or initialism'),
      pick(2, 'You are writing a **formal letter** to a head teacher. Which line fits?', ['Please reply as soon as possible.', 'Pls reply ASAP!!', 'plz reply asap thx', 'Reply ASAP, BTW.'], ['*Pls* belongs in a text message.', 'That is fine for a friend, not for a formal letter.', '*BTW* is chat language.'], ['Who will read it?', 'Formal writing uses whole words.'], ['Formal letters use full words.', 'Abbreviations are fine if they are standard, such as Dr or km.'], 'Wrong tone'),
      pick(3, '“She studied one bear species, **?** the polar bear.”', ['i.e.', 'e.g.', 'etc.', 'et al.'], ['It is not an example. She studied only that one.', 'Nothing comes after it in a list.', '*et al.* is for people.'], ['How many species did she study?', 'Can you swap in “that is”?'], ['She studied **one**, and here it is. “That is, the polar bear.”', 'So **i.e.** fits.'], 'Mixes up Latin short forms'),
      match(3, 'These appear in essays. Join them up.', [['et al.', 'and the other authors'], ['ibid.', 'from the same source as before'], ['cf.', 'compare with'], ['viz.', 'namely']], ['*Al* is short for *alii*, others.', 'cf. = confer = compare.'], ['et al. = and others. ibid. = in the same place.', 'cf. = compare. viz. = namely.'], 'Mixes up Latin short forms'),
      sort(3, 'Acronym or initialism?', ['Acronym (said as a word)', 'Initialism (letter by letter)'], [['UNICEF', 'ISRO', 'radar'], ['GDP', 'CEO', 'FAQ']], ['Say them in a sentence.', '“You-nee-sef” or “U, N, I, C…”?'], ['UNICEF, ISRO, radar are words you can say.', 'G-D-P, C-E-O and F-A-Q are usually said letter by letter.'], 'Acronym or initialism'),
      pick(3, 'Do you write **a** FBI agent or **an** FBI agent?', ['an FBI agent, because F sounds like “eff”', 'a FBI agent, because F is a consonant', 'an FBI agent, because it has capital letters', 'Either one is always fine'], ['Choose by **sound**, not by the letter.', 'Capitals do not decide this.', 'There is a rule. Listen to the first sound.'], ['Say the name of the letter F.', 'It begins with an “e” sound.'], ['F is said “eff”, which starts with a vowel **sound**.', 'So it is **an** FBI agent, but **a** UFO (“you-eff-oh”).'], 'a or an by letter')
    ]
  });

  I.add({
    n: 10, name: 'The Blend Lab', topic: 'Internet words', color: '#FF4FA3', about: 'New words, fresh from the web',
    sound: { bpm: 110, root: 61, lead: 'arcade', beat: 'four', scale: [0, 3, 5, 7, 10], chords: [[0, 3, 7, 10], [8, 12, 15, 19], [3, 7, 10, 14], [10, 14, 17, 20]] },
    hook: [['Dictionaries add hundreds of words a year. Guess where lots of them are born? **Online!**', 'happy'], ['I dropped **web** and **log** into my blender. Out popped something you read. What was it?', 'think']],
    lab: 'Slide two words together until they **overlap**. Stop when a new word lights up.',
    predict: { p: '**Emoji** looks like “emotion”. Is that where it comes from?', o: ['No, it is Japanese for “picture letter”', 'Yes, from emotion', 'Yes, from email'], yes: 'Yes! *e* = picture, *moji* = letter. The match with emotion is pure luck.', no: 'It is a coincidence! In Japanese, *e* = picture and *moji* = letter. (**Emoticon** does come from emotion.)' },
    rule: { title: 'How the web makes words.', steps: [['**Blend**: overlap two words.', 'web + log → blog'], ['**Clip**: chop a long word.', 'application → app'], ['**New job**: an old word gets a new meaning.', 'a troll · a mouse · a cloud'], ['**Add an ending**.', 'self + ie → selfie · un + friend']] },
    fact: '“Selfie” was the Oxford word of the year in 2013. It was first seen on an Australian forum in 2002.',
    make: { title: 'Coin the next big word', prompt: 'Blend two words to name something about being online that has no name yet. Write its dictionary entry.', starter: 'My word is made from ' },
    gen: ['mean', 'word', 'gap', 'spell', 'match'],
    ask: { partnerLine: (w, p) => `Where it comes from: ${p}.` },
    words: { 1: `
selfie|n|a photo you take of yourself|Hold the phone up and smile for a {}.||self + -ie
emoji|n|a tiny picture used in messages|She ended the message with a smiling {}.||Japanese: picture + letter
blog|n|a website where someone posts regular articles|He writes a {} about street food every week.||web + log
download|v|to copy a file from the internet to your device|You can {} the app to your phone.
hashtag|n|a word after the # sign that groups posts|Add the {} #beachclean to your post.||hash + tag
troll|n|a person who posts to upset others on purpose|Don’t reply to that {}, because he only wants to upset you.
spam|n|unwanted messages sent to many people|My inbox is full of {} from companies I have never heard of.||a tinned meat in a comedy sketch
app|n|a program for a phone or tablet|I use a weather {} on my phone.||application`,
      2: `
podcast|n|an audio show you can download and listen to|I listen to a science {} on the bus.||iPod + broadcast
meme|n|a funny picture or idea that people copy and share online|A {} of a grumpy cat was shared by everyone.
viral|a|spreading very fast from person to person|The dancing dog video went {} overnight.||virus
vlog|n|a series of videos about someone’s life or ideas|She films a daily {} about her travels.||video + blog
netizen|n|a person who uses the internet a lot|Every {} should know how to spot fake news.||net + citizen
username|n|the name you use to log in|Type your {} and then your password.
unfriend|v|to remove someone from your contacts online|She decided to {} the boy who kept being rude.||un + friend
streaming|n|watching or listening online without saving the file|We watch films by {}, so we need a good connection.`,
      3: `
phishing|n|tricking people into giving away private details|That fake bank email was {}. It wanted my password.||from “fishing”
malware|n|harmful software|The {} deleted every file on the laptop.||malicious + software
clickbait|n|a shocking headline made only to get clicks|“You won’t BELIEVE what happened next” is {}.||click + bait
crowdfunding|n|raising money from many people online|They paid for the film through {}, with 900 small gifts.||crowd + funding
algorithm|n|a set of steps a computer follows|The site’s {} decides which video you see next.||from the name of al-Khwarizmi
cyberbullying|n|hurting or scaring someone online again and again|Report {} to an adult you trust, and save the messages.||cyber + bullying
paywall|n|a block that hides content until you pay|I could read only two lines before I hit the {}.||pay + wall
encryption|n|turning messages into secret code to protect them|Because of {}, nobody else can read your messages.` },
    qs: [
      match(1, 'Join the parts to the word they made.', [['web + log', 'blog'], ['self + ie', 'selfie'], ['hash + tag', 'hashtag'], ['application', 'app']], ['One of them has been chopped, not joined.', 'we**b log**'], ['we**b + log** = blog. self + ie = selfie. hash + tag = hashtag.', '*Application* was clipped to app.']),
      sort(1, 'Old word with a **new** online meaning, or a **brand-new** word?', ['Old word, new job', 'Brand-new word'], [['mouse', 'cloud', 'troll'], ['selfie', 'blog', 'emoji']], ['Would your great-great-grandparents know the word?', 'They had clouds and mice!'], ['mouse, cloud and troll are old words with new jobs.', 'selfie, blog and emoji arrived with the web or phones.']),
      pick(1, 'breakfast + lunch = **brunch**. So video + blog = ?', ['vlog', 'vidlog', 'blideo', 'vblo'], ['Good try, but the real one is even shorter.', 'Ha! That should be a word.', 'You have to be able to say it!'], ['Take the start of one and the end of the other.', '**v** + b**log**'], ['**v**ideo + b**log** = **vlog**.', 'This is called a blend.']),
      build(1, 'Build the word for **removing someone from your contacts**.', ['un', 'friend'], ['re', 'ship'], ['Which prefix undoes something?', '? + friend'], ['un- undoes: **unfriend**.']),
      pick(2, 'Why is a scam email called **phishing**?', ['It throws out bait and waits for a bite', 'It was invented by fishermen', 'It is about seafood', 'It means “phone” + “washing”'], ['Nobody on a boat was involved.', 'No fish were harmed.', 'It does borrow a “ph”, but think about bait.'], ['The email is the bait. Who is the fish?', 'Say it aloud.'], ['Scammers cast bait and wait for someone to bite.', 'Early hackers liked to write ph for f.']),
      multi(2, 'Which are **safe** choices online?', ['Use a different password for each site', 'Tell an adult about cyberbullying', 'Check who sent a link before you tap it'], ['Share your PIN with a friend', 'Reply angrily to a troll', 'Use your full name and address as a username'], 'Ask: does this keep my private details private, and me calm?', ['Which ones protect you?', 'What does a troll want? A reply!'], ['Different passwords, telling an adult and checking links keep you safe.', 'Never share a PIN or address, and do not feed trolls.']),
      build(2, 'Build the blend: **net** + **citizen**.', ['ne', 'tizen'], ['cit', 'zen', 'net'], ['The t is shared by both words.', 'ne + ?'], ['ne**t** + ci**tizen** share a t: **netizen**.']),
      spot(2, 'Tap the word used in the **wrong** way.', 'The troll was so kind that his *spam* made every friend happy to read it.', 'That word is not the main problem. Which one means unwanted messages?', ['Which word is a kind of rubbish message?', 'Would spam make your friends happy?'], ['**Spam** is unwanted messages. Nobody is happy to get it.'], 'Mixes up word meanings'),
      pick(3, 'Which headline is **clickbait**?', ['Doctors HATE this one weird trick', 'City opens new bus route on Monday', 'India beats England by six wickets', 'How to change a bicycle tyre'], ['It tells you the news straight away.', 'It gives you the result, so there is no trick.', 'It says exactly what you will learn.'], ['Which one hides the useful part?', 'It wants a click, not to inform you.'], ['Clickbait shocks you and hides the facts, so that you click.', 'Honest headlines tell you what the story is.'], 'Misses the writer’s purpose'),
      pick(3, 'The word **algorithm** comes from…', ['the name of a mathematician', 'algebra + rhythm', 'a Greek word for computer', 'a brand of robot'], ['Lovely guess, but it is not a blend.', 'There were no computers in ancient Greece.', 'It is over a thousand years older than robots.'], ['He worked in Baghdad about 1,200 years ago.', 'Al-Khwarizmi. Say it quickly!'], ['It comes from the name **al-Khwarizmi**, a Persian mathematician.', 'The title of one of his books also gave us *algebra*.']),
      match(3, 'How was each word made?', [['app', 'clipped from a long word'], ['malware', 'blend of two words'], ['cloud', 'old word, new meaning'], ['emoji', 'borrowed from Japanese']], ['Which one is just a chopped word?', 'malicious + software'], ['app ← application. malware ← malicious + software.', 'cloud got a new job. emoji ← Japanese.']),
      pick(3, 'A word becomes popular online. When should it go in a dictionary?', ['When many people use it over time with a clear meaning', 'As soon as one famous person says it', 'Only when a teacher allows it', 'Never, because it is not real English'], ['One person is not enough proof.', 'Dictionaries follow how people really use words.', 'All words were new once. Even *telephone*!'], ['Dictionaries record how people use a language.', 'One day, or for years?'], ['Editors look for **wide use**, over **time**, with a **clear meaning**.', 'That is how selfie got in, and why many slang words never do.'])
    ]
  });
})(typeof INK !== 'undefined' ? INK : this.INK);
