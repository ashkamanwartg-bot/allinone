"use strict";
{
const L=lesson,C=choose,N=num,D=demo;
trail("place","Place Value","Read big numbers and tiny decimals. Discover what changes when a digit moves.");
const digit=(number,target,place)=>task("digit",`Tap the digit in the ${place} place.`,String(target),`The ${place} place holds ${number[target]}. Its value is ${Number((number[target]*[1000,100,10,1,0,.1,.01,.001][target-number.indexOf(".")+4]).toFixed(3))}.`,number);
L("Find the place","5.NBT.A.1, 3","A digit gets its value from its place. Start at the decimal point. Go left for ones and tens, right for tenths, hundredths and thousandths.",chart("34.752",4)+D("5 hundredths = 0.05","The 5 sits two places to the right."),
digit("42.836",3,"tenths"),digit("75.243",4,"hundredths"),digit("613.792",6,"thousandths"),digit("91.508",0,"tens"));
L("Read and build decimals","5.NBT.A.3","Read the whole number, say “and,” then name the part after the point by its last place. Use a zero for each empty place.",chart("6.042",5-1)+D("6 + 4/100 + 2/1000","Six and forty-two thousandths"),
N("Write seven and thirty-five thousandths.",7.035,"The decimal part needs three digits. Put 035 after the point."),
C("Which sum equals 4.607?","4 + 6/10 + 7/1000|4 + 6/100 + 7/1000|4 + 6/10 + 7/100","The 0 holds the hundredths place open."),
N("Build 3 × 100 + 2 × 1 + 8 × 0.01.",302.08,"Combine 300, 2 and 8 hundredths."),
N("Write sixty and nine thousandths.",60.009,"There are no tenths or hundredths, so fill both places with zeros."));
L("Powers of ten","5.NBT.A.1–2","Each place to the left is worth ten times as much. Multiplying by 10 moves every digit one place left. Dividing moves it right. An exponent counts the moves.",D("0.48 × 10² = 48","10² = 10 × 10 = 100")+chart("48.00"),
N("How many times as great is the 6 in 60 as the 6 in 6?",10,"6 tens = 10 × 6 ones."),
N("3.42 × 10³ = ?",3420,"Shift 3 places left. The 3 reaches the thousands place. Fill the ones with 0."),
N("What is 87 ÷ 10²?",0.87,"Divide by 10 twice. 87 → 8.7 → 0.87."),
C("Moving from 400 to 40 makes the 4 worth…","1/10 as much|10 times as much|100 times as much","400 ÷ 10 = 40. One place right is one tenth as much."));
L("Compare and order","5.NBT.A.3","Line up the points. Add zeros at the end of a decimal to match lengths. Read left to right until two digits differ.",D("0.8 > 0.765","0.800 has 8 tenths. 0.765 has 7.")+fraction(8,10),
C("Choose the missing sign.  2.09  □  2.9","<|>|=","2.090 has 0 tenths and 2.900 has 9."),
C("0.540  □  0.54","=|>|<","A final zero adds zero thousandths."),
order("Tap in order from least to greatest.",["4.005","4.05","4.505","4.55"],"Compare 005, 050, 505 and 550 thousandths."),
C("8.223  □  8.22",">|=|<","Compare 223 and 220 thousandths."));
L("Round with a number line","5.NBT.A.4","Find the rounding place. Look one digit to its right. A 5 or more rounds up. Otherwise keep the digit. Drop extra decimal places.",D("3.4   ━━  3.46  ━  3.5","3.46 passes halfway at 3.45. It rounds to 3.5.")+parts(10,6),
N("Round 6.32 to the nearest tenth.",6.3,"The hundredths digit is 2. Keep the 3."),
N("Round 2.785 to the nearest hundredth.",2.79,"The 5 tells you to increase the 8 by one."),
N("Round 19.97 to the nearest whole number.",20,"19.97 is only 0.03 away from 20."),
N("Round 57.43 to the nearest ten.",60,"The ones digit is 7. Round 5 tens up to 6 tens."));

trail("whole","Multiply & Divide","Break down big products, divide into equal groups and make sense of leftovers.");
L("Multiply in parts","5.NBT.B.5","Split a factor into tens and ones. Multiply each part. Add the two partial products.",D("14 × 23","14 × 20 = 280   •   14 × 3 = 42")+D("280 + 42 = 322"),
N("For 36 × 24, what is 36 × 20?",720,"36 × 2 = 72. Multiply that by ten."),
N("What is 36 × 24?",864,"Add 36 × 4 = 144 to 720."),
N("A camp orders 32 packs of 125 beads. How many beads?",4000,"125 × 30 = 3,750 and 125 × 2 = 250. Add them."),
N("Find 47 × 63.",2961,"2,820 + 141 = 2,961."));
L("Long multiplication","5.NBT.B.5","Work from right to left. Carry extra tens to the next place. Start the tens row with a zero, then add both rows.",`<div class="stack">   247\n×   32\n──────\n   494\n  7410\n──────\n  7904</div>`+D("247 × 30 = 7,410","Double 7 to get 14. Write 4 and carry 1."),
N("What is the ones row for 318 × 46?",1908,"6 × 8 = 48. Carry 4. Then 6 × 1 + 4 = 10. Carry 1. Finally 6 × 3 + 1 = 19."),
N("What is the tens row for 318 × 46?",12720,"318 × 4 = 1,272. The 4 stands for 40, so shift one place."),
N("Multiply 318 × 46.",14628,"Add the two rows, 1,908 + 12,720."),
N("Find 406 × 125.",50750,"The rows are 2,030, 8,120 and 40,600."));
L("Divide by two digits","5.NBT.B.6","Estimate a group count. Subtract easy multiples of the divisor. Add the groups and multiply back to check.",D("864 ÷ 24","30 groups use 720. 144 left.")+D("144 ÷ 24 = 6","30 + 6 = 36 groups. 36 × 24 = 864."),
N("How many groups of 18 fit in 360?",20,"18 × 2 = 36, so 18 × 20 = 360."),
N("Find 936 ÷ 18.",52,"50 groups use 900. Two more use 36."),
N("Split 3,744 cards equally among 24 teams. How many per team?",156,"100 teams’ worth of 24 uses 2,400. Another 50 groups use 1,200. Six groups use 144. That makes 156 per team."),
N("Find 5,616 ÷ 36.",156,"36 × 150 = 5,400. Another 6 groups use 216."));
L("What about leftovers?","5.NBT.B.6","Multiply back and add the remainder. It must be smaller than the divisor. Read the story to decide whether to keep the leftover or count another group.",D("95 ÷ 12 = 7 R11","7 × 12 + 11 = 95")+D("8 vans","If everyone needs a ride, the last 11 need a van."),
N("There are 157 patches and 12 per pack. How many full packs?",13,"13 × 12 = 156. The last patch cannot fill another pack."),
N("What is the remainder in 487 ÷ 15?",7,"32 × 15 = 480. The difference is 7."),
N("A boat seats 16. How many trips for 185 campers?",12,"11 trips carry 176. The remaining 9 need one more trip."),
C("158 ÷ 14 gives which result?","11 R4|10 R18|12 R2","14 × 11 + 4 = 158. A remainder of 18 could make another group."));

trail("fraction","Fractions","Build equal parts, work with mixed numbers and tackle all four operations.");
const shade=(a,b,target,why)=>task("shade",`Shade ${a} of the strip using ${b} equal parts.`,String(target),why,b);
L("Equivalent fractions","5.NF.A.1, 5.NF.B.5","The denominator counts equal parts in one whole. The numerator counts selected parts. Multiply or divide both by the same nonzero number to keep the size.",fraction(1,2,3,6)+D("1/2 = 3/6","Three sixths reach the same point."),
shade("1/2",8,4,"4 of 8 equal pieces fill half the strip."),shade("2/3",9,6,"Each third takes up 3 pieces. Two thirds need 6."),
C("Reduce 18/24 to simplest form.","3/4|6/8|2/3","Divide both numbers by 6. 6/8 has the same value but still has a common factor of 2."),
N("What numerator makes 5/6 = ?/30?",25,"The denominator grew by a factor of 5. Multiply the numerator by 5, too."));
L("Mixed numbers","5.NF.A.1","A mixed number joins whole units and a fraction. Count the parts in the wholes first. To go back, divide the numerator by the denominator.",parts(4,4)+parts(4,3)+D("1 3/4 = 7/4","4 fourths + 3 fourths = 7 fourths."),
N("How many fifths make 2 3/5?",13,"Each whole has 5 fifths. 2 × 5 + 3 = 13."),
C("Write 17/6 as a mixed number.","2 5/6|3 1/6|2 1/6","Two full groups use 12 sixths. Five sixths remain."),
C("Which improper fraction is 3 2/7?","23/7|21/7|17/7","3 × 7 + 2 = 23 sevenths."),
C("Write 29/8 as a mixed number.","3 5/8|4 3/8|3 1/8","29 = 3 × 8 + 5."));
L("Add unlike fractions","5.NF.A.1–2","Rename both fractions with the same denominator. Count the new equal pieces by adding their numerators. Keep the denominator.",fraction(1,2,1,3)+D("1/2 + 1/3","3/6 + 2/6 = 5/6")+parts(6,5),
N("What is the smallest common denominator for 1/4 and 1/6?",12,"Multiples of 4 include 4, 8 and 12. Multiples of 6 include 6 and 12."),
N("1/4 + 1/6 = ?","5/12","3/12 + 2/12 = 5/12."),
N("You walk 2/3 mile and then 3/4 mile. How many miles in all?","17/12","8/12 + 9/12 = 17/12, or 1 5/12 miles."),
N("3/5 + 3/10 = ?","9/10","6/10 + 3/10 = 9/10."));
L("Subtract and regroup","5.NF.A.1–2","Find a common denominator. If you need more pieces to subtract, trade a whole for an equal fraction such as 6/6.",fraction(1,3,1,2)+D("2 1/3 − 1/2","2 2/6 = 1 8/6. Take 3/6 to get 1 5/6."),
N("5/6 − 1/3 = ?","1/2","5/6 − 2/6 = 3/6 = 1/2."),
N("You have 2 1/4 yards of cord. Cut off 5/8 yard. How many yards remain?","13/8","2 2/8 = 1 10/8. Take 5/8 to leave 1 5/8."),
N("3 1/6 − 1 3/4 = ?","17/12","3 2/12 = 2 14/12. Subtract 1 9/12 to leave 1 5/12."),
N("7/8 − 1/3 = ?","13/24","21/24 − 8/24 = 13/24."));
L("Estimate with benchmarks","5.NF.A.2","Compare each amount with 0, 1/2 or 1. A sum of two positive parts must exceed each part. A difference must be smaller than the starting amount.",D("7/8 + 4/9 ≈ 1 1/2","7/8 is close to 1 and 4/9 is close to 1/2.")+fraction(7,8,4,9),
C("Which is closest to 1/2?","5/11|1/9|9/10","Half of 11 is 5.5, close to 5."),
C("Why can’t 1/2 + 3/8 be 4/10?","4/10 is less than 1/2.|4/10 is greater than 1.|The answer must be a whole number.","Adding 3/8 must increase the amount above 1/2."),
C("Estimate 2 1/10 + 1 8/9 to the nearest whole.","4|3|5","About 2 plus about 2 gives 4."),
C("Estimate 11/12 − 4/9.","About 1/2|About 1|About 0","Think 1 minus about 1/2."));
L("Share equally","5.NF.B.3","The fraction bar means division. To share a whole among several campers, cut it into that many equal pieces. Give everyone one piece from each whole.",parts(3,1)+parts(3,1)+D("2 ÷ 3 = 2/3","Two loaves, three people. Each gets two thirds of a loaf."),
N("Share 3 pies among 5 campers. How much pie per camper?","3/5","Each camper gets one fifth from each of three pies."),
N("Share 11 liters among 4 bottles. How many liters per bottle?","11/4","11 ÷ 4 = 2 3/4. Four portions give 11 liters."),
C("Between which whole numbers is 23/6?","3 and 4|2 and 3|4 and 5","18/6 is 3 and 24/6 is 4."),
N("Share 7 feet of ribbon equally among 3 flags. How many feet each?","7/3","7 ÷ 3 = 2 1/3 feet."));
L("Multiply fractions","5.NF.B.4, 6","“Of” can mean multiply. Divide by the denominator and take the number of parts on top. For two fractions, multiply the tops together and the bottoms together.",tiles(3,4,2,3)+D("2/3 × 3/4 = 6/12 = 1/2","Six of twelve little tiles have both colors."),
N("What is 2/5 of 20 miles?",8,"20 ÷ 5 = 4 miles per fifth. Take 2 fifths."),
N("Find 3/4 × 2/5.","3/10","3 × 2 over 4 × 5 gives 6/20 = 3/10."),
N("A mat is 2/3 yard long and 5/6 yard wide. Find its area in square yards.","5/9","Divide a unit square into 3 × 6 equal rectangles. The mat covers 10 of the 18 parts, or 5/9."),
N("Find 4/7 of 3/8.","3/14","12/56 reduces to 3/14."));
L("Scale and resize","5.NF.B.5–6","For a positive starting length, a factor above 1 makes it longer. A factor between 0 and 1 makes it shorter. Change mixed numbers to fractions before multiplying.",D("6 × 3/2 = 9","Three halves of 6 give 3 groups of 3.")+fraction(4,6,6,6),
C("Which makes a 12-inch picture wider?","× 7/6|× 5/6|× 6/6","7/6 is more than one full copy."),
C("What does multiplying by 9/9 do?","Keeps the same size|Makes it 9 times as large|Shrinks it","9/9 is exactly 1."),
N("Each canoe needs 1 1/2 yards of tape. How many yards for 2 1/2 times that amount?","15/4","3/2 × 5/2 = 15/4 = 3 3/4."),
N("What is 3/4 of a 2 2/3 yard rope, in yards?",2,"3/4 × 8/3 = 24/12 = 2."));
L("Divide with unit fractions","5.NF.B.7","Count how many small pieces fit, or split one small piece into even smaller equal shares. Check by multiplying your answer by the divisor.",parts(4,4)+parts(4,4)+D("2 ÷ 1/4 = 8","Each whole has four quarters.")+D("1/4 ÷ 2 = 1/8","Split one quarter in half."),
N("How many 1/3-cup scoops fill 4 cups?",12,"Three scoops per cup times 4 cups gives 12."),
N("Split 1/5 pound into 3 equal bags. How many pounds per bag?","1/15","Cut each fifth in three. Each piece is 1/15 of a pound."),
N("A 1/2-mile trail is divided into 6 equal stretches. How many miles per stretch?","1/12","1/12 × 6 = 6/12 = 1/2 mile."),
N("How many 1/8-yard pieces fit in 3 yards?",24,"8 eighths in each of 3 yards gives 24 pieces."));
L("Extra • Divide any fractions","Extension","Count how many of the second amount fit into the first. Multiplying by the flipped divisor gives that count. A divisor must be greater than zero in these problems.",fraction(3,4,1,2)+D("3/4 ÷ 1/2 = 3/4 × 2/1","One whole half and half of another fit. That’s 1 1/2."),
N("2/3 ÷ 2/9 = ?",3,"6 ninths contain three groups of 2 ninths."),
N("5/8 ÷ 3/4 = ?","5/6","5/8 × 4/3 = 20/24 = 5/6."),
N("How many 3/4-cup portions fit in 2 1/4 cups?",3,"9/4 ÷ 3/4 = 9/4 × 4/3 = 3."),
N("1 1/2 ÷ 2/5 = ?","15/4","3/2 × 5/2 = 15/4."));

trail("decimal","Decimals","Use coins, grids and place value to calculate with tenths and hundredths.");
L("Add decimals","5.NBT.B.7","Line up decimal points so equal places meet. Fill empty places with zeros and regroup every 10 smaller units as 1 bigger unit.",chart("2.70")+chart("0.45")+D("2.70 + 0.45 = 3.15","11 tenths make one whole and one tenth."),
N("1.2 + 0.05 = ?",1.25,"1.20 plus 5 hundredths is 1.25."),
N("6.86 + 2.59 = ?",9.45,"86 + 59 hundredths make 1.45. Add 8."),
N("Add $3.75, $8 and $1.45. How many dollars?",13.2,"3.75 + 1.45 = 5.20. Add 8.00 to get 13.20."),
N("0.62 + 4.8 = ?",5.42,"0.62 + 4.80 = 5.42."));
L("Subtract decimals","5.NBT.B.7","Line up the points. Trade one whole for ten tenths, or a tenth for ten hundredths, whenever you need smaller units.",D("5.00 − 2.68","500 cents − 268 cents = 232 cents")+D("$2.32"),
N("2.8 − 0.45 = ?",2.35,"Use 2.80. Take 45 hundredths from 80."),
N("10 − 6.37 = ?",3.63,"Count up 0.63 to reach 7, then 3 more to 10."),
N("A board costs $12.95. What change do you get from $20, in dollars?",7.05,"Add 5 cents to get to 13 dollars, then add 7 dollars."),
N("5.04 − 1.8 = ?",3.24,"Subtract 180 hundredths from 504."));
L("Multiply decimals","5.NBT.B.7","Multiply as whole numbers, then name the size of the parts. A tenth times a tenth makes a hundredth. Estimate to check the point.",tiles(10,10,6,4)+D("0.6 × 0.4 = 0.24","24 of the 100 squares overlap."),
N("0.3 × 0.7 = ?",0.21,"3 tenths × 7 tenths = 21 hundredths."),
N("2.4 × 1.5 = ?",3.6,"24 × 15 = 360 hundredths, or 3.60."),
N("A stamp costs $0.85. How many dollars for 12?",10.2,"Ten cost $8.50 and two cost $1.70."),
N("3.2 × 0.8 = ?",2.56,"32 times 8 gives 256 hundredths."));
L("Divide decimals","5.NBT.B.7","Give both amounts the same units. Multiply both by the same power of ten to make the divisor whole. The number of groups stays the same.",D("1.50 ÷ 0.25","150 cents ÷ 25 cents = 6")+parts(6,6),
N("4.8 ÷ 6 = ?",0.8,"48 tenths split into 6 groups give 8 tenths each."),
N("How many $0.35 pencils can you buy with $4.20?",12,"420 ÷ 35 = 12."),
N("6.3 ÷ 0.9 = ?",7,"63 tenths divided by 9 tenths equals 7."),
N("5.25 ÷ 1.5 = ?",3.5,"52.5 ÷ 15 = 3.5. Check that 3.5 × 1.5 = 5.25."));
}
