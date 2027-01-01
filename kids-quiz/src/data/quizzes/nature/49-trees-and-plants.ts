import type { QuizFile } from '../../types'

export default {
  title: "Trees, Plants & Seeds",
  emoji: "🌳",
  blurb: "Plants that eat flies, trees that talk and seeds that wait.",
  questions: [
    {
      q: "How does a Venus flytrap know when to snap shut?",
      hint: "It counts!",
      answer: { text: "A fly touches its hairs twice", why: "One touch could be a raindrop. Two touches within about 20 seconds mean that dinner is walking about.", fact: "It takes about a week or more to digest a fly." },
      decoys: [
        { text: "It hears the fly buzzing", why: "It has no ears, but it can feel touch.", fact: "It grows wild only in one small part of America." },
        { text: "It sees the fly's shadow", why: "It can't see. The secret is in the tiny hairs inside the trap.", fact: "Pitcher plants catch insects in a slippery jug of juice. Some are big enough to trap a mouse." },
        { text: "It smells the fly nearby", why: "It makes a sweet smell to attract flies, but it snaps because of touch.", fact: "These plants eat insects because the soil where they live is poor." },
      ],
    },
    {
      q: "How can you tell how old a tree is when it has been cut down?",
      hint: "Look at the stump.",
      answer: { text: "Count the rings in the wood", why: "A tree adds a new layer each year. Wide rings mean a good year, and thin ones mean a tough year.", fact: "A bristlecone pine in California is more than 4,800 years old." },
      decoys: [
        { text: "Count the leaves on each branch", why: "Leaves come and go, so they can't tell you the age.", fact: "A big oak can have hundreds of thousands of leaves." },
        { text: "Measure how far the roots spread", why: "Roots do grow, but they don't show the years neatly.", fact: "A wild fig in South Africa has roots that go down about 120 metres." },
        { text: "Weigh the biggest piece of bark", why: "Bark falls off and grows again.", fact: "The bark of a giant redwood can be thicker than your arm is long, and it helps protect it from fire." },
      ],
    },
    {
      q: "Why do leaves on many trees change colour in autumn?",
      hint: "The yellow was there all along, hiding.",
      answer: { text: "Their green colour breaks down", why: "Trees stop making the green stuff, called chlorophyll. Then the yellow and orange show through. Some leaves make red too.", fact: "Trees drop their leaves to save water in winter." },
      decoys: [
        { text: "The cold paints them with frost", why: "Frost can make a pretty white edge, but it isn't what turns leaves red and gold.", fact: "One big tree can drop enough leaves to fill dozens of bags." },
        { text: "They soak up colour from sunsets", why: "Sunsets are only coloured light. Leaves can't soak them up.", fact: "In spring, new leaves are packed tightly in buds that were made the summer before." },
        { text: "Insects spread orange dust on them", why: "Some leaves get rusty spots from a fungus, but the autumn colours come from the leaf itself.", fact: "Evergreen trees have tough, waxy leaves that can stay on through winter." },
      ],
    },
    {
      q: "How do dandelion seeds travel?",
      hint: "Make a wish and blow.",
      answer: { text: "They float on fluffy parachutes", why: "The wind picks up each seed by its fluff. Some can drift for kilometres.", fact: "The name comes from the French 'dent de lion', which means 'lion's tooth'." },
      decoys: [
        { text: "They roll along like little balls", why: "Tumbleweeds roll across the desert, dropping seeds as they go. Dandelions fly.", fact: "One tumbleweed can drop over 200,000 seeds." },
        { text: "They stick to animals with hooks", why: "Burdock seeds do that, but dandelion seeds are light and fluffy.", fact: "The squirting cucumber shoots out its seeds like a water pistol." },
        { text: "They are buried by squirrels", why: "Squirrels bury nuts. They forget some, and those grow into trees.", fact: "Sycamore seeds spin like tiny helicopters." },
      ],
    },
    {
      q: "What do plants use to make their own food?",
      hint: "Three things: one from the sky, one from the soil and one from the air.",
      answer: { text: "Sunlight, water and air", why: "Leaves use the Sun's energy to turn water and a gas from the air into sugar. They let out oxygen for us to breathe.", fact: "About half of the oxygen made on Earth comes from tiny plant-like things in the sea." },
      decoys: [
        { text: "Soil, stones and old leaves", why: "Soil gives plants a few useful minerals, but it isn't their main food.", fact: "Some plants, called air plants, grow with no soil at all." },
        { text: "Moonlight, salt and sand", why: "Plants need strong light, and most hate salt.", fact: "The saguaro cactus can store enough water to fill several baths." },
        { text: "Insects, dew and sugar", why: "A few plants do catch insects, but most make all their own food with light.", fact: "Bamboo is a kind of grass, and some kinds grow almost a metre in a day." },
      ],
    },
    {
      q: "Which plant has the smelliest giant flower, like rotting meat?",
      hint: "Flies love it, and it's sometimes named after a dead body.",
      answer: { text: "The titan arum, or corpse flower", why: "It smells horrible to attract flies and beetles that carry its pollen. It can grow taller than a grown-up.", fact: "It may bloom only once in several years, and crowds queue up to sniff it." },
      decoys: [
        { text: "The sunflower, with yellow petals", why: "Sunflowers hardly smell at all.", fact: "The tallest sunflower ever was over nine metres, as tall as a house." },
        { text: "The wild rose, with sharp thorns", why: "Roses smell sweet to attract bees.", fact: "Rose 'thorns' are really prickles. They grow from the skin and snap off easily." },
        { text: "The water lily, on a quiet pond", why: "Water lilies often smell nice.", fact: "The leaves of the giant water lily are strong enough to hold a small child." },
      ],
    },
    {
      q: "How do trees in a forest pass messages and share food?",
      hint: "It happens out of sight, with help from fungi.",
      answer: { text: "Through tiny threads in the soil", why: "Fungi join on to the roots and link trees together. Scientists are still finding out how much gets shared.", fact: "Some people call it the 'wood wide web'." },
      decoys: [
        { text: "By shaking their branches", why: "The wind does that. But some trees do send out smells to warn others about hungry insects.", fact: "When giraffes nibble acacia trees, the trees can make their leaves taste nasty." },
        { text: "By touching leaf to leaf", why: "Some trees leave gaps so that their leaves hardly touch.", fact: "An oak tree may be about 40 years old before it makes its first good crop of acorns." },
        { text: "By creaking in the wind", why: "We hear rustling and creaking, but it isn't talking.", fact: "One 'forest' in America, called Pando, is really a single tree with about 47,000 trunks." },
      ],
    },
    {
      q: "Where are the seeds of a fern?",
      hint: "Dinosaurs walked among ferns before there were any flowers.",
      answer: { text: "It has none, and uses spores", why: "Ferns have brown dots under their leaves that let out dust-like spores. They're far simpler than seeds.", fact: "Ferns have been around for more than 300 million years." },
      decoys: [
        { text: "In its big yellow flowers", why: "Ferns never have flowers.", fact: "A new fern leaf is curled up tight like the end of a violin. It's called a fiddlehead." },
        { text: "In a nut with a hard shell", why: "Nuts come from trees such as oaks and hazels.", fact: "Brazil nuts grow inside a heavy pod that falls like a cannonball." },
        { text: "In pods, just like peas", why: "Peas are seeds in a pod, but ferns don't make them.", fact: "Some tree ferns grow as tall as a house." },
      ],
    },
    {
      q: "How long can some seeds wait before they start to grow?",
      hint: "Scientists found some in an old fortress in the desert.",
      answer: { text: "About 2,000 years", why: "A date palm seed from ancient Israel was planted after 2,000 years, and it grew! They named it Methuselah.", fact: "A giant store in the icy Arctic keeps over a million kinds of seed safe, in case they're ever needed." },
      decoys: [
        { text: "No more than a week", why: "Most seeds can wait for months or years. That's why you can buy them in packets.", fact: "Some desert flowers stay as seeds for years, then all bloom at once after rain." },
        { text: "About 2 years", why: "Plenty can last that long, but some do a lot better.", fact: "Some seeds only wake up after they've been through an animal's tummy." },
        { text: "No time at all", why: "Seeds are made to wait for the right moment.", fact: "Poppy seeds can sleep for decades until somebody digs up the soil." },
      ],
    },
    {
      q: "Why does a cactus have spines instead of big flat leaves?",
      hint: "Think about thirsty animals and the hot Sun.",
      answer: { text: "To save water and keep animals off", why: "Big leaves lose lots of water. Spines lose very little, and they stop animals from biting into the juicy stem.", fact: "The stem of a cactus can swell up like an accordion after rain." },
      decoys: [
        { text: "To trap insects for it to eat", why: "Cacti make food from sunlight, so they don't need to eat insects.", fact: "Elf owls live in old woodpecker holes in giant cacti." },
        { text: "To soak up dew like a sponge", why: "In some cacti, spines do help to catch fog, but they can't soak it up like a sponge.", fact: "The saguaro cactus may be 75 years old before it grows its first arm." },
        { text: "To hold up its heavy fruit", why: "The fruits sit on top without needing spines.", fact: "You can eat prickly pear fruit, once all of the spines have been taken off." },
      ],
    },
  ],
} satisfies QuizFile
