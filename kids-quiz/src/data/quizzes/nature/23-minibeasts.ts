import type { QuizFile } from '../../types'

export default {
  title: 'Creepy-Crawlies & Bees',
  emoji: '🐝',
  blurb: 'Dancing bees, farming ants and beetles that steer by the stars.',
  questions: [
    {
      q: "How does a honeybee tell the others where to find flowers?",
      hint: "She doesn't use words. She uses her whole body.",
      answer: { text: "She does a waggle dance", why: "She wiggles in a line and loops back. The direction shows which way to go, and the length shows how far.", fact: "A honeybee makes only about a twelfth of a teaspoon of honey in her whole life." },
      decoys: [
        { text: "She draws a map in the wax", why: "Bees build perfect six-sided rooms from wax, but they don't draw maps.", fact: "Bees make wax in little flakes that come out of their tummies." },
        { text: "She leads them there in a line", why: "Other bees don't need to follow her. They can find the way from her message.", fact: "Bees can learn to recognise human faces." },
        { text: "She hums a different tune for each", why: "Bees do buzz, but the directions are in her movements.", fact: "A honeybee flaps its wings about 200 times every second." },
      ],
    },
    {
      q: "Why do leafcutter ants carry bits of leaves back to their nest?",
      hint: "They are farmers, but they don't eat the leaves.",
      answer: { text: "To grow fungus on them for food", why: "The ants chew the leaves into mush and grow a special fungus on it. That fungus is what they eat.", fact: "Tiny ants sometimes ride on the leaves to guard the carriers from flies." },
      decoys: [
        { text: "To build a roof that keeps out rain", why: "Some ants do sew leaves together to make nests, but leafcutters live underground.", fact: "Weaver ants use their own babies like glue sticks, because the babies make sticky silk." },
        { text: "To make soft beds for the queen", why: "The queen is well looked after, but the leaves are for farming.", fact: "A leafcutter queen can live for more than ten years." },
        { text: "To swap with ants from other nests", why: "Ants from different nests usually fight, rather than trade.", fact: "All the ants in the world together weigh more than all the wild birds and wild mammals." },
      ],
    },
    {
      q: "How many legs does a spider have?",
      hint: "It has two more than an insect does.",
      answer: { text: "Eight", why: "Spiders have eight legs. That makes them arachnids, not insects, which have six.", fact: "Spiders use a kind of water power to stretch out their legs. That's why dead spiders curl up." },
      decoys: [
        { text: "Six", why: "Six legs would make it an insect, like an ant or a beetle.", fact: "There are more kinds of beetle than any other kind of animal." },
        { text: "Ten", why: "Crabs and lobsters have ten, if you count their claws.", fact: "The Japanese spider crab has legs so long that it could hug a car." },
        { text: "Fourteen", why: "Fourteen is right for a woodlouse. Woodlice are related to crabs!", fact: "Woodlouse mums carry their babies in a pouch, a bit like kangaroos." },
      ],
    },
    {
      q: "What happens inside a chrysalis when a caterpillar becomes a butterfly?",
      hint: "It's messier than you might think.",
      answer: { text: "Most of its body turns to soup first", why: "The caterpillar breaks down into a goo, and special cells use it to build wings, long legs and a new body.", fact: "Scientists found that moths can remember things that they learned when they were caterpillars." },
      decoys: [
        { text: "It sleeps while wings pop out of its back", why: "It doesn't just add wings. Almost the whole body is rebuilt.", fact: "Butterflies taste with their feet." },
        { text: "It keeps growing until its skin splits", why: "Caterpillars do that several times as they grow, but it's before the chrysalis stage.", fact: "Some caterpillars look like bird poo, so that birds leave them alone." },
        { text: "It shrinks and hatches from a new egg", why: "The egg comes first. A caterpillar hatches from the egg, not a butterfly.", fact: "Many caterpillars eat their own eggshell as their very first meal." },
      ],
    },
    {
      q: "Why do fireflies flash their lights?",
      hint: "It is a bit like sending a message with a torch.",
      answer: { text: "To find a partner in the dark", why: "Each kind of firefly has its own pattern of flashes. A male flashes, and a female flashes back.", fact: "In some places, thousands of fireflies flash at exactly the same time." },
      decoys: [
        { text: "To see where they are flying", why: "They can fly without it. The light is a message for other fireflies.", fact: "Fireflies aren't flies at all. They are beetles." },
        { text: "To keep themselves warm at night", why: "Firefly light is cold. Hardly any of it turns into heat.", fact: "In New Zealand, glow-worms dangle sticky threads in caves and look like stars." },
        { text: "To scare the snails that they hunt", why: "Young fireflies do eat snails, but they creep up on them.", fact: "Some female fireflies copy the flashes of another kind, then eat the males that turn up." },
      ],
    },
    {
      q: "What do dung beetles use to roll their balls of poo in a straight line at night?",
      hint: "They climb on top of the ball and look up.",
      answer: { text: "The light of the Milky Way", why: "Scientists put tiny hats on dung beetles, and they got lost! They need to see the glow of the stars to steer.", fact: "A dung beetle can pull more than 1,000 times its own weight." },
      decoys: [
        { text: "The smell of the nearest river", why: "They can smell fresh dung very well, but they steer by looking at the sky.", fact: "In Australia, dung beetles were brought in to clean up after all the cows." },
        { text: "The sound of other beetles", why: "They would rather get away from other beetles, who might steal the ball!", fact: "Dung beetles lay eggs in the balls, so that their babies hatch surrounded by food." },
        { text: "The feel of the wind on their backs", why: "Wind can help them on a cloudy or hot day, but at night the sky is their map.", fact: "Ancient Egyptians thought that a giant beetle rolled the Sun across the sky." },
      ],
    },
    {
      q: "Why are worms so good for a garden?",
      hint: "They are like tiny tractors.",
      answer: { text: "They dig tunnels and make rich soil", why: "Worms eat dead leaves and poo out plant food. Their tunnels let air and water reach the roots.", fact: "A worm has no eyes or ears, but it can feel light on its skin." },
      decoys: [
        { text: "They eat the slugs that munch plants", why: "Worms eat dead leaves and soil. Frogs, birds and beetles eat slugs.", fact: "Slugs have thousands of tiny teeth." },
        { text: "They water plants with their slime", why: "Worms are slimy because they breathe through damp skin. It isn't for watering.", fact: "The giant Gippsland worm in Australia can be longer than a car is wide." },
        { text: "They carry seeds from place to place", why: "Birds and squirrels do more of that. Worms look after the soil.", fact: "Charles Darwin studied worms for years. His family even played the piano and bassoon to them, to see if they could hear." },
      ],
    },
    {
      q: "What does a ladybird do if a bird tries to eat it?",
      hint: "Its bright colours are a warning.",
      answer: { text: "Oozes smelly yellow juice from its knees", why: "The juice tastes horrid. The bright red colour helps birds to remember not to try again.", fact: "One ladybird can eat about 5,000 greenfly in its life, so gardeners love them." },
      decoys: [
        { text: "Changes its spots to look like a leaf", why: "A ladybird's spots stay the same. It wants to be noticed, not hidden!", fact: "The number of spots doesn't tell you a ladybird's age. It tells you which kind it is." },
        { text: "Stings with a sharp point on its tail", why: "Ladybirds have no sting. Bees and wasps do, but only the females.", fact: "In winter, ladybirds huddle together in big groups to sleep." },
        { text: "Calls other ladybirds to fight it off", why: "Ladybirds don't work as a team. But Japanese honeybees do: they hug a hornet until it overheats.", fact: "Some ladybirds are yellow, orange or black." },
      ],
    },
    {
      q: "How can a pond skater walk on water without sinking?",
      hint: "The top of water acts like a very thin stretchy skin.",
      answer: { text: "Its light legs don't break the surface", why: "Water clings to itself and makes a stretchy skin. The insect is light, and its long hairy legs spread out its weight.", fact: "You can float a metal paper clip on water in the same way, if you lay it down very gently." },
      decoys: [
        { text: "Its feet are little balloons of air", why: "Its feet have tiny hairs that trap some air, but not balloons.", fact: "One spider lives under the water inside an air bubble that it carries down from the surface." },
        { text: "It runs so fast that it can't fall in", why: "One lizard does that! The basilisk sprints across ponds. The pond skater can stand still.", fact: "Pond skaters feel ripples with their legs, to find insects that have fallen in." },
        { text: "It only walks where there are leaves", why: "It skates over open water, no leaves needed.", fact: "Some sea skaters live far out on the open ocean and never touch land." },
      ],
    },
    {
      q: "What is a spider's web silk like, before it comes out of the spider?",
      hint: "It changes as it is pulled.",
      answer: { text: "A liquid", why: "Silk is a liquid inside the spider. As the spider pulls it out, it turns into a strong thread.", fact: "Many spiders eat their old web and use it to make a new one." },
      decoys: [
        { text: "A powder", why: "It isn't dry in there. It's a thick, runny goo.", fact: "One spider in Madagascar spins webs that stretch right across rivers." },
        { text: "A coil of thread", why: "The thread isn't wound up inside, like on a cotton reel. It is made as it comes out.", fact: "Baby spiders fly by letting out a thread and riding on the breeze." },
        { text: "A ball of fluff", why: "Silkworms and spiders both start with a liquid, not fluff.", fact: "A golden cape was once made with silk from more than a million spiders." },
      ],
    },
  ],
} satisfies QuizFile
