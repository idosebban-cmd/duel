import type { QuizFile } from '../../types'

export default {
  title: "Water, Ice & Bubbles",
  emoji: "🫧",
  blurb: "Why ice floats, how bubbles shine and where puddles go.",
  questions: [
    {
      q: "Why does ice float in your drink?",
      hint: "Water does something strange when it freezes: it gets bigger.",
      answer: { text: "Ice is lighter than the same amount of water", why: "When water freezes, it spreads out. So a lump of ice weighs less than the water it pushes aside.", fact: "That's why lakes freeze from the top. Fish can stay alive in the water below." },
      decoys: [
        { text: "Ice has lots of air bubbles trapped in it", why: "There may be a few bubbles, but even perfectly clear ice floats.", fact: "Hot water sometimes freezes faster than cold water, and scientists still argue about why." },
        { text: "Cold things always move to the top of a glass", why: "Cold water usually sinks. Ice is special.", fact: "Sea water has to be colder than fresh water before it freezes, because of the salt." },
        { text: "The glass pushes the ice up from below", why: "The water does the pushing, not the glass.", fact: "Water can crack rocks and pipes when it freezes, because it needs more space." },
      ],
    },
    {
      q: "Where does a puddle go when the Sun comes out?",
      hint: "You can't see it, but it's all around you.",
      answer: { text: "It turns into gas in the air", why: "The warmth gives tiny bits of water enough energy to float off. This is called evaporation.", fact: "Later it cools and turns back into drops, which make clouds and rain." },
      decoys: [
        { text: "It's drunk by birds and worms", why: "Birds may sip some, but most puddles dry up with nobody drinking them.", fact: "Some butterflies drink from muddy puddles to get salt." },
        { text: "It all soaks into the road", why: "Some does sink in, but even on a plate, water disappears.", fact: "Your washing dries on the line for the same reason." },
        { text: "It shrinks into a tiny drop", why: "The water doesn't shrink. It spreads out into the air.", fact: "A big oak tree can send more than 100 litres of water into the air on a summer's day." },
      ],
    },
    {
      q: "Why are bubbles always round?",
      hint: "Soapy skin likes to be as small as it can.",
      answer: { text: "A ball has the smallest skin for its air", why: "The stretchy soap film pulls in tight on all sides, and that makes a ball.", fact: "Bubbles that are squashed together make flat walls between them, and you get shapes like honeycomb." },
      decoys: [
        { text: "Your mouth makes a round hole to blow", why: "Try a square wand! The bubbles still come out round.", fact: "The biggest bubbles are made with two sticks and a string, and can be as big as a bus." },
        { text: "The wind rubs off all of the corners", why: "Bubbles are round even in a still room.", fact: "On a really cold day, bubbles can freeze into balls of ice with feathery patterns." },
        { text: "They are trying to roll along the floor", why: "A bubble floats about, and it's round before it lands.", fact: "A soap bubble's skin is thousands of times thinner than a hair." },
      ],
    },
    {
      q: "Why does steam come off a hot drink?",
      hint: "Look at a bathroom mirror after a hot shower.",
      answer: { text: "Warm water vapour cools into tiny drops", why: "Water leaves the drink as an invisible gas. When it meets cooler air, it turns into a little cloud.", fact: "Real steam is invisible. Look at a kettle's spout, and you'll see a clear gap before the cloud." },
      decoys: [
        { text: "The cup is hotter than the drink inside", why: "It's the drink that warms the cup, and the steam comes from the water.", fact: "Water boils at a lower temperature on high mountains, so it takes longer to cook an egg there." },
        { text: "Dust in the air is heated and glows", why: "It isn't dust. Hold a cold spoon there, and it gets wet.", fact: "Steam pushed the first trains and ships along." },
        { text: "The milk and sugar turn into smoke", why: "Plain hot water steams too, with nothing in it.", fact: "When water turns into steam, it takes up about 1,700 times more room." },
      ],
    },
    {
      q: "What makes snow crunch under your boots?",
      hint: "Listen carefully: it's the sound of lots of tiny things breaking.",
      answer: { text: "Ice crystals snapping and rubbing", why: "Snow is made of millions of crystals. They break and scrape as you step on them.", fact: "The colder it is, the louder the squeak. When it's nearly melting, snow is quieter." },
      decoys: [
        { text: "Air escaping from your boots", why: "Your boots might squelch, but the crunch comes from the snow.", fact: "Fresh snow makes the world quiet, because it soaks up sound." },
        { text: "Frozen grass under the snow", why: "Thick snow crunches even when there's no grass.", fact: "The biggest snowman ever, built in America, was as tall as a 12-storey building." },
        { text: "Little stones mixed in the snow", why: "Clean snow crunches too.", fact: "Snow can be pink! Tiny algae live in it, and it's known as watermelon snow." },
      ],
    },
    {
      q: "Why do we put salt on icy roads?",
      hint: "Salty water is harder to freeze.",
      answer: { text: "Salt makes the ice melt", why: "Salt mixes with the thin layer of water on the ice and stops it from freezing again.", fact: "In really bitter cold, salt stops working, so people use sand for grip instead." },
      decoys: [
        { text: "Salt warms up in the Sun", why: "There's often no Sun on an icy day! It works because of how it mixes with water.", fact: "Some towns have added beetroot juice to the salt, to help it stick to the road." },
        { text: "Salt covers up the slippery bits", why: "Sand can do that, but salt actually changes the ice.", fact: "In Scotland, gritting lorries have funny names, such as 'Gritty Gritty Bang Bang'." },
        { text: "Salt dries up all of the water", why: "Salt does pull in water, but it works by stopping it from freezing.", fact: "Frost ferns on a window are ice crystals that grew along scratches and dust." },
      ],
    },
    {
      q: "Why can't you wash greasy hands well with just water?",
      hint: "Pour some oil in water and see what happens.",
      answer: { text: "Oil and water don't mix", why: "Water slides right off grease. Soap grabs the grease at one end and the water at the other, so it all rinses away.", fact: "A duck's feathers are oily, so water rolls off its back." },
      decoys: [
        { text: "Water is too cold to touch grease", why: "Warm water does help, but it still needs soap.", fact: "Put pepper on water and touch it with a soapy finger. The pepper zooms away!" },
        { text: "Grease is much heavier than water", why: "Most oils are lighter than water. That's why they float on top.", fact: "After oil spills, rescuers wash seabirds with washing-up liquid." },
        { text: "Hands soak up all of the water", why: "Your skin is quite good at keeping water out.", fact: "Washing your hands for 20 seconds gets rid of most germs." },
      ],
    },
    {
      q: "What happens to your voice when you duck under the water and shout?",
      hint: "Your friends on the side hear only blub, blub.",
      answer: { text: "The sound mostly stays in the water", why: "Sound moves well in water, but it bounces back at the surface. So people above hardly hear you.", fact: "Underwater, it's hard to tell where a sound is coming from, because it reaches both ears almost together." },
      decoys: [
        { text: "The bubbles soak up all of the words", why: "The bubbles make noise too, but there's more to it.", fact: "Male humpback whales sing songs, and they copy new tunes from each other." },
        { text: "The water soaks up the sound completely", why: "Water carries sound very well, even faster than air does.", fact: "Ships send pings down to the sea bed and time the echo, to find out how deep it is." },
        { text: "Your voice gets too high to hear", why: "It sounds strange, but it isn't too high. It just can't get out of the water.", fact: "Divers talk with hand signals. A thumbs-up means 'go up', not 'OK'." },
      ],
    },
    {
      q: "What does water do if you dip just the corner of a paper towel in it?",
      hint: "It looks as if it's breaking the rule about going down.",
      answer: { text: "It climbs up", why: "Water sticks to the tiny gaps in the paper and pulls itself up. Plants use this to help bring water up to their leaves.", fact: "The tallest trees can lift water higher than a 30-storey building, with no pump." },
      decoys: [
        { text: "It runs straight back out", why: "Some might drip, but most of it holds on to the paper.", fact: "You can make a white flower turn blue by standing it in blue water." },
        { text: "It stays just in the corner", why: "Watch for a minute, and you'll see it creep further and further.", fact: "Towels have lots of little loops to hold more water." },
        { text: "It turns the paper to mush", why: "Toilet paper falls apart in water, but paper towels are made to stay strong when wet.", fact: "Felt-tip ink often splits into several colours if you let it creep up wet paper." },
      ],
    },
    {
      q: "Water can be three different things. What are they?",
      hint: "Think of an ice lolly, a bath and a kettle.",
      answer: { text: "Solid, liquid and gas", why: "Ice is solid, water is liquid and steam is gas. It's all the same stuff.", fact: "Water is one of the only things that you can find in all three forms on an ordinary day." },
      decoys: [
        { text: "Salty, sweet and sour", why: "Those are tastes. Pure water doesn't have much taste.", fact: "Only about 3 per cent of the Earth's water isn't salty." },
        { text: "Heavy, light and bendy", why: "Water does get a bit lighter when it freezes, but those aren't its three forms.", fact: "A full bath of water weighs as much as two grown-ups." },
        { text: "Blue, green and white", why: "Water can look like any of those, but it's nearly clear.", fact: "Dry ice isn't made of water. It's a frozen gas, and it turns straight to fog." },
      ],
    },
  ],
} satisfies QuizFile
