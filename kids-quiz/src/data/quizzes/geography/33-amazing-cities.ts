import type { QuizFile } from '../../types'

export default {
  title: "Amazing Cities",
  emoji: "🏙️",
  blurb: "Homes under the desert, a pink city and trees made of steel.",
  questions: [
    {
      q: "Which city has more people living in and around it than almost any other, and a crossing where thousands walk at once?",
      hint: "It's the capital city of Japan.",
      answer: { text: "Tokyo", why: "More than 35 million people live in and around Tokyo. At Shibuya Crossing, up to 3,000 people may cross at the same time.", fact: "At very busy stations, workers in white gloves used to push people gently on to the trains." },
      decoys: [
        { text: "Paris", why: "Paris is famous and busy, but Tokyo has about three times as many people.", fact: "There are tunnels under Paris where the bones of millions of people are neatly stacked." },
        { text: "Sydney", why: "Sydney is Australia's biggest city, but it has only about five million people.", fact: "Fruit bats as big as small cats fly over Sydney in the evening." },
        { text: "Rome", why: "Rome is ancient, but not nearly as crowded as Tokyo.", fact: "Rome has about 2,000 fountains, more than any other city." },
      ],
    },
    {
      q: "In Coober Pedy, a hot desert town in Australia, where do lots of people live?",
      hint: "It's nice and cool there, and nobody needs curtains.",
      answer: { text: "In homes dug under the ground", why: "It gets hotter than 45 degrees outside. Rooms dug into the rock stay cool all day.", fact: "Some people have found opals, which are shiny gems, while digging a new bedroom." },
      decoys: [
        { text: "In houses built up in the trees", why: "There are hardly any trees in that dry desert!", fact: "The town's first tree was welded together from scraps of metal." },
        { text: "In boats tied up on a big river", why: "There's no river there, just dusty desert.", fact: "Every year, Alice Springs in the Australian desert holds a boat race on a dry river. The crews run with the boats!" },
        { text: "In tents that they move each week", why: "People stay put, because their cool homes are cut into solid rock.", fact: "Coober Pedy has an underground church and a golf course with no grass." },
      ],
    },
    {
      q: "What is unusual about Istanbul, in Turkey?",
      hint: "You could have breakfast on one and lunch on the other.",
      answer: { text: "It sits on two different continents", why: "One side of the city is in Europe and the other is in Asia. Ferries and bridges join them.", fact: "Istanbul's Grand Bazaar is a covered market with about 4,000 shops." },
      decoys: [
        { text: "It is the only city with no cars", why: "Istanbul is full of traffic!", fact: "Istanbul is famous for its thousands of street cats, and people leave out food and little houses for them." },
        { text: "It was built on top of a glacier", why: "The city has hills and sea, but no glacier.", fact: "The city has had other names, including Byzantium and Constantinople." },
        { text: "It moves a little closer to Africa", why: "The land does creep along, but that isn't what makes the city famous.", fact: "Under Istanbul, there is a huge old water store held up by 336 columns." },
      ],
    },
    {
      q: "How do most people get around in the Dutch city of Amsterdam?",
      hint: "It's good exercise, and it has two wheels.",
      answer: { text: "By bicycle", why: "The land is flat, so cycling is easy. There are more bikes than people!", fact: "Thousands of bikes are pulled out of Amsterdam's canals each year by a boat with a giant claw." },
      decoys: [
        { text: "By underground train", why: "There is a small underground railway, but far more people pedal.", fact: "Amsterdam's old houses stand on millions of wooden poles." },
        { text: "By cable car", why: "Cable cars are for steep places, and Amsterdam is as flat as a pancake.", fact: "Some tall Amsterdam houses lean forwards, so that furniture can be lifted by a hook without bumping the front." },
        { text: "By horse and cart", why: "Visitors can ride in a carriage, but it's not how people get to work.", fact: "A lot of the Netherlands is lower than the sea, and walls and pumps keep it dry." },
      ],
    },
    {
      q: "What fills the roads in the cities of Vietnam, far more than cars?",
      hint: "They're small, noisy and quick.",
      answer: { text: "Motorbikes", why: "There are more than 70 million motorbikes and scooters in Vietnam. People carry almost anything on them, even fridges!", fact: "To cross a busy road there, you walk slowly and steadily, and the bikes flow around you." },
      decoys: [
        { text: "Tractors", why: "You'd see some in the rice fields, but not filling up the city streets.", fact: "In Hanoi there's a street where a train passes just a step away from people's front doors." },
        { text: "Trams", why: "Hanoi had trams long ago, but now something else fills the roads.", fact: "The biggest cave in the world is in Vietnam. It has its own jungle inside." },
        { text: "Lorries", why: "There are lorries, but nowhere near as many as the small, zippy vehicles.", fact: "In Vietnam, puppets perform on water. The puppeteers stand in the pool behind a screen." },
      ],
    },
    {
      q: "Which city is so high up in the mountains that visitors can feel out of breath?",
      hint: "It's in Bolivia, in South America.",
      answer: { text: "La Paz", why: "It is about 3,600 metres above the sea. There's less oxygen in each breath, so even walking uphill feels hard.", fact: "Footballs fly faster and further there, because the air is so thin." },
      decoys: [
        { text: "Venice", why: "Venice is as low as can be, right at sea level.", fact: "Venice is slowly sinking, by a millimetre or two each year." },
        { text: "New York", why: "New York has tall buildings, but the ground is close to sea level.", fact: "More than 600 languages are spoken in New York, more than in any other city." },
        { text: "Cairo", why: "Cairo is down by the River Nile, not up in the mountains.", fact: "On the edge of Cairo, you can eat lunch with a view of the pyramids." },
      ],
    },
    {
      q: "Why is New York called the city that never sleeps?",
      hint: "What could you still do there at three o'clock in the morning?",
      answer: { text: "Shops and trains run all night", why: "The subway runs 24 hours a day, and you can find food at any time of night.", fact: "New York's subway has more stations than any other underground railway: over 470." },
      decoys: [
        { text: "People there all work at night", why: "Plenty of people do work at night, but most have day jobs.", fact: "The name 'Manhattan' comes from the language of the Lenape people who lived there first." },
        { text: "The police ring a bell each hour", why: "There's no bell. But with so many cars, it's never quiet.", fact: "In Times Square, buildings must have bright signs. It's the law!" },
        { text: "The streets are too noisy to rest", why: "It is noisy, but the nickname is about all the things that stay open.", fact: "New York's Central Park was all planned and planted by people, even the lakes." },
      ],
    },
    {
      q: "What is special about the buildings in Jaipur, an old city in India?",
      hint: "Think of flamingos or strawberry ice cream.",
      answer: { text: "Many of them are painted pink", why: "The old city was painted pink in 1876 to welcome a prince from Britain. It is still kept pink today.", fact: "One palace in Jaipur has 953 little windows, so that royal ladies could look out without being seen." },
      decoys: [
        { text: "Many of them are made of wood", why: "Jaipur is next to a desert, where there aren't many big trees. It's built of stone.", fact: "Harbin, in China, builds a whole city of ice each winter and lights it up." },
        { text: "Many of them are made of glass", why: "Jaipur's old buildings are made of stone, with fancy carvings.", fact: "In the Blue City of Jodhpur, also in India, lots of houses are painted blue." },
        { text: "Many of them are built on stilts", why: "Jaipur's old city is quite low. Its colour makes it famous.", fact: "The Indian city of Mumbai has a team of lunch carriers who deliver about 200,000 home-cooked lunches a day." },
      ],
    },
    {
      q: "What does a city's rush hour mean?",
      hint: "Think about when people go to work and school.",
      answer: { text: "The busiest time on roads and trains", why: "Most people travel at about the same time in the morning and evening, so everything gets crowded.", fact: "In some cities, traffic lights are run by computers that watch for queues." },
      decoys: [
        { text: "The time when buses go fastest", why: "It's the slowest time, because there are so many cars.", fact: "The world's longest traffic jam, near Beijing, lasted for more than ten days." },
        { text: "The hour when the shops are open", why: "Shops open for most of the day, not just for one hour.", fact: "In Spain, some shops close in the afternoon and open again in the evening." },
        { text: "The hour before the shops shut", why: "Shops can be busy then, but rush hour is about getting to work and home.", fact: "A bus can carry as many people as about 50 cars, but takes up much less road." },
      ],
    },
    {
      q: "What is hidden in the middle of Singapore's giant 'supertrees'?",
      hint: "They look like trees, but builders made them.",
      answer: { text: "Real plants and machines", why: "They're metal towers covered in real plants. Some collect sunshine to power their lights at night.", fact: "The tallest supertree is as high as a 16-storey building." },
      decoys: [
        { text: "Flats for people to live in", why: "People can walk between them on a high bridge, but nobody lives inside.", fact: "Most people in Singapore live in tall blocks of flats, many with gardens on top." },
        { text: "A lift to an underground station", why: "The city has a great underground railway, but it isn't inside these.", fact: "Singapore's airport has an indoor waterfall as tall as a seven-storey building." },
        { text: "Nests made for huge birds", why: "Birds may visit, but the towers were built as a garden.", fact: "Wild otters swim through the middle of Singapore, and cars stop to let them cross." },
      ],
    },
  ],
} satisfies QuizFile
