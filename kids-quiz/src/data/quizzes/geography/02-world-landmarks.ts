import type { QuizFile } from '../../types'

export default {
  title: 'World Landmarks & Wonders',
  emoji: '🗽',
  blurb: 'Leaning towers, growing towers and a statue that changed colour.',
  questions: [
    {
      q: "Why does the Eiffel Tower get a little bit taller in summer?",
      hint: "What happens to metal when it gets hot?",
      answer: { text: "Its iron swells in the heat", why: "Warm metal takes up slightly more room than cold metal. On a hot day the tower can grow by about the length of a pencil.", fact: "The sunny side swells more than the shady side, so the top also leans a tiny bit away from the sun." },
      decoys: [
        { text: "Workers add a new piece on top", why: "Nobody adds pieces every summer. The change happens all by itself.", fact: "The tower was only meant to stand for 20 years. It was kept because its top was perfect for radio aerials." },
        { text: "The ground under it rises up", why: "The ground stays put. It is the metal that changes size.", fact: "The feet of the tower sit on huge concrete blocks, pressing down about as hard as a person sitting on a chair." },
        { text: "Its paint gets thicker in the sun", why: "Paint is far too thin to make the tower taller.", fact: "It takes about 60 tonnes of paint to cover the whole tower. That is as heavy as ten elephants." },
      ],
    },
    {
      q: "The Statue of Liberty is green today. What colour was she when she was new?",
      hint: "She is covered in the same metal as a shiny one penny coin.",
      answer: { text: "Shiny brown, like a new penny", why: "Her skin is made of copper. Air and rain slowly turned it green over about 30 years.", fact: "The green layer is like a raincoat. It stops the copper underneath from wearing away." },
      decoys: [
        { text: "Bright white, like snow", why: "White statues are often made of marble. Liberty is made of thin copper sheets.", fact: "Many ancient Greek statues look white now, but they were once painted in bright colours." },
        { text: "Sparkling gold, like a crown", why: "Only her torch flame is covered in gold. The rest of her is copper.", fact: "The gold on her torch is thinner than a hair, but it lights up beautifully in the sun." },
        { text: "Dark grey, like a battleship", why: "Battleships are painted steel. Her outside is copper, which starts off a warm, shiny colour.", fact: "She was built in France, then sent to America by ship in more than 200 boxes, like a giant puzzle." },
      ],
    },
    {
      q: "Why does the Tower of Pisa lean over?",
      hint: "Imagine building a tall sandcastle on squishy, wet sand.",
      answer: { text: "The ground beneath it was too soft", why: "One side of the tower sank into soft clay and sand while it was still being built, so it began to tip.", fact: "Builders tried to fix the lean by making the upper floors taller on one side, so the tower is slightly banana-shaped!" },
      decoys: [
        { text: "An earthquake pushed it sideways", why: "It was leaning long before any big earthquake. In fact, the same soft soil helped it survive several earthquakes.", fact: "Engineers have found that soft soil under Pisa's tower stops it from shaking in time with earthquakes." },
        { text: "The builders wanted it to tilt", why: "They wanted a perfectly straight bell tower. The lean was a big, embarrassing surprise.", fact: "It took nearly 200 years to finish the tower, because wars kept stopping the work." },
        { text: "Strong sea winds bent the stone", why: "Stone doesn't bend in the wind. The problem was hiding under the tower.", fact: "In the 1990s engineers dug out some soil from the high side, and the tower straightened up a little." },
      ],
    },
    {
      q: "Why did an emperor build the Taj Mahal in India?",
      hint: "It was a very sad time for the emperor, who missed someone very much.",
      answer: { text: "To remember his wife", why: "Emperor Shah Jahan built it as a resting place for his wife, Mumtaz Mahal, after she died.", fact: "About 20,000 people worked on it, and elephants helped to carry the building materials." },
      decoys: [
        { text: "To keep his army inside", why: "Forts are for armies. The Taj Mahal is a peaceful tomb with gardens and pools.", fact: "A huge red fort stands just along the river, and the emperor spent his last years there looking out at the Taj Mahal." },
        { text: "To store his treasure", why: "It was decorated with beautiful gems, but it wasn't a treasure store.", fact: "The flowers on its walls are made from thin slices of coloured stone, fitted together like a jigsaw." },
        { text: "To watch the stars at night", why: "India does have giant old star-watching buildings, but this isn't one of them.", fact: "In the Indian city of Jaipur there is a stone sundial taller than a six-storey building." },
      ],
    },
    {
      q: "What was the main job of the Great Wall of China?",
      hint: "Soldiers stood in watchtowers along the top and lit smoky fires as signals.",
      answer: { text: "Keeping out raiding armies", why: "Rulers of China built walls over many hundreds of years to protect their land from raiders on horseback.", fact: "Some builders mixed sticky rice into the mortar between the bricks, and it made the wall extra strong." },
      decoys: [
        { text: "Holding back a flooding river", why: "Walls for rivers sit along the water. This one climbs right over the tops of mountains.", fact: "China's Yellow River gets its name from the yellow-brown mud it carries along." },
        { text: "Keeping farm animals from escaping", why: "It would be a very fancy fence! It was built for soldiers, with watchtowers and signal fires.", fact: "The longest fence in the world is in Australia. It was built to keep wild dogs away from sheep." },
        { text: "Giving travellers a flat road", why: "Soldiers did walk along the top, but it is full of steep steps, so it would be a terrible road.", fact: "You can't really see the Great Wall from the Moon. It is long, but it is far too thin." },
      ],
    },
    {
      q: "How were most of the buildings in the ancient city of Petra made?",
      hint: "The builders started at the top and worked their way down.",
      answer: { text: "Carved straight into a cliff", why: "The people of Petra, in Jordan, chipped their buildings out of solid pink sandstone cliffs.", fact: "People call it the Rose City, because the rock glows pink when the sun rises and sets." },
      decoys: [
        { text: "Moulded from baked mud bricks", why: "Lots of ancient cities used mud bricks, but Petra's famous buildings are part of the cliff itself.", fact: "Some mud-brick buildings in Yemen are over seven storeys high. They are nicknamed desert skyscrapers." },
        { text: "Stacked from logs and branches", why: "Petra is in a dry, rocky desert with very few big trees.", fact: "The people of Petra were experts at saving water. They carved channels in the rock to catch the rain." },
        { text: "Built from blocks of sea coral", why: "Petra is far from the sea, but some old towns by warm oceans really were built from coral.", fact: "To reach Petra, you walk through a crack in the rock that is over one kilometre long." },
      ],
    },
    {
      q: "What is hidden under the ground beneath many of the stone heads on Easter Island?",
      hint: "The heads aren't just heads!",
      answer: { text: "Whole stone bodies", why: "Soil slowly piled up around the statues over hundreds of years and covered them to the shoulders or neck.", fact: "The island's people call the statues moai, and there are nearly 1,000 of them." },
      decoys: [
        { text: "Boxes of pirate gold", why: "Archaeologists have dug around the statues and found no treasure chests, just more statue.", fact: "Many moai once had bright eyes made from white coral." },
        { text: "Tunnels into a volcano", why: "The statues were carved from volcano rock, but there aren't secret tunnels beneath them.", fact: "Easter Island is made from three old volcanoes joined together." },
        { text: "Rooms where people slept", why: "The islanders lived in houses above the ground. Some were shaped like upside-down boats.", fact: "Island stories say the statues walked into place. People have tested this by rocking a copy along with ropes, and it worked!" },
      ],
    },
    {
      q: "How did the Colosseum in Rome help people to stay cool on hot days?",
      hint: "Sailors helped with this job, because they were good with ropes and big sheets of cloth.",
      answer: { text: "A giant cloth roof gave shade", why: "Sailors pulled huge canvas sheets over the seats using ropes and poles, like an enormous sunshade.", fact: "About 50,000 people could fit inside, and there were so many exits that it emptied quickly." },
      decoys: [
        { text: "Big fans were turned by horses", why: "The Romans had no giant spinning fans. They used shade instead.", fact: "Animals did ride up into the arena on wooden lifts, pulled by people turning wheels below." },
        { text: "Snow was packed under the seats", why: "Rich Romans did sometimes have mountain snow brought in for cold drinks, but not to cool a whole stadium.", fact: "In its early days, the Colosseum's floor may have been flooded for pretend sea battles." },
        { text: "The seats were cut in cool caves", why: "The Colosseum stands in the open. It was built from stone, brick and concrete.", fact: "Tickets were pieces of pottery with a gate number on them, a bit like at a football stadium today." },
      ],
    },
    {
      q: "What shape were the builders thinking of when they made the roof of the Sydney Opera House fit together?",
      hint: "Picture peeling a round fruit and looking at the curved pieces.",
      answer: { text: "Pieces cut from one big ball", why: "The architect worked out that every curved roof section could be cut from the same giant sphere, which made them easier to build.", fact: "The roof is covered in more than one million tiles, and rain helps to wash them clean." },
      decoys: [
        { text: "The wings of a flying gull", why: "It does look bird-like, but the clever trick that made it possible came from a ball shape.", fact: "It was meant to take four years to build. It took fourteen!" },
        { text: "The petals of a water lily", why: "Another famous building does look like a flower: the Lotus Temple in India. This one uses parts of a sphere.", fact: "The Lotus Temple in Delhi has 27 marble petals." },
        { text: "The spikes of a crown", why: "The curves of the roof don't come from a crown. They all match the curve of one huge ball.", fact: "A wild seal called Benny used to come and sunbathe on the Opera House steps." },
      ],
    },
    {
      q: "Why did the Inca people build the finest walls of Machu Picchu without sticky mortar between the stones?",
      hint: "What happens to a wall in an earthquake if its stones can wiggle a little?",
      answer: { text: "The stones fitted perfectly already", why: "Inca builders shaped each stone so well that it locked against its neighbours. In an earthquake the stones could jiggle and then settle back.", fact: "In many walls you can't even slide a sheet of paper between the stones." },
      decoys: [
        { text: "They planned to move it often", why: "Those stones weigh as much as cars. Nobody was planning to pack up and move them.", fact: "Machu Picchu sits on a mountain ridge almost two and a half kilometres above the sea." },
        { text: "They wanted to finish quickly", why: "Shaping stones to fit perfectly is very slow work. Slapping on mortar would have been much faster.", fact: "Llamas still wander around Machu Picchu and keep the grass short." },
        { text: "Rain kept washing it all away", why: "It does rain a lot, but they had a cleverer reason. Their stones didn't need any glue.", fact: "The Incas built hidden drains and layers of gravel, so the city doesn't slide down the mountain when it pours." },
      ],
    },
  ],
} satisfies QuizFile
