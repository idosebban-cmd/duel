import type { QuizFile } from '../../types'

export default {
  title: 'Egypt, Romans & Lost Worlds',
  emoji: '🏺',
  blurb: 'Mummies, underfloor heating and a city frozen in ash.',
  questions: [
    {
      q: "What did the ancient Egyptians do with a mummy's brain?",
      hint: "They didn't think the brain was very important.",
      answer: { text: "Pulled it out through the nose", why: "They used a long hook, then threw the brain away! They believed that people did their thinking with the heart.", fact: "The heart was left inside the mummy, because Egyptians thought that it would be weighed after death." },
      decoys: [
        { text: "Wrapped it up in a golden cloth", why: "They kept the liver, lungs, stomach and gut in special jars, but not the brain.", fact: "One mummy could be wrapped in hundreds of metres of cloth." },
        { text: "Left it alone and covered it in honey", why: "Honey was used for wounds and sweets. The brain was usually taken out.", fact: "Egyptians made mummies of cats, crocodiles, birds and even beetles." },
        { text: "Buried it by the river in a wooden box", why: "They didn't bury it. They just got rid of it.", fact: "It took about 70 days to make a mummy, mostly spent drying it out with salt." },
      ],
    },
    {
      q: "How did the Romans warm the floors of their baths and fancy houses?",
      hint: "The floor stood on lots of little brick pillars.",
      answer: { text: "Hot air flowed underneath", why: "A fire heated air that moved through the space under the floor and up inside the walls.", fact: "The floors could get so hot that bathers wore wooden sandals." },
      decoys: [
        { text: "Hot sand was poured on top", why: "Sand would make a terrible mess! The heat came from below.", fact: "Romans scraped off dirt with a curved metal tool, instead of using soap." },
        { text: "Thick carpets covered the stone", why: "Romans loved floors made of tiny coloured tiles, called mosaics.", fact: "One Roman mosaic shows a dog with the words 'Beware of the dog'." },
        { text: "Sunlight was bounced off mirrors", why: "They did use sunny windows, but the main heat came from a fire.", fact: "Roman public toilets had long benches with many holes, and people sat side by side and chatted." },
      ],
    },
    {
      q: "What was the Rosetta Stone, found in Egypt, so useful for?",
      hint: "It says the same thing three times, in different kinds of writing.",
      answer: { text: "Working out how to read hieroglyphs", why: "Experts could read the Greek on it, so they used that to crack the Egyptian picture writing.", fact: "Nobody had been able to read hieroglyphs for about 1,400 years before that." },
      decoys: [
        { text: "Finding the way to hidden tombs", why: "It isn't a map. It's a message about a king.", fact: "Tutankhamun's tomb was found in 1922, when workers uncovered a buried stone step." },
        { text: "Grinding wheat to make fine flour", why: "Egyptians did use grinding stones, but this one is covered in writing.", fact: "Sand from grinding stones got into Egyptian bread and wore down people's teeth." },
        { text: "Holding up the roof of a temple", why: "It ended up as part of a wall in a fort, but it was special because of its words.", fact: "Hieroglyphs could be written left to right or right to left. The animals face the start of the line." },
      ],
    },
    {
      q: "Which volcano buried the Roman town of Pompeii in ash?",
      hint: "It's near the city of Naples, in Italy.",
      answer: { text: "Vesuvius", why: "In the year 79, Vesuvius erupted and covered the town. The ash kept streets, paintings and even loaves of bread for us to find.", fact: "People have found writing on Pompeii's walls, including jokes, adverts and rude messages." },
      decoys: [
        { text: "Etna", why: "Etna is a big, busy volcano in Italy too, but it's on the island of Sicily.", fact: "Etna sometimes puffs out perfect smoke rings." },
        { text: "Krakatoa", why: "Krakatoa is in Indonesia, on the other side of the world.", fact: "A new volcano grew up in the place where Krakatoa blew apart. It is called 'Child of Krakatoa'." },
        { text: "Kilimanjaro", why: "Kilimanjaro is a sleeping volcano in Africa.", fact: "Kilimanjaro has ice on top, even though it is close to the Equator." },
      ],
    },
    {
      q: "What did the Egyptians use to write on, before paper was common?",
      hint: "The word 'paper' comes from its name.",
      answer: { text: "Sheets made from papyrus reeds", why: "They cut the plant into strips, laid them crossways and hammered them flat. The plant's juice glued it together.", fact: "One papyrus scroll is more than 40 metres long." },
      decoys: [
        { text: "Tiles made from elephant tusks", why: "Ivory was carved into small treasures, but it was too rare for everyday writing.", fact: "Egyptian children learned to write on broken bits of pottery, because it was free." },
        { text: "Bark peeled from tall oak trees", why: "Oak forests don't grow in the desert. River reeds do well by the Nile.", fact: "In Russia, a boy called Onfim drew himself as a knight on birch bark about 800 years ago." },
        { text: "Boards covered in wet cement", why: "The Romans made great concrete, but not for homework!", fact: "Roman children wrote on wax with a pointed stick, then rubbed it smooth to start again." },
      ],
    },
    {
      q: "The Maya people of Central America played a ball game. What made it so hard?",
      hint: "Try keeping a ball up without using your hands or feet.",
      answer: { text: "They mostly hit the ball with their hips", why: "Players bounced a heavy rubber ball off their hips. Some courts had a stone ring high up on the wall.", fact: "The ball could weigh as much as a small dog, so players wore thick belts." },
      decoys: [
        { text: "They played it standing in deep water", why: "It was played on a stone court, with sloping or straight walls.", fact: "The Maya made rubber by mixing tree sap with juice from a vine." },
        { text: "They had to wear a blindfold", why: "They needed to see a hard, fast ball coming!", fact: "The Maya were brilliant at watching the stars, and made very accurate calendars." },
        { text: "They used a ball made of solid stone", why: "Stone wouldn't bounce. The ball was made of rubber.", fact: "The game is still played in parts of Mexico today, and it is called ulama." },
      ],
    },
    {
      q: "What was found buried near the tomb of China's first emperor?",
      hint: "They have stood in rows, silent, for over 2,000 years.",
      answer: { text: "Thousands of life-size clay soldiers", why: "The Terracotta Army was made to guard the emperor after he died. Every face is a bit different.", fact: "Farmers found it by accident in 1974 while digging a well." },
      decoys: [
        { text: "A hundred ships packed with silk", why: "Silk was precious in China, but the emperor was buried with an army.", fact: "The clay soldiers were once painted in bright colours, including purple." },
        { text: "The bones of a giant dragon", why: "Dragons are important in Chinese stories, but no real one has been dug up.", fact: "People in China once dug up dinosaur fossils and thought that they were dragon bones." },
        { text: "A library of books made of gold", why: "This emperor actually ordered many books to be burned.", fact: "The main tomb hasn't been opened. Old writings say that it has rivers of liquid metal inside." },
      ],
    },
    {
      q: "Why did the Romans build long bridges called aqueducts, with a channel on top?",
      hint: "'Aqua' is the Latin word for something you drink.",
      answer: { text: "To carry fresh water to cities", why: "Water flowed gently downhill from faraway springs to fountains, baths and homes. No pumps were needed.", fact: "Rome had so many aqueducts that water ran in its fountains all day and night." },
      decoys: [
        { text: "To let soldiers march over valleys", why: "Romans built roads for marching. An aqueduct had a channel of water on top.", fact: "Roman roads were so straight and strong that some modern roads run on top of them." },
        { text: "To race chariots high in the air", why: "Chariots raced on big oval tracks, such as the Circus Maximus.", fact: "The Circus Maximus could hold more people than any football stadium today." },
        { text: "To keep enemies out of the city", why: "Rome had thick walls for that. Aqueducts were for water.", fact: "The Romans built a wall right across the north of England, called Hadrian's Wall." },
      ],
    },
    {
      q: "What was amazing about the streets of Mohenjo-daro, a city over 4,000 years old in what is now Pakistan?",
      hint: "Think about what happens when you flush.",
      answer: { text: "They had drains for dirty water", why: "Lots of homes had a bathing area joined to brick drains under the streets. It was thousands of years ahead of its time.", fact: "Nobody has worked out how to read the writing of the people who lived there." },
      decoys: [
        { text: "They were lit by lamps all night", why: "There's no sign of street lamps. The clever bit was below the ground.", fact: "Its builders used bricks that were all the same shape, just like modern ones." },
        { text: "They were paved with silver coins", why: "Coins hadn't even been invented yet.", fact: "The people there made toys, including little clay carts with wheels that turn." },
        { text: "They were covered by a glass roof", why: "Nobody could make big sheets of glass back then.", fact: "The city had a huge brick pool called the Great Bath, sealed with sticky tar." },
      ],
    },
    {
      q: "How did the Egyptians probably move giant stone blocks across the desert sand?",
      hint: "A wall painting shows a man pouring something in front of a sledge.",
      answer: { text: "On sledges over wet sand", why: "Damp sand is firmer, so the sledge doesn't sink. Teams of people could pull it with about half the effort.", fact: "The Great Pyramid has about 2.3 million blocks in it." },
      decoys: [
        { text: "On carts pulled by camels", why: "Camels weren't used much in Egypt until long after the pyramids were built.", fact: "The people who built the pyramids weren't slaves, as many once thought. They were paid workers with good food." },
        { text: "On the backs of elephants", why: "There weren't herds of trained elephants in Egypt for this job.", fact: "The Great Pyramid was the tallest building made by people for more than 3,800 years." },
        { text: "On rafts dragged over the dunes", why: "Rafts and boats did carry stone, but on the River Nile, not over dry land.", fact: "The pyramids were once covered in smooth white stone that shone in the sun." },
      ],
    },
  ],
} satisfies QuizFile
