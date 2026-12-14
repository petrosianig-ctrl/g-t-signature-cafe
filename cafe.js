// G & T Signature Cafe
// კაფის შეკვეთების მართვის პროგრამა

console.log("G & T Signature Cafe is open");

// STEP 2 - Order variables

const cafeName = "G & T Signature Cafe";
const slogan = "Two hearts. One coffee story.";
const customer = "Giorgi";

const drink = "Latte";
const dessert = "Cheesecake";

const lattePrice = 6;
const cheesecakePrice = 9;

let cupCount = 1;
let dessertCount = 0;
let totalPrice = lattePrice;
let isPaid = false;

// STEP 3 - Order card

console.log("------------------------------");
console.log("       " + cafeName);
console.log("------------------------------");

console.log("Customer: " + customer);
console.log("Order: " + cupCount + " x " + drink);
console.log("Total: " + totalPrice + " GEL");
console.log("Paid: " + isPaid);

console.log("------------------------------");

// STEP 4 - Data types

console.log("--- Data Types ---");

console.log(typeof customer, typeof cupCount, typeof isPaid);

// STEP 5 - Template Literal

console.log(`
================================
     ${cafeName}
================================

Customer: ${customer}
Order: ${cupCount} x ${drink}
Total: ${totalPrice} GEL
Paid: ${isPaid}

================================
`);

// STEP 6 - Update order

dessertCount = dessertCount + 1;
totalPrice = totalPrice + cheesecakePrice;
isPaid = true;

console.log(`
================================
       ORDER UPDATED
================================

Customer: ${customer}

Coffee: ${cupCount} x ${drink}
Dessert: ${dessertCount} x ${dessert}

Total: ${totalPrice.toFixed(2)} GEL
Paid: ${isPaid}

================================
`);


// STEP 7 - Premium receipt

// Terminal colors
const gold = "\x1b[38;2;218;179;112m";
const white = "\x1b[97m";
const green = "\x1b[92m";
const gray = "\x1b[90m";
const pink = "\x1b[95m";
const bold = "\x1b[1m";
const reset = "\x1b[0m";

// Receipt information
const receiptNumber = "0001";
const paymentStatus = isPaid ? "PAID" : "UNPAID";

// Receipt design
console.log(`
${gold}
╔══════════════════════════════════════════════╗
║                                              ║
║                   ♡  ♡                       ║
║                                              ║
║                  (  (  (                     ║
║                   )  )  )                    ║
║                .----------.                  ║
║                |          |__)               ║
║                |          |                  ║
║                 '--------'                   ║
║               ~~~~~~~~~~~~~~                 ║
║                                              ║
║                   G & T                      ║
║                                              ║
║          S I G N A T U R E  C A F E          ║
║                                              ║
║         Two hearts. One coffee story.        ║
║                  EST. 2026                   ║
║                                              ║
╚══════════════════════════════════════════════╝

             ✦ PREMIUM RECEIPT ✦

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${white}
  Cafe:          ${cafeName}
  Receipt No:    #${receiptNumber}
  Customer:      ${customer}
${gold}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  PRODUCT                                  PRICE

────────────────────────────────────────────────
${white}
  ${cupCount} x ${drink.padEnd(29)}${(cupCount * lattePrice).toFixed(2)} GEL

  ${dessertCount} x ${dessert.padEnd(29)}${(dessertCount * cheesecakePrice).toFixed(2)} GEL
${gold}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

${bold}  TOTAL:                           ${totalPrice.toFixed(2)} GEL${reset}

${gold}────────────────────────────────────────────────

  Payment status: ${isPaid ? green : pink}${paymentStatus}${reset}

${gold}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

                 ★ ★ ★ ★ ★

${bold}              Thank you, ${customer}!${reset}

${gray}       Made with coffee. Inspired by love.
           We hope to see you again!

${gold}          ▌│█║▌║▌│█│║▌║▌║█│▌

             0001 - G&T - 2026

${pink}              ♡ G & T FOREVER ♡

${gold}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${reset}
`);
