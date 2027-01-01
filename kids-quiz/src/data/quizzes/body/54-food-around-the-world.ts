import type { QuizFile } from '../../types'

export default {
  title: "Food Around the World",
  emoji: "🍜",
  blurb: "Noodles, chopsticks, stinky fruit and where pizza got its name.",
  questions: [
    {
      q: "Which food is called the 'king of fruits' in South-East Asia but is banned from some trains?",
      hint: "Hold your nose!",
      answer: { text: "Durian", why: "It tastes creamy and sweet, but it smells so strong that hotels and trains in Singapore have signs to keep it out.", fact: "Some people say that it smells like old socks and onions." },
      decoys: [
        { text: "Mango", why: "Mangoes smell lovely, and India grows more of them than any other country.", fact: "Mangoes are related to cashew nuts." },
        { text: "Pineapple", why: "Pineapples are sweet and not at all stinky.", fact: "In Britain 250 years ago, a pineapple cost so much that people rented one to show off at parties." },
        { text: "Coconut", why: "Coconuts hardly smell, and their water is a popular drink.", fact: "Coconut water is clear, but coconut milk is made by squeezing the white part." },
      ],
    },
    {
      q: "What did people use tomatoes for when they first came to Europe?",
      hint: "They thought that they might be dangerous.",
      answer: { text: "Mostly to look pretty in gardens", why: "Tomatoes came from the Americas about 500 years ago. Lots of people thought they were poisonous, because they're related to deadly nightshade.", fact: "Italian food had no tomato sauce until a few hundred years ago." },
      decoys: [
        { text: "Mostly to make red paint for walls", why: "The colour would have faded fast. People used minerals and roots for red.", fact: "Tomatoes can be yellow, green, purple or stripy, as well as red." },
        { text: "Mostly to feed the pigs and hens", why: "They were too rare and strange to give to animals at first.", fact: "In a Spanish town called Buñol, people throw tomatoes at each other for an hour each August." },
        { text: "Mostly to make medicine for coughs", why: "Doctors used lots of plants, but many people were scared to swallow this one.", fact: "A tomato is really a fruit, because it has seeds inside." },
      ],
    },
    {
      q: "Why do many people in China and Japan eat with chopsticks?",
      hint: "How was the food cut before it was cooked?",
      answer: { text: "Food came ready cut in small pieces", why: "Small bits cook quickly and save fuel. So nobody needed a knife at the table, and two sticks worked well.", fact: "Japanese chopsticks usually have pointier ends than Chinese ones, which helps with picking out fish bones." },
      decoys: [
        { text: "Metal was never found in those lands", why: "People in China were experts at making metal things thousands of years ago.", fact: "The first chopsticks were probably used for cooking and reaching into hot pots." },
        { text: "Forks were kept only for the emperor", why: "Everyone could use chopsticks, rich or poor. The emperors had silver ones.", fact: "It's bad manners to stand your chopsticks up in a bowl of rice in Japan." },
        { text: "Spoons didn't work with hot, wet soup", why: "People use spoons for soup too. In Japan they often drink it from the bowl.", fact: "In Japan, slurping your noodles is polite." },
      ],
    },
    {
      q: "How do people in Ethiopia often eat their stew?",
      hint: "The plate is part of the meal.",
      answer: { text: "With pieces of soft, spongy flatbread", why: "The bread is called injera. Stews are served on top of it, and you tear off a piece to scoop up the food.", fact: "It's friendly to put a bite into somebody else's mouth. It's called gursha." },
      decoys: [
        { text: "With a long wooden spoon for sharing", why: "People share one big plate, but they use their hands.", fact: "Ethiopia is where coffee first came from." },
        { text: "With thin sticks made out of bamboo", why: "Chopsticks are used in Asia. Here it's hands and bread.", fact: "In one story, a goat herder found coffee when his goats ate the berries and began to dance." },
        { text: "With a curved shell tied to a handle", why: "Shell spoons were used in some places long ago, but not for this.", fact: "Injera is made from teff, one of the smallest grains in the world." },
      ],
    },
    {
      q: "What makes chilli peppers feel hot in your mouth?",
      hint: "Your mouth isn't really getting warmer.",
      answer: { text: "A chemical that tricks your nerves", why: "It's called capsaicin. It sets off the same sensors that notice heat, so your brain thinks that your mouth is burning.", fact: "Birds can't feel it, so they eat chillies happily and spread the seeds." },
      decoys: [
        { text: "Sunshine stored up inside the skin", why: "Chillies like sunny weather, but they don't store up heat.", fact: "Milk cools the burn better than water does." },
        { text: "Tiny sharp hairs that scratch you", why: "Nettles sting with tiny hairs. Chillies use a chemical.", fact: "The hottest part of a chilli is the pale bit that holds the seeds." },
        { text: "Pepper powder that grows inside it", why: "Black pepper comes from a different plant, a climbing vine.", fact: "Peppercorns were once so precious that people paid their rent with them." },
      ],
    },
    {
      q: "Where did the first ice lollies come from, if you believe the famous story?",
      hint: "It was a very cold night in America, in 1905.",
      answer: { text: "A boy left his drink outside", why: "Frank Epperson was 11. He left a drink with a stirring stick in it on the porch. By morning it was frozen solid.", fact: "He named it after himself at first: the 'Epsicle'." },
      decoys: [
        { text: "A king's cook dropped juice in snow", why: "Kings did like icy treats, but this story is about a boy.", fact: "Roman emperors had snow carried down from the mountains for cold drinks." },
        { text: "A sailor licked a frozen ship's mast", why: "That would be painful! His tongue would stick.", fact: "Wet tongues freeze to cold metal, because metal takes heat away so quickly." },
        { text: "A baker put a cake in the wrong oven", why: "An oven would be too hot. Something had to freeze.", fact: "You can bake ice cream in an oven if you cover it in whisked egg white. It's called baked Alaska." },
      ],
    },
    {
      q: "Which country eats the most chocolate per person?",
      hint: "It's famous for mountains, watches and cheese.",
      answer: { text: "Switzerland", why: "People there eat about ten kilos each in a year. That's a big bar every three or four days!", fact: "Milk chocolate was first made there, by Daniel Peter in 1875." },
      decoys: [
        { text: "Brazil", why: "Brazil grows lots of cacao, but doesn't eat the most.", fact: "In Brazil, people celebrate birthdays with little chocolate balls called brigadeiros." },
        { text: "India", why: "Indian sweets are often made with milk, nuts and spices.", fact: "Some Indian sweets are covered in very thin real silver that you can eat." },
        { text: "Ghana", why: "Ghana is one of the biggest growers of cacao, but sells most of it.", fact: "It takes a whole year's pods from one cacao tree to make just a few big bars." },
      ],
    },
    {
      q: "What is tofu made from?",
      hint: "It starts off as a little round bean.",
      answer: { text: "Soya beans", why: "The beans are soaked, mashed and boiled to make a milk. Then it's set into soft white blocks, a bit like making cheese.", fact: "People in China have made tofu for about 2,000 years." },
      decoys: [
        { text: "Goat's milk", why: "That makes goat's cheese. Tofu has no animal milk in it.", fact: "Some cheeses in Switzerland and Italy are aged for years before they're eaten." },
        { text: "White rice", why: "Rice can be made into noodles, paper and cakes, but not tofu.", fact: "In Japan, mochi is made by pounding rice with big wooden hammers." },
        { text: "Fish paste", why: "Fish cakes can look a bit like it, but tofu comes from a plant.", fact: "Crab sticks usually have no crab in them. They're made from white fish." },
      ],
    },
    {
      q: "Why do the French say that baguettes must be made only with flour, water, salt and yeast?",
      hint: "The bakers there take bread very seriously.",
      answer: { text: "There's a law about it", why: "In 1993, France made a rule for traditional baguettes. They can't have anything else added, and must be made where they're sold.", fact: "France bakes billions of baguettes every year." },
      decoys: [
        { text: "Other things were too dear to buy", why: "Butter and eggs cost more, but France uses plenty of them in cakes.", fact: "A croissant has dozens of thin layers of butter and dough." },
        { text: "It makes them last for a month", why: "It's just the opposite. They go hard in a day, so people buy them fresh.", fact: "Stale bread makes 'pain perdu', which means 'lost bread'. We call it French toast." },
        { text: "The bread comes out softer that way", why: "Baguettes are loved for their hard, crackly crust.", fact: "Bakers cut slashes in the top so that the bread can puff up without bursting." },
      ],
    },
    {
      q: "What did Inca people in the Andes do to keep potatoes for years?",
      hint: "They used the cold nights and the sunny days.",
      answer: { text: "They froze and dried them", why: "They left potatoes out to freeze, squashed out the water with their feet and dried them in the sun. It's called chuño.", fact: "There are thousands of kinds of potato in the Andes, in purple, pink, yellow and blue." },
      decoys: [
        { text: "They buried them in honey", why: "Honey does keep food well, but they had a simpler way.", fact: "Potatoes were the first vegetable grown in space." },
        { text: "They sealed them in cans", why: "Tin cans were invented about 300 years after the Inca empire ended.", fact: "The Incas kept food in thousands of stone storehouses on windy hills." },
        { text: "They smoked them over fires", why: "Smoking is used for fish and meat. These potatoes were frozen.", fact: "French people once refused to eat potatoes, until guards were put round a field to make them look precious." },
      ],
    },
  ],
} satisfies QuizFile
