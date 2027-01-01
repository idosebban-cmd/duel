import type { QuizFile } from '../../types'

export default {
  title: "Life at the Poles",
  emoji: "🧊",
  blurb: "Huddling penguins, see-through fur and homes built from snow.",
  questions: [
    {
      q: "Why don't polar bears eat penguins?",
      hint: "Think about where each one lives on a globe.",
      answer: { text: "They live at opposite ends of the Earth", why: "Polar bears live in the Arctic, at the top. Wild penguins live in the southern half of the world.", fact: "'Arctic' comes from the Greek word for bear, because of the Great Bear stars in the northern sky." },
      decoys: [
        { text: "Penguins can swim faster than polar bears", why: "They can, but the two never get to race in the wild!", fact: "A gentoo penguin can swim at about 35 kilometres an hour." },
        { text: "Penguins taste too salty for polar bears", why: "Polar bears have never had the chance to find out. They eat mostly seals.", fact: "A polar bear can smell a seal from about a kilometre away, or even further." },
        { text: "Polar bears only eat plants and berries", why: "Polar bears do nibble a few berries, but they are meat-eaters.", fact: "Polar bears are the biggest bears in the world." },
      ],
    },
    {
      q: "What colour is a polar bear's skin under its fur?",
      hint: "It's the same colour as its nose.",
      answer: { text: "Black", why: "The skin is black, and the hairs are see-through and hollow. They look white because they scatter light.", fact: "In warm zoos, polar bears have sometimes gone green, because algae grew inside their hairs!" },
      decoys: [
        { text: "White", why: "It looks white all over, but only the fur does.", fact: "Polar bear cubs are born tiny, about as big as a guinea pig." },
        { text: "Pink", why: "Pigs have pink skin. The bear's is much darker.", fact: "A walrus turns pink when it's warm, because more blood goes to its skin." },
        { text: "Brown", why: "Brown bears are close relatives, but a polar bear's skin is darker still.", fact: "Polar bears and brown bears sometimes have babies together, nicknamed 'pizzly bears'." },
      ],
    },
    {
      q: "How do emperor penguins stay warm in an Antarctic storm?",
      hint: "Imagine a very crowded, slow-moving group hug.",
      answer: { text: "They huddle and take turns in the middle", why: "Thousands squeeze together and shuffle along, so that nobody stays on the cold edge for long.", fact: "It can get so warm in the middle of the huddle that penguins leave to cool down." },
      decoys: [
        { text: "They dig deep tunnels in the snow", why: "Some animals do that, but emperor penguins stand out in the open.", fact: "Polar bear mums dig dens in the snow, where their cubs are born." },
        { text: "They fly north until spring comes", why: "Penguins can't fly, so they stay and tough it out.", fact: "Emperor penguin dads go without food for about four months while they look after the egg." },
        { text: "They stay under the water all winter", why: "They have to breathe air, and the dads are busy keeping eggs warm on the ice.", fact: "An emperor penguin can dive deeper than the Eiffel Tower is tall." },
      ],
    },
    {
      q: "Why is it warm inside an igloo?",
      hint: "Snow is full of something that is good at keeping heat in.",
      answer: { text: "Snow traps air and keeps heat in", why: "The blocks are full of tiny air pockets. Body heat warms the inside, and it can't easily escape.", fact: "It can be freezing outside and about 15 degrees in an igloo, warm enough to take off your coat." },
      decoys: [
        { text: "The snow blocks are heated before use", why: "Hot snow would just be water! It works because of the air inside it.", fact: "A skilled person can build a small igloo in about an hour." },
        { text: "The round shape bounces the sun inside", why: "There's hardly any sun in an Arctic winter. The shape is good for strength.", fact: "Igloo blocks are laid in a spiral, so each one leans on the next." },
        { text: "There is always a hot spring underneath", why: "Igloos are built wherever there's good snow, not on hot springs.", fact: "'Igloo' comes from an Inuit word that just means 'house'." },
      ],
    },
    {
      q: "What happens at the North Pole in the middle of summer?",
      hint: "You would need very good curtains.",
      answer: { text: "The Sun doesn't set at all", why: "The Earth is tilted, so the North Pole leans towards the Sun for months. It gets one sunrise and one sunset a year.", fact: "At the South Pole, people at the research station watch spooky films together to celebrate the dark winter." },
      decoys: [
        { text: "The ice melts to show dry land", why: "There's no land there. The North Pole is on frozen sea.", fact: "In 2007 a mini-submarine put a metal flag on the sea bed under the North Pole." },
        { text: "The Sun sets for just one hour each night", why: "Further south it dips down for a bit, but at the Pole it doesn't set at all.", fact: "Without its tilt, the Earth wouldn't have any seasons." },
        { text: "It gets dark for six whole months", why: "That's what happens in winter! In summer it's light all the time.", fact: "In Tromsø in Norway, people hold a party when the Sun comes back in January." },
      ],
    },
    {
      q: "What are the Northern Lights?",
      hint: "They begin with tiny bits that fly here from the Sun.",
      answer: { text: "Glowing gas high up in the sky", why: "Bits from the Sun hit the air near the poles and make it glow, mostly green and sometimes pink or red.", fact: "Other planets have them too. Jupiter's are bigger than the whole Earth!" },
      decoys: [
        { text: "City lamps shining on the clouds", why: "Cities do make an orange glow, but these lights are best seen far from any town.", fact: "In Finland they're called fox fires, from a story about a fox sweeping snow into the sky with its tail." },
        { text: "Moonlight bouncing off the icebergs", why: "They show up best when there isn't much moonlight.", fact: "There are Southern Lights as well, near the South Pole." },
        { text: "Lightning that is stuck inside a storm", why: "They happen far above the clouds, where there's no weather.", fact: "Astronauts on the Space Station can look down on the Northern Lights, and sometimes fly through them." },
      ],
    },
    {
      q: "What is special about an Arctic fox's coat?",
      hint: "It is good at hide-and-seek all year round.",
      answer: { text: "It changes colour with the seasons", why: "It's white in the snowy winter and brown or grey in the summer, so the fox can hide.", fact: "Arctic foxes have furry feet, like wearing slippers." },
      decoys: [
        { text: "It falls off completely in the summer", why: "It gets thinner, but the fox is never bald!", fact: "An Arctic fox can hear small animals moving under the snow. It jumps up and dives in nose first." },
        { text: "It is covered with waterproof scales", why: "It's made of very thick fur, not scales.", fact: "One Arctic fox walked from Norway to Canada in only 76 days." },
        { text: "It grows longer on one side than the other", why: "It's thick all over, to keep out the cold from every side.", fact: "A fox curls up and wraps its bushy tail round itself like a scarf." },
      ],
    },
    {
      q: "What do scientists learn from long tubes of ice drilled out of Antarctica?",
      hint: "The ice was made from snow that fell layer by layer, like pages in a diary.",
      answer: { text: "What the air was like long ago", why: "Tiny bubbles of old air are trapped in the ice. Scientists can measure them, year by year.", fact: "Some of the ice that they have drilled is more than a million years old." },
      decoys: [
        { text: "How many fish are in the sea", why: "The ice came from snow on land, so there are no fish in it.", fact: "Some Antarctic fish have a natural antifreeze in their blood." },
        { text: "What the land looks like underneath", why: "Scientists use radar from planes to map the land under the ice. The ice tubes hold something else.", fact: "Lumps of space rock are easy to find in Antarctica, because they're dark against the white ice." },
        { text: "When the next snow will fall", why: "Weather computers do that job. The ice tells us about the past.", fact: "The coldest temperature ever measured at a weather station was in Antarctica: almost 90 degrees below zero." },
      ],
    },
    {
      q: "Who won the race to be first at the South Pole in 1911?",
      hint: "He was from a country with lots of snow, and he used dogs and skis.",
      answer: { text: "Roald Amundsen from Norway", why: "His team used dog sledges and warm clothes that he'd learned about from Arctic people. They got there about five weeks before Captain Scott.", fact: "Amundsen left a tent at the Pole with a letter inside for Scott to find." },
      decoys: [
        { text: "Robert Scott from Britain", why: "Captain Scott reached the Pole too, but the other team's flag was already there.", fact: "Scott's wooden hut is still standing, with tins of food on the shelves." },
        { text: "Ernest Shackleton from Ireland", why: "Shackleton had to turn back. Later, his ship got crushed by ice, but he saved all of his men.", fact: "Shackleton's ship, Endurance, was found at the bottom of the sea in 2022." },
        { text: "Robert Peary from America", why: "He's famous for a trip towards the other Pole, the North, in 1909.", fact: "Astronauts sometimes train in Antarctica, because it's so cold and far away." },
      ],
    },
    {
      q: "What is a narwhal's long spiky 'horn' really?",
      hint: "You have some in your mouth, but yours are much shorter.",
      answer: { text: "A tooth", why: "It's a tusk that grows right through the whale's lip. It can be longer than a grown-up is tall.", fact: "The tusk has millions of nerve endings, so it may help a narwhal to sense the water." },
      decoys: [
        { text: "A bone", why: "It's a good guess, but it grows from the jaw just as teeth do.", fact: "Long ago, people sold narwhal tusks and said that they came from unicorns." },
        { text: "A fin", why: "Fins are flat and help with steering. This is long, hard and twisty.", fact: "Narwhals don't have a fin on their back, which helps them to swim under ice." },
        { text: "A hard hair", why: "Rhino horn is made of hair-like stuff, but the narwhal's spike isn't.", fact: "Most narwhals with tusks are males, but a few have two tusks." },
      ],
    },
  ],
} satisfies QuizFile
