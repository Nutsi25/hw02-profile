// ეს ფაილი ქმნის ჩემს პროფილის ბარათს და ბეჭდავს მას კონსოლში

// const: ფაქტები, რომლებიც არ იცვლება
const name = "Nutsi";
const city = "Tbilisi";

// let: ფაქტები, რომლებიც იცვლება
let age = 35;
let lecturesDone = 1;
let isLearningJS = true;

// ცვლადის მნიშვნელობის შეცვლა: ახალი ლექცია გავიარე
lecturesDone = lecturesDone + 1;

// ბარათი template literal-ებით
console.log(`=== პროფილის ბარათი ===`);
console.log(`სახელი: ${name}`);
console.log(`ქალაქი: ${city}`);
console.log(`ასაკი: ${age}`);
console.log(`გავლილი ლექციები: ${lecturesDone}`);
console.log(`ვსწავლობ JavaScript-ს: ${isLearningJS}`);

// typeof სამი ცვლადისთვის
console.log(`typeof name: ${typeof name}`);
console.log(`typeof age: ${typeof age}`);
console.log(`typeof isLearningJS: ${typeof isLearningJS}`);
