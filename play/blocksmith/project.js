'use strict';
unit('Project • Sky Steps','Obstacle builder','Combine building and scripting in a complete obstacle course.');
lesson('Plan Sky Steps',12,'Plan a playable area',core+'building/greybox-a-playable-area','coins',
'Design a small obstacle course with a clear finish.',
'An obby is an obstacle course. A greybox uses simple shapes to test a route before decorating it. Sky Steps is a solo challenge that also works with several players.',
['Draw a starting pad, five floating platforms and a finish. Put a star on platform three for a checkpoint.','Make a fresh Baseplate. Keep just one SpawnLocation. Set its Size to 12, 1, 12 and Position to 0, 5, 0. Set Anchored on and Duration to 0.','Select the floor named Baseplate in Explorer and remove it from this new place. Keep SpawnLocation. Save this separate project as SkySteps.rbxl.'],
'Why try the route using plain blocks first?',['To test the jumps before decorating','To get free coins','To skip testing'],'It is easy to move simple blocks when a jump feels wrong.');
lesson('Build five jumps',18,'Platform building',core+'building/greybox-a-playable-area','obby',
'Create a course that grows a little harder.',
'Gaps are measured edge to edge. If two platforms are 8 studs wide and their centres are 10 studs apart, the empty gap is 2 studs.',
['Create an anchored Part, Size 8, 1, 8. Place it at 0, 5, -12. Duplicate it four times. Use these positions in order — 0, 6, -22 then 0, 7, -32 then 0, 8, -42 then 0, 9, -52.','Rename the third platform Checkpoint and colour it green. Add one final 12, 1, 12 anchored Part named Finish at 0, 9, -65. Make it gold.','Test from the spawn pad. Jump to all five platforms and then Finish. If a jump is too long, shorten the gap. Stop and save.'],
'Two 8-stud squares have centres 10 studs apart on X. How wide is the gap?',['2 studs','8 studs','10 studs'],'Each square reaches 4 studs toward the other. That leaves 10 − 4 − 4 = 2.');
lesson('Save a checkpoint',18,'Users and players','players','checkpoint',
'Return to the green platform after a fall.',
'Each Player stays in the server when their character falls. An attribute on the Player can remember if they reached the checkpoint. This memory lasts for this visit.',
['Check that the third platform is an anchored Part named Checkpoint directly inside Workspace. Set CanTouch on. Leave the original SpawnLocation in place.','Create a Script called ReturnPoint under ServerScriptService. Paste the code below. It moves a newly spawned character above the checkpoint only after that player touched it.','Test a fall before the green pad. You should return to Start. Then reach the green pad and fall again. Wait for the character to return above green.'],
'Why keep the checkpoint flag on the Player?',['The Player remains when the character respawns','Players never leave','It makes every platform green'],'A new character replaces the old one. The Player stays for this session.',`local Players = game:GetService("Players")
local pad = workspace:WaitForChild("Checkpoint")
pad.Touched:Connect(function(hit)
    if not hit.Parent then return end
    local p = Players:GetPlayerFromCharacter(hit.Parent)
    if p then p:SetAttribute("Reached", true) end
end)

local function watch(p)
    p.CharacterAdded:Connect(function(character)
        if not p:GetAttribute("Reached") then return end
        local root = character:WaitForChild("HumanoidRootPart", 8)
        if root and character == p.Character then
            character:PivotTo(pad.CFrame + Vector3.new(0, 5, 0))
        end
    end)
end
Players.PlayerAdded:Connect(watch)
for _, p in Players:GetPlayers() do
    watch(p)
end`);
lesson('Add a reset floor',12,'Player hazards',core+'scripting/create-player-hazards','event',
'Return a player quickly after a missed jump.',
'A wide reset floor below the route catches players before a long fall. When the character’s health reaches zero, Roblox respawns the character. The checkpoint code remembers where to return.',
['Insert an anchored red Part named ResetFloor with Size 90, 1, 130 and Position 0, -5, -32. Turn on CanTouch. Use a different material from the safe blocks.','Put a Script inside ResetFloor with this code. It only resets characters that belong to players.','Miss a jump before the checkpoint and another after it. Verify both returns. Raise the platforms if you can touch the red floor while standing on a safe block.'],
'Where should the reset floor sit?',['Under the route','On top of Finish','Across the starting pad'],'Players should touch it only after missing a jump.',`local players = game:GetService("Players")
script.Parent.Touched:Connect(function(hit)
    local character = hit.Parent
    if not character or not players:GetPlayerFromCharacter(character) then return end
    local humanoid = character:FindFirstChildOfClass("Humanoid")
    if humanoid then humanoid.Health = 0 end
end)`);
lesson('Celebrate the finish',15,'Touch events','scripting/events','obby',
'Show a win message to each finisher.',
'The server checks the checkpoint before it awards a win. A flag prevents repeated touches from making more messages. Each winner gets a label in their own PlayerGui.',
['Make sure Finish is anchored with CanTouch on. Put a Script directly in Finish and paste the code.','Test the entire course. Touch green, then reach gold. Look for a message that lasts five seconds. Step away and return to check it appears just once.','Add a flag beside Finish with two anchored parts. Use different shapes to mark the checkpoint and finish. Save your playable game.'],
'When should the win message appear?',['On the first finish after reaching green','Whenever the server starts','On every footstep'],'The Reached check requires the checkpoint and Won limits each player to one celebration per visit.',`local Players = game:GetService("Players")
script.Parent.Touched:Connect(function(hit)
    if not hit.Parent then return end
    local p = Players:GetPlayerFromCharacter(hit.Parent)
    if not p or not p:GetAttribute("Reached") then return end
    if p:GetAttribute("Won") then return end
    p:SetAttribute("Won", true)
    local gui = Instance.new("ScreenGui")
    gui.Parent = p:WaitForChild("PlayerGui")
    local text = Instance.new("TextLabel")
    text.Size = UDim2.fromScale(0.8, 0.12)
    text.Position = UDim2.fromScale(0.1, 0.15)
    text.Text = "You beat Sky Steps!"
    text.TextScaled = true
    text.Parent = gui
    game:GetService("Debris"):AddItem(gui, 5)
end)`);

