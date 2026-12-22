/* Ink World — Wordplay Quarter: synonyms, antonyms, personification, idioms, alliteration, anagrams and riddles. */
(function (I) {
  'use strict';
  const { pick, multi, sort, order, build, spot, match } = I.Q;

  I.add({
    n: 11, name: 'The Paint Tower', topic: 'Synonyms and shades of meaning', color: '#FF7A2F', about: 'Same colour, different strength',
    sound: { bpm: 80, root: 60, lead: 'glass', beat: 'soft' },
    hook: [['I asked for **big** paint. The shop has *large, huge, enormous* and *colossal*. Are they all the same tin?', 'think'], ['I painted my door *colossal*. It fell on me. So… not the same!', 'wow']],
    lab: 'Slide the strength up and down. Watch the creature, and see which word fits.',
    predict: { p: 'Which is the **strongest** word?', o: ['furious', 'cross', 'annoyed'], yes: 'Yes! Annoyed, cross, angry, furious. Each one turns up the heat.', no: 'It is **furious**. *Annoyed* is a spark, and *furious* is a volcano.' },
    rule: { title: 'Synonyms are neighbours, not twins.', steps: [['A **synonym** has nearly the same meaning.', 'glad ≈ happy'], ['Synonyms can differ in **strength**.', 'warm < hot < scorching'], ['They can also differ in **feeling**.', 'slim (kind) · skinny (less kind)'], ['Pick the one that shows exactly what you mean.', 'He walked → strolled · marched · crept']] },
    fact: 'English has an unusually large number of synonyms, because it kept Old English, French and Latin words side by side: ask, question, interrogate.',
    make: { title: 'Repaint a boring sentence', prompt: 'Here is a dull one: “The man went into the big house.” Write it three ways: scary, funny and beautiful.', starter: 'Scary: ' },
    gen: ['mean', 'partner', 'word', 'gap', 'spell', 'match'],
    ask: { partner: w => `Which word is closest in meaning to **${w}**?`, partnerWhy: (v, x) => `**${v}** goes with **${x}**. Try swapping it into a sentence.`, partnerLine: (w, p) => `Its synonym here is **${p}**.` },
    words: { 1: `
tiny|a|very small|An ant looks {} next to an elephant.|size|little
glad|a|happy or pleased|I am {} that you are feeling better.|happy|happy
quick|a|fast; taking little time|He took a {} shower, just two minutes long.||fast
begin|v|to start|The race will {} when you hear the whistle.||start
shout|v|to speak very loudly|Don’t {}! The baby is asleep.||yell
chilly|a|rather cold|Take a jacket, because the evening is {}.||cool
silent|a|making no sound at all|The library was so {} that I could hear a clock.||quiet
leap|v|to jump high or far|The frog can {} right across the pond.||jump`,
      2: `
enormous|a|extremely big|The whale was {}, longer than two buses.|size|huge
exhausted|a|extremely tired|After the marathon, she was {}.||worn out
furious|a|extremely angry|Dad was {} when I scratched his new car.||enraged
delighted|a|extremely pleased|She was {} with her birthday surprise.|happy|overjoyed
gobble|v|to eat fast and noisily|Don’t {} your food, or you will feel sick.||wolf down
stroll|v|to walk slowly for pleasure|Let’s {} along the beach and enjoy the sunset.||amble
scorching|a|extremely hot|The sand was so {} that it burned our feet.||boiling
ancient|a|very, very old|The {} temple was built three thousand years ago.||age-old`,
      3: `
colossal|a|so big that it is hard to imagine|A {} iceberg, larger than the city, broke away.|size|gigantic
ecstatic|a|so happy that you can hardly control it|The fans were {} when their team won the World Cup.|happy|thrilled
meticulous|a|very careful about every small detail|The watchmaker was {}, checking each tiny wheel twice.||thorough
abundant|a|more than enough|Fish were {} in the river, and nobody went hungry.||plentiful
concise|a|saying a lot in few words|Keep your answer {}: one clear sentence is enough.||brief
reluctant|a|not wanting to do something|He was {} to jump, and stood on the edge for ten minutes.||unwilling
ponder|v|to think about something slowly and carefully|She sat by the window to {} the difficult question.||consider
frail|a|weak and easily hurt|The {} old man needed help to climb the stairs.||feeble` },
    qs: [
      match(1, 'Join each word to its neighbour.', [['big', 'large'], ['sad', 'unhappy'], ['smart', 'clever'], ['present', 'gift']], ['Which one do you unwrap?', 'Swap one word for the other. Does the sentence still work?'], ['big ≈ large, sad ≈ unhappy, smart ≈ clever, present ≈ gift.']),
      order(1, 'Line these up from **coolest** to **hottest**.', ['cool', 'warm', 'hot', 'boiling'], ['coolest', 'hottest'], ['Think of a cup of tea.', 'Boiling makes bubbles.'], ['cool < warm < hot < boiling.'], 'Mixes up strength'),
      pick(1, 'Which word can replace **nice** in “a **nice** cake”?', ['delicious', 'polite', 'friendly', 'sunny'], ['Cakes don’t say please and thank you.', 'It didn’t wave at you, did it?', 'That is for weather.'], ['Which word is about taste?', '*Nice* is used for everything. Find the one for food.'], ['*Delicious* tells you exactly **how** the cake is nice.'], 'Picks a synonym that does not fit'),
      sort(1, 'Which big word do these belong with?', ['Ways to walk', 'Ways to talk'], [['march', 'tiptoe', 'stroll'], ['whisper', 'shout', 'mumble']], ['Which ones use your feet?', 'Act them out!'], ['march, tiptoe and stroll are ways to walk.', 'whisper, shout and mumble are ways to talk.']),
      order(2, 'Turn up the anger, from **weakest** to **strongest**.', ['annoyed', 'cross', 'angry', 'furious'], ['weakest', 'strongest'], ['A buzzing fly makes you…', '*Furious* is related to *fury*.'], ['annoyed < cross < angry < furious.'], 'Mixes up strength'),
      pick(2, 'Which word makes the person sound **kindly described**?', ['slim', 'skinny', 'scrawny', 'bony'], ['*Skinny* often sounds a little unkind.', '*Scrawny* suggests weak and unhealthy.', '*Bony* makes us think of a skeleton.'], ['They all mean thin. Which would you like to be called?', 'Listen for the feeling, not just the meaning.'], ['All four mean thin, but only **slim** sounds like praise.', 'The feeling around a word is its **connotation**.'], 'Misses the feeling of a word'),
      spot(2, 'One word is **too weak** for this sentence. Tap it.', 'The volcano exploded, and everyone was *worried* as lava poured down the street.', 'That word is fine. Which feeling is too small for lava in the street?', ['How would **you** feel?', 'Find the feeling word.'], ['With lava coming at you, *worried* is far too weak.', 'Try **terrified** or **panic-stricken**.'], 'Mixes up strength'),
      multi(2, 'Which words could replace **said** if the speaker is **angry**?', ['snapped', 'growled', 'barked'], ['whispered', 'giggled', 'sighed'], 'Say “Get out!” in that way. Does it sound angry?', ['Three of them are also noises that a dog might make.', 'Imagine “Get out!” he ___.'], ['snapped, growled and barked sound fierce.', 'giggled is happy, sighed is tired, whispered is quiet.'], 'Picks a synonym that does not fit'),
      pick(3, 'Which sentence uses **childlike** and not *childish* correctly?', ['She looked at the snow with childlike wonder.', 'Stop being so childlike and share!', 'His childlike tantrum annoyed us.', 'It was childlike to break her pen.'], ['That is a complaint, so it needs *childish*.', 'Tantrums are **childish**.', 'Breaking pens is **childish**.'], ['One is praise. One is a complaint.', '*Wonder* is a good thing.'], ['**Childlike** praises: innocent, full of wonder.', '**Childish** complains: silly, immature.'], 'Misses the feeling of a word'),
      order(3, 'Line these up from **least** certain to **most** certain.', ['doubtful', 'possible', 'probable', 'inevitable'], ['least certain', 'most certain'], ['Which one cannot be stopped?', '*Probable* has more chance than *possible*.'], ['doubtful < possible < probable < inevitable.', '*Inevitable* means it will definitely happen.'], 'Mixes up strength'),
      pick(3, 'The writer chose “The old car **limped** home” and not “drove home”. Why?', ['It shows the car was damaged and slow', 'It means the car had legs', 'It is a longer word', 'It shows that the car was fast'], ['Read it as a picture, not a fact.', '*Drove* and *limped* are about the same length.', 'Would you win a race with a limp?'], ['Who usually limps?', 'What does the car seem to feel?'], ['*Limped* paints a picture: hurt, slow, only just making it.', 'One exact verb does more than three adjectives.'], 'Misses the feeling of a word'),
      match(3, 'Join each word to its closest neighbour.', [['candid', 'honest'], ['hostile', 'unfriendly'], ['futile', 'pointless'], ['serene', 'peaceful']], ['A hostile crowd is not going to hug you.', 'A **serene** lake has no waves.'], ['candid ≈ honest, hostile ≈ unfriendly, futile ≈ pointless, serene ≈ peaceful.'])
    ]
  });

  I.add({
    n: 12, name: 'Mirror Lake', topic: 'Antonyms', color: '#4C7DFF', about: 'Every word has a reflection',
    sound: { bpm: 70, root: 57, lead: 'glass', beat: 'none', chords: [[0, 7, 11, 16], [5, 12, 16, 19], [9, 12, 16, 21], [7, 14, 17, 21]] },
    hook: [['Look into the lake. I am **tall**. My reflection says, “**Short**.” Rude!', 'wow'], ['I said **hot**. It said **cold**. Then I said **Tuesday**… and it just stared at me. Why?', 'think']],
    lab: 'Tap a lantern to drop its word in the lake. Then find its reflection.',
    predict: { p: 'Is there anything **between** *alive* and *dead*?', o: ['No, it is one or the other', 'Yes, lots of steps'], yes: 'Right! But hot and cold have steps between: warm, cool… There are different kinds of opposite.', no: 'You can’t be “a bit alive”. It is one or the other. But **hot** and **cold** have steps between them.' },
    rule: { title: 'Opposites come in three kinds.', steps: [['**Sliding** opposites have steps in between.', 'hot · warm · cool · cold'], ['**Switch** opposites have no middle.', 'on / off · alive / dead'], ['**Two-way** opposites need each other.', 'buy / sell · teacher / student'], ['A prefix can make an opposite.', '**un**fair · **in**visible · **dis**honest']] },
    fact: 'Some words are their own opposite! “Dust” can mean to remove dust or to sprinkle it, as in dusting a cake with sugar.',
    make: { title: 'The Opposite Day diary', prompt: 'Write about your morning, but swap as many words as you can for their opposites.', starter: 'Last night I woke up ' },
    gen: ['partner', 'mean', 'partner', 'gap', 'word', 'spell'],
    ask: { partner: w => `What is the **opposite** of **${w}**?`, partnerWhy: (v, x) => `**${v}** is the opposite of **${x}**. Think about what this word means first.`, partnerLine: (w, p) => `Its opposite is **${p}**.` },
    words: { 1: `
shallow|a|not deep|Toddlers paddle in the {} end of the pool.||deep
generous|a|happy to give and share|My {} aunt always buys lunch for everyone.||mean
victory|n|a win|The crowd cheered the team’s {}.||defeat
rough|a|not smooth|The bark of the tree felt {} under my hand.||smooth
accept|v|to say yes to something offered|I am happy to {} your kind invitation.||refuse
arrive|v|to reach a place|We will {} at the station at six o’clock.||depart
cruel|a|causing pain on purpose|It is {} to tease animals.||kind
borrow|v|to take something and give it back later|Can I {} your pen until the end of the lesson?||lend`,
      2: `
ascend|v|to go up|The climbers began to {} the mountain at dawn.||descend
temporary|a|lasting only a short time|The tent was a {} home until the house was built.||permanent
humble|a|not proud or boastful|Although she won gold, she stayed {} and thanked her team.||arrogant
maximum|n|the greatest amount allowed|The lift holds a {} of eight people.||minimum
scarce|a|hard to find because there is not enough|During the drought, water became {}.||plentiful
expand|v|to get bigger|Metal rails {} in the heat.||contract
innocent|a|not having done the crime|The jury decided that he was {} and set him free.||guilty
transparent|a|clear enough to see through|The box is {}, so you can see the watch inside.||opaque`,
      3: `
benevolent|a|kind and wanting to help others|The {} queen gave food to every poor family.||malevolent
verbose|a|using far too many words|His {} speech took an hour to say one simple thing.||succinct
obstinate|a|refusing to change your mind|The {} mule would not move an inch.||flexible
prosperity|n|success and wealth|Trade brought {}, and the town built schools and roads.||poverty
superficial|a|only on the surface; not deep|It was only a {} cut, so no stitches were needed.||profound
antagonist|n|the person who works against the main character|The {} of the story keeps trying to stop the hero.||protagonist
lethargic|a|having no energy|The heat made us {}, and we lay on the sofa all day.||energetic
conceal|v|to hide something|He tried to {} the present behind his back.||reveal` },
    qs: [
      match(1, 'Join each word to its reflection.', [['noisy', 'quiet'], ['empty', 'full'], ['ancient', 'modern'], ['above', 'below']], ['Start with the easiest one.', '*Ancient* means very old.'], ['noisy / quiet, empty / full, ancient / modern, above / below.']),
      sort(1, 'Which prefix makes the opposite?', ['un-', 'dis-'], [['fair', 'lucky', 'tidy'], ['honest', 'obey', 'appear']], ['Say both and listen.', '“Unhonest” sounds odd.'], ['unfair, unlucky, untidy.', 'dishonest, disobey, disappear.'], 'Wrong “not” prefix'),
      pick(1, 'Which word has **no** clear opposite?', ['Tuesday', 'heavy', 'open', 'laugh'], ['The opposite of heavy is light.', 'The opposite of open is closed.', 'The opposite of laugh is cry.'], ['Try to say “the opposite of ___ is ___”.', 'A name for a day has no reflection.'], ['Names of days, animals and things usually have no opposite.', 'Opposites need something that can go two ways.']),
      spot(1, 'Change **one word** to make this mean the opposite. Tap it.', 'The door was *open* all night.', 'Changing that would not turn the meaning around. Which word describes the door?', ['What tells you about the door?', 'It could be closed.'], ['Swap **open** for **closed**, and the whole meaning turns around.']),
      order(2, 'These slide. Put them in order from **cold** to **hot**.', ['freezing', 'cool', 'warm', 'scorching'], ['coldest', 'hottest'], ['The two ends are true opposites.', '*Freezing* has ice in it.'], ['freezing < cool < warm < scorching.', 'The two ends are the strongest pair of opposites.'], 'Mixes up strength'),
      sort(2, 'Sliding or switch?', ['Sliding (has a middle)', 'Switch (one or the other)'], [['rich / poor', 'tall / short', 'fast / slow'], ['true / false', 'on / off', 'asleep / awake']], ['Can you say “a bit” in front?', '“A bit tall” works. “A bit off”?'], ['A bit rich, a bit tall, a bit fast: they slide.', 'True or false, on or off, asleep or awake: they switch.'], 'Mixes up kinds of opposite'),
      pick(2, '*Light* has two opposites. In “a **light** bag”, the opposite is…', ['heavy', 'dark', 'bright', 'empty'], ['That is for a light **room**.', 'That is a synonym for the other kind of light.', 'An empty bag would be light!'], ['Is this about weight or lamps?', 'Pick the bag up.'], ['For a bag, *light* is about weight, so the opposite is **heavy**.', 'For a room it would be **dark**. Meaning first, then opposite.'], 'Ignores the sentence'),
      multi(2, 'Which pairs are true **antonyms**?', ['expand / contract', 'seldom / often', 'bold / timid'], ['weird / strange', 'error / mistake', 'wealthy / rich'], 'Check the pair. Do they pull apart, or do they mean the same?', ['Three pairs mean the same thing.', '*Seldom* means not often.'], ['expand / contract, seldom / often and bold / timid are opposites.', 'The other three pairs are **synonyms**.'], 'Mixes up synonym and antonym'),
      pick(3, '*Bene-* means good and *male-* means bad. A **malevolent** person…', ['wishes harm to others', 'wishes good to others', 'is very polite', 'is always male'], ['That is **bene**volent.', 'Politeness is not in the parts.', 'It only looks like the English word *male*.'], ['bene-fit is good. male- is the opposite.', '*volent* is about wishing.'], ['male = bad, volent = wishing.', 'Malevolent wishes bad things. Benevolent wishes good things.'], 'Misreads a root'),
      pick(3, 'Shakespeare wrote “parting is such **sweet sorrow**”. What is he doing?', ['Putting opposites side by side', 'Making a spelling mistake', 'Using two synonyms', 'Describing food'], ['He did that sometimes, but not here!', 'Are *sweet* and *sorrow* alike?', 'You can’t eat it.'], ['Is sorrow usually sweet?', 'This has a name: oxymoron.'], ['*Sweet* and *sorrow* clash on purpose. It is an **oxymoron**.', 'Others: deafening silence, bittersweet.']),
      match(3, 'Join the opposites.', [['optimistic', 'pessimistic'], ['artificial', 'natural'], ['hostile', 'friendly'], ['mandatory', 'optional']], ['*Mandatory* means you must.', '*Artificial* means made by people.'], ['mandatory / optional, artificial / natural.', 'hostile / friendly, optimistic / pessimistic.']),
      spot(3, 'One word makes this sentence say the **opposite** of what the writer means. Tap it.', 'The instructions were so *ambiguous* that everyone understood them at once.', 'That is fine. If everyone understood, what must the instructions have been?', ['Were the instructions clear or unclear?', '*Ambiguous* means having more than one meaning.'], ['*Ambiguous* = unclear. The writer needs **clear** or **unambiguous**.'], 'Mixes up synonym and antonym')
    ]
  });

  I.add({
    n: 13, name: 'The House That Woke Up', topic: 'Personification', color: '#B15CFF', about: 'Give things a human heart',
    sound: { bpm: 76, root: 59, lead: 'bell', beat: 'waltz', chords: [[0, 3, 7, 12], [5, 8, 12, 17], [8, 12, 15, 20], [7, 10, 14, 19]], scale: [0, 2, 3, 5, 7, 8, 10] },
    hook: [['Ssh. The clock just **yawned**. The curtains are **whispering** about you.', 'worry'], ['I only gave them one new word each! What kind of word can wake up a chair?', 'think']],
    lab: 'Tap something in the room. Then give it something **only a person** would do.',
    predict: { p: 'Which sentence brings the wind to **life**?', o: ['The wind whispered secrets.', 'The wind was strong.', 'The wind was like a train.'], yes: 'Yes! Only people whisper secrets. Now the wind has a personality.', no: 'It is “The wind **whispered secrets**”. Only people do that! *Like a train* is a simile.' },
    rule: { title: 'Personification: a thing does what a person does.', steps: [['Start with something that is **not** human.', 'the moon'], ['Give it a **human action or feeling**.', 'the moon **smiled**'], ['Choose one that matches the **mood**.', 'smiled (kind) · glared (angry)'], ['*Like* or *as*? That is a simile, not personification.', 'The moon was **like** a lamp']] },
    fact: 'We do it without noticing! We say that time “flies”, alarms “scream” and phones “die”.',
    gen: ['mean', 'word', 'spell', 'match'],
    make: { title: 'My schoolbag speaks', prompt: 'Choose something you own. Write three or four sentences where it feels, thinks and complains like a person.', starter: 'My schoolbag groaned when ' },
    words: { 1: `
groan|v|to make a long, low sound of pain or tiredness|The old stairs {} when Dad steps on them.
yawn|v|to open your mouth wide because you are sleepy|The caves {} as if they had just woken up.
shiver|v|to shake because of cold or fear|The bare trees {} in the icy wind.
giggle|v|to laugh in a light, silly way|The little streams {} as they tickle the stones.
tiptoe|v|to walk quietly on your toes|The shadows {} across the room so that nobody hears.
scold|v|to tell someone off|The alarm clocks {} me every time I sleep late.
hug|v|to hold tightly in your arms|These warm blankets {} me until I fall asleep.
stare|v|to look for a long time without blinking|The empty windows {} at everyone who walks past.`,
      2: `
beckon|v|to call someone closer with a wave|The bright lights of the fair {} us to come inside.
sulk|v|to be silent and bad-tempered|The dark clouds {} over the hills and refuse to smile.
stagger|v|to walk as if you are about to fall|The overloaded trucks {} up the hill, almost falling.
gossip|v|to chat about other people’s business|The leaves {} about everyone who sits under the tree.
lull|v|to make someone feel calm and sleepy|The soft waves {} the sailors to sleep.
mutter|v|to speak quietly and grumpily|The old pipes {} and complain all night long.
embrace|v|to hold someone in your arms with love|The two rivers {} and flow on together as one.
protest|v|to object strongly|The brakes {} loudly when I stop too fast.`,
      3: `
brood|v|to think darkly about something for a long time|The black mountains {} over an ancient grudge.
lament|v|to express deep sadness|The violins {} for the soldiers who never came home.
coax|v|to persuade gently and patiently|The spring rains {} the shy seeds out of the soil.
taunt|v|to tease in a cruel way|The top shelves {} me, because they know I am too short.
caress|v|to touch gently and lovingly|Warm breezes {} her cheek like a mother’s hand.
conspire|v|to plan something bad together in secret|The traffic lights {} to make me late, all turning red together.
reproach|v|to show someone you are disappointed in them|My unopened books {} me silently from the shelf.
relent|v|to finally become less strict or harsh|At last the storm clouds {} and let the sun through.` },
    qs: [
      sort(1, 'Which are **personification**?', ['Personification', 'Just facts'], [['The sun smiled', 'The kettle screamed'], ['The sun rose', 'The kettle boiled']], ['Which ones do something only people do?', 'Has the sun got a mouth?'], ['Smiling and screaming are things people do.', 'Rising and boiling are what really happens.'], 'Misses personification'),
      spot(1, 'Tap the word that makes the wind seem **human**.', 'The *angry* wind blew over the hill.', 'Wind really does that. Which word is a feeling?', ['Look for a feeling.', 'Can air be in a bad mood?'], ['Only people and animals feel **angry**.', 'One feeling word gives the wind a personality.'], 'Misses personification'),
      pick(1, 'Finish it with something **only a person** does: “The flowers ___ in the sun.”', ['danced', 'grew', 'were yellow', 'opened'], ['All flowers really do that.', 'That is just a description.', 'Flowers really do open.'], ['Three of these are simply true.', 'Which one needs music?'], ['Flowers can’t really dance. **Danced** makes them human.'], 'Misses personification'),
      match(1, 'Which thing would say this?', [['alarm clock', 'Get up! Get up!'], ['pillow', 'Come and lie down.'], ['umbrella', 'I’ll keep you dry.'], ['mirror', 'You look tired today.']], ['What is each thing’s job?', 'Who sees your face each morning?'], ['Think about the job of each thing, then give it a voice.']),
      pick(2, 'Which one is a **simile**, not personification?', ['The fog was like a grey blanket.', 'The fog crept into town.', 'The fog swallowed the bridge.', 'The fog held its breath.'], ['Creeping is what a sneaky person does.', 'Swallowing gives the fog a mouth.', 'Holding its breath gives it lungs.'], ['Look for *like* or *as*.', 'Which one only compares?'], ['**Like** or **as** makes a simile.', 'The others make the fog **do** something human.'], 'Mixes up simile and personification'),
      multi(2, 'It is a **scary** scene. Which would you use?', ['The trees clawed at the window.', 'The floorboards moaned.', 'Darkness crept closer.'], ['The moon beamed kindly.', 'The curtains waved hello.', 'The clock hummed happily.'], 'Does it feel frightening, or friendly?', ['Pick the ones that make you look behind you.', 'Kindly, hello and happily are too cheerful.'], ['clawed, moaned and crept build fear.', 'The others would suit a cosy scene. **Mood** decides the verb.'], 'Misses the mood'),
      spot(2, '**Two** words here give human qualities. Tap both.', 'The *jealous* moon *hid* behind a cloud when the city lights came on.', 'That word is just setting the scene. Look for a feeling and an action.', ['One is a feeling.', 'The other is something the moon does on purpose.'], ['Only people feel **jealous**.', 'Only people **hide** on purpose.'], 'Misses personification'),
      pick(2, 'Riddle: I have a **face** but no eyes, and **hands** but no arms. What am I?', ['a clock', 'a mirror', 'a statue', 'a glove'], ['A mirror has no hands.', 'A statue usually has eyes and arms!', 'A glove has no face.'], ['It hangs on a wall.', 'It tells you when to go home.'], ['A clock has a face and hands.', 'Even our everyday words turn things into people.']),
      pick(3, '“The city never sleeps.” What does it really mean?', ['There is always something happening there', 'The people there are ill', 'The street lights are broken', 'It is always daytime there'], ['Look past the words to the idea.', 'If it never sleeps, the lights would be on!', 'The sun still sets there.'], ['Who sleeps? Not cities!', 'What would you see at 3 a.m.?'], ['The city is given a human habit, being awake.', 'It means shops, traffic and people never stop.'], 'Takes it literally'),
      sort(3, 'Sort these by what they do.', ['Personification', 'Simile'], [['Hope tapped me on the shoulder', 'Winter tightened its grip'], ['Hope is like a small candle', 'Winter was as cruel as a wolf']], ['Hunt for *like* and *as*.', 'Hope and winter can be made human too.'], ['Tapping and gripping are human actions.', '*like a candle* and *as cruel as* are comparisons. Even **ideas** can be personified.'], 'Mixes up simile and personification'),
      pick(3, 'A poet writes: “Death **kindly stopped** for me.” What does *kindly* change?', ['It makes death seem gentle, not frightening', 'It shows death is late', 'It makes the poem funny', 'It means that nobody died'], ['Nothing here is about time.', 'The mood is calm and serious.', 'It is about how death arrives.'], ['How do we usually picture death?', 'What kind of person stops kindly?'], ['We expect death to be cruel. *Kindly* makes it a polite visitor.', 'This idea is from a famous poem by Emily Dickinson.'], 'Misses the mood'),
      build(3, 'Build a personified sentence about **time**.', ['Time', 'crept', 'past', 'on tired feet'], ['was slow', 'o’clock'], ['Give time feet!', 'Time + how it moved + past + …'], ['**Time crept past on tired feet.**', 'Time gets legs, and we feel how slow it was.'], ' ', 'Misses personification')
    ]
  });

  I.add({
    n: 14, name: 'Literally Street', topic: 'Idioms', color: '#FFB800', about: 'They never mean what they say',
    sound: { bpm: 98, root: 62, lead: 'pluck', beat: 'brush' },
    hook: [['Careful! On this street, everything happens **literally**. I’ve just been hit by a falling cat. And a dog.', 'worry'], ['A man here told me he had **cold feet**. I gave him socks. He was not happy. What did he mean?', 'think']],
    lab: 'Drag the magic lens across the picture. One side shows what it **says**. The other shows what it **means**.',
    predict: { p: 'Mum says the exam was “a piece of cake”. What happened?', o: ['The exam was easy', 'She ate cake in the exam', 'It was a cookery exam'], yes: 'Yes! No cake at all, sadly.', no: 'No cake, sadly. It means the exam was **very easy**.' },
    rule: { title: 'An idiom is a secret handshake.', steps: [['The words together mean something **new**.', 'spill the beans = tell a secret'], ['You can’t work it out word by word.', 'spill ✓  beans ✓  secret ?'], ['The **sentence** around it gives you clues.', '“She was nervous. She had cold feet.”'], ['You can’t swap the words.', 'rain cats and dogs ✓  rain dogs and cats ✗']] },
    fact: 'Every language has its own rain. In Welsh it rains “old ladies and sticks”, and in Greek it rains “chair legs”.',
    make: { title: 'Translate your own', prompt: 'Think of a saying from your home language. Write it word for word in English, then tell us what it really means.', starter: 'In my language, we say ' },
    gen: ['mean', 'word', 'rebuild', 'gap', 'match'],
    ask: { noun: 'idiom' },
    words: { 1: `
a piece of cake|i|very easy|Don’t worry about the quiz. It was {}!
raining cats and dogs|i|raining very heavily|Take an umbrella, because it is {}.
under the weather|i|feeling a little ill|I’m staying in bed today, because I feel {}.
hold your horses|i|wait and be patient|{}! We can’t start until everyone is here.
get cold feet|i|to become too nervous to do something|Some singers {} just before they go on stage.
all ears|i|listening with great interest|Tell me your news. I’m {}!
let the cat out of the bag|i|to tell a secret by mistake|It’s a surprise party, so don’t {}.|secret
hit the sack|i|to go to bed|I’m so sleepy that I’m going to {}.`,
      2: `
break the ice|i|to help people relax when they first meet|The teacher told a joke to {} with her new class.
cost an arm and a leg|i|to be very expensive|Those designer shoes {}!
once in a blue moon|i|very rarely|We live far away, so we see Grandma only {}.
spill the beans|i|to give away a secret|Come on, {}! Who won the prize?|secret
bite off more than you can chew|i|to take on more than you can manage|Five clubs is too many. Don’t {}.
the last straw|i|the final small problem that makes you lose patience|He was late every day, and today was {}. She fired him.
sit on the fence|i|to avoid choosing a side|You can’t {} for ever. Are you for the plan or against it?
burn the midnight oil|i|to work or study late into the night|Her exam is tomorrow, so she will {} tonight.`,
      3: `
a storm in a teacup|i|a big fuss about something small|They argued for an hour over one pencil. It was {}.
barking up the wrong tree|i|following the wrong idea or blaming the wrong person|If you think I took it, you’re {}. I wasn’t even there.
turn a blind eye|i|to pretend not to notice something wrong|The guard knew about the cheating but chose to {}.
read between the lines|i|to find a meaning that is not said openly|He said he was fine, but if you {}, he was upset.
the ball is in your court|i|it is your turn to decide or act|I’ve made my offer. Now {}.
add fuel to the fire|i|to make a bad situation worse|They are already angry, so don’t {} by laughing.
a blessing in disguise|i|something that seems bad but turns out well|Missing that bus was {}, because I met my best friend.
beat around the bush|i|to avoid saying the main point|Don’t {}. Just tell me what you want.` },
    qs: [
      match(1, 'What does each one really mean?', [['see eye to eye', 'agree'], ['lend a hand', 'help'], ['zip your lips', 'stop talking'], ['get up on the wrong side of the bed', 'be in a bad mood']], ['Picture each one, then forget the picture!', 'If you lend me a hand with the dishes, do I get to keep it?'], ['see eye to eye = agree. lend a hand = help.', 'zip your lips = stop talking. wrong side of the bed = bad mood.'], 'Takes idioms literally'),
      pick(1, 'Which sentence uses *ears* as an **idiom**?', ['Tell me everything. I’m all ears!', 'My ears are cold.', 'Rabbits have long ears.', 'She pierced her ears.'], ['These ears are really cold.', 'Those ears are real too.', 'Real ears again!'], ['In three sentences, the ears are real.', 'Is anyone made only of ears?'], ['“I’m all ears” means I’m listening closely.', 'Nobody is really made of ears.'], 'Takes idioms literally'),
      sort(1, 'Good news or bad news?', ['Good news', 'Bad news'], [['It was a piece of cake', 'I’m over the moon'], ['I’m under the weather', 'I’m in hot water']], ['Over is good. Under is…', 'If you’re in hot water, is your teacher smiling?'], ['piece of cake = easy. over the moon = very happy.', 'under the weather = ill. in hot water = in trouble.'], 'Takes idioms literally'),
      build(1, 'Build the idiom that means **wait!**', ['hold', 'your', 'horses'], ['ride', 'the'], ['It has farm animals in it.', 'Your horses want to run. Stop them!'], ['**Hold your horses** = wait, be patient.'], ' '),
      pick(2, '“I studied all year, and then the exam was cancelled. That was **the last straw**.” How does the speaker feel?', ['Fed up', 'Thirsty', 'Relieved', 'Proud'], ['Not that sort of straw!', 'Listen to the tone. Is this good news?', 'Nothing here is an achievement.'], ['Think of a camel carrying straw, one piece too many.', 'It is the final problem.'], ['One tiny straw too many breaks the camel’s back.', 'It means: I can’t take any more.'], 'Takes idioms literally'),
      spot(2, 'One idiom has gone **wrong**. Tap the wrong word.', 'Let’s kill two *cats* with one stone and shop on the way home.', 'That word belongs. Which animal is wrong?', ['There is an animal in this idiom.', 'It has wings.'], ['It is “kill two **birds** with one stone”: do two jobs at once.', 'You can’t swap the words in an idiom.'], 'Changes the words of an idiom'),
      multi(2, 'Which idioms are about **money**?', ['It cost an arm and a leg.', 'We’re broke.', 'Money doesn’t grow on trees.'], ['It’s raining cats and dogs.', 'Break a leg!', 'He’s a couch potato.'], 'Which ones would you hear in a shop?', ['Watch out for body parts that trick you.', '“Break a leg!” is what you say to an actor.'], ['cost an arm and a leg = expensive. broke = no money.', '“Break a leg!” means good luck.'], 'Takes idioms literally'),
      pick(2, 'Your friend is about to go on stage. What do you say?', ['Break a leg!', 'You’ve got cold feet!', 'Hit the sack!', 'Hold your horses!'], ['That means they’re scared. Not helpful!', 'That sends them to bed.', 'That tells them to wait.'], ['It sounds rude, but it is kind.', 'Actors think “good luck” is bad luck.'], ['Actors say “**Break a leg!**” for good luck.'], 'Takes idioms literally'),
      pick(3, '“Let’s not **open that can of worms**.” The speaker thinks the topic will…', ['lead to many new problems', 'be boring', 'be solved quickly', 'be about fishing'], ['Worms wriggling everywhere are not boring!', 'Can you get worms back in a can quickly?', 'Not really about worms at all.'], ['Imagine the worms getting out.', 'One problem becomes…'], ['Once the can is open, the worms go everywhere.', 'It means starting something that creates **many problems**.'], 'Takes idioms literally'),
      match(3, 'Join each idiom to a situation.', [['a blessing in disguise', 'You lose your job, then start a great company'], ['a storm in a teacup', 'A huge row about who sits where'], ['the ball is in your court', 'I’ve said sorry. Now you must choose'], ['on thin ice', 'One more mistake and you’re out']], ['Which one starts badly and ends well?', 'Thin ice is dangerous. One wrong step…'], ['blessing in disguise: bad turns to good. storm in a teacup: a big fuss over little.', 'ball in your court: your turn. on thin ice: at risk.'], 'Takes idioms literally'),
      pick(3, 'Why should you avoid most idioms in a **formal science report**?', ['They can confuse readers and are not exact', 'They are always spelled wrong', 'They are too short', 'They are against the law'], ['They can be spelled perfectly.', 'Some are quite long!', 'Not quite that serious.'], ['A reader in another country may not know them.', 'What does a report need: colour or accuracy?'], ['“The test was a piece of cake” tells a scientist very little.', 'Reports need **exact**, plain words. Stories enjoy idioms.'], 'Wrong tone'),
      build(3, 'Build the idiom that means **make a bad situation worse**.', ['add', 'fuel', 'to the', 'fire'], ['water', 'beans'], ['What makes flames bigger?', 'add + ? + to the + ?'], ['Fuel makes a fire bigger. **Add fuel to the fire** = make things worse.'], ' ')
    ]
  });

  I.add({
    n: 15, name: 'Beat Street', topic: 'Alliteration and the sound of words', color: '#FF3D7F', about: 'Big bold beats begin with B',
    sound: { bpm: 94, root: 57, lead: 'organ', beat: 'four', scale: [0, 3, 5, 7, 10], chords: [[0, 3, 7, 10], [5, 8, 12, 15], [3, 7, 10, 14], [7, 10, 14, 17]] },
    hook: [['Peter Piper picked… hey! Every word goes **P-P-P**, like a drum!', 'dance'], ['Then I tried “**P**hones **p**ing **p**ast **p**neumonia”. Four P’s, and only two drums. What went wrong?', 'think']],
    lab: 'Put four words on the pads and press play. Do they all hit the **same sound**?',
    predict: { p: 'Do **city** and **cat** alliterate?', o: ['No, the first sounds are different', 'Yes, they both start with c'], yes: 'Yes! City starts with an **s** sound. Trust your ears, not your eyes.', no: 'Say them aloud: **s**-ity, **k**-at. Same letter, different **sound**.' },
    rule: { title: 'Alliteration: the same first sound, close together.', steps: [['Listen for the **first sound**.', '**w**ild **w**inds **w**hipped'], ['It is about **sound**, not letters.', '**ph**one matches **f**un'], ['Different sounds make different moods.', 'soft s… · hard k! t! p!'], ['Don’t use too much. Two or three in a row is strong.', 'the **s**ilver **s**ea']] },
    fact: 'Brands love alliteration, because it sticks in your memory: Coca-Cola, PayPal, Dunkin’ Donuts.',
    make: { title: 'Drop a beat', prompt: 'Write a tongue twister with at least five words that start with the same sound. Then say it three times, fast!', starter: 'Seven silly ' },
    words: { 1: `
rhyme|n|words that end with the same sound|The words “cat” and “hat” make a {}.
rhythm|n|a regular pattern of beats|Clap along and feel the {} of the drums.
echo|n|a sound that bounces back to you|Shout into the cave and wait for the {}.
vowel|n|one of the letters a, e, i, o and u|Every {} in the word “banana” is an a.
consonant|n|any letter that is not a vowel|“Apple” starts with a vowel, but “pear” starts with a {}.
chant|v|to say words again and again in a steady beat|The fans {} the team’s name before every game.
verse|n|one part of a song or poem|We sang the first {} and then the chorus.|verse
hum|v|to sing with your lips closed|Grandpa likes to {} old tunes with his mouth shut.`,
      2: `
stanza|n|a group of lines in a poem|The poem has three parts, and each {} has four lines.|verse
syllable|n|one beat in a word|“Tiger” has two beats, and its first {} is “ti”.
murmur|v|to speak in a soft, low voice|“I think she’s asleep,” I heard him {}.
slogan|n|a short, catchy phrase used to sell something|The company printed its {} on every shopping bag.|advert
headline|n|the title of a news story|The {} on the front page said “CITY FLOODS”.
lullaby|n|a gentle song that helps a child sleep|Mum sang a {} until the baby closed his eyes.
jingle|n|a short tune used in an advert|I can’t forget the {} from that toothpaste advert.|advert
repetition|n|saying or doing the same thing again|The {} of “never, never, never” makes the speech powerful.`,
      3: `
onomatopoeia|n|a word that sounds like the noise it names|“Buzz” and “splash” are examples of {}.
assonance|n|repeating the same vowel sound in nearby words|“The rain in Spain” uses {}, because the “ay” sound returns.
sibilance|n|repeating soft, hissing s sounds|The snake poem uses {}, so every line seems to hiss.
cadence|n|the rise and fall of a voice or a line|The actor’s voice had a slow, musical {} that rose and fell.
mnemonic|n|a trick that helps you remember something|“Never Eat Soggy Waffles” is a {} for north, east, south and west.
consonance|n|repeating the same consonant sound, often at the ends of words|“Blank” and “think” share {}: the “nk” sound returns.
melodious|a|pleasant to listen to, like a tune|We woke up to the {} song of a thrush.
resonant|a|deep, clear and echoing|His {} voice filled the hall without a microphone.` },
    qs: [
      multi(1, 'Tap every word that starts with the same **sound** as **phone**.', ['fish', 'photo', 'funny'], ['pig', 'pencil', 'purple'], 'Say it aloud. Do your teeth touch your lip, as in *phone*?', ['*Phone* does not start with a p sound.', 'ph says f.'], ['ph says **f**: phone, photo, fish, funny.', 'pig, pencil and purple start with a p sound.'], 'Goes by letters, not sounds'),
      pick(1, 'Which one uses **alliteration**?', ['six slippery snakes', 'a big green frog', 'the cat sat', 'loud and noisy'], ['big, green, frog: three different sounds.', '*cat* and *sat* rhyme. That is the **end** sound.', 'Those are synonyms.'], ['Listen to the **start** of each word.', 'Which one hisses?'], ['**s**ix **s**lippery **s**nakes: the same first sound three times.', '*cat sat* is rhyme, which is about endings.'], 'Mixes up rhyme and alliteration'),
      sort(1, 'Do they **rhyme** or **alliterate**?', ['Rhyme (same ending)', 'Alliterate (same start)'], [['moon / spoon', 'light / kite'], ['moon / mouse', 'light / lemon']], ['Same end, or same start?', 'Look out: light and kite end with the same sound.'], ['moon / spoon and light / kite rhyme.', 'moon / mouse and light / lemon alliterate.'], 'Mixes up rhyme and alliteration'),
      build(1, 'Build a line where every word starts with the same sound.', ['Brave', 'bears', 'bake', 'bread'], ['Tired', 'toast'], ['Pick one drum sound and keep it.', 'Who bakes? Brave…'], ['**B**rave **b**ears **b**ake **b**read. Four B’s.'], ' '),
      sort(2, 'Which **first sound** do these really have?', ['Sounds like s', 'Sounds like k'], [['city', 'circle', 'cent'], ['cat', 'kite', 'chorus']], ['Ignore the spelling and use your ears.', '*c* before e, i or y is usually soft.'], ['city, circle and cent start with an s sound.', 'cat, kite and chorus start with a k sound.'], 'Goes by letters, not sounds'),
      spot(2, 'Tap the word that **breaks** the beat.', 'Kind *knights* keep cooking curry.', 'That one starts with a k sound. Say each word aloud.', ['One of these has a silent letter.', 'k**n**…'], ['*Knights* starts with an **n** sound, because the k is silent.', 'kind, keep, cooking and curry all start with k.'], 'Goes by letters, not sounds'),
      pick(2, 'A poem about a quiet beach should use mostly…', ['soft sounds, such as s and sh', 'hard sounds, such as k and t', 'explosive b sounds', 'no sounds at all'], ['Try “crack, tick, click”. Is that quiet?', 'b-b-b sounds like a drum, not a quiet sea.', 'Poems always have sounds!'], ['Say “shush” and “crack”.', 'What noise does a small wave make?'], ['**s** and **sh** copy the sound of waves.', 'Match the sound to the scene.'], 'Misses the mood'),
      match(2, 'Join the sound trick to the example.', [['alliteration', 'wild wet weather'], ['rhyme', 'the fat cat sat'], ['onomatopoeia', 'crash, buzz, hiss'], ['repetition', 'run, run, run']], ['One is a list of noises.', 'Same start, same end, same word…'], ['alliteration = same start. rhyme = same end.', 'onomatopoeia = noise words. repetition = same word.'], 'Mixes up sound tricks'),
      pick(3, '“The **s**erpent **s**lid **s**ilently through the **s**and.” Why does the writer use so many s sounds?', ['It copies the hiss of a snake', 'S is the easiest letter', 'To make the line rhyme', 'To make the line shorter'], ['Writers choose sounds for a reason.', 'Rhyme is about the ends of words.', 'It does not change the length.'], ['Read it aloud slowly.', 'What animal is it about?'], ['Repeated s sounds are called **sibilance**.', 'The sound of the line copies the snake.'], 'Names the trick, misses the effect'),
      multi(3, 'Which lines use **assonance** (a repeated vowel sound)?', ['the rain in Spain', 'go slow over the road', 'hear the mellow wedding bells'], ['big black bug', 'crash, bang, wallop', 'one, two, three'], 'Listen to the **middle** of the words.', ['Forget the first letters.', 'm**e**llow w**e**dding b**e**lls.'], ['r**ai**n / Sp**ai**n, g**o** / sl**ow** / r**oa**d, m**e**llow / w**e**dding / b**e**lls.', '*big black bug* is alliteration.'], 'Mixes up sound tricks'),
      pick(3, 'Which is the **best** headline for a story about a bakery fire?', ['Blaze Batters Beloved Bakery', 'Fire at Shop', 'Big Bad Bright Burning Bread Building Blazes', 'There Was a Fire in a Bakery Last Night'], ['True, but nobody will remember it.', 'Too much! It turns a sad story into a joke.', 'It is clear, but it has no punch.'], ['Look for alliteration that helps, not too much.', 'Three or four is enough.'], ['Alliteration grabs attention, but too much sounds silly.', 'Good writers know when to **stop**.'], 'Overuses a trick'),
      order(3, 'Order these from **softest** to **hardest** sound.', ['shhh', 'murmur', 'tap', 'CRACK'], ['softest', 'hardest'], ['Say them aloud with your hand in front of your mouth.', 'k and t stop the air suddenly.'], ['sh and m let the air flow gently.', 't and k block the air, then release it with a pop.'])
    ]
  });

  I.add({
    n: 16, name: 'The Scramble Café', topic: 'Anagrams and riddles', color: '#2FC46B', about: 'Stir the letters, find a new word',
    sound: { bpm: 102, root: 64, lead: 'marimba', beat: 'four' },
    hook: [['Waiter! There’s a word in my soup. I ordered **LISTEN**, and I stirred it once…', 'happy'], ['Now it’s perfectly **quiet** in here. Same six letters. What does my soup say?', 'think']],
    lab: 'Stir the soup, then drag the letters into a new word.',
    predict: { p: 'Can **EARTH** turn into a part of your body?', o: ['Yes: heart', 'Yes: teeth', 'No, it can’t'], yes: 'Yes! E-A-R-T-H, H-E-A-R-T. Every letter used exactly once.', no: 'It turns into **heart**! *Teeth* needs two e’s and two t’s.' },
    rule: { title: 'An anagram uses every letter exactly once.', steps: [['Count the letters. The number must match.', 'LISTEN = 6 · SILENT = 6'], ['Look for common **pairs**: sh, ch, th, tr, st, ea.', 'E A R T H → h · **ea** · r · t'], ['Try common **endings**: -er, -ed, -ing, -tion.', 'enraged ends in **-ed**'], ['Riddles work the same way: turn the clue round until it fits.', '“a face and hands, but no arms”']] },
    fact: '“Dormitory” can be shuffled into “dirty room”, and “astronomer” into “moon starer”.',
    make: { title: 'Riddle kitchen', prompt: 'Write a riddle in the first person. Give three clues that sound impossible, and put the answer upside down at the end.', starter: 'I have ' },
    gen: ['anagram', 'mean', 'anagram', 'gap', 'anagram', 'spell'],
    ask: { partnerLine: (w, p) => `Same letters: **${p}** → **${w}**.` },
    words: { 1: `
listen|v|to pay attention to a sound|Please {} carefully to the instructions.||silent
earth|n|the planet we live on|The Moon goes around the {}.||heart
melon|n|a large, juicy fruit|We shared a cold, juicy slice of {}.||lemon
snail|n|a slow animal with a shell on its back|A {} left a silver trail on the path.||nails
elbow|n|the joint in the middle of your arm|He bent his arm and bumped his {}.||below
night|n|the time when it is dark|Owls hunt at {}.||thing
canoe|n|a narrow boat that you paddle|We paddled the {} down the river.||ocean
bread|n|a food made from baked dough|She cut two slices of {} for a sandwich.||beard`,
      2: `
garden|n|a place where flowers and vegetables grow|Roses grow in our {}.||danger
teacher|n|a person who helps others learn|Our {} explained the lesson again.||cheater
dusty|a|covered with fine, dry dirt|Nobody had cleaned the {} attic for years.||study
shrub|n|a bush|He cut the {} into the shape of a bird.||brush
poodle|n|a dog with thick, curly hair|Her {} has a curly white coat and a pink bow.||looped
rescue|v|to save someone from danger|The lifeboat went out to {} the sailors.||secure
stream|n|a small, narrow river|We jumped across the {} without getting wet.||master
resist|v|to stop yourself from giving in|I could not {} a second slice of cake.||sister`,
      3: `
treason|n|the crime of betraying your country|Selling army secrets to the enemy is {}.||senator
conversation|n|a talk between two or more people|We had a long {} about the future.||conservation
gallery|n|a building where art is shown|Her paintings hang in a famous {}.||allergy
martial|a|to do with war or fighting|Karate is a {} art.||marital
creative|a|good at making new and original things|She is {} and turns old bottles into lamps.||reactive
integral|a|so important that the whole does not work without it|Trust is an {} part of any friendship.||triangle
percussion|n|instruments that you hit or shake|Drums and cymbals belong to the {} section.||supersonic
enraged|a|made very angry|The {} bull charged at the gate.||grenade` },
    qs: [
      pick(1, 'Which word is an anagram of **TEA**?', ['eat', 'team', 'at', 'tee'], ['It has an extra letter: m.', 'It has lost a letter.', 'It has two e’s, but *tea* has one.'], ['Same letters, same number.', 'You do this with cake.'], ['T, E, A → **E, A, T**. Three letters in, three letters out.'], 'Loses or adds a letter'),
      pick(1, 'Riddle: What has **keys** but can’t open a door, and you can play it?', ['a piano', 'a lock', 'a drum', 'a car'], ['A lock opens with a key, but you can’t play it.', 'You can play a drum, but where are its keys?', 'You need a key for a car, but you can’t play it.'], ['*Key* has two meanings.', 'Its keys are black and white.'], ['*Key* also means a part you press on a **piano**.', 'Riddles love words with two meanings.'], 'Misses the second meaning'),
      multi(1, 'Which are anagrams of **STOP**?', ['spot', 'post', 'pots'], ['step', 'shop', 'top'], 'Tick off each letter: S, T, O, P.', ['There must be exactly one s, t, o and p.', '*Step* has an e. Is there an e in *stop*?'], ['spot, post and pots all use S, T, O, P once.', '*Step* and *shop* have a wrong letter, and *top* is too short.'], 'Loses or adds a letter'),
      pick(1, 'Riddle: What gets **wetter** the more it dries?', ['a towel', 'the sun', 'a sponge cake', 'an umbrella'], ['The sun dries things but never gets wet.', 'Delicious, but it doesn’t dry you.', 'It keeps you dry, but it does not dry you.'], ['*Dries* here means “dries something else”.', 'You use it after a bath.'], ['A **towel** dries you, and gets wetter as it does.', 'The trick is in the word *dries*.'], 'Misses the second meaning'),
      build(2, 'Riddle: you do this all day and all night without thinking. Build the **action**, not the thing.', ['br', 'ea', 'the'], ['th', 'ing'], ['You are doing it now.', 'In… and out…'], ['br + ea + the = **breathe**, the action.', 'Watch out: *breath*, with no e, is the thing. You take a breath.'], '', 'breath and breathe'),
      pick(2, 'Riddle: I have **cities but no houses**, **rivers but no water** and **forests but no trees**. What am I?', ['a map', 'a desert', 'a country', 'a painting of a horse'], ['A desert has no rivers on it at all.', 'A country has real houses.', 'Where are its cities?'], ['Everything is there, but tiny and flat.', 'You unfold it.'], ['A **map** shows cities, rivers and forests, but only as pictures.']),
      spot(2, 'One of these is **not** an anagram of the others. Tap it.', 'least steal slate stale tales *steel*', 'That one uses A, E, L, S, T once each. Check the vowels.', ['Every word should have one a and one e.', 'Count the e’s.'], ['*Steel* has two e’s and no a.', 'All the others use A, E, L, S, T.'], 'Loses or adds a letter'),
      match(2, 'Join the anagrams.', [['angel', 'glean'], ['night', 'thing'], ['peach', 'cheap'], ['stressed', 'desserts']], ['Count the letters first.', 'Read *stressed* backwards!'], ['angel / glean, night / thing, peach / cheap.', '*stressed* backwards is *desserts*. That explains a lot.'], 'Loses or adds a letter'),
      pick(3, 'Riddle: The more you **take**, the more you **leave behind**. What are they?', ['footsteps', 'photographs', 'biscuits', 'memories'], ['You take photos, but you take them with you.', 'Take more, and fewer are left!', 'You carry them with you.'], ['*Take* has many meanings. Take a walk…', 'Look at the beach behind you.'], ['You **take** steps, and you **leave** footsteps behind you.'], 'Misses the second meaning'),
      build(3, 'Solve the crossword clue: “**Mixed diets** go out with the sea (5)”. Shuffle *diets*.', ['t', 'i', 'd', 'e', 's'], [], ['“Mixed” is code for anagram.', 'The sea goes in and out twice a day.'], ['In cryptic clues, words such as *mixed*, *broken* or *wild* mean “shuffle these letters”.', 'd-i-e-t-s → **tides**, which go out with the sea.']),
      multi(3, 'Which words in a cryptic crossword tell you to **shuffle letters**?', ['scrambled', 'broken', 'wild'], ['exactly', 'inside', 'equal'], 'Which words suggest that things are out of order?', ['Three of them describe a mess.', 'Think of eggs, glass and animals.'], ['scrambled, broken and wild all suggest disorder.', '*Inside* usually means a word is **hidden** inside others.']),
      pick(3, 'Riddle: I am an **odd** number. Take away **one letter** and I become **even**. What am I?', ['seven', 'eleven', 'nine', 'thirteen'], ['Take a letter from *eleven*. Can you leave *even*? You would need to remove two.', 'Take a letter from *nine*. No luck.', 'It is odd, but look for the word *even* inside.'], ['This is about spelling, not maths.', 'Look for the word **even** hiding inside a number.'], ['Take the **s** off **s**even, and you get **even**.'], 'Misses the second meaning')
    ]
  });
})(typeof INK !== 'undefined' ? INK : this.INK);
