'use strict';
const labs=[
 ['First message','Change the text to print Hello, island!','print("Hi")','Hello, island!','Keep the new message inside the quotes.','print("Hello, island!")'],
 ['Coin counter','Start with 3 coins. Change the bonus so you finish with 10.','local coins = 3\ncoins += 2\nprint(coins)','10','Subtract 3 from 10 to get your bonus.','local coins = 3\ncoins += 7\nprint(coins)'],
 ['Open the gate','Fix the test so 5 coins is enough to enter.','local coins = 5\nif coins > 5 then\n  print("Open")\nelse\n  print("Wait")\nend','Open','Use >= to include players with exactly 5 coins.','local coins = 5\nif coins >= 5 then\n  print("Open")\nelse\n  print("Wait")\nend'],
 ['Countdown','Make the countdown run from 3 to 1.','for n = 3, 1, 1 do\n  print(n)\nend\nprint("Go!")','3\n2\n1\nGo!','The third number is the step. Use a negative step to count down.','for n = 3, 1, -1 do\n  print(n)\nend\nprint("Go!")'],
 ['Double points','Change the function to return twice as many points.','local function bonus(n)\n  return n + 2\nend\nprint(bonus(4))\nprint(bonus(6))','8\n12','Multiply n by 2 with the * symbol.','local function bonus(n)\n  return n * 2\nend\nprint(bonus(4))\nprint(bonus(6))'],
 ['Backpack','Print the second item, then the number of items.','local bag = {"Map", "Key", "Torch"}\nprint(bag[1])\nprint(#bag)','Key\n3','The first item has index 1. Which number comes next?','local bag = {"Map", "Key", "Torch"}\nprint(bag[2])\nprint(#bag)'],
 ['High score','Keep the larger of the saved score and the new score.','local saved = 9\nlocal score = 6\nif score < saved then\n  saved = score\nend\nprint(saved)','9','Only replace the saved number if the new score is greater.','local saved = 9\nlocal score = 6\nif score > saved then\n  saved = score\nend\nprint(saved)']
];
unit('Code with Luau','Coder','Write, run and change your first programs.');
lesson('Hello, Luau!',10,'Output window','studio/output','print',
'Make a message appear when the game starts.',
'Luau is Roblox’s coding language. A script is a set of instructions. The print function sends a message to Output so you can check what happened.',
['Try the first challenge in Code lab. In IslandLab, find ServerScriptService in Explorer, press its + and add a Script called Welcome.','Replace the default text with the example below. Open Output from the Window menu.','Press Play, look for the greeting and stop. Change the words inside the quotes and test again.'],
'Where does print send its message?',['Output','The sky','The player list'],'Output shows printed messages and errors. Players need a separate interface to see a greeting.',labs[0][5],0);
lesson('Variables and values',12,'Variables','luau/variables','vars',
'Store coins and add a bonus.',
'A variable is a name for a value. A number is for maths, a string is text in quotes and a boolean is true or false. Use local to introduce a name.',
['Predict the total if you have 3 coins and earn 7. Try the Coin counter in Code lab.','Replace Welcome’s code with the example and press Play. The += line adds a bonus and saves the new value.','Stop. Change the bonus to 12, then check for 15 in Output. Try printing the string "coins" beside the number.'],
'What does local coins = 3 followed by coins += 7 store?',['10','37','7'],'+= adds the amount to the value already in the variable.',labs[1][5],1);
lesson('Make a decision',12,'Control structures','luau/control-structures','if',
'Let the player through a gate when they have enough coins.',
'An if statement asks a true or false question. The then branch runs when the answer is true. Otherwise the else branch runs. The symbol >= means at least.',
['Test the gate in Code lab. Replace Welcome’s text with this example and play.','Stop and set coins to 4. Predict what Output will say, then test it.','Try 5 again with > instead of >=. Compare. A good boundary test checks just below, exactly on and just above the limit.'],
'The rule is coins >= 5. How many coins first open the gate?',['5','4','6'],'The equals part includes exactly 5.',labs[2][5],2);
lesson('Loops and timers',12,'Loops','tutorials/fundamentals/coding-4/landing','loop',
'Count down to the start of a race.',
'A counting loop needs a starting number, a finishing number and a step. The variable n holds the current count. A negative step counts backwards.',
['Fix the countdown in Code lab. Paste the example into Welcome in Studio and press Play.','All numbers print very quickly. Stop and add task.wait(1) on its own line right after print(n) in Studio.','Test again. You should see a pause between numbers. Try starting at 5. Keep the loop short.'],
'Which step takes you from 3 to 2 to 1?',['-1','1','3'],'Subtracting one each time moves towards the smaller finish number.',labs[3][5],3);
lesson('Functions and returns',15,'Functions','luau/functions','func',
'Make one rule work for two different scores.',
'A function packages a job under a name. A parameter such as n is its input. Return sends the result back. Defining a function prepares it and calling it runs it.',
['Fix Double points in Code lab. Use the example in Welcome. Point out where the function ends.','Test the calls with 4 and 6. Compare the two answers in Output.','Stop and change the rule to triple points. Both calls now use the new rule. Save IslandLab.'],
'If bonus returns n * 2, what does bonus(6) return?',['12','8','6'],'Calling the function sets n to 6. Multiplying by 2 gives 12.',labs[4][5],4);

