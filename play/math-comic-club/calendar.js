// What each class is studying, week by week. Copied on 2026-12-23 from the unit calendars that
// Montgomery Township School District (NJ) publishes at montgomerytsd-public.rubiconatlas.org.
// To add an issue for the next unit, write its chapters in g5.js, g7.js or g8.js and give the unit an `issue`.
(globalThis.MC ??= {}).CLASSES = {
  5: {
    course: "Math 5", school: "Grade 5", series: "Snack Factory", hero: "biscuit", foe: "remy",
    source: "https://montgomerytsd-public.rubiconatlas.org/course-map/27/unit-calendar/year?yearId=2027",
    units: [
      ["Understanding Place Value", "2026-09-03", "2026-09-20"], ["Adding and Subtracting Decimals", "2026-09-21", "2026-10-04"],
      ["Multiplying Multi-Digit Whole Numbers", "2026-10-05", "2026-10-25"], ["Multiplying Decimals", "2026-10-26", "2026-11-29"],
      ["Dividing Whole Numbers", "2026-11-30", "2027-01-03", "issue"], ["Dividing Decimals", "2027-01-04", "2027-01-31"],
      ["Adding and Subtracting Fractions and Mixed Numbers", "2027-02-01", "2027-02-28"], ["Multiplying Fractions and Mixed Numbers", "2027-03-01", "2027-03-14"],
      ["Dividing Fractions and Mixed Numbers", "2027-03-15", "2027-04-18"], ["Measurement", "2027-04-19", "2027-05-02"],
      ["Understanding Volume", "2027-05-03", "2027-05-09"], ["Classifying 2-Dimensional Figures", "2027-05-10", "2027-05-16"],
      ["Coordinate Plane, Patterns and Relationships", "2027-05-17", "2027-05-23"], ["Represent and Interpret Data", "2027-05-24", "2027-06-06"],
      ["Algebra: Patterns and Relationships", "2027-06-07", "2027-06-20"],
    ],
  },
  7: {
    course: "Math 7 Integrated", school: "Grade 7", series: "Zipline Pizza", hero: "kit", foe: "flatly",
    source: "https://montgomerytsd-public.rubiconatlas.org/course-map/4262/unit-calendar/year?yearId=2027",
    units: [
      ["Rational Numbers", "2026-09-03", "2026-09-27"], ["Expressions, Equations and Inequalities", "2026-09-28", "2026-11-22"],
      ["Probability and Data Analysis", "2026-11-23", "2026-12-13"], ["Graphing and Writing Linear Equations", "2026-12-14", "2027-01-24", "issue"],
      ["Percents, Ratios and Proportional Relationships", "2027-01-25", "2027-03-21"], ["Geometry", "2027-03-22", "2027-04-25"],
      ["Additional 8th Grade Standards", "2027-05-03", "2027-06-22"],
    ],
  },
  8: {
    course: "Algebra 1 (8)", school: "Grade 8", series: "The Thing That Doubled", hero: "octavia", foe: "blip",
    source: "https://montgomerytsd-public.rubiconatlas.org/course-map/4263/unit-calendar/year?yearId=2027",
    units: [
      ["Equations and Inequalities", "2026-09-07", "2026-10-04"], ["Introduction to Functions", "2026-10-05", "2026-11-08"],
      ["Linear Functions", "2026-11-09", "2026-12-06"], ["Nonlinear Functions", "2026-12-07", "2026-12-27", "issue"],
      ["Polynomials", "2027-01-04", "2027-01-31"], ["Solving Quadratics", "2027-02-08", "2027-03-07"],
      ["Graphing Quadratics", "2027-03-08", "2027-04-04"], ["Data and Statistics", "2027-04-12", "2027-05-09"], ["Geometry", "2027-05-10", "2027-06-06"],
    ],
  },
};
// The unit a class is in on a day (YYYY-MM-DD). In a gap between units it stays on the one that just ended.
MC.unitOn = (grade, day) => {
  const units = MC.CLASSES[grade].units, i = units.findLastIndex(u => u[1] <= day);
  return Math.max(i, 0);
};
