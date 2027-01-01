import type { QuizFile } from '../../types'

export default {
  title: "Maps & Explorers",
  emoji: "🧭",
  blurb: "Finding the way with stars, shadows, birds and satellites.",
  questions: [
    {
      q: "What does the blue part of a globe show?",
      hint: "It covers more than two thirds of the Earth.",
      answer: { text: "Water", why: "Seas and oceans cover about 71 per cent of the Earth. That's why it looks blue from space.", fact: "If all the Earth's water were rolled into one ball, it would be less than half as wide as the Moon." },
      decoys: [
        { text: "Sky", why: "Globes don't show the sky. They show land and sea.", fact: "The oldest globe we still have was made in 1492, before Europeans knew about the Americas." },
        { text: "Ice", why: "Ice is usually shown in white, at the top and bottom.", fact: "The ice on Antarctica is almost five kilometres thick in one place." },
        { text: "Deserts", why: "Deserts are often shown in yellow or light brown.", fact: "A third of all the land on Earth is desert or nearly desert." },
      ],
    },
    {
      q: "How does a compass know which way is north?",
      hint: "The Earth has an invisible force around it.",
      answer: { text: "The Earth is like a giant magnet", why: "The compass needle is a tiny magnet. It lines up with the Earth's own magnetism.", fact: "The first compasses were made in China, and some had a magnetic spoon that spun round on a plate." },
      decoys: [
        { text: "It follows the heat from the Sun", why: "The Sun can help you to find your way, but a compass works in the dark too.", fact: "In Britain, the Sun is in the south at midday." },
        { text: "It gets a message from a satellite", why: "That's how a phone finds its place. A compass doesn't need any power.", fact: "A compass doesn't point exactly to the North Pole, but to a spot some way off." },
        { text: "It points to the nearest mountain", why: "Mountains don't pull it, but magnets and big lumps of iron can confuse it.", fact: "Some birds and turtles seem to have a built-in compass." },
      ],
    },
    {
      q: "How does a phone know where you are?",
      hint: "It listens for signals from high above the Earth.",
      answer: { text: "It measures signals from satellites", why: "The phone times how long signals take to arrive from several satellites, and works out its place.", fact: "The satellites carry super-accurate clocks. If they were a tiny bit wrong, your map would be out by kilometres." },
      decoys: [
        { text: "It remembers each step that you take", why: "Phones can count steps, but that isn't enough to know where on Earth you are.", fact: "It takes at least four satellites to work out your exact place." },
        { text: "It looks at the street with its camera", why: "Some apps can do that, but the map dot works even in your pocket.", fact: "Cars with cameras on top have photographed millions of kilometres of streets." },
        { text: "It asks the other phones close by", why: "Phone masts can help, but the best signals come from space.", fact: "GPS was first built for the American army and navy." },
      ],
    },
    {
      q: "What is the key on a map for?",
      hint: "It won't open a door!",
      answer: { text: "It explains what the symbols mean", why: "Maps use little pictures and colours. The key tells you that a tent means a campsite, for example.", fact: "On British walking maps, a blue pint glass shows a pub." },
      decoys: [
        { text: "It shows who made the map first", why: "The maker's name may be there too, but that isn't the key.", fact: "Some map makers added fake streets, to catch out people who copied them." },
        { text: "It shows which way is north", why: "A little arrow or compass does that. The key explains the pictures.", fact: "Hundreds of years ago, map makers drew sea monsters on the parts that they didn't know about." },
        { text: "It tells you how much it costs", why: "The price is on the cover. The key helps you to read the map.", fact: "One of the oldest maps was scratched on a clay tablet in Babylon about 2,600 years ago." },
      ],
    },
    {
      q: "How did Polynesian sailors cross the huge Pacific Ocean without maps or compasses?",
      hint: "They looked up, down and all around them.",
      answer: { text: "By reading stars, waves and birds", why: "They knew where each star rose, felt how waves moved the boat, and followed birds that were flying home to land.", fact: "Some islanders made maps from sticks and shells, to show how waves bend around islands." },
      decoys: [
        { text: "By following the edge of the land", why: "There's no land to follow in the middle of the Pacific.", fact: "The Pacific Ocean is bigger than all of the Earth's land put together." },
        { text: "By sailing where whales had gone", why: "Whales do travel a long way, but the sailors had cleverer ways.", fact: "In 1947 a team sailed a wooden raft called Kon-Tiki across the Pacific to test an idea." },
        { text: "By tying a long rope between islands", why: "The islands are thousands of kilometres apart, so no rope could reach.", fact: "Their big canoes had two hulls side by side, which made them hard to tip over." },
      ],
    },
    {
      q: "Who led the first voyage that went all the way around the world, which began in 1519?",
      hint: "A kind of penguin is named after him.",
      answer: { text: "Ferdinand Magellan", why: "He set off with five ships. He was killed on the way, and only one ship, with about 18 men, got home.", fact: "The trip took three years, and the sailors got so hungry that they ate leather." },
      decoys: [
        { text: "Christopher Columbus", why: "He sailed from Spain to the Americas in 1492, but not round the world.", fact: "Columbus thought that he had reached Asia!" },
        { text: "Captain James Cook", why: "He sailed round the world too, but about 250 years later.", fact: "Captain Cook gave his crew pickled cabbage to keep them healthy." },
        { text: "Marco Polo", why: "He travelled from Italy to China, mostly by land, more than 200 years earlier.", fact: "Marco Polo wrote about paper money and 'black stones that burn', which were coal." },
      ],
    },
    {
      q: "How did Jeanne Baret get to be the first woman to sail round the world, in the 1760s?",
      hint: "Women weren't allowed on French navy ships.",
      answer: { text: "She dressed up as a man", why: "She joined the ship as a plant expert's helper and kept her secret for a long time.", fact: "She helped to collect thousands of plants. One bright pink one, bougainvillea, was named after the ship's captain." },
      decoys: [
        { text: "She built her own small boat", why: "She travelled on a big ship with a crew.", fact: "The first woman to fly alone across the Atlantic was Amelia Earhart, in 1932." },
        { text: "She hid in the store room", why: "Hiding for three years wouldn't work! She hid who she was instead.", fact: "Sailors who didn't eat fruit got a nasty illness called scurvy." },
        { text: "She was the king's daughter", why: "She came from a poor farming family, but she knew a lot about plants.", fact: "In 1889 a reporter called Nellie Bly raced round the world in 72 days." },
      ],
    },
    {
      q: "Why do flat maps of the world always get something a bit wrong?",
      hint: "Try flattening the peel of an orange.",
      answer: { text: "You can't flatten a ball perfectly", why: "The Earth is round. To make it flat, you have to stretch or cut some parts.", fact: "On many maps, Greenland looks as big as Africa. In fact, Africa is about 14 times bigger!" },
      decoys: [
        { text: "The countries keep moving about", why: "Land does move, but only as fast as your nails grow.", fact: "Long ago, all the land was joined together in one giant piece called Pangaea." },
        { text: "The paper shrinks as it gets old", why: "Old paper may curl, but the problem happens when the map is drawn.", fact: "Some soldiers and pilots had maps printed on silk, because it's quiet and doesn't tear." },
        { text: "Nobody has measured the sea yet", why: "We know the shape of the sea's surface well, but less about the bottom.", fact: "We have better maps of Mars than of our own sea floor." },
      ],
    },
    {
      q: "Sacagawea helped two American explorers, Lewis and Clark, in 1805. What did she carry with her all the way?",
      hint: "It was small, and it cried sometimes.",
      answer: { text: "Her baby boy", why: "She was a young Shoshone woman. She found food and talked to people they met, with her baby on her back.", fact: "Her face is on a golden American dollar coin, with her baby asleep behind her." },
      decoys: [
        { text: "A bag of gold", why: "She wasn't rich, but she was very important to the team.", fact: "When the explorers needed horses, the chief they met turned out to be her own brother!" },
        { text: "A model ship", why: "They did travel by river, but she didn't carry a model.", fact: "The explorers went with a big dog called Seaman." },
        { text: "A book of maps", why: "There were no good maps of that land. They had to make them.", fact: "Clark drew a map of the trip, and it was surprisingly accurate." },
      ],
    },
    {
      q: "What is the top of Mount Everest like for climbers?",
      hint: "Most of them need to carry something to breathe.",
      answer: { text: "Very cold, with little oxygen", why: "Each breath has only about a third of the oxygen that you get at the seaside, so most climbers use bottled oxygen.", fact: "Everest grows a few millimetres taller each year, because the land is still being pushed up." },
      decoys: [
        { text: "Warm, as it's closer to the Sun", why: "It gets colder as you go up, because thin air can't hold much heat.", fact: "The top is so high that some planes fly at the same height." },
        { text: "Flat, with room for a big village", why: "The top is only about as big as a couple of dining tables.", fact: "The first people known to reach the top were Edmund Hillary and Tenzing Norgay, in 1953." },
        { text: "Full of thick, damp rain clouds", why: "It's usually above the rain. Up there it's snow and fierce wind.", fact: "Tiny jumping spiders live high on Everest, eating insects blown up by the wind." },
      ],
    },
  ],
} satisfies QuizFile
