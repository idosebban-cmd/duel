import type { QuizFile } from '../../types'

export default {
  title: 'Space, Planets & Rockets',
  emoji: '🪐',
  blurb: 'Planet-sized storms, falling dust and life on the Space Station.',
  questions: [
    {
      q: "Which planet is the hottest in our solar system?",
      hint: "It isn't the closest to the Sun. This one is wrapped in a thick blanket of cloud.",
      answer: { text: "Venus", why: "Its thick clouds and air trap heat like a greenhouse. It's hot enough there to melt some metals.", fact: "A day on Venus is longer than its year, because it spins so slowly." },
      decoys: [
        { text: "Mercury", why: "Mercury is closest to the Sun, but it has almost no air to hold the heat in. Its nights are freezing.", fact: "Mercury zooms round the Sun in just 88 days. You'd have a birthday every three months!" },
        { text: "Mars", why: "Mars looks red and hot, but it is really a chilly desert. The red is rust.", fact: "On Mars, the sky is pinkish in the day, and the sunset looks blue." },
        { text: "Jupiter", why: "Jupiter is far from the Sun, so its cloud tops are very cold.", fact: "Jupiter is so big that all the other planets could fit inside it." },
      ],
    },
    {
      q: "Why do astronauts float inside the Space Station?",
      hint: "Imagine being in a lift that is dropping, and the floor is dropping with you.",
      answer: { text: "They are falling around the Earth", why: "The station and everyone in it are falling all the time, but moving so fast sideways that they keep missing the Earth.", fact: "The Space Station goes round the Earth about 16 times a day, so the crew see lots of sunrises." },
      decoys: [
        { text: "There is no gravity at all in space", why: "Lots of people think so! But gravity up there is almost as strong as it is on the ground.", fact: "Gravity from the Earth is what keeps the Moon going round us." },
        { text: "The air inside is lighter than normal", why: "The air is much the same as ours. It isn't what makes them float.", fact: "Without gravity, a flame in space turns into a round blue ball." },
        { text: "Their suits are filled with special gas", why: "Inside the station they wear ordinary clothes, like T-shirts and socks.", fact: "Astronauts can grow a few centimetres taller in space, because their backs stretch out." },
      ],
    },
    {
      q: "What are Saturn's rings made of?",
      hint: "From far away they look solid, but up close there are billions of pieces.",
      answer: { text: "Chunks of ice and rock", why: "Some bits are as small as sand and others are as big as a house. They all whirl round the planet.", fact: "The rings are very wide, but in most places they are thinner than a church is tall." },
      decoys: [
        { text: "Swirling clouds of coloured gas", why: "Saturn itself is mostly gas, but its rings are made of solid bits.", fact: "Saturn is so light for its size that it would float, if you could find a big enough bath." },
        { text: "One flat sheet of solid metal", why: "A solid ring would crack and break. It's really lots of little pieces.", fact: "Jupiter, Uranus and Neptune have rings too, but they are thin and hard to see." },
        { text: "Light bouncing off its moons", why: "The rings do shine in sunlight, but there is real stuff there.", fact: "Saturn has more moons than any other planet: over 270 have been found." },
      ],
    },
    {
      q: "Why will footprints on the Moon last for millions of years?",
      hint: "What would normally make a footprint on a beach disappear?",
      answer: { text: "There is no wind or rain", why: "The Moon has no weather, so nothing blows or washes the prints away.", fact: "Twelve people have walked on the Moon so far, and one of them played golf there." },
      decoys: [
        { text: "The ground is made of hard metal", why: "The top of the Moon is powdery dust. That's why the boots left such good prints.", fact: "Moon dust smells like burnt fireworks, according to the astronauts." },
        { text: "They were covered with clear glass", why: "Nobody covered them. They're just sitting there in the dust.", fact: "Astronauts left mirrors on the Moon. Scientists bounce lasers off them to measure how far away it is." },
        { text: "The Moon is frozen all the time", why: "The Moon is icy cold at night but hotter than boiling water in the day!", fact: "The Moon is moving away from us by about as much as your fingernails grow each year." },
      ],
    },
    {
      q: "Why do big rockets drop some of their parts on the way up?",
      hint: "Would you rather run a race with an empty rucksack or a full one?",
      answer: { text: "Empty fuel tanks are extra weight", why: "Once a tank is empty, it's no use. Dropping it makes the rocket lighter, so it can go faster.", fact: "Some rocket parts can now fly back down and land standing up, ready to be used again." },
      decoys: [
        { text: "The parts melt in the heat of the Sun", why: "The parts don't melt off. They are let go on purpose at just the right time.", fact: "It takes a rocket less than ten minutes to reach space and go into orbit." },
        { text: "They mark the way for getting home", why: "Astronauts use computers to find their way. The dropped parts fall back to Earth.", fact: "Most of a rocket's weight at the start is fuel. The astronauts are only a tiny part of it." },
        { text: "They turn into satellites for phones", why: "Satellites are carried carefully inside the rocket's nose. Dropped tanks mostly fall into the sea.", fact: "Thousands of satellites are going round the Earth right now." },
      ],
    },
    {
      q: "What is a shooting star?",
      hint: "It isn't really a star at all. It can be as small as a grain of sand.",
      answer: { text: "A bit of space dust burning up", why: "When a speck of rock hits our air at great speed, it gets so hot that it glows in a bright streak.", fact: "On some nights each August, you may see dozens of shooting stars in an hour." },
      decoys: [
        { text: "A star that has fallen out of place", why: "Real stars are giant and very far away. They stay where they are.", fact: "The Sun is a star. It only looks bigger than the others because it's so close to us." },
        { text: "A rocket on its way to the Moon", why: "Rockets make a bright flame, but they climb slowly compared with a shooting star's quick flash.", fact: "It took the Apollo astronauts about three days to get to the Moon." },
        { text: "A planet that is spinning too fast", why: "Planets do spin, but from here they look like steady dots of light.", fact: "Jupiter spins the fastest. Its day lasts only about ten hours." },
      ],
    },
    {
      q: "What is the Great Red Spot on Jupiter?",
      hint: "It spins round and round, like water going down a plughole.",
      answer: { text: "A giant storm", why: "It is a huge swirling storm that has been raging for at least 150 years. The whole Earth could fit inside it.", fact: "Winds around the edge blow faster than a racing car." },
      decoys: [
        { text: "A deep crater", why: "Jupiter doesn't have solid ground to make a crater in. It is mostly gas.", fact: "In 1994 pieces of a comet crashed into Jupiter and left dark marks bigger than the Earth." },
        { text: "A lava lake", why: "There are no volcanoes on Jupiter. But its moon Io has hundreds of them!", fact: "Io's volcanoes make it look a bit like a mouldy pizza." },
        { text: "A red moon", why: "Moons go past in front of Jupiter, but the spot is part of the planet's clouds.", fact: "You can see Jupiter's four biggest moons with a good pair of binoculars." },
      ],
    },
    {
      q: "How do astronauts drink water that would float away from a cup?",
      hint: "You might use the same thing for a carton of juice.",
      answer: { text: "They sip it from a bag with a straw", why: "The water stays inside the bag, and a clip on the straw stops blobs from floating out.", fact: "On the Space Station, sweat and even wee are cleaned and turned back into drinking water." },
      decoys: [
        { text: "They freeze it and suck the ice", why: "Water doesn't need to be ice. A pouch works well.", fact: "In space, water forms wobbly round balls that you can chase about with your mouth." },
        { text: "They eat wet fruit and never drink", why: "Fresh fruit is a rare treat up there, and it isn't enough to stay healthy.", fact: "Bread makes crumbs that could float into machines, so astronauts eat flat wraps." },
        { text: "They only drink when they get home", why: "Some astronauts stay for six months or more. Nobody can go that long without water!", fact: "You could live for weeks without food, but only a few days without water." },
      ],
    },
    {
      q: "Why did scientists stop calling Pluto one of the main planets?",
      hint: "They found out that it had lots of neighbours.",
      answer: { text: "It shares its path with other objects", why: "A main planet has cleared the space around it. Pluto lives in a crowded belt of icy worlds, so it's now called a dwarf planet.", fact: "Pluto was named by an 11-year-old girl from Oxford called Venetia Burney." },
      decoys: [
        { text: "It crashed into another planet", why: "Pluto is still there, going round the Sun.", fact: "Pluto takes 248 of our years to go round the Sun once." },
        { text: "It turned out to be a very old star", why: "Stars are hot and make their own light. Pluto is small and freezing cold.", fact: "Pluto has a giant pale patch on it that is shaped like a heart." },
        { text: "It drifted away from the Sun", why: "Pluto is very far off, but the Sun's pull still holds it.", fact: "It took a very fast spacecraft over nine years to reach Pluto." },
      ],
    },
    {
      q: "What do rovers on Mars, such as Perseverance, do?",
      hint: "They are like a scientist, a camera and a car all in one.",
      answer: { text: "Study rocks and look for signs of life", why: "They drive around, drill into rocks and take photos. They want to know if tiny living things were there long ago.", fact: "Perseverance took along a little helicopter called Ingenuity. It made the first powered flight on another planet." },
      decoys: [
        { text: "Build houses for people to move into", why: "Nobody has built a house on Mars yet. The rovers are finding out what it's like there.", fact: "Mars has the tallest volcano we know of. It's more than twice as high as Mount Everest." },
        { text: "Carry astronauts from place to place", why: "No person has ever been to Mars. The rovers go alone.", fact: "Astronauts did drive a car on the Moon. It had wheels made of wire mesh." },
        { text: "Dig for gold to bring back to Earth", why: "They collect samples for science, not treasure.", fact: "A radio message can take over 20 minutes to get from Earth to Mars." },
      ],
    },
  ],
} satisfies QuizFile
