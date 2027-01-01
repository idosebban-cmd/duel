import type { QuizFile } from '../../types'

export default {
  title: "Painting & Colour",
  emoji: "🎨",
  blurb: "Cave hands, clever dots, a stolen Mona Lisa and paint made from insects.",
  questions: [
    {
      q: "What did people crush to make a bright red paint and dye?",
      hint: "It lives on cactus plants.",
      answer: { text: "Tiny insects called cochineal", why: "People in Mexico and Peru dried and crushed them. It takes about 150,000 insects to make one kilo of colour.", fact: "It's still used to colour some sweets and lipsticks today." },
      decoys: [
        { text: "Petals of wild red poppies", why: "Poppies look very red, but the colour soon goes brown.", fact: "Van Gogh loved painting flowers. Some of his yellow sunflowers have slowly turned brown." },
        { text: "Skins of ripe red tomatoes", why: "Tomato stains your clothes, but it makes a poor paint that fades.", fact: "Old masters mixed egg yolk with coloured powder to make paint called tempera." },
        { text: "Shells of boiled sea crabs", why: "Crab shells go red when they're cooked, but painters used something smaller.", fact: "Red ochre, a kind of earth, is the oldest paint that we know of." },
      ],
    },
    {
      q: "Why was the Mona Lisa in all the newspapers in 1911?",
      hint: "The wall had only four hooks left on it.",
      answer: { text: "It was stolen", why: "A worker hid in the museum and walked out with it under his clothes. It was missing for two years.", fact: "People queued up just to look at the empty space on the wall." },
      decoys: [
        { text: "It was finished", why: "Leonardo da Vinci painted it about 400 years earlier.", fact: "He carried it around with him for years, and kept adding little touches." },
        { text: "It was found in a cave", why: "It had been in a palace and then a museum.", fact: "The Mona Lisa has no eyebrows that we can see. They may have faded or been cleaned off." },
        { text: "It was painted over", why: "It wasn't changed. It simply disappeared.", fact: "The painting is smaller than most people expect. It's only about 77 centimetres tall." },
      ],
    },
    {
      q: "How did Michelangelo paint the ceiling of the Sistine Chapel?",
      hint: "His neck and back ached a lot.",
      answer: { text: "Standing on a high platform, looking up", why: "He built a wooden platform and painted above his head for about four years. He wrote a funny poem about how much it hurt.", fact: "He thought of himself as a sculptor, and didn't want to do the job at first." },
      decoys: [
        { text: "Lying on his back in a hanging net", why: "Lots of people think that he lay down, but he stood and bent backwards.", fact: "The ceiling has more than 300 figures on it." },
        { text: "On the ground, before it was lifted up", why: "The paint had to go on wet plaster, so it was done up there.", fact: "Painting on wet plaster is called fresco. The colour dries into the wall." },
        { text: "With a brush tied to a very long pole", why: "He needed to be close to paint the faces and hands.", fact: "In the chapel's most famous picture, two fingers almost touch." },
      ],
    },
    {
      q: "What is special about Georges Seurat's paintings when you go up close?",
      hint: "Phone screens use the same trick.",
      answer: { text: "They're made of tiny dots", why: "He put small dots of pure colour side by side. From far away, your eyes mix them together.", fact: "One of his most famous paintings is three metres wide, and it took him about two years." },
      decoys: [
        { text: "They're made of torn paper", why: "That's called collage. Henri Matisse made huge pictures from cut paper.", fact: "Matisse called it 'drawing with scissors'." },
        { text: "They're made of coloured glass", why: "That sounds like a mosaic or a church window.", fact: "Church windows told stories in pictures, because most people couldn't read." },
        { text: "They're made of thick, wavy lines", why: "That's more like Van Gogh, who put on paint so thickly that it stands up.", fact: "Van Gogh only sold a few paintings in his life." },
      ],
    },
    {
      q: "Which three colours do a printer's inks use, along with black, to make all the others?",
      hint: "They have fancy names, but look like light blue, pink and the colour of lemons.",
      answer: { text: "Cyan, magenta and yellow", why: "Tiny dots of these mix to make nearly any colour. Look at a comic with a magnifying glass!", fact: "Screens use three other colours: red, green and blue." },
      decoys: [
        { text: "Orange, green and purple", why: "You get those by mixing other colours together.", fact: "Mixing all of your paints usually gives a muddy brown." },
        { text: "Red, white and blue", why: "Those are good for flags, but you couldn't make yellow from them.", fact: "Mixing red, green and blue light makes white." },
        { text: "Gold, silver and bronze", why: "Those are for medals. They need special shiny inks.", fact: "Some butterflies and birds can see colours that are invisible to us." },
      ],
    },
    {
      q: "How did people make the hand shapes on cave walls thousands of years ago?",
      hint: "Think of a stencil.",
      answer: { text: "They blew paint around their hands", why: "They put a hand on the rock and blew coloured powder from their mouth or through a hollow bone. When they moved it, the shape was left.", fact: "Some hand shapes in Indonesia are at least 40,000 years old." },
      decoys: [
        { text: "They carved round them with iron knives", why: "Nobody had iron yet. They had stone tools.", fact: "Cave artists used bumps in the rock to make animals look more real." },
        { text: "They pushed their hands in wet cement", why: "Cement came much later. But children's footprints have been found in cave mud.", fact: "Some hand prints are tiny, so children must have joined in." },
        { text: "They burned the rock with hot sticks", why: "They did draw with burnt sticks, which we call charcoal, but not for these hands.", fact: "A famous cave at Lascaux, in France, was found by four teenagers in 1940." },
      ],
    },
    {
      q: "Why was blue paint so special in old paintings?",
      hint: "It had to come all the way from the mountains of Afghanistan.",
      answer: { text: "It was made from a precious stone", why: "The stone is called lapis lazuli. The blue cost as much as gold, so artists saved it for important people's clothes.", fact: "The name for it, ultramarine, means 'from beyond the sea'." },
      decoys: [
        { text: "It only stayed blue in moonlight", why: "It stayed blue for hundreds of years, day and night.", fact: "The ancient Egyptians invented the first blue made by people." },
        { text: "It was made from deep sea water", why: "The sea looks blue, but a cupful has no colour at all.", fact: "In 2009, scientists in America found a brand-new blue by accident, and named it YInMn." },
        { text: "It was poisonous to touch or smell", why: "Some colours were poisonous, such as a green that was made with arsenic, but not this.", fact: "Old green wallpaper may have made people ill." },
      ],
    },
    {
      q: "Why did Claude Monet paint the same haystacks again and again?",
      hint: "He often worked on several pictures in a day, swapping as the hours went by.",
      answer: { text: "To show how the light changed", why: "The same thing looks different at sunrise, noon or in the snow. He wanted to catch each moment.", fact: "He painted the pond in his garden about 250 times." },
      decoys: [
        { text: "To practise until he got it right", why: "They were all meant to be finished pictures, each one different.", fact: "Monet kept painting when his eyes got bad, and his colours became much redder." },
        { text: "To pay the farmer for his hay", why: "He did sell them, but that isn't why he chose them.", fact: "One of his haystack paintings sold for over a hundred million dollars." },
        { text: "To keep a record of the harvest", why: "He cared about light and colour, not about counting hay.", fact: "People first used the word 'Impressionist' as a joke about one of his paintings." },
      ],
    },
    {
      q: "What is a sculpture that hangs and moves in the air called?",
      hint: "You may have had one above your cot.",
      answer: { text: "A mobile", why: "Alexander Calder made them famous about 90 years ago. They balance so well that a puff of air sets them moving.", fact: "Calder also made a tiny circus out of wire, with acts that really worked." },
      decoys: [
        { text: "A mosaic", why: "That's a picture made from little tiles or stones.", fact: "A Roman mosaic in Pompeii says 'Beware of the dog'." },
        { text: "A mural", why: "That's a big picture painted on a wall.", fact: "Some murals cover the whole side of a tall building." },
        { text: "A model", why: "A model is a small copy of something, or a person who poses for an artist.", fact: "Some artists make sculptures so small that they fit in the eye of a needle." },
      ],
    },
    {
      q: "Why do some portraits seem to follow you around the room with their eyes?",
      hint: "The picture is flat, even if the face looks real.",
      answer: { text: "The eyes are painted looking straight out", why: "A flat picture looks the same from any side. If the eyes look at you from the front, they look at you from everywhere.", fact: "It works with photos too. Try it with one on your wall." },
      decoys: [
        { text: "The eyes are painted on a curved bump", why: "It works because the picture is flat, not bumpy.", fact: "Some artists paint pavements so cleverly that you think there's a big hole." },
        { text: "The eyes are made with shiny, wet paint", why: "Shiny paint can make eyes sparkle, but it isn't why they follow you.", fact: "A little white dot makes a painted eye look alive." },
        { text: "The eyes are drawn bigger than the rest", why: "Big eyes can look cute, but size isn't the reason.", fact: "In most faces, the eyes are halfway down the head. People often draw them too high." },
      ],
    },
  ],
} satisfies QuizFile
