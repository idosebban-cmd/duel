import type { QuizFile } from '../../types'

export default {
  title: 'Everyday Inventions & Gadgets',
  emoji: '💡',
  blurb: 'Clever ideas hiding in your pockets, kitchen and pencil case.',
  questions: [
    {
      q: "What gave an engineer the idea for Velcro?",
      hint: "He had just been for a walk in the countryside with his dog.",
      answer: { text: "Prickly seeds stuck in dog fur", why: "George de Mestral looked at the seeds with a microscope and saw tiny hooks. He copied the hooks to make a fastener.", fact: "Astronauts use Velcro to stop their things floating away in space." },
      decoys: [
        { text: "A spider's sticky web", why: "Spiders' webs hold on with sticky blobs. Velcro grips with hooks and loops, not glue.", fact: "For its weight, spider silk can be stronger than steel." },
        { text: "An octopus's round suckers", why: "Suckers are great for bathroom hooks, but Velcro was copied from a plant.", fact: "An octopus can taste things with its suckers." },
        { text: "A gecko's grippy feet", why: "Geckos do have amazing feet, and scientists have copied them, but not for Velcro.", fact: "Gecko toes are covered in millions of tiny hairs that cling to smooth walls." },
      ],
    },
    {
      q: "How does a barcode tell a shop's computer what you are buying?",
      hint: "Look at the stripes. Are they all the same width?",
      answer: { text: "Thick and thin lines stand for numbers", why: "A light shines on the stripes. White parts bounce light back and black parts don't, so the scanner reads a number.", fact: "The inventor got the idea on a beach, when he drew lines in the sand with his fingers." },
      decoys: [
        { text: "A tiny radio hides under the stripes", why: "Some library books and clothes do have little radio tags, but a barcode is only printed ink.", fact: "Bus cards that go beep use a tiny aerial hidden in the plastic." },
        { text: "The ink in the stripes is magnetic", why: "Magnetic ink is a real thing, and banks use it on cheques. But barcode scanners look at patterns of light and dark.", fact: "Magnetic stripes are used on some train tickets and bank cards." },
        { text: "A photo of the item is hidden there", why: "The barcode only holds a number. The shop's computer looks up the name and price.", fact: "The first thing ever scanned in a shop was a packet of chewing gum, in 1974." },
      ],
    },
    {
      q: "What is the little slider on a zip really doing?",
      hint: "Look at the shape inside the slider. It's a bit like the letter Y.",
      answer: { text: "Pushing the teeth together", why: "The slider bends the two rows so each tooth slots into a gap. Pull it back and a wedge pushes them apart.", fact: "The letters YKK on many zips are the initials of a Japanese company that makes billions of them." },
      decoys: [
        { text: "Squashing the teeth flat", why: "If the teeth were squashed flat, they couldn't grip each other.", fact: "Early zips were made for boots, and the word 'zipper' came from the sound." },
        { text: "Sewing the teeth with thread", why: "There's no thread in the slider. The teeth just hook into each other.", fact: "Some diving suits have special zips that don't let in a single drop of water." },
        { text: "Pulling them shut with magnets", why: "Some bags do have magnet clasps, but a zip works with interlocking teeth.", fact: "A zip on a big tent can have thousands of little teeth." },
      ],
    },
    {
      q: "What is inside a battery that makes electricity?",
      hint: "It is not tiny lightning! Think of a kitchen experiment where things mix and change.",
      answer: { text: "Chemicals that react together", why: "When you switch something on, chemicals in the battery change and push electricity round. When they are used up, the battery is flat.", fact: "You can make a weak battery with a lemon, a copper coin and a zinc nail." },
      decoys: [
        { text: "A tiny spinning wheel", why: "Power stations use huge spinning machines, but a battery has no moving parts.", fact: "A bicycle dynamo does use spinning. Your pedalling makes the electricity for the light." },
        { text: "Squashed-up sunlight", why: "Solar panels turn sunlight into electricity, but they can't pack light into a battery.", fact: "The first battery was a stack of metal discs and salty cardboard, made by Alessandro Volta in about 1800." },
        { text: "Very hot water", why: "There's no hot water inside. Most of the time a battery feels quite cool.", fact: "An electric eel is a bit like a living battery. It can give a shock much stronger than a wall socket." },
      ],
    },
    {
      q: "Where do an escalator's steps go when they reach the top?",
      hint: "Think of a bicycle chain going round and round.",
      answer: { text: "Flat, and back down underneath", why: "The steps are joined in a giant loop. They fold flat, turn over, and travel upside down back to the bottom.", fact: "One of the first escalators was a ride at Coney Island in New York, and people queued up for fun." },
      decoys: [
        { text: "Into a room to be stacked up", why: "Nobody stacks them. The same steps keep going round all day.", fact: "When Harrods got a moving staircase in 1898, brandy was offered to customers who felt shaken by the ride." },
        { text: "Sideways to the next escalator", why: "Each escalator has its own loop of steps that never leaves.", fact: "In Hong Kong there is a chain of outdoor escalators over 800 metres long, going up a hill." },
        { text: "Down a chute, like letters", why: "The steps are fixed to a chain, so they can't drop down a chute.", fact: "The brushes along the sides aren't for cleaning your shoes. They keep feet away from the gap." },
      ],
    },
    {
      q: "How does a microwave oven heat up your food?",
      hint: "Rub your hands together quickly. What do you feel?",
      answer: { text: "It makes water in the food wiggle", why: "Invisible waves make the tiny bits of water in food twist and jiggle very fast. All that wiggling makes heat.", fact: "It was invented after a scientist noticed that a radar machine had melted the snack in his pocket!" },
      decoys: [
        { text: "It blows hot air over the food", why: "That's how a fan oven or an air fryer works. In a microwave, the air stays quite cool.", fact: "The first microwave ovens were as tall as a grown-up and as heavy as a piano." },
        { text: "It shines a very hot lamp on it", why: "The lamp just lets you see inside. It isn't what cooks the food.", fact: "The holes in the metal mesh on the door let light out, but they are too small for the microwaves." },
        { text: "It has a small fire under the plate", why: "There are no flames at all in a microwave, just a turning plate.", fact: "The plate spins because microwaves heat some spots more than others." },
      ],
    },
    {
      q: "Sticky notes were invented by accident. What was the scientist trying to make?",
      hint: "The note peels off easily. Perhaps that was not the plan.",
      answer: { text: "A super-strong glue", why: "Spencer Silver wanted a strong glue but made a weak one. Later a friend used it for bookmarks that wouldn't fall out.", fact: "The first sticky notes were yellow because the lab next door had some spare yellow paper." },
      decoys: [
        { text: "A new kind of paper", why: "The paper was ordinary. The unusual part was the glue on the back.", fact: "Wasps were making paper millions of years before people, by chewing up wood." },
        { text: "A cleaner for windows", why: "Another accident worked the other way: Play-Doh began as a cleaner for dirty wallpaper!", fact: "The wallpaper cleaner had no colour. Bright dyes were added when it became a toy." },
        { text: "A plaster for cut knees", why: "Plasters were invented much earlier, by a man whose wife kept cutting her fingers in the kitchen.", fact: "Astronauts have used sticky notes on the Space Station to remember jobs." },
      ],
    },
    {
      q: "Why is there a small hole in the lid of many ballpoint pens?",
      hint: "It's to keep people safe, especially people who chew things.",
      answer: { text: "To let air through if it is swallowed", why: "If someone got a lid stuck in their throat, the hole would help them breathe until help came.", fact: "The pen's tip is a tiny metal ball that rolls ink on to the paper, like a roll-on stamp." },
      decoys: [
        { text: "To let the ink dry out slowly", why: "Nobody wants the ink to dry out! Lids try to stop that.", fact: "One ordinary ballpoint pen can draw a line about two kilometres long." },
        { text: "To hang the pen on a string", why: "You could try, but that isn't why it's there.", fact: "Ballpoint pens were popular with pilots because they didn't leak high up in the air." },
        { text: "To save money on plastic", why: "The hole saves hardly any plastic. It has a much more important job.", fact: "Lots of pens have a second little hole in the side, to keep the air pressure even." },
      ],
    },
    {
      q: "What are the squares in a QR code for?",
      hint: "You point a phone's camera at one, and something opens.",
      answer: { text: "Storing information like a web address", why: "The black and white squares are a code. A phone reads the pattern and turns it into words or a link.", fact: "The inventor was thinking about the black and white stones in a board game called Go." },
      decoys: [
        { text: "Showing how old a product is", why: "Dates are usually printed as numbers. The squares can store much more than that.", fact: "QR codes were first made to keep track of car parts in a Japanese factory." },
        { text: "Hiding a secret drawing for artists", why: "Some people do put little pictures in the middle, but the squares are a code for computers.", fact: "Even if a bit of a QR code is torn or dirty, a phone can often still read it." },
        { text: "Checking that the printer works", why: "Printers have their own test pages. These squares carry a message.", fact: "The three big squares in the corners tell the phone which way up the code is." },
      ],
    },
    {
      q: "How does a thermos flask keep your drink hot for hours?",
      hint: "Heat finds it very hard to cross a gap with nothing in it.",
      answer: { text: "It has an empty gap in its walls", why: "The flask is like a bottle inside a bottle. Nearly all the air is taken out of the gap, so the heat can't escape easily.", fact: "The same trick keeps cold drinks cold, because the heat can't get in either." },
      decoys: [
        { text: "It has a tiny heater in the lid", why: "There's no heater and no battery. It just traps the heat that is there.", fact: "The scientist who invented it, James Dewar, wanted to keep very cold liquids cold, not soup hot." },
        { text: "It is lined with thick wool", why: "Wool is good at trapping heat, but it would get soggy. An empty gap works better.", fact: "Sheep's wool is used in the walls of some houses to keep them warm." },
        { text: "It squeezes the drink tightly", why: "Squeezing a drink wouldn't keep it warm.", fact: "Some of the liquid fuel in space rockets is stored in tanks that work rather like giant flasks." },
      ],
    },
  ],
} satisfies QuizFile
