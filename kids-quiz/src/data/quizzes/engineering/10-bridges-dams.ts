import type { QuizFile } from '../../types'

export default {
  title: 'Bridges, Dams & Megastructures',
  emoji: '🌉',
  blurb: 'Enormous things people built, and the tricks that keep them standing.',
  questions: [
    {
      q: "Which part of a big suspension bridge holds up most of the weight of the road?",
      hint: "Think of a washing line with clothes hanging from it.",
      answer: { text: "Thick steel cables", why: "Two giant cables run over the tall towers. The road hangs from them on lots of thinner cables.", fact: "Each main cable of the Golden Gate Bridge is made of more than 27,000 thin wires squeezed together." },
      decoys: [
        { text: "Concrete railings", why: "Railings stop people falling off, but they don't hold the road up.", fact: "Painters work on the Golden Gate Bridge all year round, touching up its orange paint." },
        { text: "Floating tanks", why: "Some low bridges do rest on floating tanks, but a suspension bridge hangs in the air.", fact: "An ancient Persian king made a bridge out of hundreds of boats tied side by side." },
        { text: "Wooden beams", why: "Small bridges can use wooden beams, but a giant bridge needs stronger stuff.", fact: "The Akashi bridge in Japan was stretched almost a metre longer by an earthquake while it was being built." },
      ],
    },
    {
      q: "Why are dams much thicker at the bottom than at the top?",
      hint: "When you dive to the bottom of a swimming pool, what do you feel in your ears?",
      answer: { text: "Deep water pushes harder", why: "The deeper you go, the more water is pressing down. So the bottom of the dam has to be the strongest part.", fact: "The Hoover Dam, in America, is about 200 metres thick at its base. That's as long as two football pitches." },
      decoys: [
        { text: "It stops fish digging under it", why: "Fish don't dig that deep. It's the push of the water that matters.", fact: "Some dams have a fish ladder, a set of little pools that salmon can jump up." },
        { text: "The top is made of lighter stuff", why: "Concrete dams are usually the same concrete all the way up. The shape is planned to beat the push of the water.", fact: "The Hoover Dam holds enough concrete to build a road right across the United States." },
        { text: "It is warmer lower down", why: "Deep water is usually colder, not warmer, and that isn't why the shape is chosen.", fact: "A beaver's dam is thicker at the bottom too. Beavers worked out the trick by themselves!" },
      ],
    },
    {
      q: "How does a dam make electricity?",
      hint: "Picture blowing on a toy windmill, but with rushing water.",
      answer: { text: "Falling water spins big wheels", why: "Water rushes down pipes and turns wheels called turbines. The spinning drives a machine that makes electricity.", fact: "The Three Gorges Dam in China makes more electricity than any other power station in the world." },
      decoys: [
        { text: "Waves shake the dam wall", why: "A dam wall has to stay very still. The power comes from water rushing through pipes.", fact: "People are testing sea machines that bob up and down like snakes to make power from waves." },
        { text: "Sunlight warms up the lake", why: "Solar panels use sunlight, but a dam uses moving water.", fact: "Some dams have solar panels floating on the lake, so they make power in two ways." },
        { text: "Hot rocks boil water below it", why: "That is a real way to make power, called geothermal, but dams use rushing water.", fact: "In Iceland, most homes are kept warm by hot water from under the ground." },
      ],
    },
    {
      q: "Why do long bridges have zigzag metal gaps in the road?",
      hint: "Remember what happens to metal on a hot day.",
      answer: { text: "So there's room to grow in the heat", why: "Bridges get a bit longer when they're hot and shorter when they're cold. The gaps let them move without cracking.", fact: "The Humber Bridge in England was built so long that its towers lean slightly apart, because the Earth is curved." },
      decoys: [
        { text: "So cars make a warning noise", why: "Cars do go bump-bump over them, but that's just a side effect.", fact: "Some roads have grooves cut so that car tyres play a tune when you drive over them!" },
        { text: "So rain can drain into the river", why: "Bridges have separate drains for rain. The zigzags are for stretching.", fact: "Bridges get icy before roads do, because cold air blows underneath them." },
        { text: "So it can be folded and moved", why: "Armies do have folding bridges, but a big road bridge stays where it is.", fact: "The old London Bridge was taken apart, shipped to America and rebuilt in the desert." },
      ],
    },
    {
      q: "Which shape have builders used in bridges since Roman times, because squashing makes it stronger?",
      hint: "You can see this shape in a rainbow.",
      answer: { text: "An arch", why: "The weight on top squeezes the stones together, and the curve passes the push down to the ground on each side.", fact: "Some Roman arch bridges have been used for about 2,000 years, and people still walk over them." },
      decoys: [
        { text: "A star", why: "Star shapes are good for forts, because defenders can see every wall, but not for holding up a road.", fact: "From above, some old forts in the Netherlands look just like a giant snowflake." },
        { text: "A square", why: "Squares can squash sideways into a leaning shape unless you add a slanted bar.", fact: "Add one slanted bar to a square and you get two triangles, which are really hard to squash." },
        { text: "A zigzag", why: "Zigzag bars are used in metal bridges, but the famous Roman shape is one smooth curve.", fact: "Cardboard boxes are strong because there is a wavy layer of paper hidden inside." },
      ],
    },
    {
      q: "What does the Falkirk Wheel in Scotland do?",
      hint: "Its passengers stay sitting in a bath of water the whole time.",
      answer: { text: "Lifts boats from one canal to another", why: "Boats float into a giant water-filled tub. The wheel turns and carries them up or down 24 metres.", fact: "It is so well balanced that one turn uses only about as much electricity as boiling eight kettles." },
      decoys: [
        { text: "Grinds wheat into flour for bread", why: "That's the job of a windmill or watermill. The Falkirk Wheel is a boat lift.", fact: "Before the wheel was built, boats had to use 11 locks, and it took most of a day." },
        { text: "Gives people rides at a funfair", why: "You can ride it in a boat, but it was built to join up two canals.", fact: "The first Ferris wheel, built in Chicago in 1893, had cabins that held 60 people each." },
        { text: "Makes power from the wind", why: "It doesn't have sails, and it uses a little electricity instead of making it.", fact: "One turn of a giant sea wind turbine can power a home for more than a day." },
      ],
    },
    {
      q: "Why do some bridges in countries like Canada have trees and grass on top?",
      hint: "The ones who use it don't have driving licences.",
      answer: { text: "So wild animals can cross safely", why: "Bears, elk and wolves use the green bridges to get over busy roads without being hit by cars.", fact: "Christmas Island has a tall bridge just for red crabs, which climb over by the thousand." },
      decoys: [
        { text: "So farmers can grow more food", why: "The plants aren't crops. They make the bridge feel like the forest.", fact: "In Singapore, some vegetables are grown on the roofs of car parks." },
        { text: "So the bridge weighs less", why: "Soil and trees are heavy, so the bridge has to be extra strong.", fact: "In India, people grow living bridges by guiding the roots of rubber trees across rivers." },
        { text: "So drivers have some shade", why: "There is a bit of shade underneath, but that's not why it's there.", fact: "In Wales, there are little bridges high above a road so that dormice can cross." },
      ],
    },
    {
      q: "How do ships in the Panama Canal get up and over the hills in the middle?",
      hint: "Think of a toy boat in the bath when you turn on the taps.",
      answer: { text: "Water steps called locks float them up", why: "A ship goes into a big box with gates. Water flows in, the ship rises, and it moves on to the next step.", fact: "The canal saves ships a trip of thousands of kilometres around the bottom of South America." },
      decoys: [
        { text: "Giant cranes lift them on to trucks", why: "Those ships are far too heavy for that. Water does the lifting for free.", fact: "The lowest price ever paid for using the canal was 36 cents, by a man who swam it!" },
        { text: "Trains pull them on rails over land", why: "Little engines on the banks do help to keep ships straight, but the ships stay floating.", fact: "In Poland, there is a canal where boats really are pulled over grassy hills on rails." },
        { text: "They sail through a deep tunnel", why: "Some canals have tunnels, but these ships are as tall as buildings.", fact: "Norway once planned to dig a tunnel for big ships right through a mountain." },
      ],
    },
    {
      q: "Dubai has an island shaped like a palm tree. What was it made from?",
      hint: "You could use the same stuff at the seaside with a bucket.",
      answer: { text: "Sand from the sea floor", why: "Ships sucked up sand and sprayed it out to make the shape. Satellites helped them to get it just right.", fact: "They couldn't use desert sand, because wind makes its grains too round and smooth to stick together." },
      decoys: [
        { text: "Old cars and buses", why: "Old vehicles are sometimes sunk to make reefs, but not to build islands with houses on.", fact: "New York sank more than 2,000 old subway cars in the sea to make homes for fish." },
        { text: "Rock from the mountains", why: "The island itself is sand. Rock was used for the curved wall around it.", fact: "That curved wall is about 11 kilometres long, and it stops waves from washing the palm away." },
        { text: "Giant wooden rafts", why: "A raft would float about. This island sits firmly on the sea bed.", fact: "The Uros people in Peru live on floating islands that they weave out of reeds." },
      ],
    },
    {
      q: "The Millau Viaduct in France is one of the tallest bridges in the world. What do drivers sometimes see below them?",
      hint: "The road is so high up that the weather can be underneath.",
      answer: { text: "A blanket of clouds", why: "Mist fills the valley, and the bridge pokes out above it. Its tallest mast reaches higher than the Eiffel Tower.", fact: "Its road deck was pushed out from both sides of the valley until the ends met in the middle." },
      decoys: [
        { text: "A smoking volcano", why: "France has old, sleeping volcanoes, but the bridge doesn't cross a smoking one.", fact: "France's sleeping volcanoes are covered in green grass, and you can walk up them." },
        { text: "A frozen glacier", why: "There are glaciers in the French Alps, but this bridge crosses a warm river valley.", fact: "Near Millau, blue Roquefort cheese is left to ripen in cool caves." },
        { text: "The blue sea and beaches", why: "The sea is a long drive away. This bridge crosses a deep river valley.", fact: "Over 2,000 years ago, a general called Hannibal did march elephants through France and over the Alps." },
      ],
    },
  ],
} satisfies QuizFile
