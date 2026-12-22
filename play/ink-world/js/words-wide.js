/* Ink World — The Wide World: finance and government, ships, cinema and theatre, astronomy, agriculture. */
(function (I) {
  'use strict';
  const { pick, multi, sort, order, build, spot, match } = I.Q;

  I.add({
    n: 17, name: 'Town Hall', topic: 'Finance and government', color: '#E8504A', about: 'Run a town without going broke',
    sound: { bpm: 86, root: 60, lead: 'brass', beat: 'brush' },
    hook: [['Congratulations! The mayor has gone on holiday, and you’re in charge. Here’s the town’s money.', 'happy'], ['Everyone wants a park, a hospital **and** lower taxes. Can they have all three?', 'think']],
    lab: 'Move the sliders. Keep the town happy **and** the money safe.',
    predict: { p: 'A town spends **more** than it collects. What happens?', o: ['It goes into debt', 'It gets rich', 'Nothing'], yes: 'Yes! The gap is a **deficit**, and borrowing to fill it creates **debt**.', no: 'It has to borrow. The gap is a **deficit**, and what it owes is **debt**.' },
    rule: { title: 'Follow the money, and you will learn the words.', steps: [['Money **in**: people pay **tax**. All of it together is **revenue**.', 'tax → revenue'], ['The plan for the money is the **budget**.', 'revenue → budget'], ['Money left over is a **surplus**. Not enough is a **deficit**.', '+ surplus · − deficit'], ['Who decides? People **vote** in an **election** for a **parliament**.', 'vote → election → parliament']] },
    fact: 'The word “salary” is linked to *sal*, the Latin word for salt. Salt was once very valuable.',
    make: { title: 'Vote for me!', prompt: 'You want to be mayor. Write a short speech with three promises, and explain how you will pay for them. Use at least four words from this place.', starter: 'People of this town, ' },
    words: { 1: `
tax|n|money that people must pay to the government|Part of the price of this phone is {}, which goes to the government.
budget|n|a plan for how to spend money|We made a {} so that we would not spend too much on holiday.
vote|v|to choose someone or something in an election|Adults can {} for a new leader every five years.
salary|n|the money a person earns from a job each month|She gets her {} on the last day of every month.
loan|n|money that is borrowed and must be paid back|He took a {} from the bank to buy a car.|owe
mayor|n|the leader of a town or city|The {} cut the ribbon to open the new town park.|leader
law|n|a rule made by the government|Wearing a seat belt is the {}.
profit|n|the money left after a business has paid its costs|We spent ₹200, earned ₹500 and made a {} of ₹300.`,
      2: `
election|n|an event when people vote for their leaders|Millions of people voted in the {}.
interest|n|extra money paid for borrowing|The bank lent him ₹1,000, and he paid back ₹1,100 because of the {}.
debt|n|money that you owe|He finally paid off his {} and owed nobody a rupee.|owe
minister|n|a person in charge of a government department|The health {} promised to build two new hospitals.|leader
parliament|n|the group of people who make a country’s laws|A new law must be debated in {} before it is passed.
invest|v|to put money into something to make more money|They decided to {} in a new company, hoping to earn more later.
currency|n|the money used in a country|The rupee is the {} of India.
democracy|n|a system where people choose their leaders by voting|In a {}, every adult citizen has a say in who leads.`,
      3: `
inflation|n|a general rise in prices over time|Because of {}, the same basket of food costs more than it did last year.
deficit|n|the amount by which spending is greater than income|The town spent more than it earned, leaving a {} of two crore rupees.
revenue|n|the total money coming in|The museum’s {} comes from tickets and its shop.
legislation|n|laws, or the process of making them|New {} will ban plastic bags across the country.|state
constitution|n|the basic rules by which a country is governed|The {} protects every citizen’s rights and says how the country is run.
bureaucracy|n|a system with many officials and complicated rules|It took nine forms and six offices. What a {}!
subsidy|n|money a government pays to keep a price low|Thanks to a government {}, farmers pay less for seeds.|state
audit|n|an official check of financial records|The {} found that ₹50,000 was missing from the accounts.` },
    qs: [
      sort(1, 'Is money coming **in** or going **out** of your pocket?', ['Coming in', 'Going out'], [['salary', 'pocket money', 'profit'], ['tax', 'rent', 'fine']], ['Do you get it or pay it?', 'You pay a fine for parking in the wrong place.'], ['salary, pocket money and profit come to you.', 'tax, rent and a fine leave you.'], 'Mixes up money words'),
      pick(1, 'You sell lemonade. You spent ₹40 and earned ₹100. What is the ₹60?', ['profit', 'debt', 'tax', 'loan'], ['You don’t owe anyone.', 'The government has not taken any.', 'Nobody lent it to you.'], ['100 − 40', 'It is yours to keep.'], ['Earned − spent = 100 − 40 = ₹60.', 'What is left after costs is **profit**.'], 'Mixes up money words'),
      match(1, 'Who does what?', [['mayor', 'leads a town'], ['judge', 'decides in a court'], ['voter', 'chooses a leader'], ['banker', 'looks after money']], ['Start with the banker.', 'Who wears a robe in court?'], ['mayor: town. judge: court. voter: chooses. banker: money.']),
      pick(1, 'What is a **budget** for?', ['Planning how to use money', 'Hiding money', 'Borrowing money', 'Printing money'], ['Not a secret, just a plan.', 'That is a loan.', 'If only!'], ['You make it **before** you spend.', 'It is a kind of plan.'], ['A budget is a plan that matches your spending to your income.'], 'Mixes up money words'),
      order(2, 'How does an idea become a **law**? Put the steps in order.', ['Someone suggests it', 'Parliament debates it', 'Members vote on it', 'It becomes law'], ['first', 'last'], ['Talk first, then decide.', 'You can’t vote before anyone has argued about it.'], ['Suggest → debate → vote → law.', 'Before it passes, it is called a **bill**.']),
      pick(2, '*Interest* has two meanings. Which sentence is about **money**?', ['The bank pays 5% interest.', 'She has an interest in birds.', 'He listened with interest.', 'It may interest you.'], ['That is a hobby.', 'That is attention.', 'That means “you may like it”.'], ['Find a bank or a number.', 'Which one could you calculate?'], ['In banking, **interest** is extra money paid for borrowing or saving.', 'The rest are about being curious.'], 'Misses the second meaning'),
      build(2, '*Demo* means people and *-cracy* means rule. Build **rule by the people**.', ['demo', 'cracy'], ['auto', 'graph'], ['Who rules? The people.', 'people + rule'], ['demo + cracy = **democracy**.', '*Autocracy* is rule by one person: auto = self.'], '', 'Misreads a root'),
      spot(2, 'One money word is **wrong** here. Tap it.', 'The shop did so well that it made a huge *debt* , and the owner gave everyone a bonus.', 'That word fits. If the shop did well, what did it make?', ['Would you be happy to have it?', 'What do you make when you earn more than you spend?'], ['A **debt** is money you owe.', 'A shop that does well makes a **profit**.'], 'Mixes up money words'),
      pick(3, 'Last year a samosa cost ₹10. Now it costs ₹12, and everything else has gone up too. This is…', ['inflation', 'a deficit', 'a subsidy', 'an audit'], ['A deficit is about spending more than you earn.', 'A subsidy would make it **cheaper**.', 'An audit checks the accounts.'], ['Prices puff up like a balloon.', 'What do you do to a balloon? You in-…'], ['A general rise in prices is **inflation**.', 'Your ₹10 now buys less than it did.'], 'Mixes up money words'),
      match(3, 'Join each word to its situation.', [['subsidy', 'The government pays part of your bus fare'], ['audit', 'Experts check every receipt'], ['deficit', 'We spent ₹10 more than we had'], ['surplus', 'We have ₹10 left over']], ['Which two are opposites?', 'Which one checks?'], ['deficit = short. surplus = extra.', 'subsidy = help with the price. audit = official check.'], 'Mixes up money words'),
      multi(3, 'A town has a **deficit**. Which actions would make it **smaller**?', ['Collect more tax', 'Spend less', 'Sell an old building'], ['Build a second stadium', 'Cut taxes and spend the same', 'Give everyone free gifts'], 'More money in, or less money out? Either one helps.', ['A deficit means more going out than coming in.', 'Which actions bring money in or keep it in?'], ['More tax and a sale bring money **in**. Spending less keeps it from going **out**.', 'The others make the gap bigger.'], 'Mixes up money words'),
      pick(3, '“Officials here love rules more than people,” wrote the reporter about the **bureaucracy**. What is the tone?', ['critical', 'admiring', 'neutral', 'joyful'], ['Is loving rules more than people a compliment?', 'She has given an opinion, so it is not neutral.', 'There is no joy here, just forms.'], ['Would the officials be pleased to read it?', '*Bureaucracy* often has a negative feel.'], ['The writer thinks the rules get in the way of helping people.', 'So the tone is **critical**.'], 'Misses the feeling of a word')
    ]
  });

  I.add({
    n: 18, name: 'The Paper Ship', topic: 'Boats and ships', color: '#159FD6', about: 'Learn the ropes, then set sail',
    sound: { bpm: 84, root: 62, lead: 'organ', beat: 'waltz', chords: [[0, 3, 7, 12], [10, 14, 17, 22], [0, 3, 7, 12], [7, 10, 14, 19]], scale: [0, 2, 3, 5, 7, 9, 10] },
    hook: [['Ahoy! Rubout has washed off all our labels. I told the crew to stand at the **bow**, and they brought me a **ribbon**.', 'worry'], ['Then I shouted “**port!**” and someone poured me a drink. How do real sailors never get confused?', 'think']],
    lab: 'Drag each label to the right part of the ship.',
    predict: { p: 'Why do sailors say **port** and not *left*?', o: ['Left changes when you turn round', 'It is quicker to say', 'They like funny words'], yes: 'Yes! If you face the back, your left swaps. **Port** never moves.', no: 'If you turn round, your left swaps sides! **Port** is always the same side of the **ship**.' },
    rule: { title: 'Every part has one name, so nobody gets lost.', steps: [['The front is the **bow**. The back is the **stern**.', 'bow → → stern'], ['Facing the bow: **port** is left, **starboard** is right.', 'port and left both have 4 letters'], ['The body is the **hull**. The **rudder** steers it.', 'hull · rudder'], ['Many ship words now live on land.', '“learn the ropes” · “on board” · “plain sailing”']] },
    fact: 'A ship’s speed is measured in knots, because sailors once counted knots on a rope as it ran out behind the ship.',
    make: { title: 'Captain’s log', prompt: 'A storm hits your ship at midnight. Write the captain’s log. Use at least five ship words.', starter: 'Midnight. ' },
    words: { 1: `
anchor|n|a heavy metal hook that stops a ship drifting|Drop the {} so that the boat stays here.
deck|n|the floor of a ship|We walked up and down the {} of the ship to get some fresh air.|flat
sail|n|a large cloth that catches the wind|The wind filled the white {} and pushed us along.
captain|n|the person in charge of a ship|The {} gave the order to turn back.|people
crew|n|all the people who work on a ship|A {} of twenty people worked on the ship.|people
harbour|n|a safe place for ships near land|The boats stayed in the {} until the storm had passed.
raft|n|a flat boat made of logs tied together|They tied some logs together to make a {}.|flat
mast|n|the tall pole that holds up the sails|The lookout climbed to the top of the {}.`,
      2: `
bow|n|the front of a ship|Waves broke over the {} as we sailed straight ahead.|part
stern|n|the back of a ship|From the {}, we watched the land disappear behind us.|part
port|n|the left side of a ship, facing forward|Turn to {}, which is left if you face the front.|part
starboard|n|the right side of a ship, facing forward|The island is on the {} side, so look right.|part
hull|n|the main body of a ship|A rock tore a hole in the {}, and water poured in.|part
rudder|n|the flat part at the back that steers a ship|Without a {}, we could not steer.
cargo|n|goods carried by a ship|The ship carried a {} of tea and spices.
voyage|n|a long journey by sea|The {} across the ocean lasted three months.`,
      3: `
keel|n|the long beam along the bottom of a ship|The {} runs along the bottom of the ship like a backbone.
galley|n|the kitchen of a ship|The cook was making soup in the {}.
moor|v|to tie a boat to the land|We need to {} the boat to the dock with this rope.
buoyant|a|able to float|Cork is {}, so it is used to make life jackets.
navigate|v|to find the way from one place to another|Sailors used the stars to {} across the dark sea.
mutiny|n|a revolt by a crew against its captain|The hungry crew planned a {} and locked up the captain.
capsize|v|to turn over in the water|If everyone stands on one side, the boat will {}.
flotsam|n|wreckage found floating on the sea|After the shipwreck, {} washed up on the beach for days.` },
    qs: [
      match(1, 'Join each part to its job.', [['anchor', 'stops the ship drifting'], ['sail', 'catches the wind'], ['mast', 'holds the sail up'], ['deck', 'is the floor you walk on']], ['Which one is made of cloth?', 'Which one is dropped to the sea bed?'], ['anchor stops, sail catches wind, mast holds the sail, deck is the floor.'], 'Mixes up ship parts'),
      pick(1, 'Riddle: I am thrown out when you **need** me, and pulled in when you **don’t**. What am I?', ['an anchor', 'a sail', 'a fish', 'a captain'], ['You don’t throw a sail in the water!', 'You wouldn’t throw a fish out if you needed it.', 'Please don’t throw the captain.'], ['I am heavy and made of iron.', 'I keep the ship still.'], ['You throw the **anchor** out to stop, and pull it in to leave.']),
      sort(1, 'Is it **on** the ship, or a place ships **go**?', ['Part of a ship', 'A place for ships'], [['mast', 'deck', 'sail'], ['harbour', 'dock', 'canal']], ['Would it sail away with you?', 'A harbour stays where it is.'], ['mast, deck and sail travel with you.', 'harbour, dock and canal stay put.'], 'Mixes up ship parts'),
      build(1, 'Build the word for the **person who steers people to safety with a tall lamp**: light + house + …', ['light', 'house', 'keeper'], ['boat', 'sail'], ['They keep the lamp burning.', 'A person who keeps goal is a goal…'], ['light + house + keeper = **lighthouse keeper**.'], ' '),
      pick(2, 'You are facing the **bow**, and a whale appears on your right. What do you shout?', ['Whale to starboard!', 'Whale to port!', 'Whale astern!', 'Whale in the galley!'], ['Port is the **left** side. *Port* and *left* both have four letters.', '*Astern* means behind the ship.', 'I hope not! The galley is the kitchen.'], ['Facing forward, which side is right?', 'port = left'], ['Facing the bow, right is **starboard**.', 'Memory trick: *port* and *left* both have four letters.'], 'Mixes up port and starboard'),
      pick(2, 'In which sentence is **stern** a part of a ship?', ['She stood at the stern and waved goodbye.', 'The stern teacher frowned.', 'He gave me a stern look.', 'Her voice was stern.'], ['This one means strict.', 'A strict look, not a ship.', 'A strict voice.'], ['Where could you stand?', 'Three of them mean *strict*.'], ['*Stern* can mean **strict**, or the **back of a ship**.', 'You can stand at the back of a ship.'], 'Misses the second meaning'),
      spot(2, 'The sailor made a mistake. Tap the wrong word.', 'We steered with the *mast* and loaded the cargo below the deck.', 'That is used correctly. What do you steer with?', ['Which part steers?', 'It is a flat piece at the back.'], ['You steer with the **rudder**.', 'The **mast** holds up the sails.'], 'Mixes up ship parts'),
      match(2, 'These sea idioms came ashore. What do they mean?', [['learn the ropes', 'learn how to do a job'], ['all in the same boat', 'facing the same problem'], ['plain sailing', 'easy, without problems'], ['rock the boat', 'cause trouble']], ['New sailors had to learn which rope did what.', 'Calm sea = easy trip.'], ['learn the ropes = learn a job. in the same boat = same problem.', 'plain sailing = easy. rock the boat = cause trouble.'], 'Takes idioms literally'),
      order(3, 'Put the voyage in order.', ['Load the cargo', 'Raise the anchor', 'Navigate by the stars', 'Moor at the dock'], ['first', 'last'], ['You can’t leave with the anchor down.', '*Moor* means to tie up.'], ['Load → raise anchor → navigate → moor.']),
      pick(3, 'The crew were starving, and the captain ate cake alone. That night there was a **mutiny**. What happened?', ['The crew turned against the captain', 'The ship sank', 'They had a party', 'The captain said sorry'], ['Sinking would be a *shipwreck*.', 'Nobody shared that cake.', 'Perhaps he should have!'], ['How would you feel?', 'It is a kind of rebellion.'], ['A **mutiny** is when a crew refuses to obey and takes control.', 'The cause is in the first sentence: unfair treatment.'], 'Misses clues in the sentence'),
      pick(3, 'Sam was sad, but her friend’s jokes made her **buoyant** again. What does *buoyant* mean here?', ['cheerful', 'floating in water', 'very wet', 'heavy'], ['That is the ship meaning. Is Sam in the sea?', 'No water here!', 'That is nearly the opposite.'], ['Something buoyant rises back up.', 'What happened to her mood?'], ['A buoyant object rises in water, and a buoyant **person** rises above sadness.', 'The sea word became a word for feelings.'], 'Misses the second meaning'),
      match(3, 'Join each word to its clue.', [['keel', 'the backbone of the ship'], ['galley', 'where dinner is cooked'], ['flotsam', 'bits floating after a wreck'], ['capsize', 'turn upside down']], ['**Flot**sam floats.', 'Something smells good in the galley.'], ['keel = backbone, galley = kitchen, flotsam = floating wreckage, capsize = turn over.'], 'Mixes up ship parts')
    ]
  });

  I.add({
    n: 19, name: 'Lights, Camera, Blot!', topic: 'Cinema and theatre', color: '#F23D5E', about: 'You are the director tonight',
    sound: { bpm: 112, root: 58, lead: 'brass', beat: 'brush', chords: [[0, 4, 7, 10], [5, 9, 12, 15], [0, 4, 7, 10], [7, 11, 14, 17]] },
    hook: [['Quiet on set! The director has run away, and the actors only understand **proper film words**.', 'worry'], ['I yelled, “Make it, er, bigger on his face!” Nothing. What is the magic word for that?', 'think']],
    lab: 'You are the director. Press a command and see what happens on stage.',
    predict: { p: 'An actor is ill. Who goes on stage instead?', o: ['the understudy', 'the audience', 'the critic'], yes: 'Yes! The **understudy** learns the part, just in case.', no: 'It is the **understudy**, who studies *under* the main actor, just in case.' },
    rule: { title: 'Theatre is live. Cinema is recorded. They share many words.', steps: [['**Before**: script, audition, rehearsal.', 'read → try out → practise'], ['**On stage**: cast, costume, props, backdrop.', 'who · wear · hold · behind'], ['**On camera**: close-up, wide shot, pan.', 'near · far · sideways'], ['**After**: applause, review, sequel.', 'clap → judge → part two']] },
    fact: '“Props” is short for “properties”, because the objects on stage belonged to the theatre company.',
    make: { title: 'Pitch your film', prompt: 'Describe your film in five sentences: who is the protagonist, what goes wrong, and what is the very first shot?', starter: 'The film opens with a close-up of ' },
    words: { 1: `
actor|n|a person who plays a part in a film or play|The {} learned all his lines in a week.|people
audience|n|the people who watch a show|The {} clapped when the show ended.|people
costume|n|the clothes an actor wears for a part|Her {} was a long green dress with wings.
script|n|the written words of a play or film|Read your lines from the {} until you know them.
stage|n|the raised floor where actors perform|The dancers ran onto the {} and bowed to the crowd.
scene|n|one part of a play or film|In the opening {}, a girl finds a map.
curtain|n|the large cloth that hides the stage|The red {} opened, and the show began.
director|n|the person who tells actors what to do|“Do it again, but sadder,” said the {}.|people`,
      2: `
rehearsal|n|a practice before a show|We have one last {} tonight before the real show tomorrow.
backdrop|n|the painted cloth at the back of a stage|The {} behind the actors was painted with snowy mountains.
props|n|objects that actors use on stage|The {} included a wooden sword and a plastic apple.
applause|n|clapping to show enjoyment|The {} was so loud that the singer came back to bow.
spotlight|n|a strong beam of light on one person|A single {} shone on the singer while the rest was dark.
cast|n|all the actors in a show|The whole {} came out and bowed together.|people
sequel|n|a film or book that continues a story|I loved the first film, so I can’t wait for the {}.
audition|n|a short performance to try to win a part|Two hundred children came to the {}, but only one got the part.`,
      3: `
soliloquy|n|a speech in which a character speaks their thoughts alone|Alone on stage, Hamlet shares his thoughts in a famous {}.
cinematography|n|the art of filming and lighting a movie|The film won a prize for {}, because every shot looked like a painting.
improvise|v|to make something up without preparing|When he forgot his lines, he had to {}.
protagonist|n|the main character in a story|We follow the {}, a shy girl, from the first page to the last.|people
understudy|n|an actor who learns a part in case the main actor is ill|The star broke her leg, so her {} went on.|people
montage|n|short scenes joined to show time passing|A two-minute {} showed a whole year of training.
intermission|n|a break in the middle of a show|During the {}, we bought ice cream and stretched our legs.
dialogue|n|the words that characters say to each other|The {} between the two brothers was so funny that people cried.` },
    qs: [
      match(1, 'Who does what?', [['actor', 'plays a part'], ['director', 'tells everyone what to do'], ['audience', 'watches the show'], ['writer', 'writes the script']], ['Who sits in the seats?', 'Who shouts “Action!”?'], ['actor plays, director leads, audience watches, writer writes.'], 'Mixes up theatre people'),
      order(1, 'Put the show in order.', ['Learn the script', 'Practise the scenes', 'Open the curtain', 'Take a bow'], ['first', 'last'], ['You bow at the end.', 'You can’t practise lines you haven’t learned.'], ['Learn → practise → open → bow.']),
      sort(1, 'Would you **wear** it or **hold** it on stage?', ['Costume', 'Props'], [['cloak', 'crown', 'boots'], ['sword', 'letter', 'lantern']], ['Does it go on your body?', 'Props are objects that actors use.'], ['cloak, crown and boots are worn.', 'sword, letter and lantern are held.'], 'Mixes up theatre words'),
      pick(1, 'The show ends and everyone claps. What is the clapping called?', ['applause', 'audience', 'audition', 'costume'], ['The audience **does** the clapping.', 'That is when you try to get a part.', 'You can’t clap a costume. Well, not easily.'], ['It starts with *app-*.', 'Actors love it.'], ['Clapping to show enjoyment = **applause**.'], 'Mixes up theatre words'),
      match(2, 'Join each camera word to what you **see**.', [['close-up', 'one face fills the screen'], ['wide shot', 'the whole city'], ['pan', 'the camera turns sideways'], ['fade out', 'the picture slowly goes black']], ['Close means near.', 'Which one ends a scene?'], ['close-up = near, wide shot = everything.', 'pan = turn sideways, fade out = slowly to black.'], 'Mixes up film words'),
      pick(2, 'The director wants us to notice one **tear** on her cheek. Which shot?', ['a close-up', 'a wide shot', 'a shot from a plane', 'a fade out'], ['She would be tiny!', 'We could not even see her face.', 'Then we would see nothing at all.'], ['The tear is very small.', 'How near should the camera be?'], ['To show a tiny detail or feeling, bring the camera near: a **close-up**.'], 'Mixes up film words'),
      spot(2, 'Tap the word used in the **wrong** place.', 'After months of *applause* , the cast finally felt ready for opening night.', 'That one is right. What do actors do for months before a show?', ['What comes **before** opening night?', 'Actors practise in a…'], ['Actors spend months in **rehearsal**.', '*Applause* comes at the end, if all goes well.'], 'Mixes up theatre words'),
      build(2, '**Spot** + ? Build the beam that follows the star.', ['spot', 'light'], ['stage', 'less', 'lamp'], ['It shines on one spot.', 'Not a lamp…'], ['spot + light = **spotlight**.', 'If you are “in the spotlight”, everybody is watching you.']),
      pick(3, 'Alone on stage, a king says aloud, “What have I done?” Nobody else hears. This is a…', ['soliloquy', 'dialogue', 'sequel', 'review'], ['Dialogue needs at least two people.', 'A sequel is part two.', 'A review is written by a critic.'], ['How many people are on stage?', '*Sol* means alone, as in solo.'], ['*Solus* = alone, *loqui* = to speak.', 'A **soliloquy** lets us hear a character’s private thoughts.'], 'Misreads a root'),
      sort(3, 'In a play, who can **hear** it?', ['Other characters hear', 'Only the audience hears'], [['dialogue', 'argument'], ['soliloquy', 'aside']], ['Which two are shared secrets?', 'An *aside* is whispered to us.'], ['Dialogue and arguments happen between characters.', 'A soliloquy and an aside are for our ears only.'], 'Mixes up theatre words'),
      pick(3, 'A film shows a boy failing, falling, trying, then winning, all in 60 seconds with music. The director used a…', ['montage', 'close-up', 'backdrop', 'intermission'], ['A close-up is one near shot.', 'That is a painted cloth.', 'That is a break for ice cream.'], ['Many short clips, joined together.', 'It squeezes months into a minute.'], ['A **montage** joins short scenes to show time passing quickly.'], 'Mixes up film words'),
      pick(3, 'A review says: “The backdrop was the best actor in the play.” What does the critic mean?', ['The real actors were poor', 'The backdrop could talk', 'The painting won a prize', 'The play was excellent'], ['Read between the lines!', 'The review does not mention a prize.', 'Would the actors enjoy reading this?'], ['A backdrop is just painted cloth.', 'What does that say about the people?'], ['It is **sarcasm**. If a cloth did better than the actors, the acting was bad.', 'Reviews often hide criticism inside a joke.'], 'Takes it literally')
    ]
  });

  I.add({
    n: 20, name: 'The Star Roof', topic: 'Astronomy', color: '#5B5BF0', about: 'Point the telescope and name what you find',
    sound: { bpm: 66, root: 57, lead: 'glass', beat: 'none', chords: [[0, 4, 7, 11], [2, 6, 9, 14], [4, 7, 11, 14], [2, 6, 9, 14]], scale: [0, 2, 4, 6, 7, 9, 11] },
    hook: [['Up here, Rubout has wiped the labels off the **whole sky**. Do you know how long that took?', 'wow'], ['I saw a star with a tail, a cloud that shines and a moon with holes. What are their real names?', 'think']],
    lab: 'Drag the telescope across the sky. Find all six objects.',
    predict: { p: '*Astro* means star. So who is an **astronaut**?', o: ['a star sailor', 'a star thief', 'a star painter'], yes: 'Yes! *Naut* means sailor, as in **naut**ical.', no: 'It is a **star sailor**! *Naut* means sailor, as in nautical.' },
    rule: { title: 'The sky is full of roots you can use.', steps: [['**astro** = star', 'astronomy · astronaut · asteroid'], ['**luna** = moon, **sol** = sun', 'lunar · solar'], ['**tele** = far, **scope** = look', 'telescope'], ['Look out for twins: a **meteor** burns in the air, and a **meteorite** lands.', 'meteor ✦ → meteorite ●']] },
    fact: '“Disaster” means “bad star”. People once blamed the stars when things went wrong.',
    make: { title: 'Postcard from another planet', prompt: 'You have landed on a planet nobody has seen. Write a postcard home. Use at least five sky words.', starter: 'Dear Earth, ' },
    words: { 1: `
planet|n|a large round object that travels around a star|Mars is the {} next to Earth, going away from the Sun.
orbit|n|the path of one object around another in space|The Moon’s {} around the Earth takes about 27 days.
comet|n|a ball of ice and dust with a long, bright tail|The icy {} had a glowing tail behind it.|flying
crater|n|a large round hole made by something crashing|A falling rock left a deep {} on the Moon.
galaxy|n|a huge group of billions of stars|Our Sun is one of billions of stars in our {}.|all
telescope|n|a tool that makes faraway things look closer|Through the {}, I could see the rings of Saturn.
gravity|n|the force that pulls things towards each other|When you drop a ball, {} pulls it to the ground.
astronaut|n|a person who travels in space|The {} floated outside the space station.`,
      2: `
constellation|n|a group of stars that makes a pattern|The stars of this {} look like a hunter with a belt.
satellite|n|an object that travels around a planet|A weather {} takes photos of clouds as it circles the Earth.
eclipse|n|when one object in space blocks the light from another|During the {}, the Moon covered the Sun and the day went dark.
meteor|n|a piece of space rock that burns up as a streak of light|We saw a {} flash across the sky for one second.|flying
lunar|a|to do with the Moon|The rocket made a {} landing and collected Moon rock.
axis|n|the imaginary line that a planet spins around|The Earth spins on its {} once every 24 hours.
asteroid|n|a rock, smaller than a planet, that travels around the Sun|A huge {} hit the Earth 66 million years ago.|flying
launch|v|to send a rocket into the sky|They will {} the rocket at dawn, after the countdown.`,
      3: `
nebula|n|a huge cloud of gas and dust in space|New stars are born inside a {}, a glowing cloud of gas.
supernova|n|the explosion of a dying star|The {} was so bright that the exploding star could be seen by day.
celestial|a|to do with the sky or space|The Sun, the Moon and the stars are {} objects.|beyond
equinox|n|one of two days a year when day and night are about equal|At the {}, day and night both last about twelve hours.
trajectory|n|the curved path of something moving through the air or space|Scientists calculated the {} of the rocket to the Moon.
waxing|a|growing larger, as the Moon seems to do|The {} moon looks a little bigger every night.
extraterrestrial|a|from beyond the Earth|Scientists search for signs of {} life on other planets.|beyond
cosmos|n|the whole universe, seen as an ordered system|She wondered if we are alone in the {}.|all` },
    qs: [
      order(1, 'Line these up from **smallest** to **largest**.', ['moon', 'planet', 'star', 'galaxy'], ['smallest', 'largest'], ['Moons go around planets.', 'A galaxy holds billions of stars.'], ['A moon circles a planet, a planet circles a star, and stars fill a galaxy.', 'moon < planet < star < galaxy, for most of them.'], 'Mixes up sky words'),
      match(1, 'Join each sky word to its picture in words.', [['comet', 'ice with a glowing tail'], ['crater', 'a hole left by a crash'], ['orbit', 'a path around something'], ['galaxy', 'billions of stars together']], ['Which one has a tail?', 'Which one is a path?'], ['comet = icy tail, crater = hole, orbit = path, galaxy = billions of stars.'], 'Mixes up sky words'),
      build(1, 'Build the tool for **looking far**.', ['tele', 'scope'], ['micro', 'phone'], ['far + look', 'A micro… looks at small things. This one looks far.'], ['tele = far, scope = look.', 'tele + scope = **telescope**.'], '', 'Misreads a root'),
      pick(1, 'Riddle: I have no legs, but I **run around** the Earth. I have no lamp, but I **light** the night. What am I?', ['the Moon', 'the Sun', 'a star', 'a plane'], ['The Earth goes around the Sun, not the other way.', 'Stars don’t go around the Earth.', 'A plane has lamps.'], ['Its light is borrowed from the Sun.', 'It changes shape through the month.'], ['The **Moon** orbits the Earth and reflects sunlight.']),
      sort(2, 'Is it **natural** or **made by people**?', ['Natural', 'Made by people'], [['asteroid', 'comet', 'galaxy'], ['rocket', 'telescope', 'space station']], ['Was it there before humans?', 'Which ones needed a factory?'], ['asteroid, comet and galaxy are natural.', 'rocket, telescope and space station were built. Note: a *satellite* can be either!']),
      pick(2, 'A rock flashes across the sky and burns up. The next day, a different one is found **on the ground**. What is the one on the ground?', ['a meteorite', 'a meteor', 'a comet', 'a crater'], ['A meteor is the **streak of light** in the air.', 'A comet is ice with a tail, far away in space.', 'That is the hole it makes.'], ['One of these words ends in *-ite*, like many rocks.', 'granite, graphite, meteor…'], ['In the air: **meteor**. On the ground: **meteorite**.', 'Rocks often end in -ite.'], 'Mixes up sky words'),
      spot(2, 'Tap the word that is **wrong**.', 'The astronaut wore a *solar* suit for her walk on the Moon and collected rocks from a crater.', 'That is right. Which word is about the Sun?', ['*Sol* and *luna*: which is which?', 'She is on the Moon, not the Sun.'], ['*Solar* = of the Sun. *Lunar* = of the Moon.', 'On the Moon, she needs a **lunar** suit.'], 'Misreads a root'),
      multi(2, 'Which words come from **astro / aster** (star)?', ['astronomer', 'asteroid', 'disaster'], ['faster', 'plaster', 'master'], 'Is there a star in the meaning?', ['One of them means “bad star”.', 'Three of them just end in -aster.'], ['astronomer studies stars. asteroid = star-like.', 'dis**aster** = bad star. The others only look similar.'], 'Misreads a root'),
      pick(3, '*Extra-* means beyond and *terra* means earth. What is an **extraterrestrial**?', ['something from beyond the Earth', 'a very good garden', 'an extra planet', 'someone afraid of land'], ['*Extra* does not mean “very good” here.', 'It does not mean *one more*.', 'That would need -phobe.'], ['beyond + earth', 'Its short form is E.T.'], ['extra = beyond, terra = earth.', 'So it means from outside the Earth.'], 'Misreads a root'),
      pick(3, 'Which sentence uses **eclipse** as a **metaphor**?', ['Her fame eclipsed her brother’s.', 'The eclipse began at noon.', 'We watched the lunar eclipse.', 'An eclipse can hurt your eyes.'], ['A real one, in the sky.', 'Real again.', 'Real, and good advice!'], ['In which one is there no sky?', 'What did her fame do to his?'], ['An eclipse blocks the light. Her fame **blocked out** his.', 'As a verb, *eclipse* can mean “to be much more important than”.'], 'Takes it literally'),
      order(3, 'Tell the story of a big star, from first to last.', ['A nebula, a cloud of gas', 'A star is born and shines', 'The star runs out of fuel', 'It explodes as a supernova'], ['first', 'last'], ['Stars begin as clouds.', '*Supernova* is the explosion.'], ['nebula → star → out of fuel → supernova.', 'The dust from the explosion can form a new nebula!']),
      match(3, 'Join each word to its clue.', [['equinox', 'equal night'], ['trajectory', 'the path of a flying thing'], ['waxing', 'growing bigger each night'], ['waning', 'shrinking each night']], ['*Equi* = equal, *nox* = night.', 'Wax on, wane off.'], ['equinox = equal night, trajectory = path.', 'waxing = growing, waning = shrinking.'], 'Misreads a root')
    ]
  });

  I.add({
    n: 21, name: 'The Four-Season Farm', topic: 'Agriculture', color: '#6CBF2C', about: 'Grow a field, one verb at a time',
    sound: { bpm: 90, root: 55, lead: 'pluck', beat: 'brush' },
    hook: [['I planted a word last week and forgot to **irrigate** it. Now it’s just a sad little *w*.', 'worry'], ['The farmer says I did everything in the **wrong order**. What comes first: harvest, sow or plough?', 'think']],
    lab: 'Do the jobs in the right order, and watch the field change.',
    predict: { p: 'What does a farmer do **first**?', o: ['plough the soil', 'sow the seeds', 'harvest the crop'], yes: 'Yes! Break up the soil first, so that the roots can grow.', no: 'It is **plough**. Hard soil must be broken up before any seeds go in.' },
    rule: { title: 'Farming is a chain of exact verbs.', steps: [['**Plough** turns the soil. **Sow** puts in the seeds.', 'plough → sow'], ['**Irrigate** brings water. Seeds **germinate**.', 'water → sprout'], ['**Harvest** means cut and collect the crop.', 'harvest → store in a barn'], ['*agri* = field, *cultura* = growing.', 'agriculture = growing fields']] },
    fact: '“Broadcast” was a farming word first. It meant to scatter seeds widely by hand. Radio borrowed it.',
    make: { title: 'Advertise your farm', prompt: 'Write a poster for a farm on the Moon. What does it grow, and how? Use at least five farm words.', starter: 'Fresh from the Moon! ' },
    words: { 1: `
crop|n|a plant grown by farmers for food|Rice is the main {} in this village.
harvest|v|to cut and collect plants when they are ready|In autumn, we {} the ripe wheat.
orchard|n|a piece of land where fruit trees grow|We picked apples in the {}.|land
soil|n|the earth in which plants grow|The roots grow down into the dark, damp {}.|land
barn|n|a large farm building for hay or animals|The hay stays dry in the {}.
seed|n|the small part of a plant that grows into a new one|One tiny {} can grow into a huge tree.
tractor|n|a strong vehicle used on farms|The {} pulled the plough across the field.
plough|v|to turn over the soil before planting|The farmers {} the hard ground before they plant.|prep`,
      2: `
irrigate|v|to bring water to land so that crops can grow|It rarely rains here, so farmers {} their fields from the river.
fertile|a|good for growing plants|Plants grow quickly in the rich, {} soil by the river.|good
livestock|n|farm animals, such as cows and sheep|The farmer keeps {}: cows, goats and hens.
sow|v|to put seeds in the ground|You {} the seeds in spring and wait for them to grow.|prep
pesticide|n|a chemical that kills insects that harm crops|He sprayed a {} to stop beetles eating the crop.
drought|n|a long time without rain|After two years of {}, the river was dry.
organic|a|grown without artificial chemicals|This {} carrot was grown without any chemicals.|good
granary|n|a building where grain is stored|The wheat is kept in the {} all winter.`,
      3: `
cultivate|v|to prepare land and grow crops on it|Families here {} rice and vegetables on small plots.|prep
arable|a|suitable for growing crops|Only part of the land is {}; the rest is too rocky for crops.|good
erosion|n|the slow wearing away of soil or rock by wind and water|Planting trees stops {}, because roots hold the soil in place.
monsoon|n|the season of heavy rain in South Asia|Rice farmers wait for the {} to flood their fields.
compost|n|rotted plants and food used to feed soil|Our vegetable peel turns into {}, which feeds the garden.
germinate|v|to begin to grow from a seed|Keep the beans warm and wet, and they will {} in a few days.
sustainable|a|able to continue without harming nature|{} farming protects the land for our grandchildren.|good
yield|n|the amount that a crop produces|Better seeds doubled the {} from ten sacks to twenty.` },
    qs: [
      order(1, 'Put the farm jobs in order.', ['Plough the soil', 'Sow the seeds', 'Water the plants', 'Harvest the crop'], ['first', 'last'], ['The seeds need soft soil.', 'You collect at the end.'], ['plough → sow → water → harvest.'], 'Mixes up farm steps'),
      match(1, 'What grows or lives where?', [['orchard', 'apple trees'], ['barn', 'hay and animals'], ['beehive', 'bees'], ['paddy field', 'rice']], ['Which one buzzes?', 'Rice loves water.'], ['orchard: fruit trees. barn: hay and animals.', 'beehive: bees. paddy field: rice.']),
      pick(1, 'Riddle: You **bury** me when I’m alive and **dig me up** when I’m ready. What am I?', ['a potato', 'a cow', 'a tractor', 'an apple'], ['Please don’t bury a cow.', 'A tractor doesn’t grow underground.', 'Apples hang on trees.'], ['I grow under the ground.', 'You might eat me as chips.'], ['You plant a **potato** and dig up many more.']),
      sort(1, 'Crop or livestock?', ['Crop', 'Livestock'], [['wheat', 'cotton', 'sugar cane'], ['goats', 'hens', 'buffalo']], ['Which ones can walk away?', '*Livestock* has the word **live** in it.'], ['wheat, cotton and sugar cane are plants.', 'goats, hens and buffalo are animals.'], 'Mixes up farm words'),
      pick(2, '**Sow** the seeds, or **sew** the seeds?', ['Sow, because sew uses a needle', 'Sew, because sow is a pig', 'Both are right', 'Neither is right'], ['A *sow* is a mother pig too, but there is also a verb *sow*.', 'Only one is about seeds.', 'One of them is right.'], ['They sound the same!', 'S**e**w is for thr**e**ad.'], ['**Sow** = plant seeds. **Sew** = use needle and thread. **So** is something else again!'], 'Picks the wrong twin'),
      build(2, '*Agri* means field. *Culture* means growing. Build the word for **farming**.', ['agri', 'culture'], ['aqua', 'horti'], ['field + growing', 'agri + ?'], ['agri + culture = **agriculture**.', '*Aquaculture* is farming fish. *Horticulture* is growing gardens.'], '', 'Misreads a root'),
      spot(2, 'Tap the word that makes **no sense** here.', 'After months of *drought* , the fields were flooded and the river burst its banks.', 'That fits a flood. Which word means the opposite of rain?', ['Too much water, or too little?', 'What causes a flood?'], ['A **drought** is a long time **without** rain.', 'For a flood you need months of **rain**.'], 'Misses clues in the sentence'),
      match(2, 'Farm words became idioms! Join them.', [['reap what you sow', 'get the result you deserve'], ['make hay while the sun shines', 'use a chance while you have it'], ['the black sheep', 'the odd one out in a family'], ['separate the wheat from the chaff', 'pick the good from the bad']], ['If you sow kindness, what will you reap?', 'Hay needs dry weather. Hurry!'], ['reap what you sow = you get what you deserve.', 'make hay = act now. black sheep = odd one out. wheat from chaff = good from bad.'], 'Takes idioms literally'),
      pick(3, 'If farmers cut down every tree on a hill, what is most likely?', ['erosion', 'irrigation', 'germination', 'a better yield'], ['Irrigation is bringing water on purpose.', 'That is seeds starting to sprout.', 'The soil would wash away, so crops would do worse.'], ['What were the roots holding?', 'Rain + bare soil = ?'], ['Roots hold the soil. No roots means rain washes it away.', 'That wearing away is **erosion**.'], 'Misses clues in the sentence'),
      multi(3, 'Which of these are **sustainable** farming?', ['Changing the crop each year to rest the soil', 'Turning waste into compost', 'Collecting rainwater'], ['Using up all the water in a well', 'Cutting down a forest every year', 'Growing one crop until the soil is dead'], 'Ask: could they still do this in a hundred years?', ['*Sustain* means to keep going.', 'Which ones look after the land?'], ['Crop rotation, compost and rainwater keep the land healthy.', 'The others use things up.'], 'Mixes up farm words'),
      pick(3, '“She **cultivated** a friendship with her neighbour.” What did she do?', ['Worked on it patiently over time', 'Dug up his garden', 'Ended it quickly', 'Planted a tree for him'], ['No spade was used!', 'Farmers don’t rush.', 'It is a metaphor, not a real tree.'], ['How does a farmer treat a crop?', 'Care, time, attention…'], ['To cultivate is to help something grow with care.', 'It works for crops, skills, habits and friendships.'], 'Takes it literally'),
      match(3, 'Join each word to its clue.', [['arable', 'land you can plough and plant'], ['yield', 'how much the field produced'], ['germinate', 'the first tiny shoot appears'], ['fallow', 'a field left to rest']], ['*Germ* can mean a tiny beginning of life.', 'Fields get tired too.'], ['arable = good for crops. yield = amount produced.', 'germinate = sprout. fallow = resting.'], 'Mixes up farm words')
    ]
  });
})(typeof INK !== 'undefined' ? INK : this.INK);
