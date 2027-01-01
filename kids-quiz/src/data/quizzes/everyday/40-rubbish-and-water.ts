import type { QuizFile } from '../../types'

export default {
  title: "Rubbish, Recycling & Water",
  emoji: "♻️",
  blurb: "Where the flush goes, what worms do and how old cans get new lives.",
  questions: [
    {
      q: "When you flush the toilet, where does it all go?",
      hint: "Under the street there's a secret network.",
      answer: { text: "Through pipes to a cleaning works", why: "Underground pipes called sewers carry it away. It's cleaned in stages, and the clean water goes back to a river or the sea.", fact: "London's sewers were built after the 'Great Stink' of 1858, when the Thames smelled so bad that people couldn't bear it." },
      decoys: [
        { text: "Straight out into the nearest pond", why: "Dirty water would make animals and people ill, so it has to be cleaned first.", fact: "Friendly bacteria do a lot of the cleaning. They eat the nasty stuff!" },
        { text: "Into a tank that's emptied each night", why: "Some country homes do have a tank, but it only needs emptying about once a year.", fact: "Astronauts use a toilet with a fan that sucks everything down." },
        { text: "Into the rain drains in the road", why: "Rain drains are for rainwater. Toilets have their own pipes in most newer streets.", fact: "King John of England's castle had a toilet, but it just dropped into the moat below." },
      ],
    },
    {
      q: "What is a 'fatberg'?",
      hint: "It's huge and disgusting, and it hides beneath our streets.",
      answer: { text: "A lump of grease and wipes in a sewer", why: "Cooking fat and wet wipes stick together and block the pipes. Workers have to break it up.", fact: "One found in London was longer than two football pitches. A piece of it went on show in a museum!" },
      decoys: [
        { text: "A lump of ice in a frozen pipe", why: "Water pipes can freeze in winter, but a fatberg is made of something much smellier.", fact: "Only three things should go down the loo: pee, poo and paper." },
        { text: "A mountain of food at a rubbish tip", why: "Food does pile up at tips, but a fatberg grows in the pipes.", fact: "About a third of all the food grown for people gets lost or thrown away." },
        { text: "A whale that got lost in a river", why: "Whales do sometimes swim up rivers by mistake, but a fatberg isn't alive.", fact: "Some fatbergs have been turned into fuel for buses and lorries." },
      ],
    },
    {
      q: "What is special about recycling a metal drinks can?",
      hint: "Could you do it once, twice or for ever?",
      answer: { text: "It can be done again and again", why: "The metal can be melted and made into a new can as many times as you like. It can be back on a shelf in about two months.", fact: "Recycling one can saves enough energy to run a TV for a few hours." },
      decoys: [
        { text: "It always turns into a glass bottle", why: "Glass is made from sand. Metal stays metal.", fact: "Making a can from old cans uses only about a twentieth of the energy." },
        { text: "It has to be done on the same day", why: "Cans can wait! They're squashed into big blocks first.", fact: "Long ago, cans were opened with a hammer and chisel. The tin opener came years later." },
        { text: "It only works for fizzy drink cans", why: "Food tins can be recycled too. Just give them a quick rinse first.", fact: "Giant magnets at recycling centres pull out steel cans, but aluminium ones don't stick." },
      ],
    },
    {
      q: "What happens to apple cores in a compost heap?",
      hint: "It's a feast for some very small creatures.",
      answer: { text: "They rot down into plant food", why: "Bacteria, fungi and worms munch through the scraps, until they look like dark, crumbly soil.", fact: "A busy compost heap can get hot enough to steam on a cold morning." },
      decoys: [
        { text: "They dry out and blow away", why: "They stay damp, and that helps the tiny creatures to do their work.", fact: "A banana skin may take a few weeks to rot, but a plastic bottle can take hundreds of years." },
        { text: "They grow into new apples", why: "A pip might sprout, but the core itself gets eaten up.", fact: "If you plant a pip from an apple, the new tree's apples will taste different." },
        { text: "They turn hard like a stone", why: "They go soft and mushy instead.", fact: "Tiger worms are the best composters, and they have stripes." },
      ],
    },
    {
      q: "How does a recycling centre separate steel cans from everything else?",
      hint: "It's the same thing that holds pictures on a fridge.",
      answer: { text: "With a giant magnet", why: "Steel sticks to magnets, so it gets lifted out as the rubbish goes past on a belt.", fact: "Plastic is sorted by shining light at it. Puffs of air then shoot each piece into the right pile." },
      decoys: [
        { text: "With a big sieve full of water", why: "Water can help to sort some things, but for steel there's an easier way.", fact: "Glass is sorted by colour: clear, green and brown." },
        { text: "With a team of sniffer dogs", why: "Noses don't help much here, but people do check the belt by hand.", fact: "Some recycling centres have robots that can pick out 70 pieces a minute." },
        { text: "With a loud, shaking drum", why: "Drums do shake out small bits, but something else grabs the steel.", fact: "Newspapers can be turned into egg boxes." },
      ],
    },
    {
      q: "Where does tap water usually come from before it's cleaned?",
      hint: "It falls from the sky first.",
      answer: { text: "Rivers, lakes or under the ground", why: "Water is pumped from there, cleaned with filters and a tiny bit of chlorine, then sent through pipes to your home.", fact: "Some dry countries take the salt out of sea water to make drinking water." },
      decoys: [
        { text: "A giant ice cube in the mountains", why: "Melting snow and ice do feed some rivers, but there's no giant ice cube.", fact: "In the Atacama Desert, people hang up nets to catch water from fog." },
        { text: "A factory that makes it from air", why: "Machines can pull a little water from air, but not enough for a whole town.", fact: "The amount of water on Earth hardly changes. It just goes round and round." },
        { text: "The sea, with the fish taken out", why: "Sea water has to have its salt removed, which takes a lot of energy.", fact: "Water companies use listening sticks to hear leaks under the ground." },
      ],
    },
    {
      q: "What is the Great Pacific Garbage Patch?",
      hint: "It is a big problem floating far from land.",
      answer: { text: "An area of sea full of plastic", why: "Spinning currents collect bits of plastic there. Most are tiny, so it's more like a soup than an island.", fact: "People have built huge floating nets to scoop some of the plastic out." },
      decoys: [
        { text: "An island where rubbish is buried", why: "It isn't solid enough to stand on. The bits are spread out in the water.", fact: "Maldives has an island that was used for rubbish, called Thilafushi." },
        { text: "A garden that grows on old tyres", why: "That's a nice idea, but the patch is not a garden.", fact: "Old tyres get chopped up to make the soft floor in playgrounds." },
        { text: "A beach made of smooth sea glass", why: "There is a beach like that in California, but the patch is out in the ocean.", fact: "Sea glass is old broken bottles, rubbed smooth by waves and sand." },
      ],
    },
    {
      q: "What did Romans and many others use before toilet paper?",
      hint: "They shared it, and rinsed it in salty water or vinegar.",
      answer: { text: "A sponge on a stick", why: "Public toilets in Rome may have had one of these to share. Yuck! Other people used moss, leaves or stones.", fact: "In China, people were using paper for this over 1,000 years before Europe did." },
      decoys: [
        { text: "A page from an old book", why: "Paper books didn't exist in Roman times, but newspaper was used much later.", fact: "Toilet paper on a roll was invented in the 1800s." },
        { text: "A woollen glove", why: "Only rich people could waste good cloth.", fact: "King Henry VIII had a servant called the Groom of the Stool, who helped him in the toilet." },
        { text: "A bowl of sand", why: "Sand would be very scratchy! Water and something soft worked better.", fact: "In Japan, some toilets wash and dry you, and play music too." },
      ],
    },
    {
      q: "Why should you turn off the tap while you brush your teeth?",
      hint: "Imagine filling bucket after bucket.",
      answer: { text: "A running tap wastes lots of water", why: "It can use about six litres each minute. That's a bucketful in two minutes!", fact: "A leaky tap that drips all day can waste enough water to fill a bath each week." },
      decoys: [
        { text: "The water will get too cold to use", why: "Cold water is fine. The problem is wasting it.", fact: "A five-minute shower usually uses less water than a bath." },
        { text: "Your toothpaste might lose its taste", why: "The taste stays the same, tap on or off.", fact: "The ancient Egyptians made toothpaste with crushed rock salt, mint and pepper." },
        { text: "The drain could fill up and overflow", why: "Drains can carry a running tap with ease. But cleaning and pumping that water uses energy.", fact: "It takes thousands of litres of water to make just one pair of leather shoes." },
      ],
    },
    {
      q: "What can be made from old plastic milk bottles?",
      hint: "You might sit on one in the park.",
      answer: { text: "Benches and new bottles", why: "The plastic is washed, chopped into flakes, melted and shaped into something new.", fact: "The little number in a triangle on plastic tells you which kind it is." },
      decoys: [
        { text: "Glass jars and windows", why: "Glass is made by melting sand. Plastic can't turn into glass.", fact: "A cow can make more than 25 litres of milk a day." },
        { text: "Wooden tables", why: "Wood comes from trees, but some plastic is made to look like wood.", fact: "A road in the Netherlands was built from recycled plastic for bicycles." },
        { text: "Clay flowerpots", why: "Clay is dug from the ground. Plastic pots can be made from bottles, though.", fact: "Some artists make giant sea animals from plastic found on beaches." },
      ],
    },
  ],
} satisfies QuizFile
