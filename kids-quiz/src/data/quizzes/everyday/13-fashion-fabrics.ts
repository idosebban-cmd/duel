import type { QuizFile } from '../../types'

export default {
  title: 'Fashion, Fabrics & Clothes',
  emoji: '🧵',
  blurb: 'Caterpillar thread, snail purple and suits for walking in space.',
  questions: [
    {
      q: "Where does silk come from?",
      hint: "A small, hungry creature spins it before it grows wings.",
      answer: { text: "A caterpillar's cocoon", why: "Silkworms are moth caterpillars. Each one wraps itself in a single thread that can be almost a kilometre long.", fact: "China kept silk-making a secret for a very long time. Telling could get you into terrible trouble." },
      decoys: [
        { text: "A long-haired goat", why: "Some goats do give us soft wool, called cashmere or mohair, but not silk.", fact: "Cashmere goats grow an extra-soft layer of hair to keep warm in cold mountains." },
        { text: "A tropical flower", why: "Silk feels as soft as petals, but an insect makes it.", fact: "People can make cloth from the leaves of pineapple plants." },
        { text: "A shiny seashell", why: "Silk doesn't come from an ordinary seashell. It comes from an insect.", fact: "There is a rare golden 'sea silk', made from the threads that a giant clam-like shellfish uses to hold on to the sea bed." },
      ],
    },
    {
      q: "Fluffy white cotton grows on a plant. What is the fluff for?",
      hint: "Think of how dandelions send their babies out into the world.",
      answer: { text: "To help its seeds travel", why: "The fluff is wrapped around the cotton seeds. In the wild, it helps them to drift on wind or water.", fact: "Some cotton grows brown or green all by itself, with no dye." },
      decoys: [
        { text: "To keep the roots warm", why: "The fluff grows up in the seed pods, nowhere near the roots.", fact: "Cotton pods are called bolls, and they pop open when they are ripe." },
        { text: "To catch flies for food", why: "Some plants do trap insects, but cotton gets its food from soil and sunshine.", fact: "Astronauts' spacesuits have an inner layer that carries cool water in tiny tubes." },
        { text: "To soak up the rain", why: "Cotton is good at soaking up water, which is why towels are made of it. But the plant drinks through its roots.", fact: "Hundreds of years ago, some people in Europe believed that cotton came from tiny sheep growing on trees." },
      ],
    },
    {
      q: "What do the patterns on Scottish tartan often show?",
      hint: "In Scotland, big families are called clans.",
      answer: { text: "Which clan or group you belong to", why: "Different clans, places and even football teams have their own mix of coloured stripes and squares.", fact: "Scotland keeps an official list of tartans, with thousands of patterns on it." },
      decoys: [
        { text: "How many sheep your family owns", why: "Tartan is usually made from wool, but it doesn't count sheep.", fact: "Scotland has more sheep than people." },
        { text: "What the weather will be like", why: "Tartan can't tell the weather, but thick wool is handy when it rains.", fact: "An old kilt was a huge blanket. You could wear it all day and sleep in it at night." },
        { text: "How old the person wearing it is", why: "Children and grandparents in a clan can wear just the same tartan.", fact: "An astronaut called Alan Bean took a piece of tartan to the Moon." },
      ],
    },
    {
      q: "In ancient Rome, purple cloth was only for very rich people. What was the dye made from?",
      hint: "You could find these slow creatures in the sea.",
      answer: { text: "Sea snails", why: "It took thousands of snails to dye a single cloak, so purple cost a fortune.", fact: "Making the dye was very smelly, so the workshops were often kept far away from people's houses." },
      decoys: [
        { text: "Squashed grapes", why: "Grape juice does stain, but it soon fades. The snail dye stayed bright for years.", fact: "Ancient Romans cleaned their clothes with old wee! It works a bit like bleach." },
        { text: "Purple rocks", why: "Purple stones like amethyst are pretty, but they don't dye cloth.", fact: "In 1856 a teenager called William Perkin made purple dye by accident while trying to make medicine." },
        { text: "Crushed beetroot", why: "Beetroot makes a pink stain that washes out. The best purple came from the sea.", fact: "A tiny insect called cochineal gives a bright red that is still used in some sweets and lipsticks." },
      ],
    },
    {
      q: "Why are the outsides of astronauts' spacewalk suits white?",
      hint: "On a sunny day, which gets hotter: a black car or a white car?",
      answer: { text: "White bounces the Sun's heat away", why: "Sunlight in space is fierce. White reflects it and helps to stop the astronaut from overheating.", fact: "A spacesuit weighs more than a grown-up on Earth, but in space it feels like nothing." },
      decoys: [
        { text: "White cloth is the lightest cloth", why: "Colour doesn't change how much cloth weighs. It changes how much heat it soaks up.", fact: "Some astronauts have red stripes on their suits, so that people can tell who is who." },
        { text: "Coloured dyes don't work in space", why: "Colours work fine. The suits that astronauts wear for launch are often bright orange or blue.", fact: "Orange launch suits are easy to spot if astronauts land in the sea." },
        { text: "It matches the colour of the Moon", why: "The Moon looks white, but its dust is really dark grey, like an old road.", fact: "Moon dust was so scratchy that it wore through parts of the astronauts' boots." },
      ],
    },
    {
      q: "How do waterproof coats keep rain out but still let sweat escape?",
      hint: "The holes in the cloth are the right size for one thing, but not the other.",
      answer: { text: "Tiny holes too small for raindrops", why: "A thin layer in the coat has billions of tiny holes. Water drops can't fit, but the steam from sweat can.", fact: "The inventor of Gore-Tex found it by giving a hot rod of plastic a sudden, angry tug." },
      decoys: [
        { text: "Little fans that blow the rain away", why: "Some work jackets do have fans to cool people down, but raincoats don't need them.", fact: "One of the first raincoats, the Mackintosh, had a layer of rubber between two layers of cloth." },
        { text: "A sponge layer that drinks the rain", why: "A sponge would soon be full, and the coat would be heavy and soggy.", fact: "Arctic people made waterproof jackets from strips of seal gut, sewn with tiny stitches." },
        { text: "Hot wires that dry out each drop", why: "There are heated jackets, but raincoats work without any power.", fact: "Lotus leaves have bumps that make water roll off. Some fabrics copy them." },
      ],
    },
    {
      q: "What was special about shoes worn by some rich people in Europe about 600 years ago?",
      hint: "Tripping over your own feet was a real problem.",
      answer: { text: "They had very long, pointy toes", why: "The pointier the shoes, the richer you looked. Some were stuffed with moss or wool to keep their shape.", fact: "Laws were made in England to say how long your shoe points could be!" },
      decoys: [
        { text: "They had little wheels underneath", why: "Wheels on shoes came hundreds of years later, with roller skates.", fact: "People once skated on ice with animal bones tied under their feet." },
        { text: "They were made from solid gold", why: "Gold shoes would be heavy and slippery. The fashion was all about the toes.", fact: "The Egyptian king Tutankhamun was buried with gold sandals, but they weren't for walking in." },
        { text: "They could only be worn once", why: "Shoes cost a lot, so people mended them again and again.", fact: "Until about 200 years ago, many shoes were made with no difference between left and right." },
      ],
    },
    {
      q: "What can old plastic drinks bottles be turned into?",
      hint: "You might wear it on a chilly walk.",
      answer: { text: "A fleece jacket", why: "The bottles are chopped up, melted and pulled into thin threads. The threads are knitted into soft, warm cloth.", fact: "It takes about 25 bottles to make one fleece jacket." },
      decoys: [
        { text: "A leather belt", why: "Leather comes from animal skin, though people now make copies from plants and even mushrooms.", fact: "One pair of jeans can use as much water as you drink in several years, mostly to grow the cotton." },
        { text: "A silk scarf", why: "Silk is made by caterpillars, so a bottle can't turn into real silk.", fact: "Silk parachutes were used in the war, and some brides made wedding dresses from them afterwards." },
        { text: "A cotton shirt", why: "Cotton comes from a plant. Bottles can only become plastic threads.", fact: "Worn-out cotton rags are used to make some banknotes." },
      ],
    },
    {
      q: "Why do wool jumpers keep you so warm?",
      hint: "Look closely at a woolly thread. It is curly, not straight.",
      answer: { text: "Curly fibres trap warm air", why: "Air caught in the curls works like a blanket and stops your body heat from getting away.", fact: "A sheep called Shrek hid from the shearers for six years and grew enough wool for about 20 men's suits." },
      decoys: [
        { text: "Wool makes its own heat", why: "The heat comes from you. The wool just keeps hold of it.", fact: "If you put a woolly jumper on an ice cube, it would keep the ice cold for longer." },
        { text: "Sheep's oil heats up your skin", why: "Raw wool does have an oil called lanolin, but it keeps sheep dry, not hot.", fact: "Lanolin from wool is used in hand cream and lip balm." },
        { text: "It is heavier than other cloth", why: "Heavy doesn't always mean warm. Feathery down is very light and super cosy.", fact: "Emperor penguins have a fluffy layer under their outer feathers that traps air in the same way." },
      ],
    },
    {
      q: "Before zips and buttons were common, how did Vikings and Romans fasten their cloaks?",
      hint: "It worked a bit like a safety pin, and it could look beautiful.",
      answer: { text: "With a big brooch", why: "They pinned the cloth with metal brooches. Fancy ones were covered in swirls, animals or jewels.", fact: "The modern safety pin was invented in 1849 by a man who fiddled with some wire to pay off a small debt." },
      decoys: [
        { text: "With wooden pegs", why: "Pegs are good for tents and washing lines. Cloaks were held with metal pins.", fact: "Some old coats close with toggles, little wooden or horn bars, like on a duffel coat." },
        { text: "With shoelaces", why: "People did use laces on shoes and some clothes, but a heavy cloak needed a strong pin.", fact: "The plastic bit at the end of a shoelace is called an aglet." },
        { text: "With a wide belt", why: "Belts went round the waist to hold a tunic. A cloak was pinned at the shoulder.", fact: "Buttons were first worn as decorations, long before people had buttonholes." },
      ],
    },
  ],
} satisfies QuizFile
