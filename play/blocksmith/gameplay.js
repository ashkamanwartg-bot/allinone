'use strict';
unit('Screens and controls','Interface designer','Give players clear instructions and useful controls.');
lesson('Build a heads-up display',12,'On-screen UI','ui/on-screen-containers','gui',
'Keep a mission prompt on screen while you move.',
'A heads-up display, or HUD, sits over the game view. StarterGui holds a template. Roblox copies it into each player’s PlayerGui when they spawn.',
['In IslandLab, use + beside StarterGui to add a ScreenGui named HUD.','Inside HUD insert a TextLabel, rename it Mission and change Text to Collect three gold coins!','Set Size to {0, 250}, {0, 48} and Position to {0, 16}, {0, 70}. Test walking and turning. The label should stay in place.'],
'Where do you design a screen that every player receives?',['StarterGui','Terrain','Lighting'],'A ScreenGui under StarterGui is copied to players when they spawn.');
lesson('Show a live score',15,'Text labels','ui/labels','gui',
'Update the mission label as each coin is collected.',
'A LocalScript runs on one player’s device. WaitForChild waits for an object to arrive before using it. Two dots join text and numbers into a message.',
['Check that Scores is in ServerScriptService. Add a LocalScript under HUD’s Mission label.','Paste the example. Read the update function. The last two lines show the starting score and listen for changes.','Test collecting two coins. Compare your label with the player list. If it stays blank, check the names Coins and leaderstats.'],
'Why does the example call update() once before listening?',['To show the starting score','To delete the label','To reset the coins'],'The first call draws the value before a coin changes it.',`local player = game.Players.LocalPlayer
local stats = player:WaitForChild("leaderstats")
local coins = stats:WaitForChild("Coins")
local function update()
    script.Parent.Text = "Coins: " .. coins.Value
end
update()
coins:GetPropertyChangedSignal("Value"):Connect(update)`);
lesson('Make a hint button',12,'Interactive buttons','ui/buttons','button',
'Give players a clue when they ask for one.',
'A TextButton can listen for Activated. This signal can come from a mouse, a touch or a gamepad. It is useful when your players have different devices.',
['Insert a TextButton named Hint inside HUD. Set Text to Show hint and Position to {0, 16}, {0, 132}. Make it wide enough to read.','Add a LocalScript inside Hint and use the example. The word not flips true and false.','Play. Press the button once to see a clue and again to hide it. Replace the clue with one that fits your island.'],
'Which event responds to a button press on different devices?',['Activated','PlayerAdded','Touched'],'Activated works with several forms of input on a GUI button.',`local button = script.Parent
local open = false
button.Activated:Connect(function()
    open = not open
    if open then
        button.Text = "Look near the bridge!"
    else
        button.Text = "Show hint"
    end
end)`);
lesson('Fit a phone screen',12,'UI size constraints','ui/size-modifiers','gui',
'Make the hint fit on a phone and a computer.',
'Scale uses a fraction of the parent’s size. Offset adds a fixed number of pixels. A size like {0.5, 0} uses half of the available width.',
['Select Hint. Set its Size to {0.5, 0}, {0, 54}. Turn TextWrapped on and use a readable TextSize such as 18.','Insert a UISizeConstraint inside Hint and set MaxSize to 300, 60. The button should stop growing on a wide screen.','Open Device Emulator from the Test tools. Compare a phone and a desktop. Check that the clue fits and no controls cover it.'],
'What fraction of the parent width is a scale of 0.5?',['One half','Five pixels','All of it'],'Scale multiplies the parent size. Offset adds pixels.');
lesson('Interact up close',12,'Proximity prompts','ui/proximity-prompts','event',
'Put a switch beside the bridge.',
'A ProximityPrompt shows an action when a player approaches. Triggered signals that a player used it. The switch below only changes its own colour.',
['Create an anchored post named Switch. Put a ProximityPrompt inside it. Set ActionText to Light up and MaxActivationDistance to 8.','Insert a normal Script inside the prompt and paste the example. The prompt’s parent is the post.','During a test, walk away and approach again. Use the key or screen control shown. Watch the post light up.'],
'What controls how close you must be for the prompt?',['MaxActivationDistance','TextSize','Anchored'],'A smaller activation distance makes the player come closer.',`local prompt = script.Parent
prompt.Triggered:Connect(function(player)
    prompt.Parent.Material = Enum.Material.Neon
    prompt.Parent.Color = Color3.fromRGB(255, 214, 75)
end)`);

