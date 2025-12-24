// Portfolio-4: Rainfall Averages
// Author: Joshua Adeyemi
// Date: 2025-12-23

const aprilRainfall: number[] = new Array(5);
const mayRainfall: number[] = new Array(5);
const juneRainfall: number[] = new Array(5);
let i: number;
let sum: number;
let overallSum: number = 0;

// Input and calculate April
sum = 0;
for (i = 0; i < 5; i++) {
  aprilRainfall[i] = Number(prompt(`Enter April rainfall ${i + 1}:`));
  sum += aprilRainfall[i];
}
const aprilAvg = sum / 5;
overallSum += sum;

// Input and calculate May
sum = 0;
for (i = 0; i < 5; i++) {
  mayRainfall[i] = Number(prompt(`Enter May rainfall ${i + 1}:`));
  sum += mayRainfall[i];
}
const mayAvg = sum / 5;
overallSum += sum;

// Input and calculate June
sum = 0;
for (i = 0; i < 5; i++) {
  juneRainfall[i] = Number(prompt(`Enter June rainfall ${i + 1}:`));
  sum += juneRainfall[i];
}
const juneAvg = sum / 5;
overallSum += sum;

// Overall average
const overallAvg = overallSum / 15;

// Output
console.log(`Average rainfall for April is ${aprilAvg} mm`);
console.log(`Average rainfall for May is ${mayAvg} mm`);
console.log(`Average rainfall for June is ${juneAvg} mm`);
console.log(`The average rainfall for all three months is ${overallAvg} mm`);
