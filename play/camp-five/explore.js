"use strict";
{
const L=lesson,N=num,C=choose,D=demo;
const point=(prompt,x,y,why)=>task("point",prompt,x+","+y,why);
trail("rules","Patterns & Rules","Translate stories into expressions, solve grouped calculations and graph patterns.");
L("Grouping symbols","5.OA.A.1","Start inside the innermost group. Then multiply or divide from left to right, then add or subtract from left to right. Brackets and braces can hold groups too.",D("4 × [9 − (2 + 3)]","4 × [9 − 5] = 4 × 4 = 16"),
N("6 × (3 + 4) = ?",42,"Start with 3 + 4 = 7, then take 6 sevens."),
N("50 − [4 × (7 + 2)] = ?",14,"7 + 2 = 9. Then 4 × 9 = 36. Subtract from 50."),
N("2 × {19 − [12 ÷ (4 − 1)]} = ?",30,"4 − 1 = 3. 12 ÷ 3 = 4. Then 19 − 4 = 15, doubled to 30."),
N("24 ÷ 3 × 2 + 1 = ?",17,"8 × 2 + 1 = 17. Multiply and divide in the order they appear."));
L("Write an expression","5.OA.A.2","An expression records a calculation. Group what happens first. Look at the outside operation to see how it changes the group.",D("Triple the sum of 4 and 7","3 × (4 + 7)"),
C("Subtract 6 from 20, then double the result.","(20 − 6) × 2|20 − 6 × 2|2 × 20 − 6","Doubling happens to the whole difference."),
C("How does 5 × (83 + 17) compare with (83 + 17)?","Five times as large|Five more|One fifth as large","The entire sum occurs five times."),
C("Four tents hold 6 campers each. Add 3 guides. Which expression counts everyone?","4 × 6 + 3|4 × (6 + 3)|4 + 6 × 3","Only the campers come in four groups."),
C("Divide the sum of 45 and 15 by 5.","(45 + 15) ÷ 5|45 + 15 ÷ 5|5 ÷ (45 + 15)","Group the sum before dividing."));
L("Paired patterns","5.OA.B.3","Start both rules together. Pair the numbers in each column as (x, y). To graph a pair, go right by x and up by y from zero.",table(["Step|0|1|2|3","x adds 1|0|1|2|3","y adds 2|0|2|4|6"])+D("y is twice x","Both start at 0. Each y jump is twice as long."),
N("Start at 0 and add 3 each time. What is the number after four jumps?",12,"The numbers are 0, 3, 6, 9, 12."),
C("Start both at 0. If x adds 2 and y adds 6, how are they related?","y is three times x|y is four more than x|y is twice x","The pairs (2, 6) and (4, 12) both have y = 3 × x. Each jump has this relationship."),
point("Start both at 0. Each jump adds 1 to x and 2 to y. Plot the pair after two jumps.",2,4,"After two jumps, x is 2 and y is 4. Move 2 right and 4 up."),
point("Start at (1, 0). Add 2 to x and 1 to y twice. Tap the new point.",5,2,"(1, 0) → (3, 1) → (5, 2)."));

trail("measure","Measurement","Convert units, stack cubes and find the volume of camp supplies.");
L("Metric measures","5.M.A.1","A large unit holds many small ones. Multiply to count smaller units. Divide to switch back. First make the units match.",table(["Larger unit|Smaller units","1 kilometer|1,000 meters","1 meter|100 centimeters","1 kilogram|1,000 grams","1 liter|1,000 milliliters"])+D("240 cm ÷ 100 = 2.4 m"),
N("How many centimeters in 3.5 meters?",350,"3.5 × 100 = 350."),
N("A jug has 2 L. Pour out 750 mL. How many mL remain?",1250,"2,000 − 750 = 1,250."),
N("A 1.2 kg bag and 850 g bag together weigh how many kilograms?",2.05,"850 g = 0.85 kg. Add 1.20 + 0.85."),
N("A runner covers 2 km and then 350 m. How many kilometers in total?",2.35,"350 m = 0.35 km. Add 2."));
L("Customary units and time","5.M.A.1","Choose a conversion for the type of measurement. Chain conversions when units are two steps apart.",table(["Unit|Equivalent","1 yard|3 feet","1 foot|12 inches","1 mile|5,280 feet","1 pound|16 ounces","1 gallon|4 quarts","1 quart|2 pints or 4 cups","1 hour|60 minutes"])+D("2 yards = 6 feet = 72 inches"),
N("How many inches in 4 feet 7 inches?",55,"4 × 12 + 7 = 55."),
N("A cooler holds 2 gallons. After pouring 5 cups, how many cups remain?",27,"2 × 4 × 4 = 32 cups. Take away 5."),
N("A hike lasts 1 hour 40 minutes with a 15-minute stop. How many minutes were spent walking?",85,"60 + 40 − 15 = 85."),
N("How many ounces are in 3 1/2 pounds?",56,"3 × 16 + 8 = 56."));
L("Count cubic units","5.M.B.2–3","A unit cube measures 1 unit along each edge. Volume counts how many cubes fit inside without gaps or overlaps. Count the hidden cubes, too.",cubes(3,2,2)+D("3 × 2 = 6 per layer","2 layers make 12 cubic units."),
N("How many cubes are in this one layer?",8,"4 across × 2 deep = 8.",cubes(4,2,1)),
N("How many cubes are in this solid block?",18,"Each layer holds 3 × 2 cubes. There are 3 layers.",cubes(3,2,3)),
C("Each small cube has 1 cm edges. Which unit describes the block’s volume?","Cubic centimeters|Square centimeters|Centimeters","Volume measures space in three directions."),
N("Find the volume in cubic units.",24,"4 × 3 × 2 = 24.",cubes(4,3,2)));
L("Volume of a box","5.M.B.4","Multiply length by width to get the base area. Multiply by height to count all layers. Work backwards with division to find a missing length.",cubes(4,2,3)+D("V = length × width × height","Base = 8 square units. Volume = 8 × 3 = 24 cubic units."),
N("A box is 6 in long, 4 in wide and 3 in high. Find its volume in cubic inches.",72,"24 square inches per layer times 3."),
N("A tank has base area 45 cm² and height 8 cm. What is its volume in cm³?",360,"45 × 8 = 360 cubic centimeters."),
N("Volume is 120 ft³ and base area is 24 ft². Find the height in feet.",5,"120 ÷ 24 = 5 layers of height 1 foot."),
N("A room is 10 feet by 8 feet by 9 feet. How many cubic feet?",720,"80 square feet of floor area × 9 feet of height."));
L("Combine solid shapes","5.M.B.4","Break a stepped solid into boxes that do not overlap. Find the volume of each and add. Count every cube exactly once.",`<div class="duo">${cubes(3,2,1)} + ${cubes(2,2,1)}</div>`+D("6 + 4 = 10 cubic units","Slide the small block onto the big one."),
N("Join the blocks with no overlap. How many cubes in all?",20,"12 + 8 = 20.",`<div class="duo">${cubes(3,2,2)} + ${cubes(2,2,2)}</div>`),
N("A stage has a 5 × 4 × 2 base and a 3 × 4 × 1 step on top. Find the total volume.",52,"40 cubic units below and 12 above make 52."),
N("A sculpture takes 90 cubes. Its base is 6 × 4 × 3. How many are above the base?",18,"The base uses 72 cubes. Subtract from 90."),
N("Combine a 4 × 3 × 2 box with a 2 × 2 × 2 box. What is their total volume?",32,"Add 24 and 8 cubic units."));

trail("data","Data & Graphs","Gather observations, build line plots and compare two groups fairly.");
L("Collect and clean data","5.DL.A.2–3","Choose a question and record each observation once. Label units, check missing entries and standardize formats before you compare.",table(["Stick|Length","A|12 cm","B|0.2 m","C|Missing"])+D("B is 20 cm","Measure C again before using it."),
C("To study time spent reading, what should you ask everyone?","How many minutes did you read yesterday?|Do you like books?|How big is your library?","One time period and unit make responses comparable."),
C("A blank entry appears in yesterday’s log. What should you do?","Check with the recorder.|Fill in zero.|Copy the row above.","Missing information may mean the observation was never written down."),
N("Change 1.08 m to match a table in cm.",108,"Multiply by 100 before comparing lengths."),
C("The same measurement was accidentally entered twice. What should you do?","Verify and remove the duplicate.|Keep both entries.|Round both entries.","Each observation should appear once. Different observations may have the same value."));
const makePlot=(values,labels,answer,why)=>task("plot","Tap each column to add one × per measurement. Tap a full column to clear it.",answer,why,labels,D(values,"Measurements in inches"));
L("Build a line plot","5.DL.B.5","Put equally spaced values on a number line. Stack one × for each observation. A tall stack means that length occurred often.",plot(["1/4","1/2","3/4","1"],[1,2,1,0])+D("1/4, 1/2, 1/2, 3/4","There are two pieces of length 1/2."),
makePlot("1/4, 3/4, 1/2, 3/4",["1/4","1/2","3/4","1"],"1,1,2,0","Put one mark over 1/4 and 1/2, two over 3/4 and none over 1."),
makePlot("3/8, 1/4, 1/8, 1/4, 1/4",["1/8","1/4","3/8","1/2"],"1,3,1,0","1/4 appears three times. 1/8 and 3/8 appear once."),
N("How many inches of ribbon are shown in total?",2,"1/4 + 1/2 + 1/2 + 3/4 = 2.",plot(["1/4","1/2","3/4","1"],[1,2,1,0])),
N("Share the liquid equally among the four cups. How many cups of liquid per cup?","1/2","Two quarter cups and two three-quarter cups total 2 cups. 2 ÷ 4 = 1/2.",plot(["1/4","1/2","3/4"],[2,0,2])));
const birds=paired(["Mon","Tue","Wed"],[3,7,5],[4,4,8]);
L("Compare groups","5.DL.A.1, 4","Read the labels and key. Double bars compare groups side by side. A line graph makes changes over time easy to follow.",paired(["Day 1","Day 2"],[2,5],[3,2])+D("On day 2, red leads by 3","Compare the two bars for that day."),
C("Each tent counted birds. When did the red tent see more than blue?","Tuesday|Monday|Wednesday","On Tuesday red counted 7 and blue counted 4.",birds),
N("On Wednesday, how many more birds did blue see than red?",3,"Blue saw 8 and red saw 5. Subtract.",birds),
C("Which graph best shows how one tent’s bird count changed over 30 days?","Line graph|One tall bar|A list of tent names","Connecting daily values in order highlights changes."),
N("How many birds did the blue tent count over all three days?",16,"4 + 4 + 8 = 16 observations.",birds));
L("Make a data report","5.DL.A.1–3","Name what you counted. Group the observations, build a graph, then state a finding that the numbers support. You can use a small survey of your own.",table(["Vote|Count","Red tent|4","Blue tent|6"])+D("Blue got two more votes.","6 − 4 = 2."),
C("Which title tells the most about a graph of votes for three camp games?","Favorite games of 12 campers|Numbers|Fun at camp","A useful title tells what was measured and who participated."),
C("What question can this graph answer?","Which day had the most sightings in total?|Why did the birds fly?|How old were the birds?","You can add the two counts for each day.",birds),
task("report","Make a chart of trail votes. Enter one tally per trail.", "3,2,1","Lake has 3 votes, Ridge has 2 and Falls has 1. Lake leads Ridge by 1.",["Lake","Ridge","Falls"],D("Lake, Ridge, Lake, Falls, Lake, Ridge")),
C("A survey of six campers found three chose Lake. Which claim fits?","Three campers in this survey chose Lake.|Every camper prefers Lake.|Lake is the longest trail.","A vote tells you about a preference in that group."));

trail("geometry","Geometry","Find your way on a coordinate map and sort shapes by their properties.");
L("Plot a point","5.G.A.1–2","The axes meet at the origin (0, 0). Read a pair as (x, y). First travel right on x. Then move up by y. A zero means stay on that axis.",plane(4,2)+D("(4, 2)","Go 4 right and 2 up."),
point("Mark the tent at (3, 1).",3,1,"Start at zero. Move 3 right and 1 up."),
point("Plot the boat at (0, 4).",0,4,"Stay on the vertical axis and move 4 up."),
point("The cabin is at (1, 2). Plot a firepit 3 units east and 2 north of the cabin.",4,4,"East adds to x and north adds to y. (1 + 3, 2 + 2) = (4, 4)."),
point("Plot a tree 2 units west of (5, 3).",3,3,"Move left 2 and keep the height at 3."));
L("Read a coordinate map","5.G.A.1–2","Trace down to find x and left to find y. Remember what each unit stands for. Points on the same horizontal path have the same y.",plane(2,3)+D("2 east, 3 north","If each step is 10 feet, that’s 20 feet east and 30 north."),
C("Where is the marker?","(1, 4)|(4, 1)|(0, 4)","Read 1 across, then 4 up.",plane(1,4)),
N("Each step is 5 yards. How far north of the origin is the point, in yards?",10,"Use the second coordinate. 2 × 5 = 10.",plane(4,2)),
N("How many steps east from (1, 3) to (5, 3)?",4,"The y values match. Subtract the x coordinates."),
C("Which point is on the horizontal axis?","(3, 0)|(0, 3)|(3, 3)","Its height, y, is zero."));
L("Classify shapes","5.G.B.3–4","Quadrilaterals have four sides. Parallelograms have two pairs of parallel sides. Rectangles have four right angles. Rhombuses have four equal sides. A square meets both tests.",shapes()+D("A is a square","B is a rectangle. C is a rhombus. D is a triangle."),
C("Which shapes are rectangles?","A and B|B only|A and C","A square has four right angles too.",shapes()),
C("Which must every rhombus have?","Four equal sides|Four right angles|Exactly three corners","A rhombus can be slanted. Side lengths define it."),
order("Order from broadest group to most specific.",["Quadrilateral","Parallelogram","Rectangle","Square"],"Each group inherits the earlier properties and adds a new condition."),
C("Which shape is both a rectangle and a rhombus?","Square|Every parallelogram|Triangle","Four equal sides plus four right angles make a square."));
}
