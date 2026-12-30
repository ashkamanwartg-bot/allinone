'use strict';
// Each lesson pairs a Creator Hub reading with a video, a build and a check.
const videos = {};
function video(key,id,title,look,art=0,author="BrawlDev"){
 videos[key]={key,id,title,look,art,author};
}
video('intro','vIiVbFiDbBE','Start creating on Roblox','Spot one thing you would love to make in Studio.',0,'Roblox Creator Hub');
video('studio','9MUgLaF22Yo','Roblox Studio basics','Find the 3D view and the panel that lists its objects. Your toolbar may look different.');
video('world','SgPU84AqpkY','Building a 3D world','Look for the big shapes the artist places before adding details.',1,'Roblox Creator Hub');
video('physics','9mXvhYSv7fc','How physics works','Find an example of gravity or a collision. Predict what moves.',1,'Roblox Creator Hub');
video('terrain','EqlCHnXN7o8','Terrain for beginners','Watch how a brush changes the shape of a hill.',1,'Rustysillyband');
video('print','ei2Pc4xV1cQ','Printing to Output','Look for the punctuation around the message.',2);
video('vars','Irtrmwc_L30','Variables','What changes when a variable gets a new value?',2);
video('if','sTyqW1vSPSk','If statements','Listen for the test that decides which lines run.',2);
video('loop','sipD9pFL2lU','Loops','Find the first and last values of a counting loop.',2);
video('func','f7aFVY5lCW4','Functions','Find where a function is defined and where it is called.',2);
video('table','PIyj-A9SZd4','Tables','Watch how one item is picked from a list.',2);
video('event','Wp3WhFo-km4','Events','Which action starts the code?',2);
video('coins','zi0hIuPDyWc','Plan a platform game','Find a challenge, a reward and a goal in the game.',1,'Roblox Creator Hub');
video('score','SYkVMUa4uUs','Build a leaderboard','Look at the exact spelling of the folder name.',3,'PrizeCP Roblox');
video('gui','boFURxnptyY','Your first game interface','What stays on the screen while the player moves?',0);
video('button','QYskgw5n40s','Text buttons','Watch how a button tells a script it was pressed.',0);
video('client','dRgvhjr2Dx0','LocalScripts and the server','What does each player see on their own device?',2);
video('remote','rxBldFKWaTc','Remote events','Trace the message from one side of the game to the other.',2);
video('data','TIZ3qsCX5S0','Saving player data','Watch for how the script handles failure. Leave cloud access off.',2);
video('particles','cMeWES41j4s','Particle effects','Watch what happens to the effect when its rate changes.',3,'Stillwater');
video('tween','okbX_NtmEqc','TweenService','Identify the starting property and the target value.',2);
video('avatar','EUDSIUmLjxA','Avatar items','Look for different ways a character can show personality.',0,'Roblox Creator Hub');
video('animation','y7_9d-BcgWY','Animate a character','Notice how the poses on the timeline create movement.',3,'Rustysillyband');
video('obby','VGtyqwYWAI4','Build an obstacle course','Look at the gaps between platforms. Which jump looks hardest?',1,'Driple Studios');
video('checkpoint','f8YICWhyc5o','Obby checkpoints','Watch where the avatar returns after a missed jump.',1,'Driple Studios');
video('light','Xkj6zKI4VFI','Lighting for beginners','Compare shadows before and after a lighting change.',3,'ToastDevRBLX');
const units=[], lessons=[];
function unit(title,badge,about){units.push({title,badge,about,id:units.length,items:[]})}
function lesson(title,minutes,doc,path,vid,goal,idea,steps,question,choices,why,code='',lab=-1){
 const group=units.at(-1), id=lessons.length;
 const item={id,unit:group.id,num:group.items.length+1,title,minutes,doc,path,vid,goal,idea,steps,question,choices,why,code,lab};
 group.items.push(item);lessons.push(item);
}
const core='tutorials/curriculums/core/', engine='reference/engine/classes/';
unit('Studio basics','Explorer','Set up your workshop and find your way around.');
lesson('Meet Roblox Studio',10,'Roblox Studio setup','studio/setup','intro',
'Set up Roblox Studio and open your first world.',
'Roblox is where people play. Studio is the workshop where you build. A place holds a 3D world, its objects and the code that makes things happen.',
['Open Roblox Studio on a Windows PC or Mac. If it is missing, ask a grown-up to use Download Studio in the official setup guide and run the installer.','Sign in inside Roblox Studio. Ask an adult to help with account settings. Keep your password private, even here.','Open a new Baseplate from the templates. Find the flat floor and the pad where your character will start. You have a world to build on!'],
'Which tool do you open to build a Roblox world?',['Roblox Studio','The player list','A web search'],'Studio lets you place objects, write code and test your game.');
lesson('Move the camera',8,'Studio interface','studio/overview','studio',
'Fly around your baseplate and find your way back.',
'The camera is your eye in the world. Moving it changes your view. It leaves your blocks in place.',
['Click inside the 3D view. Hold the right mouse button and drag slowly to look around.','Use W and S to travel forward and backward. Try A and D to go sideways, E to rise and Q to drop.','Select the spawn pad and press F. Zoom with the wheel until you can see all four corners.'],
'You selected a tiny block far away. Which key focuses on it?',['F','W','E'],'F brings the selected part into view. W and E move the camera.');
lesson('Explorer and Properties',10,'Explorer window','studio/explorer','studio',
'Find an object and give it a new colour.',
'Explorer is a list of things in your game. Properties shows details you can change on the selected thing. An item tucked inside another item is called its child.',
['On the Window menu, show Explorer and Properties. Expand Workspace in Explorer.','Select Baseplate. Search for Color in Properties. Pick a colour that makes the spawn pad easy to see.','Clear the filter and select SpawnLocation. Watch the Properties heading change. Pick the baseplate again.'],
'Where would you edit the colour of a selected part?',['Properties','Explorer’s search box','Output'],'Explorer helps you find it. Properties changes its settings.');
lesson('Place your first block',12,'Parts','parts','world',
'Make a solid step that stays put.',
'A Part is a building block. Size describes how wide, tall and deep it is in units called studs. Anchored keeps gravity from pulling it down.',
['On Home, insert a block Part. Rename it Step in Explorer. Select it and turn on Anchored in Properties.','Set Size to 8, 1, 8. Use Move to place it next to the spawn pad, about one stud above the floor.','Give Step a bright Color. Set Material to WoodPlanks. Orbit the camera to check that it is above the floor.'],
'Which setting fixes a floating step in place?',['Anchored','Color','Name'],'Anchored stops physics from moving the block.');
lesson('Playtest and save',10,'Local place files','projects/place-files','studio',
'Try your step as a player and save a copy.',
'A playtest runs a temporary copy of your place. Stop takes you back to editing. Save the project from edit mode so you can continue tomorrow.',
['Choose Test beside the Play button and press Play or F5. Use WASD and Space to jump onto Step.','Stop with Shift + F5 or the Stop button. Make the step lower if the jump was too hard. Test once more, then stop.','In File, choose Save to File or Download a Copy. Save IslandLab.rbxl in a folder you can find. Use this file for units 2–7.'],
'When should you make an edit that you want to keep?',['After stopping the playtest','Only while your avatar is moving','While paused in Test'],'Stopping restores the world you started testing. Return to edit mode first.');

