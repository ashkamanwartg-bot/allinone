// Readings and speaking activities are original. Each level has three speaking turns.
const tracks = {
  2: {
    name:"Story Island", intro:"Tell wild stories with Pip the fox!", focus:"Storytelling", time:"10–15 min",
    guide:"Be Pip’s audience. Let the speaker point to a picture, make a sound or use a silly voice. Wait five seconds before helping. Ask “What happened next?” and repeat one word you loved.",
    books:[
      ["A Kids Book About Public Speaking","TEDx Portland · Ages 5–9","https://www.penguinrandomhouse.com/books/746390/a-kids-book-about-public-speaking-by-tedx-portland/","Read together. Use the book’s focus on confidence to try sharing one small idea with one friendly listener before telling a whole story."],
      ["The Word Collector","Peter H. Reynolds · Grades 1–2","https://shop.scholastic.com/teachers-ecommerce/teacher/books/the-word-collector-9780545865029.html","Pick a word that feels fun to say. Collect it by using it twice, first in a clue and then in a new story."],
    ],
    later:["The Echo Cave","Make two voices","The Lost Parrot","Give clear directions","Storm Sounds","Play with volume","The Tiny Giant","Compare two things","The Banana Debate","Give a reason","Pip’s News Show","Report an event","A Pirate Interview","Ask follow-up questions","The Campfire","Build suspense","Mystery Guest","Answer surprise questions","Island Story Fest","Tell a one-minute story"],
    levels:[
      {
        title:"The Mystery Egg", skill:"Describe it with vivid words.", picture:"A turquoise egg with gold spots starts to crack in a nest.",
        reading:"Pip found a blue egg with gold spots. It began to *wobble* from side to side. Tap, tap, CRACK! A tiny nose poked out. Pip held his breath.",
        tip:"Try a tiny pause before “CRACK!” Can you make someone lean in?",
        question:"What did the egg do when it began to wobble?",
        answers:["It lit up.","It rocked from side to side.","It grew bigger."], correct:1,
        clues:["The gold spots might shine. Look for how the egg moved.","","The egg stayed the same size. Which answer shows movement?"],
        why:"Wobble means to rock a little from side to side. Say it while you wiggle!",
        word:"wobble",choose:"Who is inside the egg?", options:["A sleepy dragon","A tiny turtle","A fluffy bird"],
        twists:["It sneezes bubbles!","It has wings!","It speaks like Pip!"],
        rounds:[
          ["Give two clues",15,"Hide the egg picture from your listener. Describe its colors and how it moves. Can they guess what it is?","I see something … It starts to wobble …","I gave two clues without saying “egg”.","Let your listener guess before you tell them."],
          ["Meet your new friend",20,"Out pops {pick}. {twist} Use a funny voice. What does it say to Pip? What does Pip say back?","“Hello, Pip! I can …” Pip says …","I used two different voices.","Give Pip a low voice and the baby a squeaky one."],
          ["Tell the whole story",30,"Tell someone about the egg, the crack and {pick}. {twist} Make up an ending. Use the word wobble.","First, Pip saw … Then … At last …","I used wobble and made up an ending.","Pause just before the egg cracks. Let the last word ring out."]
        ],
        badge:"Clue Conjurer", reflect:"Which clue helped your listener picture the egg?",
      },
      {
        title:"The Flying Map", skill:"Tell a story in order.", picture:"A treasure map flies over a bright blue sea.",
        reading:"A gust of wind took Pip’s map! It began to *soar* above the trees. Pip ran to the beach. A red X on the map started to glow. Where would it land?",
        tip:"Say “First, next, last” on three fingers. Each finger holds a piece of your story.",
        question:"If the map starts to soar, where does it go?",
        answers:["High in the sky.","Deep in the sand.","Under the sea."], correct:0,
        clues:["","Look for what happened above the trees.","The map is still in the wind. Try a place in the air."],
        why:"Soar means to fly high. Stretch your arms and say “soar” in a long, smooth voice.",
        word:"soar",choose:"Where does the map land?", options:["A tall tree","A little boat","A sandcastle"],
        twists:["A parrot has the map in its beak!","A crab is using the map as a sail!","A wave is about to cover the map!"],
        rounds:[
          ["Start the chase",15,"Make a wind sound. Tell Pip how the map flew away and where you saw it land. Use the word soar.","First, the wind … I saw the map soar all the way to …","I told the start and used soar.","Make your voice rise as the map goes up."],
          ["Solve the surprise",25,"Pip reaches {pick}. {twist} Tell Pip two things to do to get the map back.","Next, you can … After that, try …","I gave Pip two steps in order.","Try saying the steps slowly enough for Pip to follow."],
          ["Find the treasure",35,"Tell the whole chase, from the wind to {pick}. {twist} How does Pip get the map? What is under the X?","First … Next … At last, under the X …","I told a beginning, a middle and an end.","Whisper just before you name the treasure. Then say it with a big voice."]
        ],
        badge:"Story Captain", reflect:"What was the best surprise in your story?"
      }
    ]
  },
  8: {
    name:"Pitch City", intro:"Pitch an idea. Win over the room.", focus:"Persuasive speaking", time:"15–20 min",
    guide:"Play a skeptical but fair school council member. Ask for a specific example, give the speaker time to answer, then repeat the part that persuaded you. Ask for one sharper second take.",
    books:[
      ["Public Speaking: 7 Steps to Writing and Delivering a Great Speech","Katherine Pebley O’Neal · Grades 4–8","https://www.routledge.com/Public-Speaking-7-Steps-to-Writing-and-Delivering-a-Great-Speech-Grades-4-8/PebleyONeal/p/book/9781003237396","Start with the sections on organization, openings and endings. Give the same pitch twice, changing only the opening. Ask which one made the audience want to listen."],
      ["Vocabulary Workshop Achieve, Level C","Sadlier · Grade 8","https://www.sadlier.com/school/vocabulary/vocabulary-workshop-achieve","Practice a few words in context. Ask the speaker to explain a word in plain language, then use it in an argument where it makes the meaning more precise."]
    ],
    later:["Cold Open","Try three hooks","In Plain English","Explain a complex idea","The Fact Check","Evaluate evidence","Power of Pause","Control pace","Switch Sides","Defend the other view","Story as Evidence","Use an anecdote","One Slide","Speak from a visual","Press Room","Handle live questions","No Notes","Speak off the cuff","The Main Stage","Deliver a two-minute talk"],
    levels:[
      {
        title:"The Rooftop Pitch",skill:"Hook your audience.",picture:"A bright megaphone against a sunset skyline.",
        reading:"A whole rooftop sits empty while the lunchroom runs out of seats. Imagine a bench, a book and ten quiet minutes outside. Let’s try a reading deck for one week. It’s *feasible* because we can borrow folding chairs and use the existing covered area. Will the council approve a trial?",
        tip:"The opening paints a scene. The speaker then proposes a change, gives a practical reason and asks for a decision.",
        question:"Which sentence shows that a plan is feasible?",
        answers:["Everyone will love it.","It’s unlike anything else.","We can run it with supplies we have."],correct:2,
        clues:["Popularity is different from being able to carry out a plan.","A new idea may still be impossible. Look for a resource.",""],
        why:"Feasible means possible with the time and resources available. Say why a plan could work.",
        word:"feasible", choose:"What would you put on the rooftop?",options:["A garden","An open mic stage","A reading deck"],
        twists:["Borrow pots from the garden club.","Use the music room’s portable speaker.","Borrow folding chairs from the hall."],
        rounds:[
          ["Earn their attention",20,"You want {pick}. Open with a question or a vivid scene. Make the school council care about one problem it could solve.","Picture this at lunch tomorrow … What if we could …","My opening made the problem easy to picture.","Try a second opening with a question. Which feels stronger?"],
          ["Make it workable",30,"Explain who benefits from {pick}. For this fictional school, here’s a resource you can use. {twist} Explain why that makes a trial feasible.","The biggest benefit is … For example … A trial is feasible because …","I used feasible and named a concrete resource.","Replace “great” or “helpful” with a specific change a student would notice."],
          ["Make your pitch",45,"Pitch {pick} to the council. Hook them, state your plan, show one benefit and explain why it’s feasible. End by asking for a specific decision.","Imagine … I propose … We already have … Will you approve …?","I gave a reason and ended with a clear request.","Pause after the hook. Keep your final request to one sentence."]
        ],
        badge:"Pitch Maker", reflect:"Say the one line you want the council to remember."
      },
      {
        title:"The Hot Seat",skill:"Respond to a challenge.",picture:"Two neon speech bubbles in a lively debate.",
        reading:"“A reading deck sounds great, but won’t the same students get every seat?” A fair question. Here’s the *trade-off*. Reserving seats gives everyone a turn, but it leaves less room for spontaneous visits. What if we reserve half the seats and keep half open? We can check the waiting list after a week.",
        tip:"Repeat the concern fairly. Name what your plan gains and gives up. Offer a change the audience can test.",
        question:"Which reply acknowledges a trade-off?",
        answers:["Trust me, this is the best option.","Smaller groups feel calmer, but fewer people fit.","Let’s ask the principal."],correct:1,
        clues:["Confidence alone leaves out the cost. Look for both a gain and a loss.","","Consulting someone is a next step. Where is the downside?"],
        why:"A trade-off is something you give up to gain something else. State both sides out loud.",
        word:"trade-off",choose:"Which proposal will you defend?",options:["A garden","An open mic stage","A reading deck"],
        twists:["Who will water it when the volunteers are away?","What happens when the music disrupts nearby classes?","How will you stop one group taking all the seats?"],
        rounds:[
          ["Face the council",25,"You’ve proposed {pick}. A council member asks, “{twist}” Restate their concern in your own words. Explain why it matters to them.","If I understand you, the risk is … That matters because …","I described the concern without dismissing it.","Give the strongest version of their point, even if you disagree."],
          ["Offer a compromise",35,"“{twist}” Change one part of your proposal. Use trade-off to explain both the benefit and the cost of your change.","One change we can make is … The trade-off is …","I named both what we gain and what we lose.","Imagine a student who dislikes the change. What would they lose?"],
          ["Win a trial",60,"Defend {pick}. Address “{twist}” and a new question, “How will we know it worked?” Include a trade-off, one thing to measure and your final request.","You’re right to ask … We can adjust … After one week we’ll check …","I answered both questions and named a way to test success.","Offer an observable measure like a count or a survey. Keep hypothetical numbers clear."]
        ],
        badge:"Quick Thinker", reflect:"Which objection made your original proposal better?"
      }
    ]
  }
};
const prompts = {
child:`I’m an adult leading an oral storytelling game for a Grade 2 child. Speak only to me. I’ll read your questions aloud, listen to the child away from ChatGPT, then relay a short anonymous summary. Never ask for a name, school, location, photo or recording.

Give me one playful question at a time and wait. Keep each reply under 30 words. Begin with Pip the fox finding a blue egg with gold spots. Ask for two clues about it. Next, ask what hatches and what it says. Then send a treasure map flying and ask how Pip gets it back. Ask the child, through me, to use “wobble” and “soar” in different turns. If stuck, offer two choices. Let the child invent the answers.

Finally ask for a 30-second retelling with first, next and last. From what I report, name one specific strength and suggest one line to try again. Do not judge the voice. Start with the first question only.`,
teen:`Be a school council member and speaking coach for a Grade 8 rooftop pitch. Use a fictional school. Never ask for identifying details. Ask just one short question per turn, then wait. Keep your own turns under 30 words. Don’t write my speech. I want to do most of the talking.

Ask what I’d put on the empty rooftop and who benefits. Next, let me try two opening lines. Ask me for a 45-second pitch with a hook, a reason, one example, the word “feasible” and a clear request. Let me finish. Challenge one assumption in my pitch. After I reply, ask about a trade-off. Then ask how we could measure success after one week.

Quote a short phrase I actually used, say why it worked, and give one specific improvement. Only judge what you can observe. Ask me for a stronger 60-second version. Compare the two attempts briefly. Start with your first question only.`
};
prompts.relay = "I’m an adult conducting this interaction for a Grade 8 speaking exercise. Address me only. I’ll read each question to the student, listen offline and relay an anonymous answer. Whenever the instructions below say ‘me’ or ‘my’, coach the speaker through me. Give feedback only on the content I relay.\n\n" + prompts.teen;
