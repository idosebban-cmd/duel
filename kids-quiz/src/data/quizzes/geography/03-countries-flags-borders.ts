import type { QuizFile } from '../../types'

export default {
  title: 'Countries, Flags & Borders',
  emoji: '🚩',
  blurb: 'Odd-shaped flags, tiny countries and borders that run through houses.',
  questions: [
    {
      q: "What is unusual about the flag of Nepal?",
      hint: "Think about the outline of the flag, not the colours.",
      answer: { text: "It isn't a rectangle", why: "Nepal's flag is made of two triangles, one above the other. Every other country has a flag with four sides.", fact: "The rules for drawing Nepal's flag have more than 20 steps, like a tricky maths puzzle." },
      decoys: [
        { text: "It is see-through", why: "It's an ordinary cloth flag that you can't see through. Its outline is the odd part.", fact: "The two points on the flag remind people of the Himalayan mountains." },
        { text: "It has no colours", why: "It is a bright red flag with a blue edge. Red is a special colour in Nepal.", fact: "Red is also the colour of the rhododendron, Nepal's national flower, which grows on trees there." },
        { text: "It changes every year", why: "Countries like to keep the same flag. Nepal's has looked like this since 1962, and its shape is far older.", fact: "The Sun and Moon on the flag used to have little faces." },
      ],
    },
    {
      q: "What picture is in the middle of Canada's flag?",
      hint: "It comes from a tree that also gives us something sweet for pancakes.",
      answer: { text: "A maple leaf", why: "Canada has lots of maple trees, and their leaves turn bright red in autumn.", fact: "It takes about 40 litres of maple tree sap to make just one litre of maple syrup." },
      decoys: [
        { text: "A pine cone", why: "Canada has huge pine forests, but the leaf on its flag comes from a different tree.", fact: "Pine cones close up in wet weather and open when it's dry, so you can use one to guess the weather." },
        { text: "A beaver", why: "The beaver is Canada's national animal, but it isn't on the flag. You can find it on a Canadian coin.", fact: "The world's longest beaver dam is in Canada. It is so big that it was spotted in satellite pictures." },
        { text: "A snowflake", why: "Canada gets plenty of snow, but the flag shows something that grows on a tree.", fact: "Canada has more lakes than any other country in the world." },
      ],
    },
    {
      q: "Which is the smallest country in the whole world?",
      hint: "It is inside the city of Rome, and the Pope lives there.",
      answer: { text: "Vatican City", why: "You could walk all the way round it in about an hour. It has its own flag, stamps and guards.", fact: "The guards wear stripy blue, red and yellow uniforms that look like something from hundreds of years ago." },
      decoys: [
        { text: "Monaco", why: "Good guess! Monaco is the second smallest. You could fit about four Vatican Cities inside it.", fact: "Once a year, racing cars zoom round the ordinary streets of Monaco." },
        { text: "Iceland", why: "Iceland doesn't have many people, but it has lots of land, volcanoes and glaciers.", fact: "In Iceland, most people's last names tell you the first name of their mum or dad." },
        { text: "Singapore", why: "Singapore is a tiny country, but it is still hundreds of times bigger than the smallest one.", fact: "Singapore has made itself bigger by adding sand and soil to the edge of the sea." },
      ],
    },
    {
      q: "In the town of Baarle, the border between two countries runs through shops and houses. How can you see it?",
      hint: "Look down at the pavement.",
      answer: { text: "White crosses on the ground", why: "Rows of white crosses mark where Belgium stops and the Netherlands starts. You can stand with one foot in each!", fact: "A house in Baarle belongs to whichever country its front door is in." },
      decoys: [
        { text: "A tall wire fence", why: "A fence would have to go through people's kitchens! The town uses painted marks instead.", fact: "The border between the United States and Canada is the longest between two countries, and much of it has no fence." },
        { text: "A line of red flags", why: "Flags would get in the way of shoppers. The border is marked on the pavement.", fact: "Some houses in Baarle have two house numbers, one for each country." },
        { text: "A deep, narrow ditch", why: "You would trip over that on the way to the shops! The border is just marked on the ground.", fact: "Baarle has little bits of Belgium inside the Netherlands, and even littler bits of the Netherlands inside those." },
      ],
    },
    {
      q: "Which country has the most people living in it?",
      hint: "It is in Asia, and tigers, tea and cricket are all famous there.",
      answer: { text: "India", why: "More than 1.4 billion people live in India. It passed China to become number one in about 2023.", fact: "If everyone in India held hands in a line, it would stretch around the Earth many, many times." },
      decoys: [
        { text: "Russia", why: "Russia has the most land, but much of it is cold and empty, so it has far fewer people.", fact: "Russia is so wide that it has 11 different time zones." },
        { text: "Brazil", why: "Brazil is the biggest country in South America, but India has about seven times as many people.", fact: "Brazil touches almost every other country in South America, all except two." },
        { text: "Australia", why: "Australia is huge, but most of it is dry desert. It has more kangaroos than people!", fact: "Australia is the only country that covers a whole continent by itself." },
      ],
    },
    {
      q: "What does the red circle on Japan's flag stand for?",
      hint: "Japan is far to the east, where each new day begins early.",
      answer: { text: "The Sun", why: "Japan's own name for itself, Nippon, means something like 'where the Sun comes from'.", fact: "Japan is made up of thousands of islands, but most people live on just four big ones." },
      decoys: [
        { text: "A volcano", why: "Japan has more than 100 active volcanoes, but the circle on the flag is something in the sky.", fact: "Mount Fuji, Japan's tallest mountain, is a volcano that last erupted more than 300 years ago." },
        { text: "A cherry", why: "Japan loves its cherry trees, but mostly for their pink blossom. The circle stands for something far bigger.", fact: "When cherry trees bloom in Japan, the TV news shows a map of where the blossom has opened." },
        { text: "The planet Mars", why: "Mars does look red, but the flag shows something you see every day.", fact: "Japan sent a spacecraft to an asteroid and brought a tiny pinch of it back to Earth." },
      ],
    },
    {
      q: "Which of these countries is completely surrounded by just one other country?",
      hint: "It is a mountain kingdom in southern Africa where people wear cosy blankets.",
      answer: { text: "Lesotho", why: "Lesotho is like an island made of land. South Africa goes all the way around it.", fact: "Every bit of Lesotho is higher than 1,000 metres, so it even has snow and a place to ski." },
      decoys: [
        { text: "Portugal", why: "Portugal only touches one country, Spain, but it has the sea on its other sides.", fact: "About half of the world's cork comes from trees in Portugal. The bark is peeled off and grows back." },
        { text: "Switzerland", why: "Switzerland has no seaside, but it has five neighbours, not one.", fact: "Switzerland's flag is one of only two square country flags. The other is Vatican City's." },
        { text: "Madagascar", why: "Madagascar is surrounded by sea. It is a giant island near Africa.", fact: "Wild lemurs live only in Madagascar and on a few tiny islands close by." },
      ],
    },
    {
      q: "Turkey is one country, but it sits on two of something. What are they?",
      hint: "In the city of Istanbul, you can cross a bridge from one to the other.",
      answer: { text: "Continents", why: "A small part of Turkey is in Europe and the rest is in Asia. A strip of water runs between them.", fact: "Istanbul has an underwater train tunnel, so you can ride from Europe to Asia beneath the sea." },
      decoys: [
        { text: "Poles", why: "Earth's poles are the freezing North Pole and South Pole, both far away from Turkey.", fact: "No country owns Antarctica. Many countries have promised to share it for science." },
        { text: "Oceans", why: "Turkey touches several seas, but it isn't next to two oceans.", fact: "Turkey's Black Sea has hardly any oxygen deep down, so very old wooden shipwrecks stay almost perfect there." },
        { text: "Islands", why: "Turkey does have some islands, but nearly all of the country is on the mainland.", fact: "Saint Nicholas, the real bishop behind the Father Christmas stories, lived in what is now Turkey." },
      ],
    },
    {
      q: "The flags of Norway, Sweden, Denmark, Finland and Iceland all have the same shape on them. What is it?",
      hint: "It looks like a plus sign that has slid over to one side.",
      answer: { text: "A sideways cross", why: "It is called the Nordic cross. Each country uses the same shape but picks its own colours.", fact: "Denmark's flag is one of the oldest country flags still used. It is at least 400 years old, and maybe much older." },
      decoys: [
        { text: "A five-pointed star", why: "Lots of flags have stars, but these five chilly northern countries chose a cross.", fact: "The flag of the United States has 50 stars, one for each state." },
        { text: "Three stripes", why: "Many European flags have three stripes, like France and Italy, but these ones don't.", fact: "The flags of Chad and Romania are both blue, yellow and red stripes, and they look almost the same." },
        { text: "A lion's head", why: "Lions are on old royal badges in some of these countries, but not on the main flags.", fact: "Sri Lanka's flag has a golden lion holding a sword." },
      ],
    },
    {
      q: "Why are so many country borders wiggly instead of straight?",
      hint: "Look at a map and spot the blue lines and the pointy mountains.",
      answer: { text: "They follow rivers and mountains", why: "Rivers and mountain tops are easy places to agree on, because everyone can see them and they are hard to cross.", fact: "When a border river moves, countries sometimes have to swap bits of land." },
      decoys: [
        { text: "Old maps were drawn badly", why: "Map makers are very careful! The wiggles are real shapes on the land.", fact: "Some borders are dead straight because people far away drew them on a map with a ruler." },
        { text: "They follow the paths of animals", why: "Animals wander wherever they like, so their paths would make a very confusing border.", fact: "Wild elephants walk across borders between African countries without needing a passport." },
        { text: "They bend with the round Earth", why: "The Earth is round, but it is so big that its curve doesn't make borders wiggle.", fact: "Countries do own the sky above their land, so planes need permission to fly through it." },
      ],
    },
  ],
} satisfies QuizFile
