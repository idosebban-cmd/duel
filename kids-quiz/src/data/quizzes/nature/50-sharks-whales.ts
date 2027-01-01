import type { QuizFile } from '../../types'

export default {
  title: "Sharks, Whales & Sea Giants",
  emoji: "🦈",
  blurb: "Singing whales, ancient sharks and gentle giants.",
  questions: [
    {
      q: "Is a whale a fish?",
      hint: "What does a whale have to come up for?",
      answer: { text: "No, it's a mammal like us", why: "Whales breathe air, have warm blood and feed their babies milk.", fact: "Whales' great-great-grandparents walked on land with four legs, about 50 million years ago." },
      decoys: [
        { text: "Yes, it's the biggest fish", why: "It lives in the sea like a fish, but it has lungs, not gills. The biggest fish is the whale shark.", fact: "Whale sharks have a pattern of spots that is different on each one." },
        { text: "No, it's a giant reptile", why: "Sea turtles are reptiles, but whales aren't.", fact: "Whale milk is as thick as toothpaste." },
        { text: "Yes, but only when it's young", why: "It's a mammal from the day it's born.", fact: "A newborn blue whale is as long as a minibus, and gains about 90 kilos a day." },
      ],
    },
    {
      q: "What does the whale shark, the biggest fish of all, eat?",
      hint: "It's huge, but its dinner is tiny.",
      answer: { text: "Tiny floating creatures", why: "It swims with its giant mouth open and strains plankton and small fish from the water.", fact: "It can be longer than a bus, but it's so gentle that divers can swim beside it." },
      decoys: [
        { text: "Seals and penguins", why: "Some sharks eat seals, but this one is a gentle filter feeder.", fact: "Its mouth is over a metre wide." },
        { text: "Other sharks", why: "It isn't a hunter like that, though some sharks do eat each other.", fact: "It has thousands of tiny teeth, but it hardly uses them." },
        { text: "Seaweed from rocks", why: "It eats by swimming through food, not by grazing.", fact: "One kind of small shark, the bonnethead, does eat lots of sea grass." },
      ],
    },
    {
      q: "Which shark can live for hundreds of years?",
      hint: "It's very slow, and it likes icy water in the north.",
      answer: { text: "The Greenland shark", why: "It can live for at least 250 years, and maybe up to 400. Some alive today may have been born before steam trains.", fact: "It grows only about one centimetre a year." },
      decoys: [
        { text: "The hammerhead shark", why: "Hammerheads live for a few dozen years.", fact: "A hammerhead's wide head helps it to sense hidden stingrays, like a metal detector." },
        { text: "The tiger shark", why: "It lives for about 30 or 40 years.", fact: "Tiger sharks eat almost anything. Number plates and tyres have been found in their tummies." },
        { text: "The great white shark", why: "It can live to about 70, which is still a long time.", fact: "Great whites can leap right out of the water when they hunt." },
      ],
    },
    {
      q: "Why do humpback whales blow a ring of bubbles?",
      hint: "The bubbles make a kind of wall.",
      answer: { text: "To trap fish in the middle", why: "The whales work as a team. The fish won't cross the bubbles, and the whales rush up with open mouths.", fact: "A humpback's tail has its own black and white pattern, like a name badge." },
      decoys: [
        { text: "To clean their skin of barnacles", why: "Whales rub on rocks or leap to get rid of itchy skin. Bubbles are for hunting.", fact: "A humpback can carry hundreds of kilos of barnacles on its skin." },
        { text: "To hide from hungry sharks", why: "Few sharks would try to attack a grown-up humpback.", fact: "Humpbacks sometimes protect other animals, such as seals, from killer whales." },
        { text: "To tell their young to follow", why: "Mums and calves stay close by touching and making quiet sounds.", fact: "Humpbacks swim up to 8,000 kilometres each way between warm seas and cold ones." },
      ],
    },
    {
      q: "What does a shark do if it loses a tooth?",
      hint: "It never needs a dentist.",
      answer: { text: "A new one moves into its place", why: "Sharks have several rows of teeth. When one falls out, the next one slides forwards like an escalator.", fact: "Shark skin is covered in tiny tooth-like scales. It feels like sandpaper." },
      decoys: [
        { text: "It must eat soft food for ever", why: "That would be a disaster for a hunter! New teeth come quickly.", fact: "Sharks have been around for longer than trees." },
        { text: "It waits a year for a new one", why: "It's much faster than that. It can take just days or weeks.", fact: "Lemon sharks get through a whole new set of teeth about every month." },
        { text: "It grows a hard gum there instead", why: "Turtles have a hard beak in place of teeth, but sharks just get more teeth.", fact: "The smallest sharks would fit in your two hands." },
      ],
    },
    {
      q: "Which animal is the biggest that has ever lived, bigger than any dinosaur we've found?",
      hint: "It's alive today.",
      answer: { text: "The blue whale", why: "It can be 30 metres long and weigh as much as about 25 elephants.", fact: "Its tongue alone can weigh as much as an elephant." },
      decoys: [
        { text: "The giant squid", why: "It's very long, but thin and much lighter.", fact: "Giant squid have left sucker marks on sperm whales' skin." },
        { text: "The African elephant", why: "It's the biggest animal on land, but tiny next to this sea giant.", fact: "An elephant's trunk has about 40,000 muscles and no bones." },
        { text: "The mako shark", why: "It's the fastest shark, but far from the biggest animal.", fact: "Mako sharks can swim as fast as a car in a town." },
      ],
    },
    {
      q: "How does a sperm whale find squid in the pitch-black deep sea?",
      hint: "Bats do this too.",
      answer: { text: "It makes clicks and listens for echoes", why: "Its clicks are the loudest sound made by any animal. The echoes tell it where the squid are.", fact: "Sperm whales sleep upright, like giant floating bottles." },
      decoys: [
        { text: "It follows the squid's glowing tracks", why: "Some squid do glow, but they don't leave tracks.", fact: "A sperm whale can hold its breath for more than an hour." },
        { text: "It uses its teeth to feel the sea bed", why: "Its teeth are for gripping. It hunts in open water.", fact: "A sperm whale has the biggest brain of any animal." },
        { text: "It waits for the squid to swim to it", why: "It goes hunting, more than a kilometre down.", fact: "In the book Moby-Dick, a captain chases a white sperm whale." },
      ],
    },
    {
      q: "What does a basking shark look like when it's feeding?",
      hint: "Picture a swimming cave.",
      answer: { text: "A giant open mouth", why: "Its mouth opens so wide that a child could fit inside, but it eats only tiny plankton.", fact: "You can sometimes see basking sharks around the coasts of Britain and Ireland in summer." },
      decoys: [
        { text: "A flat grey rock", why: "Flat sharks like the angel shark hide on the sea bed. Basking sharks swim near the surface.", fact: "The wobbegong is a shark that looks like a shaggy carpet." },
        { text: "A spinning top", why: "Some sharks, called spinners, do twirl as they leap, but this one cruises slowly.", fact: "Sharks don't have eardrums that you can see, but they can hear very well." },
        { text: "A long thin eel", why: "A frilled shark looks rather like an eel, but a basking shark is huge and wide.", fact: "The basking shark is the second biggest fish in the world." },
      ],
    },
    {
      q: "How do manta rays move through the water?",
      hint: "Their fins have another name: wings.",
      answer: { text: "They flap their wide fins like wings", why: "A manta ray seems to fly under water. The biggest are as wide as a small plane.", fact: "Mantas have the biggest brains of any fish." },
      decoys: [
        { text: "They wriggle like a long snake", why: "Eels do that. Mantas have a flat, wide body.", fact: "Mantas sometimes jump right out of the sea and land with a great slap." },
        { text: "They walk on their fins like legs", why: "Some fish do walk on the sea bed, but mantas glide.", fact: "The red-lipped batfish walks on its fins and looks as if it's wearing lipstick." },
        { text: "They squirt water from a tube", why: "Squid and octopuses use jets like that.", fact: "Manta rays visit cleaning stations, where small fish nibble off their pests." },
      ],
    },
    {
      q: "What does an orca, or killer whale, belong to?",
      hint: "Its closest relatives love to leap and play.",
      answer: { text: "The dolphin family", why: "It's the biggest dolphin of all. Orcas live in family groups and teach their young how to hunt.", fact: "Different groups of orcas make different sounds, a bit like accents." },
      decoys: [
        { text: "The shark family", why: "Sharks are fish. Orcas breathe air and are very clever mammals.", fact: "Orcas have been seen hunting great white sharks." },
        { text: "The seal family", why: "Orcas eat seals! Seals have flippers and fur, and can come on land.", fact: "In Antarctica, orcas swim together to make waves that wash seals off the ice." },
        { text: "The porpoise family", why: "Porpoises are close cousins, but they're much smaller and have flatter teeth.", fact: "The smallest porpoise, the vaquita, is one of the rarest animals in the world." },
      ],
    },
  ],
} satisfies QuizFile
