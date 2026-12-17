// bill.js - split the bill between friends

const billText = "193";
const friends = 7;
const wallet = 25;

// ტექსტის გადაქცევა რიცხვად
const bill = Number(billText);

// ნაშთისა და თითოეულის მთელი წილის გამოთვლა
const leftover = bill % friends;
const eachShare = (bill - leftover) / friends;

console.log("მთლიანი ანგარიში:", bill);
console.log("თითოეულის წილი:", eachShare);
console.log("დარჩენილი ნაშთი:", leftover);

// შემოწმება: მეგობრების რაოდენობა ლუწია თუ კენტი
const isEvenFriends = friends % 2 === 0;
console.log("მეგობრების რაოდენობა ლუწია:", isEvenFriends);

// შემოწმება: საკმარისია თუ არა თანხა საფულეში და ანგარიში მეტია თუ არა 0-ზე
const canPay = wallet >= eachShare && bill > 0;
console.log("შემიძლია გადახდა:", canPay);

// Number("ten") შემოწმება
console.log('Number("ten"):', Number("ten"));
// აჩვენებს NaN-ს (Not a Number), რადგან სიტყვა "ten" ციფრებს არ შეიცავს და რიცხვად ვერ გადაიქცევა.

