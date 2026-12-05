// The twelve sabotaged sentences. Each one is an ordinary sentence with a
// single word quietly changed by exactly one letter, which turns the whole
// scene absurd. `at` is the position of the changed letter inside `bad`.
export const CASES = [
  { text: "The cat drank the silk from its bowl", bad: "silk", good: "milk", at: 0,
    note: "Cats drink milk. Silk is for scarves, not supper." },
  { text: "The ship sailed slowly across the tea", bad: "tea", good: "sea", at: 0,
    note: "Ships cross the sea. Nobody sails across a cup of tea." },
  { text: "Grandma knitted a warm scare for winter", bad: "scare", good: "scarf", at: 4,
    note: "A scarf keeps you warm. A scare just makes you jump." },
  { text: "He kicked the ball straight into the goat", bad: "goat", good: "goal", at: 3,
    note: "Goals win matches. Goats only eat the net." },
  { text: "She read her book by the lamb", bad: "lamb", good: "lamp", at: 3,
    note: "A lamp gives light to read by. A lamb gives wool." },
  { text: "The chef tasted the soap and nodded", bad: "soap", good: "soup", at: 2,
    note: "Chefs taste soup. Soap is for the washing up." },
  { text: "Rain fell on the root all night long", bad: "root", good: "roof", at: 3,
    note: "Rain lands on the roof. Roots stay underground." },
  { text: "The dog buried its bone in the card", bad: "card", good: "yard", at: 0,
    note: "Dogs bury bones in the yard, not in birthday cards." },
  { text: "The bee made honey in the dive", bad: "dive", good: "hive", at: 0,
    note: "Bees keep honey in a hive. A dive is for swimming pools." },
  { text: "The baby drank happily from a battle", bad: "battle", good: "bottle", at: 1,
    note: "Babies drink from a bottle. Battles are much noisier." },
  { text: "Soft snow covered the down by morning", bad: "down", good: "town", at: 0,
    note: "Snow covers the town. Down is what pillows are stuffed with." },
  { text: "A spider spun a wed in the corner", bad: "wed", good: "web", at: 2,
    note: "Spiders spin a web. Wed is what couples do in church." },
];

// Three decoy letters to sit beside the true one on the repair tiles.
export const DECOYS = {
  m: ["s", "b", "p"], s: ["t", "c", "r"], f: ["e", "t", "k"], l: ["t", "d", "r"],
  p: ["b", "t", "g"], u: ["a", "o", "e"], h: ["d", "b", "w"], y: ["c", "g", "h"],
  o: ["a", "e", "i"], t: ["d", "b", "p"], b: ["d", "p", "g"],
};
