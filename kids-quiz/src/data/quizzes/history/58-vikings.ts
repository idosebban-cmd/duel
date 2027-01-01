import type { QuizFile } from '../../types'

export default {
  title: "Vikings",
  emoji: "🛶",
  blurb: "Dragon ships, clean beards and a king named after a tooth.",
  questions: [
    {
      q: "Did Vikings really wear helmets with horns?",
      hint: "Think about what would happen in a fight.",
      answer: { text: "No, there's no proof that they did", why: "The one nearly whole Viking helmet that we have is round and plain. The horns came from costumes for an opera about 150 years ago.", fact: "Horns would have been handy for an enemy to grab!" },
      decoys: [
        { text: "Yes, all of them wore them each day", why: "Most Vikings were farmers, and many didn't own a helmet at all.", fact: "There are horned helmets from Denmark, but they're over 1,000 years older than the Vikings." },
        { text: "Yes, but only the chiefs wore them", why: "Chiefs had fancy swords and jewellery, but no horns have been found.", fact: "A good sword was so precious that it had its own name, such as 'Leg-biter'." },
        { text: "No, they had feathers on them", why: "No feathers have been found either. Plain was best.", fact: "Many Viking warriors probably wore just a leather cap, or nothing on their heads." },
      ],
    },
    {
      q: "Why could Viking longships sail up rivers as well as across the sea?",
      hint: "How deep was the water that they needed?",
      answer: { text: "They sat very high in the water", why: "They were light and flat, so they only needed water about as deep as your waist. Crews could even carry them over land.", fact: "Longships were the same at both ends, so they could go backwards without turning round." },
      decoys: [
        { text: "They had wheels under the bottom", why: "They had no wheels, but crews did roll ships over logs between rivers.", fact: "Viking sails were made of wool, and one sail needed wool from hundreds of sheep." },
        { text: "They were pulled along by horses", why: "Horses did sometimes travel on board, but the ships used sails and oars.", fact: "The crew sat on their own wooden chests to row." },
        { text: "They were small, like a rowing boat", why: "The biggest were longer than two buses, with dozens of oars.", fact: "An old Icelandic law said that dragon heads must come off near land, so as not to scare the friendly spirits." },
      ],
    },
    {
      q: "Which modern thing is named after a Viking king with a bad tooth?",
      hint: "It lets headphones play music with no wires.",
      answer: { text: "Bluetooth", why: "King Harald 'Bluetooth' brought people in Denmark together, and Bluetooth joins gadgets together.", fact: "The little symbol is made from two Viking letters, H and B." },
      decoys: [
        { text: "Wi-Fi", why: "That name was made up by a company because it sounded good.", fact: "The word 'Viking' may come from an old word for a bay or inlet." },
        { text: "Toothpaste", why: "He could have used some! But people did clean their teeth with picks.", fact: "Some Vikings cut lines in their front teeth and filled them with colour." },
        { text: "Velcro", why: "Its name comes from the French words for velvet and hook.", fact: "Harald left a giant carved stone that you can still visit in Denmark." },
      ],
    },
    {
      q: "What have diggers found a lot of in Viking graves and homes that shows they liked to look neat?",
      hint: "You might use one before school.",
      answer: { text: "Combs made of bone and antler", why: "Vikings combed their hair and beards, and had tweezers and ear spoons too. They took a bath about once a week.", fact: "The word for Saturday in some Nordic languages comes from 'washing day'." },
      decoys: [
        { text: "Mirrors made of silver and glass", why: "A few rich people may have had small polished ones, but combs are found everywhere.", fact: "Some Vikings used a strong soap that made their hair blonder." },
        { text: "Wooden brushes for cleaning teeth", why: "Toothbrushes came much later.", fact: "Vikings had a sort of make-up for their eyes." },
        { text: "Bottles of perfume from Paris", why: "Vikings traded far and wide, but combs were the everyday thing.", fact: "A Buddha statue from India was found in a Viking place in Sweden." },
      ],
    },
    {
      q: "Which Viking sailed to North America about 500 years before Columbus?",
      hint: "His father was Erik the Red.",
      answer: { text: "Leif Erikson", why: "He landed in a place that he called Vinland. The remains of Viking houses have been found in Newfoundland, in Canada.", fact: "His last name just means 'Erik's son'." },
      decoys: [
        { text: "Ivar the Boneless", why: "He was a fierce leader in England. Nobody knows why he had that name.", fact: "Other Viking nicknames include 'Ketil Flat-nose' and 'Eystein Foul-fart'." },
        { text: "Harald Fairhair", why: "He became a king of Norway.", fact: "The story says that he wouldn't cut or comb his hair until he'd won the whole country." },
        { text: "Erik Bloodaxe", why: "He was a king in York for a short time.", fact: "York was called Jorvik by the Vikings. You can visit a museum there that has the smells too." },
      ],
    },
    {
      q: "What were runes?",
      hint: "Try carving a curvy letter into wood. It's hard!",
      answer: { text: "Letters made of straight lines", why: "They were easy to cut into wood, bone and stone. Vikings used them for names, messages and memories of people.", fact: "A Viking scratched his name, Halfdan, in a big church in Istanbul." },
      decoys: [
        { text: "Small stones used in a board game", why: "Vikings loved a board game called hnefatafl, but runes were writing.", fact: "Viking game pieces were made of glass, bone and amber." },
        { text: "Songs about the sea and the stars", why: "Poets called skalds told long tales by heart.", fact: "The Viking stories called sagas were written down later in Iceland." },
        { text: "Gold coins with a king's head on", why: "Vikings often paid by weighing bits of silver.", fact: "Vikings chopped up silver arm rings when they needed small change." },
      ],
    },
    {
      q: "Why are some days of the week linked to Viking and Anglo-Saxon gods?",
      hint: "Say 'Thor's day' quickly.",
      answer: { text: "Their gods' names became day names", why: "Thursday is Thor's day and Wednesday is Woden's, or Odin's, day. Friday is named after the goddess Frigg.", fact: "Saturday is the odd one out. It's named after the Roman god Saturn." },
      decoys: [
        { text: "They only worked on those days", why: "They were busy every day, as farmers always are.", fact: "Thor was said to ride in a cart pulled by two goats, and that made thunder." },
        { text: "Their calendar had only four days", why: "They had seven-day weeks.", fact: "Vikings counted how old people were in winters, not years." },
        { text: "They chose them from a famous song", why: "The names came from the gods that they believed in.", fact: "Odin was said to have two ravens that flew around the world and told him the news." },
      ],
    },
    {
      q: "What did most Vikings do for most of their lives?",
      hint: "They had animals to feed.",
      answer: { text: "Worked on farms", why: "They grew barley and oats, and kept cows, pigs and sheep. Raiding was something that some people did in summer.", fact: "Viking houses had no windows, and a fire burned in the middle of the floor." },
      decoys: [
        { text: "Lived on ships", why: "They were brilliant sailors, but they had homes and families on land.", fact: "In winter, farm animals often slept at one end of the house to help keep it warm." },
        { text: "Fought in wars", why: "Some did, but most people spent their days farming, fishing and making things.", fact: "Viking women could own land and ask for a divorce." },
        { text: "Hunted whales", why: "Some coast people did hunt whales, but farming was the main work.", fact: "Vikings ate lots of dried fish. It was so hard that it had to be beaten with a hammer." },
      ],
    },
    {
      q: "What did Vikings use to get across snow and frozen lakes?",
      hint: "Some were carved from the leg bones of horses or cows.",
      answer: { text: "Skates and skis", why: "Bone skates were tied to shoes. People pushed along with a stick, as the bones had no sharp edge.", fact: "The Vikings had a god and a goddess linked with skis, called Ullr and Skadi." },
      decoys: [
        { text: "Sledges with sails", why: "Sledges were pulled by people or horses.", fact: "A beautiful carved sledge was found buried in a ship in Norway with two women." },
        { text: "Shoes with springs", why: "Springs like that hadn't been invented.", fact: "A Viking shoe was made of one or two pieces of leather, turned inside out to hide the stitches." },
        { text: "Carts on iron rails", why: "Rails came hundreds of years later.", fact: "Horses wore iron spikes on their hooves so that they didn't slip on the ice." },
      ],
    },
    {
      q: "What happened to some important Vikings when they died?",
      hint: "They were given something for their last journey.",
      answer: { text: "They were buried in a ship", why: "The ship was filled with clothes, food, tools and even animals, for the next life. Then it was covered with earth.", fact: "The Oseberg ship in Norway was buried for over 1,000 years, and it's nearly whole." },
      decoys: [
        { text: "They were turned into mummies", why: "That was in Egypt.", fact: "Other Vikings had stones set round their graves in the shape of a ship." },
        { text: "They were left on mountain tops", why: "Some people in Tibet do leave bodies for the birds, but Vikings used earth or fire.", fact: "Brave fighters hoped to go to Valhalla, a great hall with feasts each night." },
        { text: "They were put in stone pyramids", why: "Vikings made mounds of earth, not pyramids.", fact: "One grave in Sweden, with swords and two horses, turned out to belong to a woman." },
      ],
    },
  ],
} satisfies QuizFile