unit('Test and share safely','Creator','Find bugs, playtest, save privately and plan the next game.');
lesson('Find and fix a bug',12,'Debugging in Studio','studio/debugging','print',
'Use Output to track down a mistake.',
'A bug means the game behaves differently from your plan. A breakpoint pauses a script at a chosen line so you can inspect its values.',
['In Sky Steps, make a temporary Script in ServerScriptService. Enter the example below with its deliberate spelling mistake. Play and read the first error in Output.','Stop. Change prnit to print. Click to the left of the second line to set a breakpoint. Test and inspect the value of jumps.','Resume the script. Check for 5 in Output. Stop, remove the temporary script and test the course again.'],
'Several errors appear at once. What is a good starting point?',['Read the first error and its line number','Delete the entire course','Ignore Output'],'A single mistake may cause other errors later. Fix one thing and retest.',`local jumps = 5
prnit(jumps) -- deliberately misspelled`);
lesson('Make it fair for everyone',15,'Testing on different devices','studio/testing-modes','obby',
'Check the course with fresh eyes.',
'A good test has an expected result. Look for places where players get stuck, lose their view or miss a clue. Shapes, text and colour can work together.',
['Write four checks — spawn safely, return after a fall, reach the checkpoint and see one finish message. Run all four.','Use Device Emulator to check a small screen. Look for covered platforms or clipped text. Check the route with sound off.','Ask someone at home to try on your device without hints. Watch a difficult spot, change just one thing and test it again.'],
'Why change just one thing between tests?',['To tell which change helped','To make the course longer','To stop all future bugs'],'A single change makes the result easier to explain.');
lesson('Create with a teammate',10,'Collaboration','projects/collaboration','world',
'Practise giving feedback and protecting your work.',
'An editor can change a shared project. A playtester only needs to try it. You can work side by side at home without granting anyone account access.',
['Save a new local copy with a version name such as SkySteps-v2.rbxl. Keep the previous copy.','Choose two roles with someone at home. The builder adjusts one jump. The tester describes what happened and what they expected. Swap roles.','With an adult, read the permissions section in the collaboration guide. Leave invitations off. Never share passwords or accept a plug-in from a stranger.'],
'What should a tester need to try your game at home?',['A turn on your device with you','Your password','Your recovery code'],'A local playtest lets you learn from feedback while keeping account details private.');
lesson('Save and publish privately',10,'Publishing and access','production/publishing/publish-games-and-places','intro',
'Know the difference between a backup and a public game.',
'A local file stays on the computer. Publishing sends the project to Roblox. Who can play depends on access settings and current Roblox requirements. This course needs no public release.',
['Save a final local .rbxl copy. Reopen it and check your start point. This is enough to finish the lesson.','With a parent, read the current publishing guide. Draft a title and one honest sentence about the five jumps. Leave your real name, school and location out.','Optional with an adult only — use File > Publish for a new project. Check the audience is Private and leave it there. If you cannot confirm the setting or meet the requirements, keep your local file.'],
'What is enough to finish this course?',['A tested local copy','A public release','Buying Robux'],'A local copy lets you keep building. A public audience is a separate family decision.');
lesson('Your next game',10,'Core curriculum','tutorials/curriculums/core','avatar',
'Show your game and design a new adventure.',
'Game designers reuse ideas in new ways. A loop gives players a goal, a challenge and feedback. Your goal was the flag, the challenge was jumping and the feedback was the win message.',
['Show Sky Steps to someone at home. Explain one part you built and one script you changed.','Pick one twist for a sequel. Collect stars, add a hidden route or design a new guide character. Sketch the goal, challenge and reward.','Save a copy with a new name. Build one tiny version of your idea and test it. Keep the original Sky Steps so you can compare.'],
'What is a useful first step for a new game idea?',['Make a small playable test','Build every detail before testing','Ask strangers for a password'],'A tiny working version gives you something to test and improve right away.');