unit('Game mechanics','Game maker','Connect code to objects and build a coin hunt.');
lesson('Tables and inventory',12,'Tables','luau/tables','table',
'Keep several items in one backpack.',
'A table can hold a list. Luau lists start at position 1. Square brackets pick an item and # counts a continuous list. A dictionary uses named keys such as bag.Keys.',
['Try Backpack in Code lab. Replace Welcome’s script with the sample.','In Studio add "Rope" after "Torch", with a comma between them. Print the last item using bag[#bag].','Try a separate dictionary with local counts = {Keys = 2} and print(counts.Keys) in Studio. Compare a named key with a numbered position.'],
'In {"Map", "Key", "Torch"}, what is at index 2?',['Key','Map','Torch'],'A Luau list starts at 1, so Key is item 2.',labs[5][5],5);
lesson('Touch a colour pad',15,'Events','scripting/events','event',
'Make a tile light up on contact.',
'An event is a signal. Connect tells a function to listen. Touched supplies the other part that bumped into our tile. The function checks for a character with a Humanoid.',
['Make an anchored part called Pad next to the spawn point. Use a blue colour and turn CanTouch on.','Use + beside Pad to add a Script. Paste the example. Here script.Parent is the Pad holding that Script.','Walk onto Pad during Test. It should turn green. Stop, pick a new RGB colour in the code and test again.'],
'What starts the function in this example?',['A part touches Pad','The camera moves','You save the file'],'Touched fires when something makes contact. The Humanoid check filters ordinary loose blocks.',`local pad = script.Parent
pad.Touched:Connect(function(hit)
    local model = hit.Parent
    if model and model:FindFirstChildOfClass("Humanoid") then
        pad.Color = Color3.fromRGB(50, 220, 110)
    end
end)`);
const scores=`local Players = game:GetService("Players")
local function setup(player)
    if player:FindFirstChild("leaderstats") then return end
    local folder = Instance.new("Folder")
    folder.Name = "leaderstats"
    local score = Instance.new("IntValue")
    score.Name = "Coins"
    score.Value = 0
    score.Parent = folder
    folder.Parent = player
end
Players.PlayerAdded:Connect(setup)
for _, player in Players:GetPlayers() do
    setup(player)
end`;
lesson('Give each player a score',15,'Leaderboards','players/leaderboards','score',
'Create a separate Coins counter for each player.',
'Players is a service that knows who is playing. Each Player gets a folder named leaderstats. Inside it, an IntValue stores a whole number that appears on the player list.',
['Add a new Script named Scores under ServerScriptService. Keep this script for the next lesson.','Paste the example. When someone joins, setup creates a folder and a counter under that player.','Press Play and check the player list or expand your Player in Explorer. Find Coins under leaderstats. It should start at 0.'],
'What exact name makes the stats folder appear on the player list?',['leaderstats','LeaderStats','Coins'],'Roblox looks for the exact lowercase name leaderstats.',scores);
const pickup=`local coin = script.Parent
local Players = game:GetService("Players")
local taken = false
coin.Touched:Connect(function(hit)
    if taken or not hit.Parent then return end
    local player = Players:GetPlayerFromCharacter(hit.Parent)
    local stats = player and player:FindFirstChild("leaderstats")
    local score = stats and stats:FindFirstChild("Coins")
    if not score then return end
    taken = true
    score.Value += 1
    coin:Destroy()
end)`;
lesson('Collect a coin',15,'Coin collection','tutorials/curriculums/core/scripting/script-game-behavior','coins',
'Make a golden pickup that awards one point.',
'One player can touch a coin with several body parts. A flag called taken changes to true after the first valid touch so the reward only happens once.',
['Keep Scores from the last lesson. Add a small anchored yellow Ball named Coin above the bridge. Turn off CanCollide and leave CanTouch on.','Add a Script inside Coin and paste the code. It finds the player, reads their Coins counter, adds one and removes the coin.','Duplicate Coin twice and spread the copies out. Collect all three in Test. Each coin is shared, so only the first player to touch it gets the point.'],
'What stops repeated touches from awarding extra points?',['The taken flag and removing the coin','Its gold colour','Its round shape'],'The flag blocks repeated calls. Destroy removes the collected object.',pickup);
lesson('Reuse a rule',15,'ModuleScripts','scripting/module','func',
'Put the coin reward in one place.',
'A ModuleScript can share a rule with several scripts. It returns one value, such as a table. The require function asks for that value.',
['Add a ModuleScript called Rules under ServerScriptService. Replace its contents with the example.','At the very top of each coin Script, add local rules = require(game.ServerScriptService.Rules). Replace score.Value += 1 with score.Value += rules.Reward.','Change Reward to 3 in the module. Start a new test and collect two coins. Check that you have 6 points.'],
'Where can you change all three rewards at once?',['In the Rules module','In the camera','On the baseplate'],'Each coin uses the value returned by the same ModuleScript.',`local rules = {Reward = 2}
return rules`);
