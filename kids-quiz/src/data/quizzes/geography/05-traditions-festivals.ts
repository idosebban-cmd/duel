import type { QuizFile } from '../../types'

export default {
  title: 'World Traditions & Festivals',
  emoji: '🪅',
  blurb: 'How people around the globe celebrate, eat and say hello.',
  questions: [
    {
      q: "At the Hindu festival of Holi, what do people throw at each other?",
      hint: "By the end of the day, everybody looks like a rainbow.",
      answer: { text: "Coloured powder", why: "Holi welcomes spring. Friends, families and even strangers cover each other in bright powder and water.", fact: "On the night before Holi, people often light big bonfires together." },
      decoys: [
        { text: "Ripe tomatoes", why: "That's a different festival! La Tomatina is a giant tomato fight in a Spanish town called Buñol.", fact: "At La Tomatina, people must squash each tomato before throwing it, so that it doesn't hurt." },
        { text: "Rose petals", why: "Petals are used at many weddings and ceremonies in India, but Holi is famous for something messier.", fact: "Bulgaria has a rose festival, because it grows millions of roses to make perfume." },
        { text: "Oranges", why: "People throw oranges at a carnival in Ivrea, in Italy, not at Holi.", fact: "The Italian orange battle has teams on foot fighting teams in horse-drawn carts." },
      ],
    },
    {
      q: "What do many children get in little red envelopes at Lunar New Year?",
      hint: "You could save it up or spend it.",
      answer: { text: "Money", why: "Red is a lucky colour in China and nearby countries. The envelopes are a way of wishing children a lucky year.", fact: "Each year is linked with one of 12 animals, such as the tiger, the rabbit or the dragon." },
      decoys: [
        { text: "Seeds", why: "Seeds are tasty New Year snacks, but the red envelopes hold something else.", fact: "People eat long noodles at New Year for a long life, so you mustn't snap them." },
        { text: "Stickers", why: "Stickers are fun, but the tradition is hundreds of years older than stickers.", fact: "Families sweep the house before New Year, but not on the day itself, in case they sweep away good luck." },
        { text: "Tea", why: "Tea is often shared with older relatives, but it's served in a cup, not put in the envelope.", fact: "The dragon in a New Year dragon dance can need more than 50 people to carry it." },
      ],
    },
    {
      q: "How do many Māori people in New Zealand greet each other in a traditional way?",
      hint: "You need to stand very close and use the front of your face.",
      answer: { text: "Pressing noses together", why: "It is called a hongi. The two people press noses, and often foreheads, to share the breath of life.", fact: "The haka is another Māori tradition. New Zealand's rugby team performs one before matches." },
      decoys: [
        { text: "Rubbing their elbows", why: "People bumped elbows to stay healthy during the Covid pandemic, but it isn't the Māori greeting.", fact: "The word 'elbow' comes from old words for 'arm' and 'bend'." },
        { text: "Sticking out their tongues", why: "That is an old greeting in Tibet! In a Māori haka, sticking out the tongue is a fierce challenge.", fact: "In Tibet, people showed their tongues to prove that they were not a wicked king with a black tongue." },
        { text: "Tapping their feet", why: "Feet are for stamping in a haka. The greeting uses something on your face.", fact: "Some Māori people wear a face tattoo called tā moko that tells the story of their family." },
      ],
    },
    {
      q: "In Mexico, why do families put out food, candles and photos on the Day of the Dead?",
      hint: "It is a happy day about people who are loved and missed.",
      answer: { text: "To welcome back people who have died", why: "Families remember relatives who have died and imagine their spirits coming to visit. There's music, food and lots of stories.", fact: "Bright orange marigold flowers are laid in paths, so the spirits can follow the colour and smell home." },
      decoys: [
        { text: "To frighten away thieves at night", why: "Nobody is being scared off. The day is warm, colourful and full of love.", fact: "Children enjoy skulls made of sugar, often with a name written on the forehead." },
        { text: "To celebrate everyone's birthday", why: "It isn't a birthday party, though there is plenty of food and music.", fact: "At birthday parties in Mexico, children often hit a piñata until sweets pour out." },
        { text: "To thank farmers for the harvest", why: "Lots of countries have harvest festivals, but this one is about remembering people.", fact: "Monarch butterflies arrive in Mexico around the same days, and some people think of them as visiting souls." },
      ],
    },
    {
      q: "During the month of Ramadan, when do many Muslims stop eating and drinking?",
      hint: "They share a big meal when it starts to get dark.",
      answer: { text: "From dawn until sunset", why: "Fasting helps people think about others and feel thankful. Young children don't have to do it.", fact: "Many people break their fast with a sweet, sticky date, just as the Prophet Muhammad did." },
      decoys: [
        { text: "From sunset until dawn", why: "It's the other way round! After sunset, families and friends enjoy meals together.", fact: "In some towns, drummers walk the streets before dawn to wake people for breakfast." },
        { text: "Only on Fridays", why: "Friday is a special day for prayers, but people fast every day in Ramadan if they are able to.", fact: "Ramadan moves about 11 days earlier each year, because it follows the Moon." },
        { text: "For one hour at lunchtime", why: "The fast lasts much longer than that, for all of the daylight hours.", fact: "Ramadan ends with a festival called Eid al-Fitr, when children often get new clothes and treats." },
      ],
    },
    {
      q: "What do children in Spain eat, one by one, as the clock strikes midnight on New Year's Eve?",
      hint: "They are small, round and grow in bunches.",
      answer: { text: "Twelve grapes", why: "People try to eat one grape for each chime of the clock. Each one brings luck for a month of the new year.", fact: "You have to be quick! There are only about three seconds between chimes." },
      decoys: [
        { text: "Twelve olives", why: "Spain grows more olives than any other country, but the lucky snack is a sweeter one.", fact: "Some olive trees in Spain are more than 1,000 years old and still grow olives." },
        { text: "Twelve chocolates", why: "That sounds delicious, but the tradition is a healthy fruit.", fact: "On New Year's Day, lots of Spanish people have hot chocolate so thick that you can dip churros in it." },
        { text: "Twelve almonds", why: "Almonds go into Spanish Christmas sweets called turrón, but they aren't the midnight snack.", fact: "In Denmark, people smash old plates on their friends' doorsteps at New Year to wish them luck." },
      ],
    },
    {
      q: "What do people light in rows to celebrate Diwali?",
      hint: "They are small, made of clay and filled with oil.",
      answer: { text: "Little lamps called diyas", why: "Diwali is the festival of lights. The glowing lamps show light winning over darkness.", fact: "People also make rangoli, which are bright patterns on the ground made with powder, rice or petals." },
      decoys: [
        { text: "Hollow pumpkins with faces", why: "Those are for Halloween. Diwali lamps are small clay bowls.", fact: "The first Halloween lanterns were carved from turnips, and they looked really spooky." },
        { text: "Paper lanterns shaped like fish", why: "Fish lanterns shine at the Mid-Autumn Festival in China and Vietnam. Diwali is known for clay lamps.", fact: "At the Mid-Autumn Festival, people eat round mooncakes and look at the full Moon." },
        { text: "Candles on a pine tree", why: "People once put real candles on Christmas trees, which wasn't very safe!", fact: "Every year Norway sends London a giant Christmas tree to say thank you for help in the war." },
      ],
    },
    {
      q: "In Sweden on 13 December, what might a girl playing St Lucia wear on her head?",
      hint: "The day falls in the darkest part of winter, so everyone wants something bright.",
      answer: { text: "A crown of candles", why: "St Lucia brings light in the dark winter. Children walk behind her, singing, in long white clothes.", fact: "Many children wear crowns with battery candles now, so nobody's hair gets singed." },
      decoys: [
        { text: "A hat with reindeer horns", why: "Reindeer live in northern Sweden, but Lucia's headdress is about light.", fact: "Reindeer eyes change from gold in summer to blue in winter, to help them see in the dark." },
        { text: "A wreath of red roses", why: "Roses don't bloom in a Swedish December! At midsummer, though, people do wear flower crowns.", fact: "In summer, the Sun hardly sets in northern Sweden, so you can play outside at midnight." },
        { text: "A tall white fur hat", why: "That would be warm, but Lucia wears something that glows.", fact: "On Lucia day, people eat curly yellow saffron buns with raisins in them." },
      ],
    },
    {
      q: "In Japan, what do people usually do before they step inside a home?",
      hint: "It keeps the floors lovely and clean.",
      answer: { text: "Take off their shoes", why: "Homes have a little entrance area where you leave your shoes. Then you put on slippers or walk in socks.", fact: "Many Japanese homes have a separate pair of slippers just for the toilet!" },
      decoys: [
        { text: "Ring a small brass bell", why: "People ring bells at Japanese shrines, but not to go into a house.", fact: "At New Year, big temple bells in Japan are rung 108 times." },
        { text: "Wash their hair", why: "Washing before getting in a shared bath is important in Japan, but you don't wash your hair at the front door.", fact: "In snowy parts of Japan, wild monkeys sit in hot springs to warm up." },
        { text: "Clap three times", why: "People clap at Shinto shrines when they pray. At home, they simply say hello.", fact: "When people in Japan come home, they call out 'tadaima', which means 'I'm back!'" },
      ],
    },
    {
      q: "At the Jewish festival of Hanukkah, children play a game with a dreidel. What is a dreidel?",
      hint: "Twist it with your fingers and see which side it lands on.",
      answer: { text: "A spinning top", why: "It has four sides with a Hebrew letter on each. The letter it lands on tells you how many treats you win.", fact: "People often play for chocolate coins wrapped in gold foil." },
      decoys: [
        { text: "A wooden drum", why: "There's plenty of singing at Hanukkah, but a dreidel isn't an instrument.", fact: "Hanukkah lasts for eight nights, and one more candle is lit each night." },
        { text: "A painted kite", why: "Kites are for windy days outside. A dreidel is a game for the table.", fact: "In Afghanistan and India, kite fighters try to cut each other's strings in the sky." },
        { text: "A cloth puppet", why: "A dreidel does move and dance about, but only because you spin it.", fact: "Potato pancakes called latkes and jam doughnuts are Hanukkah treats, because both are cooked in oil." },
      ],
    },
  ],
} satisfies QuizFile
