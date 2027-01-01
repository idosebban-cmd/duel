import type { QuizFile } from '../../types'

export default {
  title: "Brain & Senses",
  emoji: "🧠",
  blurb: "Why you can't tickle yourself, and what your nose tells your tongue.",
  questions: [
    {
      q: "Why can't you tickle yourself?",
      hint: "Your brain is very good at guessing what you're about to do.",
      answer: { text: "Your brain knows it's coming", why: "The brain plans the movement, so it already knows what the touch will feel like and turns the feeling down. No surprise, no giggle!", fact: "Rats make tiny, high-pitched laughing sounds when they're tickled." },
      decoys: [
        { text: "Your own fingers are too gentle", why: "You can press as hard as you like, and it still won't work. It's the surprise that's missing.", fact: "The soles of the feet and the armpits are the most ticklish places for most people." },
        { text: "Your skin gets used to your hands", why: "Skin does get used to things, such as socks. But your hands won't tickle you even on the first go.", fact: "You stop feeling your clothes soon after you put them on, because your brain ignores them." },
        { text: "Your hands are the same warmth as you", why: "A friend's hands can be just as warm, and they still tickle.", fact: "Gorillas and chimpanzees are ticklish too, and they laugh in a breathy, panting way." },
      ],
    },
    {
      q: "Why does food taste boring when you have a blocked nose?",
      hint: "Try holding your nose while you eat a strawberry.",
      answer: { text: "Most of the flavour is really smell", why: "Your tongue finds sweet, salty, sour, bitter and savoury. All the rest comes from smells going up the back of your nose.", fact: "With your nose held, it's quite hard to tell apple from raw potato." },
      decoys: [
        { text: "A cold makes your tongue go numb", why: "Your tongue still works. You can taste salt and sugar with a blocked nose.", fact: "Your taste buds are replaced about every two weeks." },
        { text: "Your mouth gets too dry to taste food", why: "A dry mouth does make tasting harder, but the nose matters most here.", fact: "You make about a litre of spit, or even more, every day." },
        { text: "Your tummy switches taste off to rest", why: "You may not feel hungry when you're ill, but your tummy doesn't control taste.", fact: "Some people taste green vegetables as much more bitter than others do, because of their genes." },
      ],
    },
    {
      q: "What makes you feel dizzy after spinning round?",
      hint: "It's in a place where you'd expect only hearing to happen.",
      answer: { text: "Liquid still swirling in your ears", why: "Your inner ear has tiny loops filled with liquid. When you stop, the liquid keeps moving, so your brain thinks that you're still spinning.", fact: "Ballet dancers keep their eyes on one spot and whip their head round, so they don't get so dizzy." },
      decoys: [
        { text: "Blood rushing away from your head", why: "That can make you feel faint if you stand up too fast, but it isn't what makes the room spin.", fact: "Astronauts often feel sick at first, because their ears can't tell which way is up." },
        { text: "Your eyes rolling around too quickly", why: "Your eyes do flick from side to side, but they're following what your ears tell them.", fact: "The loops in your ears are only about as big as a pea." },
        { text: "Your tummy getting pushed to one side", why: "A spin can make your tummy feel odd, but that isn't where dizziness begins.", fact: "Reading in a car can make you ill, because your eyes and ears disagree about moving." },
      ],
    },
    {
      q: "Which side of your brain moves your right hand?",
      hint: "It's the opposite of what you might guess.",
      answer: { text: "The left side", why: "The wires from your brain cross over on the way down, so each half runs the other side of your body.", fact: "About one person in ten is left-handed." },
      decoys: [
        { text: "The right side", why: "It sounds sensible, but the wires swap sides. The right half moves your left hand.", fact: "If you spread out the wrinkly part of your brain, it'd be as big as a large pillowcase." },
        { text: "The middle part", why: "The middle joins the two halves, so they can talk to each other.", fact: "Your two brain halves are linked by about 200 million tiny wires." },
        { text: "The front only", why: "The front helps you to plan and choose, but each hand is run by the opposite half.", fact: "The front of the brain is the last part to finish growing. It takes until you're about 25." },
      ],
    },
    {
      q: "Can your brain feel pain?",
      hint: "Doctors sometimes do brain operations while the person is awake.",
      answer: { text: "No, it can't feel it at all", why: "The brain gets messages about pain from the rest of you, but has no pain sensors of its own.", fact: "One man played his violin during his brain operation, to help the doctors avoid the music parts." },
      decoys: [
        { text: "Yes, that's what a headache is", why: "Headaches come from the muscles, blood vessels and coverings around your brain.", fact: "'Brain freeze' happens when something icy touches the roof of your mouth." },
        { text: "Yes, it's the most painful part", why: "Fingertips and lips have lots of sensors, but the brain itself has none for pain.", fact: "Your brain feels like soft butter or jelly." },
        { text: "No, because it's made of bone", why: "Your skull is bone. Your brain is soft and squishy.", fact: "Your skull is made of 22 bones, and most of them are locked together like a jigsaw." },
      ],
    },
    {
      q: "What does your brain do with things that you learned today while you sleep?",
      hint: "It's like tidying your desk at night.",
      answer: { text: "Sorts them and stores the useful ones", why: "While you sleep, your brain goes over the day and makes some memories stronger. That's one reason sleep helps you at school.", fact: "Rats seem to run through mazes again in their dreams." },
      decoys: [
        { text: "Wipes them all away to make more space", why: "You do forget some small things, but sleep helps to keep the important ones.", fact: "Most people have several dreams every night, and forget nearly all of them." },
        { text: "Nothing, as it switches off completely", why: "It's very busy at night! It keeps your heart and lungs going too.", fact: "In some parts of sleep, your brain is almost as busy as when you're awake." },
        { text: "Sends them to the muscles for storing", why: "People talk about 'muscle memory', but that's kept in the brain too.", fact: "Learning to ride a bike uses a part of the brain that hardly ever forgets." },
      ],
    },
    {
      q: "Why do you have two ears, not just one in the middle?",
      hint: "Close your eyes while a friend claps somewhere in the room.",
      answer: { text: "To tell where sounds come from", why: "A sound reaches one ear a tiny moment before the other. Your brain uses that to work out the direction.", fact: "The smallest bones in your body are inside your ears. One is about as small as a grain of rice." },
      decoys: [
        { text: "So one can rest while the other works", why: "Both ears listen all the time, even when you're asleep.", fact: "Your ears never stop hearing, but your brain ignores most sounds at night." },
        { text: "To hear high sounds and low sounds", why: "Each ear can hear both.", fact: "Children can hear some very high sounds that grown-ups can't." },
        { text: "In case one gets full of ear wax", why: "It's handy to have a spare, but that isn't the main reason.", fact: "Ear wax is useful. It traps dust and slowly carries it out." },
      ],
    },
    {
      q: "What helps you to see in a dark room after a few minutes?",
      hint: "Your eyes have two kinds of light catchers, and one kind takes time to warm up.",
      answer: { text: "Special cells that work in dim light", why: "They're called rods. They need about half an hour to reach full power, and they don't see colour. That's why things look grey at night.", fact: "Pirates may have worn eye patches so that one eye was ready for the dark below deck, but nobody is sure." },
      decoys: [
        { text: "Your eyes giving out a little light", why: "Eyes can't make light. They can only catch it.", fact: "A cat's eyes seem to glow because a shiny layer bounces light back." },
        { text: "Your ears taking over from your eyes", why: "Your ears do help you in the dark, but they don't make you see.", fact: "Some blind people can find their way by clicking their tongue and listening to the echo." },
        { text: "Your eyelids opening wider than usual", why: "It's the black dot in the middle, the pupil, that opens wider. That helps, but only a bit.", fact: "Your pupils also get bigger when you look at something that you love." },
      ],
    },
    {
      q: "What is the blind spot in your eye?",
      hint: "Everybody has one, but nobody notices.",
      answer: { text: "A place with no light sensors", why: "It's where the nerve leaves the back of your eye. Your brain fills in the gap with a good guess.", fact: "An octopus has no blind spot, because its eyes are wired the other way round." },
      decoys: [
        { text: "The black dot in the middle", why: "That's the pupil. It's a hole that lets the light in.", fact: "Goats have pupils shaped like a letterbox." },
        { text: "A place that is covered by your nose", why: "You can see your nose all the time! Your brain just ignores it.", fact: "The picture at the back of your eye is upside down, and your brain turns it over." },
        { text: "A mark left by looking at a lamp", why: "A bright light can leave a spot that fades. The blind spot is always there.", fact: "If you stare at something red and then look at white paper, you'll see it in blue-green." },
      ],
    },
    {
      q: "Why is yawning so odd?",
      hint: "You might do it just from reading this question.",
      answer: { text: "You can catch it from other people", why: "Seeing, hearing or even thinking about a yawn can set you off. Scientists think that it's linked to getting along with others.", fact: "Dogs can catch yawns from people." },
      decoys: [
        { text: "It only happens when you are bored", why: "People yawn when they're sleepy, waking up, or even nervous before a race.", fact: "Babies yawn before they're born." },
        { text: "It's the only way to fill your lungs", why: "A sigh fills your lungs too. Yawning may help to cool the brain, but nobody is certain.", fact: "A yawn lasts for about six seconds." },
        { text: "Only people can do it, not animals", why: "Most animals with a backbone yawn, including fish, snakes and lions.", fact: "A hippo's big 'yawn' is often a warning to show off its teeth." },
      ],
    },
  ],
} satisfies QuizFile
