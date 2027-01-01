import type { QuizFile } from '../../types'

export default {
  title: "Electricity & Energy",
  emoji: "⚡",
  blurb: "Zaps, sparks and where the power in your plug comes from.",
  questions: [
    {
      q: "Why do you sometimes get a little shock when you touch a door handle?",
      hint: "It happens more when you shuffle across a carpet.",
      answer: { text: "Static electricity jumps from you", why: "Rubbing your feet on the carpet builds up a charge. When you touch metal, it leaps across with a tiny spark.", fact: "Lightning is the same thing, but millions of times bigger." },
      decoys: [
        { text: "The handle is plugged into the wall", why: "Door handles aren't plugged in. You brought the electricity with you!", fact: "Shocks happen more in winter, because the air is drier." },
        { text: "The metal is too cold for your skin", why: "Cold metal feels chilly, but it doesn't zap.", fact: "In the dark, you can sometimes see blue sparks when you pull off a woolly jumper." },
        { text: "Your nerves are giving off sparks", why: "Your nerves do send electric messages, but they're much too weak to jump out.", fact: "The signals in your nerves can travel faster than a racing car." },
      ],
    },
    {
      q: "Why are electric wires covered in plastic?",
      hint: "Electricity loves metal, but it can't get through some things.",
      answer: { text: "Plastic stops electricity getting out", why: "Electricity flows easily through the metal inside, but not through plastic. The cover keeps you safe.", fact: "Birds can sit on a bare power line safely, because they only touch one wire and not the ground." },
      decoys: [
        { text: "Plastic makes the electricity go faster", why: "The plastic doesn't speed it up. It keeps it in.", fact: "The electric signal in a wire goes almost as fast as light." },
        { text: "Plastic keeps the wires nice and warm", why: "Wires don't need to be warm. In fact, they can get too hot.", fact: "Some power cables run under the sea from one country to another." },
        { text: "Plastic stops the metal from melting", why: "The plastic would melt long before the metal did!", fact: "Gold is used inside phones and computers, because it carries electricity well and never rusts." },
      ],
    },
    {
      q: "How does a wind turbine make electricity?",
      hint: "It's like a fan working backwards.",
      answer: { text: "The turning blades spin a generator", why: "Wind pushes the blades round. Inside the top, magnets spin past coils of wire, and that makes electricity flow.", fact: "The biggest blades are longer than a football pitch." },
      decoys: [
        { text: "The blades soak up bits of lightning", why: "Turbines have a wire to carry lightning safely to the ground. They don't collect it.", fact: "Someone climbs up inside the tower, or takes a tiny lift, to mend it." },
        { text: "The tower squeezes power out of air", why: "It's the spinning that makes the power.", fact: "Windmills were grinding grain in Persia, now Iran, over 1,000 years ago." },
        { text: "The blades rub together to make sparks", why: "The blades never touch each other.", fact: "Turbines switch themselves off in very strong storms, to keep safe." },
      ],
    },
    {
      q: "What do solar panels turn into electricity?",
      hint: "They don't work at night.",
      answer: { text: "Light from the Sun", why: "When light hits the panel, it knocks tiny bits called electrons loose, and they flow as electricity.", fact: "In one hour, enough sunlight hits the Earth to power the whole world for a year." },
      decoys: [
        { text: "Heat from the roof", why: "They work by light, not heat. In fact, they work better when they're cool.", fact: "Solar panels still work on cloudy days, just not as well." },
        { text: "Rain from the clouds", why: "Rain does help, by washing off the dust, but it doesn't make power.", fact: "The Space Station's solar panels stretch as wide as a football pitch." },
        { text: "Wind from the hills", why: "That's for wind turbines. Panels don't move in the wind.", fact: "A plane called Solar Impulse flew all the way round the world using only sunshine." },
      ],
    },
    {
      q: "Before electric lights, what did many city streets use for lamps?",
      hint: "Someone walked round each evening to light them one by one.",
      answer: { text: "Burning gas", why: "Gas came through pipes, and a lamplighter lit each lamp with a long pole.", fact: "London still has more than 1,000 gas lamps working today." },
      decoys: [
        { text: "Burning lumps of coal", why: "Coal makes lots of smoke and ash. But gas was made by heating coal!", fact: "Long ago, many homes were lit with candles made from animal fat, which smelled bad." },
        { text: "Candles in glass jars", why: "Some streets did have candle or oil lamps earlier on, but gas was much brighter.", fact: "A town in Norway sits in a dark valley, so people put big mirrors on the hill to bounce sunshine into the square." },
        { text: "Hot coals in the road", why: "That would be dangerous for feet and horses!", fact: "Before street lamps, people could hire a 'link boy' to walk in front with a flaming torch." },
      ],
    },
    {
      q: "What did Thomas Edison's team do to make a light bulb that lasted?",
      hint: "They didn't give up!",
      answer: { text: "They tested thousands of materials", why: "They tried all sorts of thin threads for the glowing part. A burnt bamboo one lasted over 1,000 hours.", fact: "In England, Joseph Swan was making light bulbs at the same time." },
      decoys: [
        { text: "They got it right the very first time", why: "It took a huge number of tries. Edison said that he learned from each one that failed.", fact: "One light bulb in a fire station in California has been glowing since 1901." },
        { text: "They copied how fireflies shine", why: "Firefly light is made by chemicals. Edison's bulb got very hot.", fact: "Old bulbs wasted most of their energy as heat. New LED ones stay much cooler." },
        { text: "They filled it with burning gas", why: "Gas lamps worked with a flame, but a bulb glows with no flame at all.", fact: "Edison's team also made one of the first machines that could record and play sound." },
      ],
    },
    {
      q: "Where does the energy in your body come from?",
      hint: "You do it three times a day, plus snacks.",
      answer: { text: "The food you eat", why: "Your body breaks food down and uses its energy to move, think and keep warm.", fact: "Plants got that energy from the Sun, so you are really powered by sunshine." },
      decoys: [
        { text: "The air you breathe", why: "You need oxygen to use the energy, but it's the food that holds it.", fact: "Just lying still, your body gives off about as much heat as an old-fashioned light bulb." },
        { text: "The sleep you get", why: "Sleep helps you to rest and mend, but it doesn't put fuel in.", fact: "Your brain is small, but it uses more energy than any muscle when you're resting." },
        { text: "The clothes you wear", why: "Clothes keep heat in, but they don't give you energy.", fact: "A hummingbird uses so much energy that it has to feed every few minutes in the day." },
      ],
    },
    {
      q: "Coal, oil and gas are called fossil fuels. What were they made from?",
      hint: "It all happened millions of years ago.",
      answer: { text: "Plants and tiny sea creatures", why: "They died, got buried and were squashed and heated for millions of years.", fact: "Most coal comes from giant swampy forests that grew before the dinosaurs." },
      decoys: [
        { text: "Lava that cooled very slowly", why: "Cooled lava turns into rock, but you can't burn it.", fact: "Burning fossil fuels makes the Earth warmer, so people are switching to sun and wind." },
        { text: "Dinosaurs that fell in holes", why: "It's a common idea, but it was mostly plants and tiny living things in the sea.", fact: "Plastic is made from oil too." },
        { text: "Rocks that fell from space", why: "Space rocks are stone and metal. These fuels came from living things.", fact: "In some old coal mines, little birds called canaries warned miners about poisonous gas." },
      ],
    },
    {
      q: "What does a fuse or trip switch do in a house?",
      hint: "It acts like a guard who shuts the gate when there's trouble.",
      answer: { text: "Cuts the power if too much flows", why: "Too much electricity can make wires hot and start a fire. The switch breaks the path and keeps everyone safe.", fact: "In an old-style fuse, a thin wire melts on purpose to break the circuit." },
      decoys: [
        { text: "Makes the lights shine more brightly", why: "It doesn't change the lights. It switches them off if there's danger.", fact: "A flow of electricity needs a complete loop, called a circuit." },
        { text: "Stores electricity for the next day", why: "Batteries can do that. A fuse just keeps watch.", fact: "Some homes now have a big battery on the wall, to save sunshine for the evening." },
        { text: "Counts how much electricity you use", why: "That's the electricity meter's job.", fact: "A kettle uses a lot of power. When a big TV show ends in Britain, lots of kettles go on at once!" },
      ],
    },
    {
      q: "How do electric cars slow down and save energy at the same time?",
      hint: "The motor can work in reverse.",
      answer: { text: "The motor turns movement into power", why: "When the driver slows down, the wheels spin the motor. It makes electricity and tops up the battery.", fact: "Electric cars aren't new. Some were driving around in the 1890s." },
      decoys: [
        { text: "They drop a small parachute behind", why: "Some very fast racing cars do that, but not family cars.", fact: "The fastest car ever went faster than the speed of sound, in 1997." },
        { text: "They turn off their lights to save it", why: "Lights only use a little power. Moving the car uses much more.", fact: "Electric cars are so quiet that they have to make a pretend noise at low speed, to warn people." },
        { text: "They let the wind push against them", why: "Air does slow cars down a bit, but that wastes energy instead of saving it.", fact: "A giant mining truck in Switzerland makes more electricity rolling down full than it uses driving up empty." },
      ],
    },
  ],
} satisfies QuizFile
