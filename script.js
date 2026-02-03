let number = 7;

if (number > 0) {
  console.log("Positive");
} else if (number < 0) {
  console.log("Negative");
} else {
  console.log("Zero");
}

let day = 3;

switch (day) {
  case 1:
    console.log("Sunday");
    break;
  case 2:
    console.log("Monday");
    break;
  case 3:
    console.log("Tuesday");
    break;
  case 4:
    console.log("Wednesday");
    break;
  case 5:
    console.log("Thursday");
    break;
  case 6:
    console.log("Friday");
    break;
  case 7:
    console.log("Saturday");
    break;
  default:
    console.log("Invalid day");
}

for (let i = 1; i <= 5; i++) {
  console.log("for:", i);
}

let i = 1;
while (i <= 5) {
  console.log("while:", i);
  i++;
}

let j = 1;
do {
  console.log("do...while:", j);
  j++;
} while (j <= 5);

for (let k = 1; k <= 5; k++) {
  if (k === 3) break;
  console.log("break demo:", k);
}

for (let k = 1; k <= 5; k++) {
  if (k === 3) continue;
  console.log("continue demo:", k);
}

let globalVar = "I'm global!";

function scopeExample() {
  let localVar = "I'm local!";
  console.log(globalVar);
  console.log(localVar);
}

scopeExample();
console.log(globalVar);
