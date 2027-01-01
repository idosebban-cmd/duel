import type { QuizFile } from '../../types'

export default {
  title: "Ships, Ports & Lighthouses",
  emoji: "⚓",
  blurb: "Floating metal, knots in ropes and lights that save lives.",
  questions: [
    {
      q: "Why does a huge metal ship float, when a small metal nail sinks?",
      hint: "Think about the shape, and what is inside the ship.",
      answer: { text: "It's full of air and pushes water aside", why: "A ship is hollow. It pushes away a lot of water, and the water pushes back hard enough to hold it up.", fact: "Archimedes worked out why things float over 2,200 years ago. The story says he was in the bath!" },
      decoys: [
        { text: "It's painted with special floating paint", why: "Ship paint stops rust and sea creatures sticking on, but it can't make a ship float.", fact: "Barnacles stuck to a ship's bottom can slow it down a lot." },
        { text: "It moves too fast for the sea to pull down", why: "Ships float even when they're parked.", fact: "The biggest ships can take several kilometres to stop." },
        { text: "It is made from metal lighter than water", why: "Steel is much heavier than water. It's the hollow shape that matters.", fact: "You can test this at home. Foil floats if you make it into a boat, but sinks if you squash it into a ball." },
      ],
    },
    {
      q: "How can sailors tell one lighthouse from another at night?",
      hint: "Count the seconds between flashes.",
      answer: { text: "Each one flashes in its own pattern", why: "One may flash every five seconds and another twice every ten. Sailors look up the pattern in a book or on a chart.", fact: "The ancient lighthouse at Alexandria, in Egypt, was taller than a 30-storey building." },
      decoys: [
        { text: "Each one has its name written in lights", why: "It would be hard to read from far out at sea. A pattern is easier.", fact: "In the day, sailors can tell them apart by their stripes and colours." },
        { text: "Each one plays a different loud tune", why: "Some had foghorns for misty days, but at night you look for the light.", fact: "One old lighthouse used a bell that was rung by the waves." },
        { text: "Each one shines at a different height", why: "They do have different heights, but that's very hard to judge in the dark.", fact: "Nearly all lighthouses work by themselves now, with no keeper living inside." },
      ],
    },
    {
      q: "What does 'port' mean on a ship, when it doesn't mean a harbour?",
      hint: "It has the same number of letters as the answer.",
      answer: { text: "Left", why: "Port is the left side when you face the front. The right side is called starboard.", fact: "Ships show a red light on the port side and a green light on the starboard side." },
      decoys: [
        { text: "Back", why: "The back of a ship is called the stern.", fact: "The front of a ship is called the bow, and it rhymes with 'cow'." },
        { text: "Down", why: "The floors of a ship are called decks, and going down is 'going below'.", fact: "A ship's kitchen is called the galley." },
        { text: "Fast", why: "Ships measure speed in knots, not with the word port.", fact: "Sailors say 'aye aye' to mean 'I heard you, and I'll do it'." },
      ],
    },
    {
      q: "Why is a ship's speed measured in knots?",
      hint: "Long ago, sailors threw a rope off the back.",
      answer: { text: "Sailors counted knots on a rope", why: "They let out a rope with knots tied along it and counted how many went by in a short time.", fact: "They used a sandglass that ran for about half a minute to time it." },
      decoys: [
        { text: "Waves look like knots from above", why: "Waves have all sorts of shapes, but that isn't where the name came from.", fact: "One knot is a bit faster than one mile an hour." },
        { text: "Captain Knot invented the engine", why: "There was no Captain Knot. It came from real knots in rope.", fact: "The fastest ferry in the world, Francisco, can go faster than cars on a main road." },
        { text: "Ropes get tangled at high speed", why: "Tangled ropes are a nuisance, but not a way to measure.", fact: "Sailors know lots of knots. One, called the bowline, makes a loop that won't slip." },
      ],
    },
    {
      q: "What is a tugboat's job?",
      hint: "It's small but very strong.",
      answer: { text: "Pulling and pushing big ships", why: "Huge ships are hard to steer in tight places, so strong little tugs guide them into harbour.", fact: "Tugs wear old tyres or thick rubber round their sides, so they can push without scratching." },
      decoys: [
        { text: "Racing other boats for prizes", why: "They are built for strength, not speed, though tugs do have fun races in some cities.", fact: "In 2021 a giant ship got stuck across the Suez Canal. Tugs helped to free it after six days." },
        { text: "Carrying cars across the river", why: "That's the job of a car ferry.", fact: "Some river ferries have no engine. They use the river's own push and a cable." },
        { text: "Catching fish close to the shore", why: "Fishing boats do that, with nets, lines or pots.", fact: "Seagulls follow fishing boats because they know that there'll be scraps." },
      ],
    },
    {
      q: "How does a sailing boat go forwards even when the wind blows from the side?",
      hint: "A sail is shaped a bit like the wing of a plane.",
      answer: { text: "Its curved sail works like a wing", why: "Wind flowing round the sail pulls the boat along, and a fin under the boat stops it from sliding sideways.", fact: "To sail towards the wind, boats go in zigzags. It's called tacking." },
      decoys: [
        { text: "Its crew must row until the wind turns", why: "They can use the wind from the side. They just set the sails differently.", fact: "Ancient warships had three rows of oars, one above the other." },
        { text: "Its flag drags it along behind the wind", why: "Flags show which way the wind is blowing, but they don't pull the boat.", fact: "Some racing yachts rise right up out of the water on underwater wings." },
        { text: "Its anchor slides along the sea floor", why: "An anchor is for staying still!", fact: "One sailor, Robin Knox-Johnston, was the first to sail non-stop round the world alone, in 1969." },
      ],
    },
    {
      q: "What do the giant cranes at a port lift all day?",
      hint: "They look like coloured bricks, as long as a bus.",
      answer: { text: "Big metal boxes", why: "The cranes grab each container by its corners and lift it on or off the ship in about two minutes.", fact: "Some port cranes are so tall that they need red lights on top to warn planes." },
      decoys: [
        { text: "Heavy chains", why: "Chains are used for anchors, but the cranes are made for boxes.", fact: "One link of a giant ship's anchor chain can weigh more than a person." },
        { text: "Small boats", why: "Some cranes do lift yachts out of the water, but the big port cranes have another job.", fact: "Most of the things in a shop came by sea, including bananas and trainers." },
        { text: "Ship engines", why: "Engines are only taken out when a ship is being mended.", fact: "The biggest ship engine is as tall as a four-storey building." },
      ],
    },
    {
      q: "Why did sailors long ago keep cats on ships?",
      hint: "What nibbles on food and ropes?",
      answer: { text: "To catch rats and mice", why: "Rats ate the food, chewed ropes and spread illness. A good ship's cat was very useful.", fact: "A cat called Simon won a medal for bravery on a British navy ship in 1949." },
      decoys: [
        { text: "To warn them about sharks", why: "Cats can't tell where sharks are. They hunted something on board.", fact: "Sailors thought that a happy ship's cat brought good luck." },
        { text: "To keep their feet warm", why: "That was a nice extra, but the cats had a job to do.", fact: "Cats travelled all over the world on ships. That's how they got to so many islands." },
        { text: "To eat leftover vegetables", why: "Cats are meat-eaters, so they'd leave the vegetables.", fact: "On long trips, sailors ate hard biscuits that were often full of wriggling weevils." },
      ],
    },
    {
      q: "How do ships from different countries talk without knowing the same language?",
      hint: "Look up at the ropes. What is fluttering there?",
      answer: { text: "They use coloured flags as a code", why: "Each flag stands for a letter, and some have a whole meaning, such as 'I have a diver down, keep clear'.", fact: "The flag for the letter O is red and yellow. It means 'man overboard!'" },
      decoys: [
        { text: "They send up puffs of smoke", why: "The wind would soon blow smoke messages away. Flags can be read from a long way off.", fact: "Ships also use sound. One short blast of the horn means 'I am turning to the right'." },
        { text: "They draw pictures on the sails", why: "Most ships don't have sails now. Small flags work well.", fact: "Semaphore is a way to spell out words by holding two flags like the hands of a clock." },
        { text: "They all learn to speak Latin", why: "Ships' officers use simple English on the radio, not Latin.", fact: "'Mayday' comes from the French words for 'help me'." },
      ],
    },
    {
      q: "The Titanic was a famous ship that sank in 1912. What did it hit?",
      hint: "It was floating in the cold, dark North Atlantic.",
      answer: { text: "An iceberg", why: "The crew saw it too late. The ice made holes in the side and water poured in. Afterwards, new rules said that ships must carry enough lifeboats for everyone.", fact: "The wreck was found in 1985. It was nearly four kilometres down." },
      decoys: [
        { text: "A whale", why: "Ships do sometimes bump into whales, but that isn't what sank the Titanic.", fact: "The Titanic had a swimming pool and a gym with an electric camel to ride." },
        { text: "A lighthouse", why: "It was in the open ocean, far from any lighthouse.", fact: "The Titanic had four funnels, but one of them was mostly there for show." },
        { text: "A submarine", why: "There were some submarines then, but it was ice that did the damage.", fact: "Planes and ships now keep watch for icebergs and warn other ships." },
      ],
    },
  ],
} satisfies QuizFile
