const people = 5;
const sitaPaid = 2400;
const hariPaid = 6000;
const gitaPaid = 4000;
const ramPaid = 0;
const bikashPaid = 1600;
let total = sitaPaid + hariPaid + gitaPaid + ramPaid;
total = total + bikashPaid;
const share = total / people;
const sitaBalance = sitaPaid - share;
const hariBalance = hariPaid - share;
const gitaBalance = gitaPaid - share;
const ramBalance = ramPaid - share;
const bikashBalance = bikashPaid - share;

const check = sitaBalance + hariBalance + gitaBalance + ramBalance + bikashBalance;

console.log(`Pokhara trip: ${people} people, Rs ${total} in all`);
console.log(`Each share: Rs ${share}`);
console.log(`Sita paid Rs ${sitaPaid}. Balance: Rs ${sitaBalance}`);
console.log(`Hari paid Rs ${hariPaid}. Balance: Rs ${hariBalance}`);
console.log(`Gita paid Rs ${gitaPaid}. Balance: Rs ${gitaBalance}`);
console.log(`Ram paid Rs ${ramPaid}. Balance: Rs ${ramBalance}`);
console.log(`Bikash paid Rs ${bikashPaid}. Balance: Rs ${bikashBalance}`);
console.log(`Balances add up to zero: ${check === 0}`);

// Output 
// $ node practice/five.ts
// Pokhara trip: 5 people, Rs 14000 in all
// Each share: Rs 2800
// Sita paid Rs 2400. Balance: Rs -400
// Hari paid Rs 6000. Balance: Rs 3200
// Gita paid Rs 4000. Balance: Rs 1200
// Ram paid Rs 0. Balance: Rs -2800
// Bikash paid Rs 1600. Balance: Rs -1200
// Balances add up to zero: true