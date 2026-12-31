import type { QuizFile } from '../../types'

export default {
  title: 'Mail, Packages & Delivery',
  emoji: '📮',
  blurb: 'How a letter finds your door, and what rides on the biggest ships.',
  questions: [
    {
      q: "What does a postcode do?",
      hint: "It is a short mix of letters and numbers at the end of your address.",
      answer: { text: "It tells machines where to send mail", why: "A postcode stands for a small group of homes. Sorting machines read it and send the letter the right way.", fact: "Father Christmas has a postcode in Canada. It's H0H 0H0!" },
      decoys: [
        { text: "It shows how much the letter weighs", why: "Letters are weighed on scales. The postcode is all about the place.", fact: "The heaviest things sent by post in America once included a whole bank building, brick by brick." },
        { text: "It keeps the letter a secret", why: "The envelope does that. The postcode is written on the outside for all to see.", fact: "In the 1500s, some people folded and locked their letters with a strip of paper, so you couldn't peek without tearing it." },
        { text: "It says who the letter is from", why: "The sender's address may be on the back. The postcode on the front shows where it's going.", fact: "A postcode in Britain covers about 15 homes on average, but some big buildings have their very own." },
      ],
    },
    {
      q: "Which was the first sticky postage stamp in the world?",
      hint: "It was named after its colour and how much it cost.",
      answer: { text: "The Penny Black", why: "It was first used in Britain in 1840. It cost one penny and had a picture of Queen Victoria.", fact: "British stamps are the only ones that don't show the country's name, because Britain had them first." },
      decoys: [
        { text: "The Silver Shilling", why: "A shilling was a coin worth 12 pennies. That would have been a lot for one letter.", fact: "Before stamps, the person who got the letter often had to pay for it." },
        { text: "The Red Rocket", why: "Rockets have been on lots of stamps, but not the first one.", fact: "In the 1930s, people tried sending letters by rocket. Quite a few of them blew up." },
        { text: "The Golden Crown", why: "The first stamp did show a queen, but it was named after a colour and a coin.", fact: "One tiny old stamp from British Guiana was sold for more than nine million dollars." },
      ],
    },
    {
      q: "What do most toys, shoes and TVs travel in when they cross the ocean?",
      hint: "They look like huge metal building bricks, stacked up on a ship.",
      answer: { text: "Shipping containers", why: "These steel boxes are all made to the same sizes. Cranes can move them from ship to train to lorry without unpacking.", fact: "The biggest ships can carry about 24,000 containers. In a line, they would stretch from London nearly to Birmingham." },
      decoys: [
        { text: "Wooden barrels", why: "Barrels were used for hundreds of years, because one person can roll them. Now we have steel boxes.", fact: "It used to take a big team many days to unload a ship by hand." },
        { text: "Giant sacks", why: "Sacks are used for things like grain, but a TV would get squashed.", fact: "In 1992 thousands of bath toys fell off a ship. Rubber ducks washed up around the world for years." },
        { text: "Glass tanks", why: "Tanks are for liquids and fish! Shops need strong, dry boxes.", fact: "Some people turn old shipping containers into houses, cafes and swimming pools." },
      ],
    },
    {
      q: "Which animal could carry an army's message home from hundreds of kilometres away?",
      hint: "You can often see its cousins pecking at crumbs in city squares.",
      answer: { text: "A homing pigeon", why: "Homing pigeons can find their way home from hundreds of kilometres away. Notes were tied to their legs.", fact: "A pigeon called G.I. Joe won a medal for saving more than 100 soldiers in the Second World War." },
      decoys: [
        { text: "A golden eagle", why: "Eagles can be trained to hunt, but they don't race home the way pigeons do.", fact: "Pigeons can sense the Earth's magnetic field, a bit like having a compass inside." },
        { text: "A swallow", why: "Swallows are amazing travellers, but they are tiny and nobody can train them to deliver notes.", fact: "Swallows fly from Britain all the way to South Africa for the winter, then come back in spring." },
        { text: "A barn owl", why: "Owls deliver letters in stories, but real barn owls like to stay close to home.", fact: "A barn owl's soft feathers let it fly almost without a sound." },
      ],
    },
    {
      q: "At a big sorting centre, how do parcels get to the right lorry?",
      hint: "Picture a fast river of boxes with lots of side streams.",
      answer: { text: "Moving belts tip them down chutes", why: "A scanner reads each label. When a parcel reaches the right spot, the belt tips or pushes it off to its lorry.", fact: "Big centres can sort tens of thousands of parcels every hour." },
      decoys: [
        { text: "Workers carry each one by hand", why: "Workers load and check parcels, but carrying each one across the building would take all day.", fact: "Parcel companies test boxes by dropping them again and again to see if they survive." },
        { text: "Forklifts move them one by one", why: "Forklifts carry big stacks. Moving parcels one at a time would be much too slow.", fact: "In some English towns, small robots with six wheels bring shopping to people's doors." },
        { text: "They float along in a stream of water", why: "Soggy parcels are no good! Apples do float along water channels in packing houses, though.", fact: "Apples float because about a quarter of an apple is air." },
      ],
    },
    {
      q: "What was the Pony Express in America, more than 160 years ago?",
      hint: "The riders kept swapping to fresh animals.",
      answer: { text: "A fast mail service on horseback", why: "Riders galloped across America with letters. They changed horses every few miles, so the mail never slowed down.", fact: "It only lasted about 18 months, because the telegraph could send messages in minutes." },
      decoys: [
        { text: "A train that carried ponies", why: "There was no train line right across America then. That's why riders were needed.", fact: "A letter took about 10 days to cross the country with the Pony Express." },
        { text: "A circus that toured the towns", why: "Wild West shows did tour later on, but the Pony Express delivered letters.", fact: "One rider, Buffalo Bill, went on to run a famous Wild West show. Some people think he made up his Pony Express stories." },
        { text: "A race for the quickest pony", why: "It was a race against time, but a real job, not a sport.", fact: "In Mongolia, about 800 years ago, Genghis Khan's messengers also swapped horses to carry news quickly." },
      ],
    },
    {
      q: "How do sorting machines read the address on your letter?",
      hint: "They use something a bit like an eye.",
      answer: { text: "A camera and a clever computer", why: "The camera takes a picture and the computer works out the writing. Then the machine prints a code that is easy to read.", fact: "If the writing is too messy, a picture of it is sent to a person who types it in." },
      decoys: [
        { text: "A magnet that feels the ink", why: "Ordinary pen ink isn't magnetic, so a magnet wouldn't notice it.", fact: "A fast sorting machine can read about ten letters every second." },
        { text: "A finger that feels the bumps", why: "Fingers are used to read Braille, but the machines use cameras.", fact: "Braille is writing made of raised dots. Louis Braille invented it when he was just 15." },
        { text: "A ruler that measures the envelope", why: "Machines do check that letters are the right size, but that doesn't tell them the address.", fact: "Some stamps have been made with smells, including chocolate and coffee." },
      ],
    },
    {
      q: "In the city of Venice, how do parcels get to people's homes?",
      hint: "Many of the streets there are full of water.",
      answer: { text: "By boat, then by hand cart", why: "There are no cars or vans in the middle of Venice. Boats use the canals, and workers push carts over the bridges.", fact: "Ambulances, fire engines and bin lorries in Venice are boats too." },
      decoys: [
        { text: "By cable car over the roofs", why: "Cable cars are handy in mountains. In Venice, boats do the job.", fact: "The city of La Paz in Bolivia uses cable cars the way other cities use buses." },
        { text: "By horse, through the squares", why: "Horses can't easily climb all those stepped bridges.", fact: "Venice has more than 400 bridges." },
        { text: "By tunnel, under the canals", why: "The city stands on wooden posts in mud, so tunnels would be very tricky.", fact: "The posts under Venice are hundreds of years old. They don't rot, because there's no air in the mud." },
      ],
    },
    {
      q: "Why does cardboard for parcels have a wavy layer inside?",
      hint: "Remember what makes an arch so strong.",
      answer: { text: "The waves make it strong and springy", why: "The wavy paper is like a row of tiny arches. It holds weight and squashes a little when it's bumped.", fact: "Wavy cardboard was first used to line tall hats." },
      decoys: [
        { text: "The waves let the parcel breathe", why: "Most parcels don't need air. The waves are for strength.", fact: "Boxes of live baby chicks do have air holes. In some countries, chicks can go by post." },
        { text: "The waves hold all of the glue", why: "A little glue sticks the layers together, but that isn't the point of the waves.", fact: "An architect called Shigeru Ban has built a whole cathedral using giant cardboard tubes." },
        { text: "The waves make it easy to recycle", why: "Cardboard is easy to recycle, but that's because it is made of paper.", fact: "Paper can be recycled about five to seven times before its fibres get too short." },
      ],
    },
    {
      q: "At the bottom of the Grand Canyon is a village called Supai. How does its mail arrive?",
      hint: "These animals are half horse, half donkey, and they are good at steep paths.",
      answer: { text: "On the backs of mules", why: "There's no road to Supai. Mules carry letters, food and parcels down a long, dusty trail.", fact: "A mule's mum is a horse and its dad is a donkey." },
      decoys: [
        { text: "On a zip wire", why: "A zip wire that long would be very scary! A trail with sure-footed animals works well.", fact: "In parts of Nepal and Colombia, some children have crossed deep valleys by wire to reach school." },
        { text: "In a hot air balloon", why: "Balloons can't steer, so they'd be a bad choice in a canyon.", fact: "In 1870 people in Paris sent letters out of the city by balloon while enemies surrounded it." },
        { text: "In a big helicopter", why: "Helicopters do fly to Supai with visitors and supplies, but the mail goes by trail.", fact: "There's a post box under the sea in Vanuatu. Divers post waterproof cards in it." },
      ],
    },
  ],
} satisfies QuizFile
