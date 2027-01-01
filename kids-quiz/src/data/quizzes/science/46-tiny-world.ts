import type { QuizFile } from '../../types'

export default {
  title: "The Tiny World",
  emoji: "🔬",
  blurb: "Germs, atoms, fungi and a creature that can survive in space.",
  questions: [
    {
      q: "Which tiny animal can survive being frozen, dried out and even sent into space?",
      hint: "It has eight legs and is nicknamed the 'water bear'.",
      answer: { text: "A tardigrade", why: "When life gets tough, it curls up into a dry little barrel and waits, sometimes for years.", fact: "Tardigrades live in moss, so there may be some on your roof right now." },
      decoys: [
        { text: "A dust mite", why: "Dust mites are tiny too, but they need a warm, damp bed and crumbs of skin.", fact: "Dust mites are related to spiders." },
        { text: "A flea", why: "Fleas are tough and bouncy, but they wouldn't last in space.", fact: "A flea can jump about 150 times its own height." },
        { text: "A water flea", why: "Water fleas live in ponds. They're see-through, so you can watch their hearts beat.", fact: "The smallest insects, called fairyflies, are smaller than a full stop." },
      ],
    },
    {
      q: "What are you made of, if you look through a microscope?",
      hint: "They're like tiny building bricks.",
      answer: { text: "Trillions of cells", why: "Cells are the small living parts that make up plants and animals. You've got skin cells, blood cells, brain cells and lots more.", fact: "They were named 'cells' because they looked like the little rooms that monks lived in." },
      decoys: [
        { text: "Thousands of tubes", why: "You do have lots of tubes, such as blood vessels, but they're made from something smaller.", fact: "The biggest cell in the world is the yolk of an ostrich egg." },
        { text: "Millions of crystals", why: "Salt and sugar are crystals. You're softer than that!", fact: "Most of your red blood cells last about four months, then they're swapped for new ones." },
        { text: "Long strings of muscle", why: "You do have lots of muscle, but your brain, skin and bones aren't made of that.", fact: "You have about as many bacteria in and on you as you have cells." },
      ],
    },
    {
      q: "Are all germs and bacteria bad for you?",
      hint: "Some of them help you with your lunch.",
      answer: { text: "No, lots of them are helpful", why: "Good bacteria in your tummy help to break down food. Others make yogurt and cheese.", fact: "There are bacteria in your belly button, and everyone has a different mix." },
      decoys: [
        { text: "Yes, every one makes you ill", why: "Only a few kinds make you ill. Most don't bother you at all.", fact: "Washing your hands with soap is one of the best ways to stop the bad ones." },
        { text: "No, because they're all plants", why: "Bacteria aren't plants or animals. They have a group of their own.", fact: "Bacteria were on Earth billions of years before any plants or animals." },
        { text: "Yes, but only in cold weather", why: "Colds do spread more in winter, but most bacteria never make you ill at all.", fact: "Some bacteria can eat oil, so they help to clean up spills." },
      ],
    },
    {
      q: "What is mould on old bread?",
      hint: "It's related to mushrooms.",
      answer: { text: "A fungus that's eating the bread", why: "Mould grows from tiny spores that float in the air. It sends out thin threads and feeds on the bread.", fact: "A mould gave us the medicine penicillin, which has saved millions of lives." },
      decoys: [
        { text: "A plant that grew from a crumb", why: "It looks fuzzy and green, but it isn't a plant. It can't make its own food from sunlight.", fact: "The largest living thing on Earth may be a fungus in Oregon, America. It spreads under a whole forest." },
        { text: "A kind of dust that turned green", why: "Dust doesn't grow. Mould does!", fact: "There are mushrooms that glow in the dark." },
        { text: "A baby insect hiding in some fur", why: "There's no insect there, just a tangle of tiny threads.", fact: "Fungi are more closely related to animals than to plants." },
      ],
    },
    {
      q: "What is everything in the world made of?",
      hint: "They're far too small to see, even with a school microscope.",
      answer: { text: "Atoms", why: "Atoms are tiny bits that join up to make everything: air, water, rocks, toys and you.", fact: "There are more atoms in one glass of water than glasses of water in all the seas." },
      decoys: [
        { text: "Cells", why: "Living things are made of cells, but rocks and air aren't. And cells are made of atoms.", fact: "An atom is mostly empty space." },
        { text: "Sand", why: "Sand is made from tiny pieces of rock and shell, and those are made from something smaller.", fact: "Scientists once moved atoms one by one to make a cartoon film of a boy with a ball." },
        { text: "Water", why: "Lots of things have water in them, but water is made of something too.", fact: "Atoms can join to make molecules. A water molecule has three atoms." },
      ],
    },
    {
      q: "How did Antonie van Leeuwenhoek surprise everybody in the 1670s?",
      hint: "He made his own tiny magnifying lenses and looked at pond water.",
      answer: { text: "He saw tiny living creatures", why: "Nobody knew that there was a hidden world of little wriggling things. He called them 'little animals'.", fact: "He even looked at the white stuff between his own teeth and found it full of life." },
      decoys: [
        { text: "He built the first ever robot", why: "He sold cloth for a living and made lenses for fun.", fact: "His little microscopes could make things look more than 200 times bigger." },
        { text: "He discovered a new planet", why: "He was looking down at small things, not up at the sky.", fact: "The planet Uranus was found about 100 years later by William Herschel." },
        { text: "He found a cure for colds", why: "Nobody has found one yet! But his discovery helped people to learn about germs later on.", fact: "A famous book of microscope drawings from 1665 had a fold-out picture of a flea." },
      ],
    },
    {
      q: "What does a fly's eye look like close up?",
      hint: "Think of a honeycomb.",
      answer: { text: "Thousands of tiny lenses packed together", why: "Each one sees a small part. Together, they're brilliant at noticing movement.", fact: "That's why it's so hard to swat a fly. It sees you coming in what seems like slow motion." },
      decoys: [
        { text: "One smooth round ball with a black dot", why: "That's more like your eye. A fly's is made of lots of parts.", fact: "A dragonfly can have about 30,000 lenses in each eye." },
        { text: "A flat mirror that shines in the dark", why: "Cats' eyes have a shiny layer at the back, but flies' eyes don't work that way.", fact: "Scallops have dozens of little blue eyes around the edge of their shells." },
        { text: "A dark hole with a small hair in the middle", why: "Flies do have hairs on their bodies, but not an eye like that.", fact: "A house fly beats its wings about 200 times a second." },
      ],
    },
    {
      q: "How do vaccines help to keep you well?",
      hint: "They're like a training lesson for your body.",
      answer: { text: "They teach your body to fight a germ", why: "A vaccine shows your body a harmless bit or copy of a germ. If the real one comes, your body knows what to do.", fact: "The word 'vaccine' comes from 'vacca', the Latin word for cow, because the first one used cowpox." },
      decoys: [
        { text: "They cover your skin in a thin shield", why: "They work inside you, not on your skin.", fact: "Smallpox was a terrible illness, and vaccines got rid of it all over the world." },
        { text: "They fill you up with extra vitamins", why: "You get vitamins from food. A vaccine has a different job.", fact: "White blood cells are your body's guards. They hunt down germs and gobble them up." },
        { text: "They kill all the germs in your blood", why: "Some medicines kill germs, but a vaccine teaches your own body to do it.", fact: "A fever can be helpful, because some germs don't like the heat." },
      ],
    },
    {
      q: "Why does yogurt taste a bit sour?",
      hint: "Tiny helpers have been eating the sugar in the milk.",
      answer: { text: "Bacteria turned milk sugar into acid", why: "Friendly bacteria eat the sugar in milk and make a mild acid. It thickens the milk and gives it a tang.", fact: "People have been making yogurt for thousands of years." },
      decoys: [
        { text: "A little lemon juice is stirred in", why: "Lemon juice can curdle milk, but yogurt makes its own tang.", fact: "Sourdough bread is tangy for the same reason." },
        { text: "The pot is made from sour-tasting plastic", why: "The plastic has no taste.", fact: "Pickles can be made by bacteria too. They're just cucumbers that have changed." },
        { text: "It is made from the milk of old cows", why: "The cow's age doesn't matter. Tiny living things do the work.", fact: "Yogurt can also be made with milk from goats, sheep or even camels." },
      ],
    },
    {
      q: "What do you see if you look at a butterfly's wing with a microscope?",
      hint: "It's a bit like a roof.",
      answer: { text: "Rows of tiny scales", why: "The wings are covered in little overlapping scales, like tiles. They make the colours and patterns.", fact: "If you touch a wing, some scales come off like coloured dust." },
      decoys: [
        { text: "A thin sheet of glass", why: "Some butterflies do have see-through wings, but there's no glass in them.", fact: "The glasswing butterfly's wings are so clear that you can see flowers through them." },
        { text: "Lots of small feathers", why: "Feathers belong to birds. A butterfly's are much simpler.", fact: "The biggest butterfly has wings as wide as a dinner plate." },
        { text: "Threads like a jumper", why: "It may look like velvet, but there aren't any threads.", fact: "The blue of a morpho butterfly comes from the shape of its scales, not from blue colouring." },
      ],
    },
  ],
} satisfies QuizFile