unit('Multiplayer and data','Systems thinker','Learn what belongs on the server and how to test it.');
lesson('Clients and the server',10,'Client-server runtime','projects/client-server','client',
'See your island from two sides.',
'A client is one player’s view of the game. The server keeps the shared version. Let the server decide rewards and wins. A client can display its own hint.',
['Play IslandLab. Toggle the Client and Server views in the test controls. Find the same bridge in Workspace in both.','On the client, open the hint. Switch views and look for the LocalScript that controls the player’s display.','Stop. Find Scores in ServerScriptService and Hint in StarterGui. Explain why the coin award belongs on the server.'],
'Which side should check whether a player earned a coin?',['The server','The hint button','A player’s camera'],'The server keeps shared rules consistent for everyone.');
lesson('Send a message',15,'Remote events','scripting/events/remote','remote',
'Let a player request a wave from the server.',
'A RemoteEvent takes a message between a client and the server. Roblox supplies the sender to OnServerEvent. The server can decide which requests make sense.',
['In ReplicatedStorage add a RemoteEvent named Wave. In HUD create a new TextButton with Text set to Wave and Position set to {0, 16}, {0, 200}.','Put the top section below in a LocalScript inside that button. Put the bottom section in a new Script named WaveServer in ServerScriptService.','Test pressing Wave. Look in server Output for the message. The button sends no score, name or private details.'],
'Which object carries the wave request across the network?',['RemoteEvent','TextLabel','Camera'],'The button fires the event. The server receives it and knows which player sent it.',`-- LocalScript inside the Wave button
local wave = game.ReplicatedStorage:WaitForChild("Wave")
script.Parent.Activated:Connect(function()
    wave:FireServer()
end)

-- Separate Script named WaveServer
local wave = game.ReplicatedStorage:WaitForChild("Wave")
wave.OnServerEvent:Connect(function(player)
    print(player.Name .. " waved!")
end)`);
lesson('Check every request',15,'Server checks','scripting/security/server-side-detection','remote',
'Keep one quick tap from turning into dozens of waves.',
'A cooldown is a short wait between actions. A server check applies the rule to every player. Here the server remembers the last time each player waved.',
['Replace only WaveServer with this version. The button from the previous lesson stays the same.','Read the comparison. It skips the request when less than two seconds have passed since the last wave.','Tap quickly during a test, wait three seconds and tap again. Check that the first and last messages appear.'],
'Where should the rule that limits waves be enforced?',['On the server','Only in the button colour','In the game description'],'A server rule applies even if the client sends extra messages.',`local wave = game.ReplicatedStorage:WaitForChild("Wave")
local last = {}
wave.OnServerEvent:Connect(function(player)
    local now = os.clock()
    if last[player] and now - last[player] < 2 then return end
    last[player] = now
    print(player.Name .. " waved!")
end)
game.Players.PlayerRemoving:Connect(function(player)
    last[player] = nil
end)`);
lesson('Remember a high score',15,'Data stores','cloud-services/data-stores','data',
'Practise choosing which score to keep.',
'An ordinary variable disappears when a server closes. DataStoreService can keep data between sessions. Cloud calls may fail, so real games handle errors and protect earlier saves.',
['Use the Code lab example to simulate a saved score of 9. Test a new score of 6 and then 12. The higher number should win.','Read the Data stores guide with an adult. Find GetAsync for reading and UpdateAsync for changing a value. A server script uses pcall to handle failures.','Draw two boxes for two player IDs. Put a different score in each. Keep Studio API access off for this exercise. Your simulation does not write to Roblox.'],
'What should you do when a saved score cannot be read?',['Keep the old data safe and retry later','Overwrite it with zero','Ask for the player’s password'],'A failed read is different from a new player. Avoid overwriting progress until you know which it is.',labs[6][5],6);
lesson('Test with two players',15,'Studio testing modes','studio/testing-modes','client',
'Check that points go to the right player.',
'Studio can simulate several players on the same computer. You can test shared objects and private screens without inviting strangers.',
['Save IslandLab and stop any running test. Choose Server & Clients in the test controls. Set the client count to 2 and start.','Move just one avatar onto a coin. In both windows the coin should disappear, but only the collector’s score should increase.','Open a hint on the second client. The first should stay unchanged. End the whole test with the cleanup control.'],
'Two players see one shared coin. Who gets its points?',['The first player to touch it','Every player','The last person to join'],'Our server finds the touching player and removes the shared coin once.');

