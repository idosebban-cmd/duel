import type { QuizFile } from '../../types'

export default {
  title: "Numbers, Shapes & Patterns",
  emoji: "🔢",
  blurb: "Honeycomb, secret codes in sunflowers and a number that never ends.",
  questions: [
    {
      q: "Why do bees build their honeycomb out of hexagons?",
      hint: "Hexagons have six sides. Try to fit circles together and look at the gaps.",
      answer: { text: "They fit together with no gaps", why: "Hexagons pack together perfectly and use less wax than squares or triangles would for the same space.", fact: "A football has hexagons on it too, mixed with pentagons." },
      decoys: [
        { text: "They look like the shape of a bee", why: "Bees aren't shaped like hexagons. It's about saving wax and space.", fact: "The Giant's Causeway in Northern Ireland has about 40,000 stone columns, and most have six sides." },
        { text: "They keep the honey from getting cold", why: "Bees keep warm by shivering together. The shape is about saving wax and space.", fact: "Dry mud often cracks into shapes with five or six sides." },
        { text: "They are stronger than any other shape", why: "Hexagons are strong, but triangles are even stiffer. It's about saving wax.", fact: "Scientists have trained bees to understand the idea of zero!" },
      ],
    },
    {
      q: "What is special about the number pi, which starts 3.14?",
      hint: "People have used giant computers to look for its last number.",
      answer: { text: "It goes on for ever", why: "Pi tells you how many times a circle's width fits round its edge. Its digits never end and never settle into a repeating pattern.", fact: "One man recited 70,000 digits of pi from memory. It took him about ten hours." },
      decoys: [
        { text: "It is the biggest number", why: "It's just a bit more than three! There isn't a biggest number. You can always add one.", fact: "A 1 with 100 zeros after it is called a googol. The name was made up by a nine-year-old boy." },
        { text: "It changes every year", why: "Pi is always the same, for every circle in the world.", fact: "Pi Day is on 14 March, because Americans write that date as 3/14." },
        { text: "It only works for small circles", why: "It works for every circle, from a coin to a planet.", fact: "The Egyptians had a good guess at pi nearly 4,000 years ago." },
      ],
    },
    {
      q: "Which shape is the strongest for building, because it can't be squashed out of shape?",
      hint: "Look at cranes, bridges and bicycle frames.",
      answer: { text: "A triangle", why: "If you push on a triangle, its sides hold each other in place. That's why you see so many in bridges.", fact: "The Eiffel Tower is full of triangles." },
      decoys: [
        { text: "A square", why: "A square made from sticks can lean over and fold flat.", fact: "A square with a diagonal stick is really two triangles." },
        { text: "A pentagon", why: "It has five sides, and it wobbles if the corners are loose.", fact: "If you cut an apple in half sideways, you'll find a five-pointed star." },
        { text: "A rectangle", why: "It's great for doors and books, but it can lean over.", fact: "A4 paper has a clever shape. Fold it in half, and the new shape has the same proportions." },
      ],
    },
    {
      q: "What pattern do the seeds in a sunflower make?",
      hint: "Follow them with your finger from the middle to the edge.",
      answer: { text: "Spirals", why: "The seeds curl out in two sets of spirals, one each way. It's the best way to pack them in.", fact: "If you count the spirals, you often get numbers from a special list: 1, 1, 2, 3, 5, 8, 13, 21, 34, 55." },
      decoys: [
        { text: "Squares", why: "Nature doesn't make many squares, but salt crystals are little cubes.", fact: "In the special list, you add the last two numbers to get the next one." },
        { text: "Stripes", why: "The seeds themselves are often stripy, but the pattern in the flower curls.", fact: "One sunflower can have up to 2,000 seeds." },
        { text: "Stars", why: "Lots of flowers look like stars, but the seeds follow another pattern.", fact: "Pineapples and pine cones have the same kind of pattern." },
      ],
    },
    {
      q: "What does 'symmetry' mean?",
      hint: "Fold a paper butterfly down the middle.",
      answer: { text: "One half matches the other", why: "If you can fold a shape so that both sides match, it's symmetrical. Your face nearly is.", fact: "A starfish has five matching parts." },
      decoys: [
        { text: "Every side is the same length", why: "That's true of a square, but a butterfly is symmetrical too.", fact: "The Taj Mahal looks almost the same on the left and the right." },
        { text: "The shape has no corners", why: "Circles have no corners, but that isn't what it means.", fact: "A circle can be folded in half in any direction and still match." },
        { text: "It gets bigger and bigger", why: "That's growing, not matching.", fact: "A flatfish starts life looking the same on both sides, and then one eye moves across!" },
      ],
    },
    {
      q: "Who invented the number system that we use, with a zero?",
      hint: "It's the country where chess began as well.",
      answer: { text: "Mathematicians in India", why: "They used the digits 0 to 9 and put them in places for ones, tens and hundreds. Arab scholars then spread the idea.", fact: "Without zero, it's very hard to tell 5 from 50 or 500." },
      decoys: [
        { text: "Emperors in ancient Rome", why: "The Romans used letters, such as X for ten and V for five. They had no zero.", fact: "In Roman numerals, 2027 is MMXXVII." },
        { text: "Explorers from Norway", why: "They travelled a long way, but they didn't invent our numbers.", fact: "Vikings cut their own letters, called runes, into wood and stone." },
        { text: "Traders in old China", why: "China had a clever number system too, but ours came from another land.", fact: "In old China, people did sums with little rods laid out on a board." },
      ],
    },
    {
      q: "If you toss a fair coin and get heads five times in a row, what comes next?",
      hint: "Does the coin remember what it did before?",
      answer: { text: "Heads or tails, just as likely", why: "A coin has no memory. Each toss is a new start, so it's still half and half.", fact: "In a class of 23 children, it's more likely than not that two share a birthday." },
      decoys: [
        { text: "Tails, because it is its turn", why: "It feels like it should be, but the coin doesn't take turns.", fact: "The opposite sides of a dice always add up to seven." },
        { text: "Heads, because it's on a roll", why: "Five in a row was just luck.", fact: "There are more ways to shuffle a pack of cards than there are atoms on Earth." },
        { text: "It will land on its edge", why: "That can happen, but it's very, very rare.", fact: "Scientists worked out that one American coin lands on its edge about once in 6,000 tosses." },
      ],
    },
    {
      q: "What is a Möbius strip?",
      hint: "You can make one from paper with a single twist.",
      answer: { text: "A loop with only one side", why: "Twist a strip of paper once and tape the ends. Draw a line along it, and you'll get back to the start having covered 'both' sides!", fact: "If you cut it along the middle, you don't get two loops. You get one big one." },
      decoys: [
        { text: "A ruler that can bend round corners", why: "There are bendy rulers, but this is a loop with a trick.", fact: "The recycling sign looks like a Möbius strip." },
        { text: "A line that never touches another one", why: "Those are called parallel lines, like train tracks.", fact: "Some factory belts were made with this twist, so that they wore out evenly." },
        { text: "A row of numbers in a secret order", why: "It's a shape, not a list.", fact: "It's named after a German who studied it in 1858." },
      ],
    },
    {
      q: "What number do you get if you add up all the numbers from 1 to 10?",
      hint: "Try pairs: 1 and 10, 2 and 9, 3 and 8.",
      answer: { text: "55", why: "There are five pairs, and each makes 11. Five elevens are 55.", fact: "The mathematician Gauss used this trick as a boy to add 1 to 100 in moments. The answer is 5,050." },
      decoys: [
        { text: "45", why: "That's what you get if you add 1 to 9. You missed the 10!", fact: "Multiply a number from 1 to 10 by 9, then add the digits of the answer. You always get 9!" },
        { text: "50", why: "It's close! Check the pairs again.", fact: "The word 'hundred' once meant 120 in some places." },
        { text: "100", why: "That's ten tens, but most of these numbers are smaller than ten.", fact: "A palindrome number, such as 121, reads the same both ways." },
      ],
    },
    {
      q: "Why are manhole covers usually round?",
      hint: "What could happen if you turned a square one on its corner?",
      answer: { text: "A round one can't fall down the hole", why: "A circle is the same width all the way across, so it can never slip through. A square one could drop in corner first.", fact: "In Japan, manhole covers have beautiful pictures on them, and people collect photos of them." },
      decoys: [
        { text: "Round holes are quicker to dig", why: "Round or square, digging is hard work. It's about the lid not falling in.", fact: "Some manhole covers weigh as much as a grown-up." },
        { text: "Round metal costs nothing to make", why: "Metal always costs something. But round lids are easy to roll along.", fact: "There's a shape with curved sides, called a Reuleaux triangle, that is the same width all round. A 50p coin works in a similar way." },
        { text: "Cars would bump on square corners", why: "Square covers do exist, and cars drive over them just fine.", fact: "In some races, manhole covers are welded down, so that fast cars don't suck them up." },
      ],
    },
  ],
} satisfies QuizFile
