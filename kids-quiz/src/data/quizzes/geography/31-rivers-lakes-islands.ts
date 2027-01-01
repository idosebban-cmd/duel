import type { QuizFile } from '../../types'

export default {
  title: "Rivers, Lakes & Islands",
  emoji: "🏝️",
  blurb: "Rivers that turn round, lakes that explode and islands that appear overnight.",
  questions: [
    {
      q: "Which river is home to pink dolphins?",
      hint: "It flows through the biggest rainforest in the world.",
      answer: { text: "The Amazon", why: "Pink river dolphins live in the Amazon and the rivers that join it. Many turn pinker as they get older.", fact: "The Amazon carries more water than the next seven biggest rivers put together." },
      decoys: [
        { text: "The Nile", why: "The Nile has crocodiles and hippos, but no pink dolphins.", fact: "The Nile flows north, through eleven different countries." },
        { text: "The Danube", why: "The Danube flows through Europe, past lots of famous cities, but dolphins don't live in it.", fact: "Four capital cities sit right beside the Danube." },
        { text: "The Mississippi", why: "This big American river has alligators in its southern part, not dolphins.", fact: "In 1812 earthquakes made the Mississippi flow backwards for a few hours." },
      ],
    },
    {
      q: "What is an oxbow lake?",
      hint: "Think of a river that wiggles so much it decides to take a shortcut.",
      answer: { text: "A river bend that got cut off", why: "When a river cuts straight through a narrow neck of land, the old bend is left behind as a curved lake.", fact: "Its name comes from the U-shaped wooden collar that oxen wore to pull a plough." },
      decoys: [
        { text: "A hollow worn by farm animals", why: "Animals can wear away the ground, but it was the river that made this lake.", fact: "Hippos do make channels in muddy rivers, just by walking the same way each night." },
        { text: "A pond made by melting icebergs", why: "Melting lumps of ice can make ponds, called kettle lakes, but an oxbow is made by a river.", fact: "Finland is called the land of a thousand lakes. It really has more than 180,000!" },
        { text: "A hole filled up by sea water", why: "The sea can make salty pools called lagoons. An oxbow lake holds fresh river water.", fact: "Some lagoons glow blue at night, because of tiny living things in the water." },
      ],
    },
    {
      q: "In 1963 a brand-new island called Surtsey appeared near Iceland. How did it get there?",
      hint: "Sailors saw a huge column of dark smoke and steam.",
      answer: { text: "An undersea volcano built it", why: "Lava and ash piled up from the sea floor until they poked out of the water.", fact: "Only scientists may visit, so they can watch how plants and animals move in to a new place." },
      decoys: [
        { text: "A piece of Iceland snapped off", why: "It wasn't part of Iceland at all. It came up from below.", fact: "Iceland gets slowly wider each year, by about the width of your thumb." },
        { text: "The sea level dropped very low", why: "The sea hardly changed. The land grew upwards.", fact: "In the last Ice Age, the sea was so low that Britain wasn't an island." },
        { text: "People built it from rocks", why: "People do build islands, but this one grew out of the sea in just a few days.", fact: "Scientists once had to pull up a tomato plant on Surtsey. It grew where a visitor had gone to the toilet!" },
      ],
    },
    {
      q: "What is the largest island in the world?",
      hint: "It is mostly covered in ice, even though its name sounds leafy.",
      answer: { text: "Greenland", why: "It's about ten times bigger than Great Britain, and most of it is under thick ice.", fact: "A Viking called Erik the Red is said to have picked the name to make people want to move there." },
      decoys: [
        { text: "Borneo", why: "Borneo is the third largest. It's hot and covered in rainforest.", fact: "Borneo is the only island shared by three countries." },
        { text: "Great Britain", why: "Great Britain is quite big, but it only comes about ninth.", fact: "In Great Britain, you are never more than about 113 kilometres from the sea." },
        { text: "Iceland", why: "Iceland is much smaller. It's the greener of the two, which confuses everybody!", fact: "Iceland had no mosquitoes for a very long time. A few were finally spotted there in 2025." },
      ],
    },
    {
      q: "Where does a river start?",
      hint: "Think of high, rainy places.",
      answer: { text: "At its source, often up in hills", why: "Rain, melting snow or a spring makes a small stream. Other streams join it on the way down, and it grows.", fact: "The place where a river meets the sea is called its mouth." },
      decoys: [
        { text: "At the beach, flowing up to the hills", why: "Water always flows downhill, so rivers end at the sea, not start there.", fact: "On some rivers a big wave, called a bore, does rush in from the sea, and people surf on it." },
        { text: "At the biggest town that it passes", why: "Towns were built beside rivers because they needed the water. The river was there first.", fact: "The water that you drink today may once have been drunk by a dinosaur." },
        { text: "At the biggest lake along its path", why: "Some rivers do flow out of lakes, but lots of them start as little streams on hills.", fact: "The River Thames starts as a small, sometimes dry, patch in a field in Gloucestershire." },
      ],
    },
    {
      q: "Why doesn't Lake Baikal in Russia look very big on a map, though it holds so much water?",
      hint: "Imagine a tall, thin glass next to a wide, flat plate.",
      answer: { text: "It is incredibly deep", why: "It's more than 1.6 kilometres deep, the deepest lake on Earth. It holds about a fifth of the world's fresh lake and river water.", fact: "The only seals in the world that live just in fresh water are found there." },
      decoys: [
        { text: "It is hidden under trees", why: "You can see it clearly, even from space. Its secret is how far down it goes.", fact: "In winter, the ice gets so thick that people can drive cars across it." },
        { text: "Most of it is underground", why: "It's an ordinary open lake, but very, very deep.", fact: "Antarctica has a huge lake called Vostok, hidden under nearly four kilometres of ice." },
        { text: "Its water is squashed by ice", why: "Ice on top doesn't squash a lake into a small space.", fact: "Baikal is also the oldest lake, at about 25 million years old." },
      ],
    },
    {
      q: "What is a river delta?",
      hint: "Look at the place where the Nile gets to the sea. It spreads out like a fan.",
      answer: { text: "Land made of mud at a river's end", why: "The river slows down when it meets the sea and drops its mud. The mud builds up into flat, rich land.", fact: "The name comes from a Greek letter that is shaped like a triangle." },
      decoys: [
        { text: "A deep pool below a waterfall", why: "That's called a plunge pool. A delta is flat and spread out.", fact: "A rainbow often appears in the spray of a big waterfall." },
        { text: "A narrow place with fast water", why: "That sounds like rapids. At a delta the river is slow.", fact: "Rafters give rapids a number from one to six. Six is the scariest." },
        { text: "A wall that holds the river back", why: "That's a dam. A delta is made by nature.", fact: "The world's biggest delta is in Bangladesh and India, and tigers live in its swampy forest." },
      ],
    },
    {
      q: "What happened at Lake Nyos in Cameroon in 1986?",
      hint: "Think of a fizzy bottle being opened.",
      answer: { text: "Hidden gas burst out of the lake", why: "Gas from a volcano had built up in the deep water. It rushed out all at once and spread over the land, which was very dangerous for everyone nearby.", fact: "Engineers put pipes in the lake to let the gas out slowly and safely, making a tall fountain." },
      decoys: [
        { text: "The water froze in the summer", why: "The lake is in hot Africa, so it doesn't freeze.", fact: "There is a lake in Tanzania so salty and hot that few animals can use it, but flamingos love it." },
        { text: "A new river washed it all away", why: "The lake is still there today. It was the gas that escaped.", fact: "A lake in Ethiopia bubbles all the time, but with lava instead of water!" },
        { text: "A giant wave came in from the sea", why: "Lake Nyos is a long way from the sea.", fact: "Lakes can have small tides and big waves too, if the wind is strong." },
      ],
    },
    {
      q: "How did coconut palms spread to so many far-off islands?",
      hint: "A coconut has a thick, light, hairy jacket.",
      answer: { text: "Coconuts can float across the sea", why: "The husk works like a life jacket. Some coconuts can float for weeks and still grow. People carried them on boats too.", fact: "The coconut's three round marks look a bit like a face. A new shoot grows out of one of them." },
      decoys: [
        { text: "Birds carried the coconuts in their beaks", why: "Coconuts are far too heavy for birds, though birds do spread small seeds.", fact: "The coconut crab is strong enough to rip open a coconut with its claws." },
        { text: "Strong winds blew the coconuts there", why: "Wind moves light seeds, but a coconut would just go thud.", fact: "The biggest seed in the world, the coco de mer, can weigh as much as a small child." },
        { text: "Turtles pushed the coconuts along", why: "Turtles swim a long way, but the sea currents do the work.", fact: "Ocean currents are like giant rivers in the sea, and ships use them to go faster." },
      ],
    },
    {
      q: "Which country is made up of more than 17,000 islands?",
      hint: "It sits near the Equator, and dragons of a sort live there.",
      answer: { text: "Indonesia", why: "Its islands stretch over a distance wider than the United States. Only some of them have people living on them.", fact: "The Komodo dragon, the world's biggest lizard, lives on a few Indonesian islands." },
      decoys: [
        { text: "New Zealand", why: "New Zealand has two big islands and several hundred smaller ones.", fact: "New Zealand had no land mammals except bats before people arrived." },
        { text: "Jamaica", why: "Jamaica is mostly one island, with a few tiny ones near it.", fact: "Jamaica has sent a bobsleigh team to the Winter Olympics, even though it never snows there." },
        { text: "Madagascar", why: "Madagascar is mainly one giant island.", fact: "Madagascar split away from India about 88 million years ago." },
      ],
    },
  ],
} satisfies QuizFile
