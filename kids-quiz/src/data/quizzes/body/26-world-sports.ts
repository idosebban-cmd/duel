import type { QuizFile } from '../../types'

export default {
  title: 'World Sports & Unusual Games',
  emoji: '🏅',
  blurb: 'Cheese chases, mighty sumo wrestlers and dimpled golf balls.',
  questions: [
    {
      q: "Why are golf balls covered in little dents?",
      hint: "A smooth ball would only go about half as far.",
      answer: { text: "To make them fly further", why: "The dents help air to flow closely around the ball, so there's less drag pulling it back.", fact: "Players noticed that their old, bashed-up balls flew better than new ones. That's how dents were discovered." },
      decoys: [
        { text: "To stop them rolling too far", why: "The dents are tiny, so the ball still rolls very well. They matter most in the air.", fact: "Two golf balls hit on the Moon in 1971 are still up there." },
        { text: "To help players find lost balls", why: "Lost balls are hard to find, dents or not! That's why some are bright yellow.", fact: "Some people have a job diving into golf course ponds to collect lost balls." },
        { text: "To use up less rubber inside", why: "The dents are only on the surface and hardly save any material.", fact: "Long ago, golf balls were leather bags stuffed tightly with feathers." },
      ],
    },
    {
      q: "At Cooper's Hill in England, what do people chase down a very steep hill?",
      hint: "You could have it with crackers.",
      answer: { text: "A big round cheese", why: "Every year brave racers tumble after a rolling cheese. The first one to the bottom wins it.", fact: "The cheese can roll faster than cars are allowed to drive in town." },
      decoys: [
        { text: "A wooden barrel", why: "In Ottery St Mary, people carry flaming barrels through the streets, but this hill is famous for something tasty.", fact: "Almost nobody stays on their feet on Cooper's Hill, because it's so steep and bumpy." },
        { text: "A greased pig", why: "Pig chases were once held at country fairs. This race has a rolling prize.", fact: "Pigs can run faster than most people." },
        { text: "A giant pancake", why: "Pancake races do happen in England, but the runners toss theirs in a pan.", fact: "In the town of Olney, people say that pancake races began in 1445." },
      ],
    },
    {
      q: "How does a sumo wrestler win a match in Japan?",
      hint: "The ring is marked out on the floor with a thick rope.",
      answer: { text: "By pushing the other one out of the ring", why: "You also win if any part of the other wrestler, except the soles of their feet, touches the ground.", fact: "Wrestlers throw salt into the ring before they start, to make it pure." },
      decoys: [
        { text: "By holding the other one down for ten seconds", why: "Other kinds of wrestling have pins. In sumo, just touching the ground is enough to lose.", fact: "Many sumo matches are over in just a few seconds." },
        { text: "By lifting the heaviest weights", why: "Sumo wrestlers are very strong, but it's a wrestling match, not weightlifting.", fact: "Sumo wrestlers eat a giant stew called chankonabe to get bigger." },
        { text: "By scoring points for the best costume", why: "The clothes are important, but they don't win you points.", fact: "Sumo wrestlers wear their hair in a special topknot shaped like a leaf." },
      ],
    },
    {
      q: "How long is a marathon?",
      hint: "It would take you all day to walk it.",
      answer: { text: "Just over 42 kilometres", why: "It is 42.195 kilometres. The odd number comes from the 1908 London Olympics, where the race began at Windsor Castle.", fact: "The fastest runners finish in about two hours." },
      decoys: [
        { text: "Exactly 10 kilometres", why: "10 kilometres is a popular race, but a marathon is over four times longer.", fact: "The marathon is named after a town in Greece. A messenger is said to have run from there to Athens." },
        { text: "Around 100 kilometres", why: "Races longer than a marathon are called ultramarathons.", fact: "One race in New York is 3,100 miles long. Runners go round the same block thousands of times." },
        { text: "Nearly 5 kilometres", why: "That's a parkrun. Lots of people do one on Saturday mornings.", fact: "Some people run marathons dressed as rhinos, dinosaurs or even telephone boxes." },
      ],
    },
    {
      q: "What do curling players do with brooms on the ice?",
      hint: "They are helping a heavy stone to slide.",
      answer: { text: "Sweep to make the stone go further", why: "Rubbing warms the ice a tiny bit, so the stone slides further and straighter.", fact: "Nearly all Olympic curling stones are made of granite from one small Scottish island, Ailsa Craig." },
      decoys: [
        { text: "Hit the stone towards the target", why: "That would be more like ice hockey. In curling you push the stone with your hand, then let go.", fact: "A curling stone weighs nearly 20 kilograms, about as much as a six-year-old." },
        { text: "Clean up after the other team", why: "They do keep the ice clean, but there's a clever reason for all that scrubbing.", fact: "Curling is nicknamed 'the roaring game', because of the sound the stones make." },
        { text: "Lean on them so they don't slip", why: "They do lean on them a bit, but the brooms have a bigger job.", fact: "Curlers wear one slippery shoe and one grippy shoe." },
      ],
    },
    {
      q: "What was unusual about the players in the ancient Olympic Games in Greece?",
      hint: "They saved a lot of time in the changing room!",
      answer: { text: "They didn't wear any clothes", why: "Greek men competed with nothing on, and rubbed oil on their skin.", fact: "Winners got a crown of olive leaves instead of a gold medal." },
      decoys: [
        { text: "They were all under ten years old", why: "Older boys had some races of their own, but most athletes were grown men.", fact: "The first Olympics that we know of had only one event: a short running race." },
        { text: "They all wore very heavy armour", why: "There was one race in armour, with helmets and shields, but most events had none.", fact: "Kings and rich women could win chariot races just by owning the horses." },
        { text: "They kept their eyes covered", why: "They needed to see where they were going!", fact: "Wars were supposed to pause so that people could travel safely to the Games." },
      ],
    },
    {
      q: "In the sport of sepak takraw, from South-East Asia, players hit a ball over a net. What can't they use?",
      hint: "It's like volleyball mixed with football.",
      answer: { text: "Their hands", why: "Players use their feet, knees, chest and head. They do amazing upside-down kicks to smash the ball.", fact: "The ball used to be woven from strips of rattan, a climbing plant." },
      decoys: [
        { text: "Their feet", why: "Feet are the most important part! The best players kick above their own heads.", fact: "People have played this game for about 500 years." },
        { text: "Their heads", why: "Headers are allowed, just as they are in football.", fact: "Modern footballs are lighter in the rain than old leather ones, which soaked up water." },
        { text: "Their knees", why: "Knees are fine to use, and very handy for keeping the ball up.", fact: "The world record for keeping a football in the air without dropping it is more than 24 hours." },
      ],
    },
    {
      q: "Why do swimmers in races wear tight, smooth caps?",
      hint: "What does loose hair do as you move through the water?",
      answer: { text: "To slip through the water faster", why: "Hair drags in the water and slows you down. A smooth cap helps the water to slide past.", fact: "Some racing swimsuits were so good that they were banned, because too many records were being broken." },
      decoys: [
        { text: "To keep all the water out of their ears", why: "Caps don't do that very well. Some swimmers use ear plugs.", fact: "Ears make wax to keep out water and dirt." },
        { text: "To stop chlorine from smelling so strong", why: "A cap can't change a smell. It does protect hair a bit, though.", fact: "Olympic pools have extra-deep water, which helps to calm the waves." },
        { text: "To help the judges tell them apart", why: "Swimmers stay in their own lanes, so the judges know who is who.", fact: "Swimmers stop their own clock by hitting a touch pad on the wall." },
      ],
    },
    {
      q: "What is the round thing that players hit in badminton called?",
      hint: "It has feathers at one end.",
      answer: { text: "A shuttlecock", why: "It has a rounded cork end and a skirt of feathers or plastic. The skirt makes it always turn to fly cork first.", fact: "A smashed shuttlecock can leave the racket at more than 400 kilometres an hour." },
      decoys: [
        { text: "A puck", why: "A puck is the flat, hard disc used in ice hockey.", fact: "Ice hockey pucks are frozen before a game, so that they don't bounce." },
        { text: "A bowl", why: "Bowls are heavy balls that you roll on grass. They're heavier on one side, so they curve.", fact: "People say Sir Francis Drake finished his game of bowls before fighting the Spanish ships." },
        { text: "A featherball", why: "Good guess, because it does have feathers! But that isn't its name.", fact: "Its nickname is 'birdie', and the best ones have 16 feathers, usually from geese or ducks." },
      ],
    },
    {
      q: "Why was basketball invented in 1891?",
      hint: "It was a freezing, snowy winter in America.",
      answer: { text: "For a game to play indoors", why: "A teacher called James Naismith needed to keep his bored students busy inside. He nailed up two peach baskets.", fact: "The first baskets had a bottom, so someone had to climb up and get the ball out after every goal." },
      decoys: [
        { text: "To help farmers pick peaches", why: "Peach baskets were used as the first goals, but not for picking during the game.", fact: "The first game ended with a score of just 1-0." },
        { text: "To find the tallest students", why: "Being tall does help, but the game was made for everyone.", fact: "One of the shortest players in the top American league, Muggsy Bogues, was 1.6 metres tall." },
        { text: "To train sailors for long trips", why: "It was started by a sports teacher at a college, not by the navy.", fact: "Basketballs used to be brown. They were made orange so that people could see them better." },
      ],
    },
  ],
} satisfies QuizFile
