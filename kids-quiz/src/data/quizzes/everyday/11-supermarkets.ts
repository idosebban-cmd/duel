import type { QuizFile } from '../../types'

export default {
  title: 'Behind the Scenes at Supermarkets',
  emoji: '🛒',
  blurb: 'Banana bedrooms, busy robots and the secrets of the shelves.',
  questions: [
    {
      q: "Bananas arrive in the country green and hard. What happens to them next?",
      hint: "They stay in a special room for a few days, and come out a different colour.",
      answer: { text: "They rest in a warm ripening room", why: "Workers add a gas called ethylene, which fruit makes naturally. It tells the bananas that it's time to turn yellow and sweet.", fact: "Bananas give off that gas too, so putting one in a bag with a hard avocado helps the avocado go soft." },
      decoys: [
        { text: "They are dipped in yellow dye", why: "Nobody paints them. The green in the skin breaks down, and the yellow underneath shows through.", fact: "Bananas glow bright blue under a special ultraviolet lamp." },
        { text: "They are boiled in huge pots", why: "Boiling would turn them to mush. They ripen by themselves in a warm, damp room.", fact: "In Uganda, people steam and mash green bananas for dinner. The dish is called matoke." },
        { text: "They hang outside in the sunshine", why: "It would be hard to keep them all the same outside. An indoor room can be set just right.", fact: "Banana plants look like trees, but they are really giant herbs with no wood." },
      ],
    },
    {
      q: "Why are milk and eggs often a long walk from the supermarket door?",
      hint: "What might you spot on the way there that wasn't on your list?",
      answer: { text: "So shoppers walk past other things", why: "Lots of people need milk. If they walk through the whole shop to get it, they may buy extra things.", fact: "Supermarkets often put fruit and flowers by the door, because they look fresh and cheerful." },
      decoys: [
        { text: "So they stay away from the sun", why: "Fridges keep the milk cold wherever they are. It does help that the cold store is often behind the back wall, though.", fact: "Milk goes off faster in bright light, so some bottles aren't see-through." },
        { text: "So the eggs don't get broken", why: "Eggs are packed in bumpy boxes that keep them safe anywhere in the shop.", fact: "An egg's shell has thousands of tiny holes that let air in and out." },
        { text: "So babies can't reach them", why: "Shops do think about what children can reach, but usually to tempt them!", fact: "Things made for children are often put on low shelves, right where you can see them." },
      ],
    },
    {
      q: "In some giant online shopping warehouses, who collects the food from the shelves?",
      hint: "They never get tired, and they roll around on a grid like chess pieces.",
      answer: { text: "Robots on wheels", why: "Hundreds of box-shaped robots zip about on top of a huge grid. They reach down and lift out boxes of shopping.", fact: "The robots pass each other with just a tiny gap, and a computer stops them from crashing." },
      decoys: [
        { text: "Air tubes in the ceiling", why: "Some shops have used air tubes to whizz money about, but a big shop's worth of food won't fit.", fact: "New York once sent letters whooshing through air tubes under the streets." },
        { text: "Flying drones", why: "A few warehouses use small drones to count things, but robots on wheels do most of the lifting.", fact: "In parts of Africa, drones drop medicine to hospitals by parachute." },
        { text: "People on roller skates", why: "A few big shops once had workers on skates, but wheeled robots do this job now.", fact: "The man said to have invented roller skates wore them to a party and crashed into a mirror." },
      ],
    },
    {
      q: "Why does a bag of crisps have so much air in it?",
      hint: "Imagine the bag being thrown about in a lorry.",
      answer: { text: "To cushion the crisps", why: "The puffy bag works like a pillow, so the crisps don't get crushed on the journey.", fact: "It isn't ordinary air. It is a gas called nitrogen, which stops the crisps going soft." },
      decoys: [
        { text: "To make the bag lighter", why: "Air doesn't take any weight away. An empty flat bag would weigh the same.", fact: "Crisp bags puff up even more on a plane, and sometimes they burst!" },
        { text: "To make the bag look bigger", why: "It does make the bag look full, and some people grumble about that! But the gas has a real job.", fact: "In 2014 students in South Korea made a raft from crisp bags and paddled it across a river." },
        { text: "To keep the crisps warm", why: "Crisps are meant to be cool and crunchy. The gas protects them.", fact: "One popular story says crisps were invented by a cross chef, but even older recipes have been found." },
      ],
    },
    {
      q: "Why do many supermarket fridges have doors or plastic curtains?",
      hint: "What happens in your kitchen if you leave the fridge open?",
      answer: { text: "To stop the cold air escaping", why: "Cold air spills out of an open fridge and is wasted. A door keeps it in and saves lots of electricity.", fact: "Cold air is heavier than warm air, so it sinks. That's why your toes get chilly by an open fridge." },
      decoys: [
        { text: "To keep out hungry mice", why: "Shops do work hard to keep mice away, but fridge doors are there for the cold.", fact: "Mice don't love cheese as much as cartoons say. They prefer seeds and sweet things." },
        { text: "To make the food look bigger", why: "Flat glass doesn't make things look bigger. You need curved glass for that.", fact: "Shops use special lights to make meat look redder and bread look more golden." },
        { text: "To hide food that is too old", why: "Shops take old food off the shelves. Doors are clear so you can see everything.", fact: "Many supermarkets give food they can't sell to charities, so it doesn't get wasted." },
      ],
    },
    {
      q: "What does a 'use by' date on a packet of chicken tell you?",
      hint: "It's about keeping your tummy safe.",
      answer: { text: "The last day it is safe to eat", why: "After that day, germs might have grown in the food, even if it looks and smells fine.", fact: "'Best before' is different. After that date, food may be a bit stale, but it is usually still safe." },
      decoys: [
        { text: "The day the farmer packed it", why: "It looks forward, not back. It tells you when the food must be eaten or frozen by.", fact: "Freezing food puts germs to sleep, so it keeps for much longer." },
        { text: "The day the price will go up", why: "It's more likely to get cheaper! Shops often cut the price on the last day.", fact: "In many shops, staff put yellow stickers on food that has been made cheaper." },
        { text: "The day it arrived in the shop", why: "Shops keep track of that on their computers. The packet tells you when to stop eating it.", fact: "Honey hardly ever goes off. Pots found in ancient Egyptian tombs were thousands of years old." },
      ],
    },
    {
      q: "How does the self-checkout know if you forgot to put something in the bagging area?",
      hint: "Think of standing on the bathroom scales.",
      answer: { text: "It weighs the shopping", why: "The computer knows how heavy each item should be. If the weight is wrong, it asks for help.", fact: "The scales can feel something as light as a packet of chewing gum." },
      decoys: [
        { text: "It counts the beeps", why: "The beep just tells you that the scanner has read the barcode.", fact: "Some fruit has a label marked on its skin with a laser, instead of a sticker." },
        { text: "It listens to the bag", why: "Bags are rustly, but the machine isn't listening to them.", fact: "People used to push notes and coins into a tube, and air would suck them to the shop's money room." },
        { text: "It takes a photo of your bag", why: "Some new checkouts do have cameras, but most of them notice missing things by weight.", fact: "The first supermarket where you picked things off the shelf yourself was called Piggly Wiggly." },
      ],
    },
    {
      q: "Where do supermarket lorries usually pick up the food for lots of different shops?",
      hint: "It is much bigger than a shop, and it is often close to a motorway.",
      answer: { text: "A giant warehouse", why: "Farms and factories send everything to one huge building. There it is sorted and loaded for each shop.", fact: "One big supermarket warehouse can cover more ground than ten football pitches." },
      decoys: [
        { text: "A farm close to the shops", why: "Farms send in fresh food, but no single farm can grow everything a shop sells.", fact: "Some lorries have three areas inside: one frozen, one chilly and one normal." },
        { text: "The shop next door", why: "Shops don't usually swap food. It all comes from one big place.", fact: "Many shelves are filled at night while you are fast asleep." },
        { text: "The harbour where ships unload", why: "Some food does come in on ships, but then it goes to a big building to be sorted.", fact: "Most things you own have probably spent time in a metal box on a ship." },
      ],
    },
    {
      q: "Why does fruit like strawberries sometimes come from far away in winter?",
      hint: "Think about which places are sunny when it is cold here.",
      answer: { text: "It is warm there when it's cold here", why: "Strawberries need warmth to grow. In winter, they may come from places like Egypt, Spain or Morocco.", fact: "When it's winter in Britain, it's summer in Australia and South Africa." },
      decoys: [
        { text: "Strawberries only grow by the sea", why: "Strawberries grow in lots of places, as long as it's warm enough.", fact: "Those little yellow bits on the outside of a strawberry are actually tiny fruits, each with a seed inside." },
        { text: "The soil there is sweeter", why: "Soil isn't sweet. The sweetness in fruit is made by the plant, using sunshine.", fact: "Some farmers use heated greenhouses and pink lights to grow tomatoes in winter." },
        { text: "Fruit tastes better after a trip", why: "Fresh, local fruit in season usually tastes best.", fact: "Apples can be kept in cold rooms with very little oxygen, and stay crunchy for months." },
      ],
    },
    {
      q: "Why do some supermarkets pump out the smell of fresh bread?",
      hint: "What does your tummy do when you smell something yummy?",
      answer: { text: "It makes shoppers feel hungry", why: "Good smells make us want food, and hungry people buy more. So bakeries are often where you can smell them.", fact: "Slow music can make people walk more slowly round a shop and buy more things." },
      decoys: [
        { text: "It keeps flies away from the food", why: "Flies like the smell of food! Shops use screens and special lights to catch them.", fact: "Flies taste with their feet." },
        { text: "It helps the bread to stay soft", why: "A smell can't keep bread soft. Wrapping it up does that.", fact: "Bread goes stale faster in the fridge than on the kitchen counter." },
        { text: "It covers up the smell of cheese", why: "Cheese has its own counter and wrapping. The bread smell is there to tempt you.", fact: "One of the smelliest cheeses, Époisses, is said to be banned from public transport in France." },
      ],
    },
  ],
} satisfies QuizFile
