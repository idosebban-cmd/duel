import type { QuizFile } from '../../types'

export default {
  title: "The Stone Age",
  emoji: "🦣",
  blurb: "Frozen travellers, houses of mammoth bone and flutes made from tusks.",
  questions: [
    {
      q: "Why is it called the Stone Age?",
      hint: "What were the best tools made from?",
      answer: { text: "People used stone to make tools", why: "They chipped sharp edges on flint to cut meat, scrape skins and make spears. Nobody knew how to use metal yet.", fact: "The Stone Age lasted for more than three million years. That's nearly all of human history!" },
      decoys: [
        { text: "People lived on stony ground", why: "They lived in all kinds of places, from forests to beaches.", fact: "A fresh flint edge can be sharper than a steel knife." },
        { text: "People ate off stone plates", why: "They probably used leaves, wood or their hands.", fact: "Scientists can find bits of food stuck in very old teeth." },
        { text: "People prayed to special stones", why: "Some big stones were special to them, but the name comes from tools.", fact: "After the Stone Age came the Bronze Age and then the Iron Age." },
      ],
    },
    {
      q: "What did some Ice Age hunters use to build huts where there weren't many trees?",
      hint: "It was something very big, left over from an animal.",
      answer: { text: "Mammoth bones and tusks", why: "In Ukraine, people made round huts from hundreds of bones, probably covered with skins.", fact: "One hut used the jaws of about 95 mammoths, stacked in a neat pattern." },
      decoys: [
        { text: "Blocks of baked clay", why: "Bricks came later, in warm places with farms.", fact: "The first towns are only about 9,000 years old." },
        { text: "Sheets of beaten iron", why: "Nobody could make iron yet.", fact: "The first iron that people used came from space rocks." },
        { text: "Thick planks of oak wood", why: "Wood was hard to find on those cold, grassy plains.", fact: "Volcanic glass is called obsidian, and it made super sharp blades." },
      ],
    },
    {
      q: "How did Stone Age people make fire?",
      hint: "It needs a spark, or a lot of rubbing.",
      answer: { text: "By striking stones or rubbing sticks", why: "Hitting flint on a special stone makes sparks. Twirling a stick on wood makes it hot enough to glow.", fact: "Cooking made food softer and safer, so people spent less time chewing." },
      decoys: [
        { text: "By using sunlight and a glass lens", why: "Lenses came thousands of years later.", fact: "People may have first got fire from lightning or burning bushes, and kept it going." },
        { text: "By lighting oil that came from a well", why: "Oil does seep out of the ground in some places, but it still needs a spark.", fact: "Some people carried a glowing fungus with them, so that they didn't have to start a new fire." },
        { text: "By pouring animal fat on hot sand", why: "Fat burns well, but it needs a flame first. They did use it in lamps.", fact: "Stone lamps filled with fat helped people to paint deep inside dark caves." },
      ],
    },
    {
      q: "What did we learn from Ötzi, a man found frozen in the Alps in 1991?",
      hint: "He was so well kept that scientists could even look in his tummy.",
      answer: { text: "What people wore and ate long ago", why: "He died over 5,000 years ago. He had leather and fur clothes, shoes stuffed with grass and a copper axe. His last meal was goat, deer and wheat.", fact: "He had 61 tattoos, made with soot." },
      decoys: [
        { text: "How people first climbed Everest", why: "He was in the Alps, between Italy and Austria.", fact: "The hikers who found him thought that he was a climber who'd had an accident not long ago." },
        { text: "How dinosaurs lived in the snow", why: "Dinosaurs had died out about 66 million years before him.", fact: "Ötzi had a first-aid kit, with a fungus that may have helped his sore tummy." },
        { text: "How people first rode on horses", why: "Ötzi travelled on foot. Nobody was riding horses in the Alps then.", fact: "Scientists found that he has relatives alive today." },
      ],
    },
    {
      q: "How did Stone Age people probably sew their clothes?",
      hint: "Small, thin and with a hole in it.",
      answer: { text: "With needles made of bone", why: "They cut thin needles from bone or antler and used animal sinew as thread. That made warm, fitted clothes for the cold.", fact: "The oldest needle that we know of is about 50,000 years old, and it's made from bird bone." },
      decoys: [
        { text: "With hooks made of iron", why: "There wasn't any iron yet.", fact: "Dyed flax threads more than 30,000 years old were found in a cave in Georgia." },
        { text: "With glue made of honey", why: "Honey is too sticky and sweet, but people did make a strong glue from birch bark.", fact: "Bits of birch tar still have tooth marks in them. Somebody chewed it like gum!" },
        { text: "With pins made of glass", why: "Glass pins didn't exist, and would snap.", fact: "Body lice helped scientists to guess when people first wore clothes." },
      ],
    },
    {
      q: "What big change happened when people began to farm, about 12,000 years ago?",
      hint: "They didn't need to follow the animals any more.",
      answer: { text: "They stayed in one place", why: "They grew wheat and kept animals, so they built villages. Later, those grew into towns.", fact: "At Çatalhöyük, in Turkey, houses had no front doors. People climbed in through the roof." },
      decoys: [
        { text: "They stopped eating any meat", why: "They still ate meat, often from their own goats, sheep and cows.", fact: "Goats and sheep were some of the first farm animals." },
        { text: "They went back to living in caves", why: "Most people had never lived in caves all year. Now they built houses.", fact: "Cats moved in with people when farms began, because mice came to eat the grain." },
        { text: "They didn't need any tools", why: "They needed new ones, for digging, cutting and grinding.", fact: "Grinding grain by hand took hours each day, and it wore out people's knees and toes." },
      ],
    },
    {
      q: "How do we think the builders of Stonehenge moved its biggest stones?",
      hint: "Each one weighs as much as about four elephants.",
      answer: { text: "On wooden sledges pulled by people", why: "Teams probably used ropes, sledges and greased logs or tracks. It took hundreds of people.", fact: "Some smaller stones came from Wales, over 200 kilometres away. One came all the way from Scotland!" },
      decoys: [
        { text: "On carts pulled by many horses", why: "People in Britain didn't have tame horses and carts yet.", fact: "On the longest day of the year, the Sun rises in line with Stonehenge." },
        { text: "On ships with big woollen sails", why: "Some people wonder about boats, but sailing ships like that came much later.", fact: "The builders left behind lots of pig bones from giant winter feasts." },
        { text: "On ice, sliding down a glacier", why: "Some scientists did wonder if ice helped, but most think that people did the work.", fact: "The stones fit together with bumps and holes, a bit like toy bricks." },
      ],
    },
    {
      q: "What is Skara Brae, in Scotland?",
      hint: "A big storm uncovered it in 1850.",
      answer: { text: "A village older than the pyramids", why: "It has stone houses with beds, shelves and even a kind of drain. Sand had hidden it for over 4,000 years.", fact: "The houses were joined by covered passages, so people could visit friends without going out in the wind." },
      decoys: [
        { text: "A castle built by a Viking king", why: "Vikings came to those islands about 4,000 years later.", fact: "Vikings left rude messages on the walls of a tomb close by." },
        { text: "A cave full of painted horses", why: "That's more like the caves in France and Spain.", fact: "Skara Brae's furniture is made of stone, because there were hardly any trees." },
        { text: "A ship that sank with treasure", why: "It's on land, and it was people's home.", fact: "Children there may have played with dice and little carved balls of bone and stone." },
      ],
    },
    {
      q: "Which other kind of humans lived in Europe at the same time as our ancestors?",
      hint: "They were short and strong, with big noses and heavy eyebrows.",
      answer: { text: "Neanderthals", why: "They made tools, used fire and looked after sick people. They died out about 40,000 years ago.", fact: "Many people today have a tiny bit of Neanderthal in their genes." },
      decoys: [
        { text: "Vikings", why: "Vikings were people just like us, and lived only about 1,000 years ago.", fact: "Another kind of small human lived on an island in Indonesia. They were about as tall as a six-year-old!" },
        { text: "Romans", why: "Romans were our own kind of human, and lived 2,000 years ago.", fact: "Neanderthals were named after the Neander Valley in Germany." },
        { text: "Chimpanzees", why: "Chimps are our cousins, but they're apes that live in Africa.", fact: "Chimps use sticks as tools to fish for termites." },
      ],
    },
    {
      q: "What did people in the Stone Age make music with?",
      hint: "Blow!",
      answer: { text: "Flutes made from bone and tusk", why: "Some found in Germany are about 40,000 years old. People probably drummed, clapped and sang as well.", fact: "Some flutes were made from mammoth tusk, split, hollowed out and glued back together." },
      decoys: [
        { text: "Trumpets made from gold", why: "Gold trumpets came much later, in places like Egypt.", fact: "Two trumpets from King Tutankhamun's tomb were played on the radio in 1939." },
        { text: "Guitars made from oak", why: "Instruments with strings like that came thousands of years later.", fact: "One idea is that the first stringed instrument was a hunter's bow." },
        { text: "Bells made from bronze", why: "You need to melt metal for that, which came after the Stone Age.", fact: "Some caves have rocks that ring like bells when you hit them." },
      ],
    },
  ],
} satisfies QuizFile
