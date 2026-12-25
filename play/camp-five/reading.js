"use strict";
{
const C=choose,D=demo,P=passage,W=draft,L=lesson;
const T=(id,name,summary)=>trail(id,name,summary,"reading");
T("words","Word Detective","Use word parts, nearby clues and references to unlock unfamiliar words.");
L("Roots and word parts","L.RF.5.3, L.VL.5.2","Look for a prefix at the start, a root in the middle and a suffix at the end. Read in chunks, then blend them and check the meaning.",D("re • us • a • ble","Re- means again. Something reusable can be used again."),
C("Which part of “preview” means before?","pre-|view|-ew","A preview lets you see something before the main event."),
C("The Greek root tele means far. What does a telescope help you do?","See distant objects|Hear quiet sounds|Carry heavy things","Scope relates to looking. A telescope helps you look far away."),
C("Transport, portable, import. What does the Latin root port mean here?","Carry|Write|Measure","Portable things can be carried. Transport means to carry across."),
C("What does “unpredictable” mean?","Hard to know in advance|Easy to see|Repeated daily","Predict means say ahead of time. Un- reverses the idea of being able to predict."));
L("Clues and definitions","L.VL.5.2, L.KL.5.1","Look for examples, contrasts or causes nearby. Test a meaning in the sentence. Check the correct dictionary entry and pronunciation when unsure.",D("The bank was muddy.","A riverbank can be muddy. A savings bank is less likely here."),
C("What does scarce mean?","Hard to find|Very noisy|Easy to gather","The empty baskets show the campers could not find many berries.",P("Berry hunt","Unlike last summer, berries were scarce. After two hours, we still had nearly empty baskets.")),
C("Which meaning of current fits?","Flow of water|Happening now|An electric flow","The movement of the canoe points to flowing water.",P("At the bend","We stopped paddling, yet the current carried our canoe past the dock.")),
C("Which syllable gets the strongest stress in this entry?","serve|ob|tion","The glossary prints the stressed syllable in capitals.",P("Pocket glossary","observe  •  ob-SERVE  •  verb\nTo watch closely and notice details.")),
C("Which word precisely describes a careful record of daily weather?","Log|Thing|Guess","A log records observations over time."));
L("Words in relationships","L.VI.5.3","Synonyms have related meanings. Antonyms have opposite meanings. Homographs share a spelling but can mean different things. Pay attention to strength, too.",D("cool → cold → freezing","The words grow stronger from left to right."),
order("Arrange from quietest to loudest.",["whisper","speak","shout"],"A whisper is softer than everyday speech. A shout carries farther."),
C("Choose the opposite of cautious.","Reckless|Careful|Alert","A reckless camper ignores risks. A cautious one considers them."),
C("Which sentence uses bow to mean the front of a boat?","A gull landed on the bow.|Tie the rope in a bow.|Take a bow on stage.","The gull and the boat fit the nautical meaning."),
C("Which is closest to enormous?","Immense|Tiny|Ordinary","Both immense and enormous mean very large."));
L("Figurative language","L.VI.5.3","A simile compares using like or as. A metaphor calls one thing another. An idiom is a familiar phrase with a special meaning. A proverb offers advice.",D("The lake was a mirror.","A metaphor tells us the water reflected the sky perfectly."),
C("“The tent flapped like a startled bird.” Which technique is this?","Simile|Metaphor|Proverb","Like makes the comparison explicit."),
C("What does “break the ice” mean at a welcome dinner?","Help everyone start talking|Serve frozen food|Make a hole in the lake","The idiom describes making people comfortable enough to talk."),
C("Which action follows “Don’t put all your eggs in one basket”?","Save a copy of the map in a second bag.|Carry the heaviest bag.|Take only one path.","The proverb suggests avoiding the risk of losing everything at once."),
C("“The trail was a ribbon of gold.” What does the metaphor suggest?","A thin, winding, golden path|A ribbon tied to a tree|A solid wall of rock","Picture the color and shape of a ribbon."));

T("fiction","Story Skills","Find clues about characters, prove an inference and discover a theme.");
const kite=P("The last square of red",`Nia had saved the last square of red paper for a tail that would make her kite impossible to miss. Across the table, Mateo held a torn kite up to the light. Through a hole the size of an apple, Nia could see his disappointed face.
“Want to trade?” she asked. She slid him the square. “Your blue string for my red paper.”
Later, the patched kite rose first. Nia’s plain one followed, its blue string singing in the wind. From the hill, the red patch looked exactly like a heart.`);
L("Infer and quote","RL.CR.5.1","An inference is a conclusion based on clues. Support it with the author’s exact words inside quotation marks. Check that every word matches.",D("“His hands shook.”","This detail might suggest nervousness."),
C("Why might Nia suggest a trade?","She wants Mateo to fly his kite too.|She hates the color red.|She wants to enter a race.","Nia notices the hole and his disappointment before offering the paper.",kite),
C("Which exact quotation shows that giving up the red paper costs Nia something?","“Nia had saved the last square of red paper”|“her paper was worthless”|“Mateo wanted red paper”","She had a special plan for her last square. The other lines do not appear in the story.",kite),
W("Explain how Mateo probably feels at the end. Include a short exact quote.",["I named a feeling.","I used quotation marks around the author’s words.","I connected the clue to my idea."],"One possibility is that Mateo feels relieved because “the patched kite rose first.” The hole no longer stops him.",kite),
C("Which detail best suggests kindness at the end?","The patch resembles a heart.|The string is blue.|The table is across the room.","The heart reminds us of Nia’s generosity.",kite));
L("Characters and events","RL.IT.5.3","Compare what each character wants, does and learns. Connect an action to what changes next.",D("Action → consequence","Mina shares a lantern. Both hikers can see."),
C("How do Nia and Mateo differ at first?","Nia is planning a decoration. Mateo needs a repair.|Both need paper to repair holes.|Mateo has a perfect kite. Nia has no kite.","The paper would decorate one kite and rescue the other.",kite),
order("Put the events in story order.",["Nia plans a tail.","Mateo shows a torn kite.","They trade supplies.","Both kites fly."],"The tear leads to the trade, which makes the flight possible.",kite),
C("How does the setting on the hill help the ending?","Nia can see the heart shape from a distance.|Nia can trade a new table.|Mateo can buy more paper.","The distant view changes how the patch looks.",kite),
C("What do the two characters have in common?","Both contribute something to the trade.|Both planned red tails.|Both have torn kites.","One gives the paper and the other gives the string.",kite));
L("Theme and summary","RL.CI.5.2","A theme is an idea the reader can carry into another situation. A summary briefly retells the main problem, important action and result without adding opinions.",D("Topic • Friendship","Possible theme • True friends make room for each other."),
C("Which theme fits the whole story?","Sharing can bring joy to both people.|Winning matters most.|Red always looks best.","Both kites fly because Nia and Mateo share.",kite),
C("Which is the strongest summary?","Nia trades paper for string so Mateo can mend his kite, and both kites fly.|Red paper is the prettiest kind.|A girl saves paper and sits near a table.","The best summary includes the problem, the trade and the outcome.",kite),
W("Retell the story in two sentences. Add one sentence explaining what the red heart suggests.",["I included the problem and solution.","I kept my retelling separate from my interpretation."],"Nia trades her special red paper for blue string. Mateo uses it to patch his kite and both kites fly. The heart suggests a small kindness can matter.",kite),
C("Which detail could you leave out of a short summary?","The hole is the size of an apple.|Mateo’s kite is damaged.|The trade makes a repair possible.","The exact size is less important than the problem and solution.",kite));
const tower=P("On watch",`I pressed my nose to the glass. Below our tower, the whole forest seemed to hold its breath. Dad said the storm would pass in minutes, but even the minute hand looked afraid to move.
At last, a beam of light crossed the floor. I unclenched my fists. “Told you,” Dad whispered. His hand trembled as he poured the tea.`);
L("Who tells the story?","RL.PP.5.5, RL.CR.5.1","First-person narrators use I or we. You hear their thoughts directly. Use speech and actions to infer what another character might think.",D("“I nearly jumped.”","This tells you the speaker’s reaction."),
C("Whose view do we share?","The child’s|Dad’s|A distant observer’s","The narrator says I and calls the other character Dad.",tower),
C("Why does the minute hand seem afraid?","The child is anxious and time seems slow.|Dad broke the clock.|The tower has stopped moving.","The description gives the clock the child’s feelings.",tower),
C("Which clue complicates Dad’s calm words?","His hand trembles.|He looks at a watch.|Light reaches the floor.","A trembling hand suggests he may have felt afraid too.",tower),
C("What might a version told by Dad reveal directly?","His private thoughts during the storm|What every bird was thinking|The exact weather next week","A different narrator can reveal a different inner experience.",tower));

T("facts","Nonfiction","Track a central idea, compare accounts and check evidence in reports.");
const garden=P("The puddle problem",`After each storm, a wide puddle blocked the camp gate. Water raced off the hard path and collected at its lowest point. The campers tried sweeping the water away, but the next rain brought it back.
Then they dug a shallow garden beside the path. A small channel guided water into the garden, where loose soil let it soak in. During the next three storms, the gate stayed clear. The campers decided to keep watching through the rainy season.`);
L("Central idea and details","RI.CI.5.2, RI.CR.5.1","Ask what most details help explain. State the central idea, then choose the strongest details. Keep a summary factual.",D("Main idea + support","A new path saved time. Walks fell from ten minutes to six."),
C("Which is the central idea?","A garden helped solve a drainage problem.|Campers enjoy sweeping.|Every storm is dangerous.","The passage follows the puddle problem through a new solution.",garden),
C("Which exact words show that the first plan did not last?","“the next rain brought it back”|“a shallow garden”|“the gate stayed clear”","The puddle returned after sweeping.",garden),
W("Summarize the report in two sentences using one specific result.",["I named the problem and the change.","I included the observation from three storms.","I left out my opinions."],"A puddle kept blocking the gate until campers redirected the water into a garden. The gate stayed clear during the next three storms.",garden),
C("What would be the best title for a section about how the channel works?","Where the Water Goes|Camp Dinner|The First Day of School","The channel changes the path of water.",garden));
const timeline=P("Maintenance log","Monday — The team marked the low spot.\nTuesday — The team dug a channel.\nFriday — The team inspected the gate after rain.");
L("Structure and cause","RI.IT.5.3, RI.TS.5.4","A timeline uses chronological order. A problem and solution text starts with a difficulty and explains a fix. Cause and effect explains why something happens.",D("Cause → effect","A downpour fills the hollow, so a puddle forms."),
C("Why did water collect at the gate?","The gate was at the low point.|The soil in the garden was loose.|The campers planted flowers.","Water ran off the path and gathered at its lowest point.",garden),
order("Rebuild the chain of events after the garden is ready.",["Rain hits the path.","Water flows into the channel.","Soil absorbs the water.","The gate stays clear."],"Trace the route the water takes.",garden),
C("How is the log organized differently from the report?","The log follows dates. The report emphasizes a problem and solution.|Both rank opinions.|The log compares two gardens.","Dates signal time order, while the report centers on the recurring puddle and the fix.",timeline),
C("Which clue signals a cause and effect?","Water gathered because the ground dipped.|First, we marked the ground.|Both paths are narrow.","Because links a result to its reason."));
const debate=P("Two views of a new dock",`Kayaker’s note — “A longer dock is a relief. At low water I used to drag my boat across mud. Now I can lower it directly into the lake.”
Sketch club diary — “Our favorite view has changed. The new dock crosses the patch of water where we used to sketch reflections. We moved our easels farther up the bank.”`);
L("Compare two accounts","RI.PP.5.5, RI.CT.5.8","Ask who created each account and why. Find what both sources agree on, then notice the facts each person emphasizes.",D("Same event, two lenses","A storm fills a gardener’s tank but delays a cyclist."),
C("What do both accounts describe?","A dock that changed how people use the lake|A decision to end the sketch club|A boat race","Both writers explain how the dock affected their routines.",debate),
C("Why does the kayaker welcome the change?","Launching is easier at low water.|The new dock looks pretty.|The water is always deeper.","The writer can lower the boat directly into the lake.",debate),
C("Which contrast might shape a reader’s opinion?","One writer values easier access. The other misses a view.|Both dislike docks.|Only one has seen the lake.","The accounts highlight different benefits and costs.",debate),
C("Which quotation describes an adjustment by the artists?","“We moved our easels farther up the bank.”|“A longer dock is a relief.”|“I used to drag my boat across mud.”","Moving the easels changes where they draw.",debate));
const walk=P("A case for signs","The trail crew wants more signs. It says hikers missed fewer turns after signs went up on Pine Trail. A second trail, Fern, kept its old signs. Each trail had 20 hikers in each trial. The bars count wrong turns.")+paired(["Pine","Fern"],[9,5],[3,5],"Before|After");
L("Claims, graphs and proof","RI.AA.5.7, RI.MF.5.6","A claim tells what the author wants you to believe. Find the reason, then check the evidence. Use the graph key to compare the right groups.",D("Claim → reason → evidence","A graph can show the size of a change."),
C("What does the crew want?","More trail signs|A larger parking area|Fewer hikers","The first sentence states the proposal.",walk),
C("Which evidence best supports the crew?","Pine’s wrong turns fell from 9 to 3.|Fern had 5 wrong turns both times.|The names of both trails are short.","The decline happened on the trail with new signs.",walk),
C("What can the graph add to the report?","The exact size of the drop on Pine|Every hiker’s opinion|A guarantee about all future hikes","The bars show six fewer wrong turns.",walk),
C("What is a fair limit on this evidence?","Only one trail tried the new signs.|No hikers were counted.|Both trails changed signs.","More trials on different trails would strengthen the claim.",walk));

T("poems","Poetry & Drama","Read aloud with expression. Connect scenes, stanzas and pictures.");
const verse=P("Morning rehearsal","At six the dock is made of glass,\nA silver stage where shadows pass.\n\nAt seven, paddles split the sky,\nAnd broken clouds go racing by.");
L("Stanzas and images","RL.TS.5.4, RL.MF.5.6","A stanza is a group of lines. Look for a shift in time, sound or feeling between groups. Picture what each image adds.",D("Before → after","Two stanzas can show the same place changing."),
C("What changes between the stanzas?","Stillness gives way to motion.|Morning turns to night.|The dock is replaced.","The first image is smooth. Later the paddles split the reflection.",verse),
C("What do the “broken clouds” suggest?","Ripples disturb reflections.|Clouds break into solid pieces.|A storm destroys a stage.","The paddles disturb the reflected sky.",verse),
C("Which stanza does this drawing help a reader imagine, and why?","The second, because ripples scatter the reflection.|The first, because nothing moves.|Neither, because it shows a forest.","Small curved lines show water in motion after the paddle enters.",verse+`<svg role="img" aria-label="A paddle making ripples" viewBox="0 0 320 90"><rect width="320" height="90" rx="14" fill="#aceced"/><path stroke="#357489" stroke-width="4" fill="none" d="M20 40q30 10 50 0m25 16q60 14 120 0M75 70q80 16 160 0m10-29h47"/><path d="M179 0h12l-13 24 6 10-12 20h-35l16-28 12-4z" fill="#ee9142" stroke="#634029" stroke-width="3"/></svg>`),
C("Which words most clearly establish the structure?","“At six” and “At seven”|“glass” and “stage”|“dock” and “sky”","The times mark a change between stanzas.",verse));
const play=P("The lost line","Scene 1. [Behind the curtain. Jo grips the script.]\nJo: What if I forget my line?\nRen: Then look at me. I know the next word.\nScene 2. [On stage. Jo pauses. Ren silently mouths “home.”]\nJo: Home is where we start again! [They grin.]");
L("Read a scene aloud","RL.TS.5.4, L.RF.5.4","Read the stage directions silently. Pause at punctuation, change your voice for each character and reread if a line stops making sense.",D("“Can we?” • “We can!”","Let the question sound unsure and the answer sound confident."),
C("How should Jo’s opening question sound?","Nervous|Triumphant|Bored","Jo grips the script and worries about forgetting.",play),
C("What does Scene 1 set up for Scene 2?","A plan to help Jo remember|An argument about a curtain|A trip home","Ren keeps the promise by silently offering a word.",play),
W("Read the scene twice with a partner. Write which line sounded clearer the second time and why.",["I paused at punctuation and changed expression.","My partner listened and gave me a suggestion."],"For example, I paused before “Home” and spoke louder after Ren helped.",play),
C("If you read “line” as “lion,” what should you do?","Reread and check what fits a script.|Keep the odd word.|Skip the scene.","A script contains lines. Context helps you correct a reading slip.",play));
const tales=P("The bridge","A • I counted each board aloud. At the last one I let go of the rail. Below me, the creek went on talking to itself.\nB • Sami hopped onto the little bridge, stopped, and offered a hand to the smaller child. Together they crossed, one creaking board at a time.");
L("Compare two stories","RL.CT.5.8, L.KL.5.1","Compare how authors explore the same topic. Notice voice, word choice and what the characters do.",D("One topic • two approaches","A writer can describe a feeling directly or show it through actions."),
C("What connects these two stories?","A crossing taken one board at a time|A boat ride|A race against the clock","Both focus attention on the small steps of a crossing.",tales),
C("Which detail gives A a personal voice?","“I counted each board aloud.”|“Sami hopped”|“Together they crossed”","I tells us we are hearing the person who crossed.",tales),
C("How does B develop courage differently?","It shows support between two people.|It explains how to build a bridge.|It uses a talking animal.","Sami’s offered hand lets the pair face the crossing together.",tales),
C("Which line gives nature a human action?","“the creek went on talking to itself”|“I let go of the rail”|“Sami hopped”","A creek can make sounds. Talking like a person is personification.",tales));
}
