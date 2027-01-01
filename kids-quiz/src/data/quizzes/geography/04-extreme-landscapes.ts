import type { QuizFile } from '../../types'

export default {
  title: 'Extreme Landscapes',
  emoji: '🏜️',
  blurb: 'Canyons, geysers, glaciers, caves and rainbow-coloured hills.',
  questions: [
    {
      q: "What carved out the Grand Canyon?",
      hint: "It is still flowing along the bottom today.",
      answer: { text: "A river", why: "The Colorado River has been cutting down through the rock for millions of years, carrying away sand and stones.", fact: "The rocks at the bottom of the Grand Canyon are nearly two billion years old, far older than any dinosaur." },
      decoys: [
        { text: "An earthquake", why: "Earthquakes can crack the ground, but they didn't dig out this giant canyon.", fact: "The Grand Canyon is so deep that it can be snowing at the top and warm at the bottom." },
        { text: "A giant meteorite", why: "A meteorite makes a round, bowl-shaped hole, not a long, winding canyon.", fact: "There is a real meteorite crater not far away, in the same American state. It is over one kilometre wide." },
        { text: "Gold miners", why: "People could never dig a hole that long. It is longer than the journey from London to Newcastle!", fact: "Mail still reaches a village deep in the canyon by mule." },
      ],
    },
    {
      q: "What makes a geyser shoot hot water high into the air?",
      hint: "Something deep under the ground is very, very hot.",
      answer: { text: "Hot rocks boiling water underground", why: "Water trickles down to hot rocks and heats up until some turns to steam. The steam pushes everything up with a whoosh.", fact: "The word geyser comes from Geysir, a famous spouting spring in Iceland." },
      decoys: [
        { text: "Big sea waves pushing up from below", why: "Most geysers are far from the sea. Their power comes from heat, not waves.", fact: "Waves can shoot up through holes in sea cliffs. These holes are called blowholes, just like a whale's." },
        { text: "Strong winds rushing down a hole", why: "Wind can't make water boiling hot. The power comes from heat under the ground.", fact: "Old Faithful, in America, erupts so regularly that a sign tells visitors when to come back." },
        { text: "Rain bouncing off hard stone", why: "Raindrops only bounce a tiny bit. A big geyser can shoot higher than a church tower.", fact: "New Zealand's Pōhutu geyser can erupt up to 20 times a day." },
      ],
    },
    {
      q: "What is a glacier?",
      hint: "It moves so slowly that you can't see it go.",
      answer: { text: "A slow-moving river of ice", why: "Snow piles up for many years and squashes into thick ice. The ice is so heavy that it slides slowly downhill.", fact: "Glaciers and ice sheets hold most of the fresh water on Earth." },
      decoys: [
        { text: "A frozen waterfall in winter", why: "Frozen waterfalls are beautiful, but they melt in spring. Glaciers last for hundreds or thousands of years.", fact: "Some climbers use spiky boots and axes to climb up frozen waterfalls." },
        { text: "An iceberg floating at sea", why: "Icebergs are pieces that have snapped off the end of a glacier and floated away.", fact: "Most of an iceberg hides under the water. Only about a tenth pokes out." },
        { text: "A mountain made of white rock", why: "The white part is ice, not rock, and it is always creeping downhill.", fact: "Deep glacier ice looks blue, because thick ice soaks up the other colours in sunlight." },
      ],
    },
    {
      q: "In a cave, which rocky spikes hang down from the roof?",
      hint: "Look for the word with a T and a C in it, because they hang on tight to the ceiling.",
      answer: { text: "Stalactites", why: "Drips of water leave a tiny speck of rock behind each time. Over thousands of years the specks build into a spike.", fact: "A stalactite can take hundreds of years to grow as long as your thumb." },
      decoys: [
        { text: "Stalagmites", why: "So close! Stalagmites grow up from the ground, where the drips land. Look for the G, for ground.", fact: "When the top spike and the bottom spike meet in the middle, they make a pillar called a column." },
        { text: "Fossils", why: "Fossils are the remains or marks of living things from long ago. They don't hang in spikes.", fact: "Caves are great places to find fossils, because no wind or rain gets in to break them." },
        { text: "Icicles", why: "Icicles look the same, but they are frozen water and melt. Cave spikes are made of rock.", fact: "Some caves have ice inside all year, even in summer. One in Austria goes on for over 40 kilometres." },
      ],
    },
    {
      q: "Apart from the icy lands at the poles, which is the driest desert on Earth?",
      hint: "It is in South America, squeezed between the mountains and the sea.",
      answer: { text: "The Atacama Desert", why: "Tall mountains block the rain clouds, so parts of the Atacama in Chile can go for years without a shower.", fact: "Scientists test Mars robots there, because the ground is so dry and rocky that it is a bit like Mars." },
      decoys: [
        { text: "The Sahara Desert", why: "The Sahara is the biggest hot desert, but most of it gets a little more rain than the Atacama.", fact: "Only about a quarter of the Sahara is sand. The rest is mostly rock and gravel." },
        { text: "The Gobi Desert", why: "The Gobi, in Asia, is dry but also very cold, and it even gets snow.", fact: "The first dinosaur eggs that scientists knew for certain were eggs came from the Gobi Desert." },
        { text: "The Kalahari Desert", why: "The Kalahari in Africa gets enough rain for grass and trees to grow.", fact: "Meerkats live in the Kalahari and take turns to stand guard while the others look for food." },
      ],
    },
    {
      q: "What builds the Great Barrier Reef, which is so big you can see it from space?",
      hint: "The builders are alive, and each one is smaller than your fingernail.",
      answer: { text: "Tiny animals called coral polyps", why: "Each polyp makes a hard little cup to live in. Millions and millions of cups pile up to make a reef.", fact: "Once a year, after a full moon, many corals release their eggs at the same time, like an underwater snowstorm." },
      decoys: [
        { text: "Fish carrying pebbles in their mouths", why: "Some fish do move pebbles to make a nest, but they can't build a reef over 2,000 kilometres long.", fact: "A parrotfish crunches up coral and poos out sand. Lots of white beaches are made of it!" },
        { text: "Seaweed that has turned to stone", why: "Reefs have plenty of seaweed and algae, but the main builders are animals.", fact: "Tiny plant-like algae live inside coral, giving it food and its bright colours." },
        { text: "Old ships that sank long ago", why: "Sunken ships can become homes for sea life, but this reef was made by living things.", fact: "People sometimes sink old train carriages and ships on purpose to start a new reef." },
      ],
    },
    {
      q: "Where is the lowest place on dry land?",
      hint: "People float there without even trying, because the water is so salty.",
      answer: { text: "The shore of the Dead Sea", why: "It is more than 400 metres lower than the ordinary sea. It sits between Jordan, Israel and the West Bank.", fact: "The Dead Sea is almost ten times saltier than the ocean, so fish can't live in it." },
      decoys: [
        { text: "The bottom of the Grand Canyon", why: "It feels very deep, but the canyon floor is still higher than the sea.", fact: "It takes most hikers a whole day just to walk down into the Grand Canyon and climb out again." },
        { text: "The beaches of the Maldives", why: "The Maldives is the flattest country, but its beaches are just above the sea, not below it.", fact: "The highest natural point in the Maldives is only about as tall as a door and a bit." },
        { text: "The middle of the Sahara", why: "The Sahara has a few low dips, but it also has mountains higher than any in Britain.", fact: "Fossil whales have been found in the Egyptian desert, because it was once covered by sea." },
      ],
    },
    {
      q: "Why are the mountains at Zhangye in China striped red, yellow and orange?",
      hint: "Imagine a cake with lots of different layers that has been tipped on its side.",
      answer: { text: "Layers of coloured sand turned to rock", why: "Different sands and minerals settled in layers, turned to stone, and then got pushed up and tilted as the land moved.", fact: "The red stripes come from iron going rusty, just like an old bicycle left in the rain." },
      decoys: [
        { text: "Farmers grow bands of bright flowers", why: "Hardly anything grows on these dry hills. The colours are in the rock itself.", fact: "In the Netherlands, tulip fields make stripes so bright that you can see them from a plane." },
        { text: "Artists painted them for a festival", why: "Nobody painted them. Nature took millions of years to make these stripes.", fact: "Peru has a rainbow mountain too. For a long time it was hidden under snow and ice." },
        { text: "Sunset light never leaves the valley", why: "Sunset makes the colours glow, but they are there all day long.", fact: "The hills look brightest just after rain, because wet rock shows its colours better." },
      ],
    },
    {
      q: "What covers the ground at Salar de Uyuni in Bolivia, making it look like a giant white mirror?",
      hint: "You might shake some on your chips.",
      answer: { text: "Salt", why: "Ancient lakes dried up and left a thick crust of salt behind. When a little rain falls on top, it reflects the sky perfectly.", fact: "There is a hotel there with walls, beds and chairs made out of salt blocks." },
      decoys: [
        { text: "Snow", why: "It looks snowy, but it isn't cold crystals of ice. If you licked it, you'd know straight away!", fact: "The place is so flat that satellites use it to check how well they can measure height." },
        { text: "Chalk", why: "Chalk is white too, but it makes cliffs and hills, not this flat, crunchy crust.", fact: "England's White Cliffs of Dover are made of chalk from tiny sea creatures' shells." },
        { text: "Glass", why: "It shines like glass when it's wet, but it's really a crust of crystals from dried-up water.", fact: "Lightning can turn desert sand into a twisty tube of natural glass." },
      ],
    },
    {
      q: "What is special about Angel Falls in Venezuela?",
      hint: "It's a record that you would need a very long tape measure to check.",
      answer: { text: "It is the tallest waterfall on land", why: "The water drops almost one kilometre from a flat-topped mountain. That's about three Eiffel Towers high.", fact: "The drop is so long that some of the water turns into mist before it lands." },
      decoys: [
        { text: "It is the only waterfall that flows up", why: "Water always falls down in the end, though strong wind can sometimes blow a waterfall's spray upwards.", fact: "On windy days, some waterfalls in the Faroe Islands and Scotland look as if they flow upwards." },
        { text: "It has the warmest water on Earth", why: "The water comes from cool, cloudy mountain tops. Hot waterfalls do exist, but this isn't one.", fact: "The falls are named after Jimmie Angel, a pilot whose plane got stuck in the mud on top of the mountain." },
        { text: "It has the most water of any waterfall", why: "Angel Falls is tall but thin. Other falls, such as Niagara, have far more water rushing over them.", fact: "In 1969 engineers turned off part of Niagara Falls for a few months to look at the rocks." },
      ],
    },
  ],
} satisfies QuizFile