unit('Build a world','World builder','Turn simple shapes into an island you can explore.');
lesson('Move, scale and rotate',12,'Building with parts','parts','world',
'Turn one step into a three-part bridge.',
'In Studio, X and Z run across the ground. Y points up. Move changes position, Scale changes size and Rotate turns the object.',
['Open IslandLab. Select Step and duplicate it with Ctrl+D or ⌘D. Name the copy Plank.','Use Scale to make it long and narrow. Drag the green Move handle to line up the tops.','Duplicate it again. Use Rotate to make a corner. Make sure both copies are anchored, then jump across.'],
'Which axis changes the height of a floating plank?',['Y','X','Z'],'Y is the up and down direction in Studio.');
lesson('Materials and collisions',10,'The Properties window','studio/properties','physics',
'Build a window you can see through, then walk through.',
'Transparency controls sight. CanCollide controls whether solid things can pass through. These two settings are independent.',
['Put an anchored wall beside your bridge. Set Material to Glass and Transparency to 0.5. Leave CanCollide on.','Test walking straight through it. Stop, turn off CanCollide and play again.','Try an invisible solid wall by setting Transparency to 1 and CanCollide on. Return it to see-through glass before saving.'],
'What lets you walk through a wall?',['Turning CanCollide off','Turning Anchored on','Setting Transparency to 1'],'Invisible walls can still block you. CanCollide decides whether the wall is solid.');
lesson('Group a model',12,'Models','parts/models','world',
'Build a tree and move it as one piece.',
'A Model keeps related objects together. A tree can have one trunk and several leaf blocks, each with its own size and colour.',
['Create an anchored brown block for the trunk and two larger green blocks for leaves. Anchor them all.','Hold Ctrl or ⌘ while selecting all three parts in Explorer. Right-click the selection and choose Group as a Model. Name it Tree.','Duplicate Tree and move the copy. Expand it in Explorer and change one leaf to orange.'],
'How can you move the whole tree together?',['Select its parent Model','Select a single leaf','Rename the trunk'],'The model contains all the tree parts. Select the parent to transform them together.');
lesson('Sculpt the landscape',15,'Terrain Editor','studio/terrain-editor','terrain',
'Add a grassy hill beside the bridge.',
'Terrain works like digital clay. A brush can add, remove or smooth material over an area. Small strokes are easier to fix than giant ones.',
['Open Terrain Editor from the Home toolbar or Window menu. Choose its Edit tools and a small brush.','Use Draw in add mode with Grass away from the spawn pad. Drag upward over one area to form a hill.','Smooth one side into a slope. Test whether you can climb it and still reach the bridge. Undo or subtract any stray lumps.'],
'How do you soften a rough hill without rebuilding it?',['Use Smooth','Press Play','Group the hill'],'Smooth blends sharp edges on terrain.');
lesson('Gravity playground',12,'Roblox physics','physics','physics',
'Predict what a ball will do on a ramp.',
'Gravity pulls free parts down. A collision with a tilted surface can change a ball’s direction. This is how ramps work without a script.',
['Insert an anchored Wedge as a ramp. Make it big enough to roll a ball down.','Add a Ball part just above its high end. Turn Anchored off on the ball and leave CanCollide on for both.','Press Play. Follow the ball, stop, then anchor the ball and compare. Save your finished island.'],
'Why might a ball stay in midair above a ramp?',['The ball is anchored','The ramp is too bright','The ball has a short name'],'An anchored ball ignores gravity. Stop and uncheck Anchored to let it roll.');
