// ჩემი პროფილის ბარათი
const userName = "სოფიკო"
console.log(typeof userName)
const city = "ქარელ"
let userAge = 28
console.log(typeof userAge)
let completedLectures = 2
const isLearningJS = true;
console.log(typeof isLearningJS);

console.log(`გამარჯობა, მე ვარ ${userName}`)
console.log(`მე ვცხოვრობ ქალაქ ${city}ში`)
console.log(`ვარ ${userAge} წლის`)
console.log(`ვსწავლობ JavaScript-ს: ${isLearningJS}`);
// გავლილი და გასავლელი ლექციების რაოდენობა
console.log(`ამ ეტაპზე გავიარე ${completedLectures} ლექცია`)
completedLectures = completedLectures + 4
console.log(`თვის ბოლოს გავლილი მექნება ${completedLectures} ლექცია`)
