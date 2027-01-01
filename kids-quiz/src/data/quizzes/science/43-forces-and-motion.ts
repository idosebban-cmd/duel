import type { QuizFile } from '../../types'

export default {
  title: "Forces & Motion",
  emoji: "🧲",
  blurb: "Pushes, pulls, magnets and why things fall.",
  questions: [
    {
      q: "If you drop a hammer and a feather on the Moon, which lands first?",
      hint: "There's no air on the Moon to get in the way.",
      answer: { text: "They land at the same time", why: "Gravity pulls everything down at the same rate. On Earth, air slows the feather, but there's no air there.", fact: "An astronaut called David Scott really did this on the Moon in 1971, with a falcon's feather." },
      decoys: [
        { text: "The hammer, as it's heavier", why: "On Earth the hammer wins, but only because air holds up the feather.", fact: "Galileo worked out over 400 years ago that heavy things don't fall faster." },
        { text: "The feather, as it's lighter", why: "Being light doesn't make it quicker.", fact: "On the Moon, you could jump about six times as high as on Earth." },
        { text: "Neither, as things float there", why: "The Moon has gravity. It's just weaker than ours.", fact: "Your weight on the Moon would be about the same as a small dog's." },
      ],
    },
    {
      q: "Which of these will stick to a magnet?",
      hint: "Most metals won't, but this one will.",
      answer: { text: "An iron nail", why: "Magnets pull iron, steel, nickel and cobalt. Most other things don't feel the pull at all.", fact: "Magnets can work through paper, water and even your hand." },
      decoys: [
        { text: "A gold ring", why: "Gold is a metal, but magnets don't attract it.", fact: "Real gold never goes rusty, so sunken treasure still shines after hundreds of years." },
        { text: "A copper pipe", why: "Copper isn't magnetic, though it's great at carrying electricity.", fact: "Drop a strong magnet down a copper pipe and it falls in slow motion!" },
        { text: "A silver spoon", why: "Pure silver isn't magnetic. But many spoons are really steel, and some of those stick.", fact: "Farmers sometimes give cows a magnet to swallow. It catches bits of wire that they've eaten by mistake." },
      ],
    },
    {
      q: "What is the force that slows you down when you slide along the floor in socks?",
      hint: "Rub your hands together and feel the heat.",
      answer: { text: "Friction", why: "Friction happens when two things rub together. Rough floors have a lot of it, and ice has very little.", fact: "Without friction, you couldn't walk, hold a pencil or tie your shoelaces." },
      decoys: [
        { text: "Gravity", why: "Gravity pulls you down to the floor, but it doesn't stop you sliding along.", fact: "Gravity is what makes planets round." },
        { text: "Magnetism", why: "Your socks and the floor aren't magnets.", fact: "The Earth's magnetism protects us from harmful bits that fly off the Sun." },
        { text: "Electricity", why: "You might build up a little static, but it won't slow you down.", fact: "Joints in your body have a slippery liquid to cut down rubbing." },
      ],
    },
    {
      q: "Why does a seesaw balance when a big person sits near the middle and a small person sits at the end?",
      hint: "Distance makes you stronger on a seesaw.",
      answer: { text: "Sitting further out gives more push", why: "The further you are from the middle, the more your weight counts. This is how a lever works.", fact: "Archimedes said that with a long enough lever, and a place to stand, he could move the Earth." },
      decoys: [
        { text: "The small person is pushing off the ground", why: "Pushing helps to start it, but it can balance with feet in the air.", fact: "Scissors, tin openers and wheelbarrows are all levers." },
        { text: "The middle of a seesaw is always lighter", why: "The plank weighs the same all along. It's the distance that matters.", fact: "Your arm is a lever, and your elbow is the middle of it." },
        { text: "The big person gets lighter near the middle", why: "Your weight doesn't change. It just counts for less there.", fact: "Cranes have heavy blocks at the back to balance what they're lifting, just like a seesaw." },
      ],
    },
    {
      q: "Why does a spinning ice skater go faster when they pull in their arms?",
      hint: "You can try it on an office chair.",
      answer: { text: "Their weight is closer to the middle", why: "When the arms come in, the same spin is squeezed into a smaller circle, so it speeds up.", fact: "The fastest skaters spin more than five times every second." },
      decoys: [
        { text: "Their arms push against the wind", why: "There isn't enough wind to do that. It's about where the weight is.", fact: "When a big cloud of gas in space shrinks to make a star, it spins faster for the same reason." },
        { text: "Their skates get much sharper", why: "The skates don't change at all.", fact: "An ice skate has two edges, with a tiny groove between them." },
        { text: "Their feet heat up and melt the ice", why: "Ice is slippery because of a thin wet layer, but that isn't what speeds up a spin.", fact: "Skaters keep their eyes open and get used to spinning, so they don't feel as dizzy as you would." },
      ],
    },
    {
      q: "What does a parachute do?",
      hint: "Think of trying to run with a big open umbrella.",
      answer: { text: "Catches air to slow you down", why: "The big cloth pushes against lots of air, and the air pushes back. You fall gently instead of fast.", fact: "Leonardo da Vinci drew a pyramid-shaped parachute over 500 years ago. Someone built it in 2000, and it worked!" },
      decoys: [
        { text: "Makes you lighter than air", why: "You weigh the same. You're just falling more slowly.", fact: "Dandelion seeds have tiny parachutes of their own." },
        { text: "Switches gravity off for a bit", why: "Nothing can switch off gravity.", fact: "Spacecraft coming home from space use huge parachutes to land." },
        { text: "Pulls you back up to the plane", why: "It might look like people shoot up when it opens, but they're only slowing down.", fact: "The cap of a parachute often has a hole in the middle to keep it steady." },
      ],
    },
    {
      q: "Why is it easier to push a heavy box on wheels?",
      hint: "What happens where the box meets the floor?",
      answer: { text: "Wheels roll instead of rubbing", why: "A box scrapes along the floor. Wheels turn, so there's far less rubbing to push against.", fact: "Wheels were first used by potters to make bowls, before anybody put them on a cart." },
      decoys: [
        { text: "Wheels make the box weigh less", why: "It weighs a bit more, because you've added wheels!", fact: "The Inca people moved giant stones without using any wheels." },
        { text: "Wheels have tiny engines inside", why: "Some do, but ordinary wheels just turn when you push.", fact: "One of the oldest wooden wheels ever found is over 5,000 years old. It was dug up in Slovenia." },
        { text: "Wheels always point down the hill", why: "They roll on flat floors too.", fact: "Suitcases didn't have wheels until the 1970s, after people had already been to the Moon!" },
      ],
    },
    {
      q: "What happens when you put two north ends of two magnets together?",
      hint: "They're like two cross people.",
      answer: { text: "They push each other away", why: "Ends that are the same push apart. Ends that are different pull together.", fact: "If you cut a magnet in half, you get two magnets, and each has its own north and south." },
      decoys: [
        { text: "They snap tightly together", why: "That happens with a north and a south.", fact: "The strongest magnets in the world can make a frog float in the air!" },
        { text: "They both lose their power", why: "They stay magnetic, but a hard knock or great heat can weaken them.", fact: "Hospitals use giant magnets to take pictures of the inside of your body." },
        { text: "They turn into one big magnet", why: "They won't join that way round.", fact: "Magnets got their name from a place called Magnesia, in Greece." },
      ],
    },
    {
      q: "Why do you lurch forwards when a bus stops suddenly?",
      hint: "Your body wants to keep doing what it was doing.",
      answer: { text: "Your body keeps on moving", why: "The bus stops, but you were moving too, and you carry on until something stops you. That's why we wear seat belts in cars.", fact: "Scientists call this inertia. Isaac Newton explained it over 300 years ago." },
      decoys: [
        { text: "The air in the bus pushes you", why: "The air is moving forwards too. It isn't shoving you.", fact: "A helium balloon in a car does the opposite. It tips backwards when you brake!" },
        { text: "The brakes pull on your shoes", why: "The brakes work on the wheels, not on you.", fact: "A crash test dummy has sensors all over it, and can cost more than a house." },
        { text: "The floor tips up at the back", why: "The bus may dip a bit, but you'd still lurch on a flat floor.", fact: "In a magic trick, you can whip a cloth from under the plates, because the plates 'want' to stay still." },
      ],
    },
    {
      q: "What do pulleys on a crane or a flagpole do?",
      hint: "There's a wheel with a rope going over it.",
      answer: { text: "Make it easier to lift things", why: "A pulley lets you pull down to lift something up. With several pulleys, you need much less strength.", fact: "Sailors on old ships used hundreds of pulleys to move the heavy sails." },
      decoys: [
        { text: "Store spare rope for the crew", why: "The rope runs over the wheel. It isn't being stored.", fact: "A well with a bucket often has a pulley too." },
        { text: "Count how many things you lift", why: "There's no counting. It just helps you to pull.", fact: "With enough pulleys, a single person could lift a small car." },
        { text: "Keep the rope dry in the rain", why: "It won't keep anything dry.", fact: "Lifts in tall buildings hang on cables that run over a big wheel at the top." },
      ],
    },
  ],
} satisfies QuizFile