unit('Effects and animation','Scene artist','Add light, motion, sound and character to your world.');
lesson('Light the island',10,'Global lighting',core+'building/customize-global-lighting','light',
'Compare sunrise with midday.',
'Lighting sets the mood of the entire world. ClockTime moves the sun. A lamp such as PointLight brightens a smaller area around one part.',
['In Explorer select Lighting. Try ClockTime values 7, 12 and 17. Notice the shadows around Tree.','Pick an hour when the path is clear. Add a PointLight to Switch and try a Range of 10.','Test the route. Check that the edge of each jump is visible and the coins are easy to spot.'],
'Which setting changes the sun’s position?',['ClockTime','MaxSize','WalkSpeed'],'ClockTime represents the hour of the day.');
lesson('Add a sparkle trail',12,'Particle emitters','effects/particle-emitters','particles',
'Make a gentle fountain of sparks over a coin.',
'Particles are small images that appear and fade. Rate is how many appear each second. Lifetime controls how long each stays.',
['Use + on Coin to add a ParticleEmitter. Set Rate to 5 and Lifetime to 1.','Try a Speed of 2 and choose a pale yellow Color. Compare Rate 5 with 20.','Choose a low rate that still shows the pickup. Test collecting it. The particles should leave with their parent coin.'],
'Which property reduces how many sparks appear per second?',['Rate','ClockTime','Size of the bridge'],'A smaller Rate creates fewer new particles each second.');
lesson('Animate a glowing sign',12,'TweenService',engine+'TweenService','tween',
'Make a sign fade in and out smoothly.',
'A tween fills in the steps from a starting value to a target. Duration controls how long one trip takes. Reversing brings the value back again.',
['Create an anchored, bright part called Beacon. Set Transparency to 0 and Material to Neon.','Add a Script inside Beacon. Paste the example. The target is 0.65 transparency. The final true tells it to reverse.','Test once, then change the first number in TweenInfo from 2 to 4. Which speed is easier to watch?'],
'What happens when duration changes from 2 to 4 seconds?',['The fade slows down','The colour changes','The sign moves upward'],'The same change now takes twice as long.',`local service = game:GetService("TweenService")
local info = TweenInfo.new(2, Enum.EasingStyle.Sine,
    Enum.EasingDirection.InOut, 2, true)
local tween = service:Create(script.Parent, info, {
    Transparency = 0.65
})
tween:Play()`);
lesson('Add a sound cue',12,'Sound objects','sound/objects','event',
'Play one quiet sound near a switch.',
'A Sound inside a part comes from that position. A short sound can confirm an action. Keep a visual cue too so the game works with sound off.',
['With an adult, pick a short non-musical effect you have permission to use in this game. Copy its audio asset ID. Skip playback if you have no permitted sound.','Insert a Sound named Chime inside Switch. Set SoundId to rbxassetid:// followed by your digits. Set Volume to 0.2 and leave Looped off.','Inside the switch prompt’s existing Triggered function, before end), insert the line below. Test once, then try with audio muted. Can you still tell it worked?'],
'How can players who mute audio notice the switch worked?',['Keep its colour change too','Make the sound louder','Hide the switch'],'Visible feedback lets everyone notice the action.',`prompt.Parent.Chime:Play()`);
lesson('Pose a character',15,'Animation Editor','animation/editor','animation',
'Make a guide wave hello in the editor.',
'A rig is a character with movable joints. A keyframe remembers a pose at one moment. The Animation Editor fills the movement between poses.',
['Use the Avatar or Character tools to insert a simple R15 rig. Select it and open Animation Editor. Create an animation named Wave.','At time zero, rotate an arm slightly for a starting pose. At half a second lift the arm. At one second bring it back down.','Preview the movement. Adjust one keyframe to slow the wave and save the local project. No upload is needed.'],
'What stores a pose at a particular time?',['A keyframe','A coin','A data store key'],'The animation timeline joins the poses recorded in keyframes.');
