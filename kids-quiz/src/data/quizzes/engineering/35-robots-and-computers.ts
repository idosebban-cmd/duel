import type { QuizFile } from '../../types'

export default {
  title: "Robots & Computers",
  emoji: "🤖",
  blurb: "Computer bugs, robot vacuums and machines that learn.",
  questions: [
    {
      q: "What is a computer program?",
      hint: "A cake recipe is a bit like one.",
      answer: { text: "A list of instructions", why: "A computer does just what it's told, step by step. If one step is wrong, the program goes wrong too.", fact: "The first computer program was written by Ada Lovelace in the 1840s, before anyone had finished building a computer." },
      decoys: [
        { text: "A box of spare parts", why: "Computers do have parts inside, but a program is something that you write.", fact: "The first computer mouse was made of wood." },
        { text: "A very fast battery", why: "A battery gives power. A program tells the computer what to do with it.", fact: "Your phone is far more powerful than the computers that helped people land on the Moon." },
        { text: "A kind of glass screen", why: "You see the program working on the screen, but the program itself is the instructions.", fact: "Touchscreens notice the tiny bit of electricity in your finger. That's why they don't work with thick gloves." },
      ],
    },
    {
      q: "Computers store everything using only two numbers. Which two?",
      hint: "Think of a light switch: off or on.",
      answer: { text: "0 and 1", why: "Inside a computer are billions of tiny switches. Off is 0 and on is 1. Pictures, songs and games are all made from them.", fact: "This is called binary. You can count up to 31 on one hand with it!" },
      decoys: [
        { text: "1 and 10", why: "Our number system uses tens, because we have ten fingers. Computers use something simpler.", fact: "The Maya people counted in twenties." },
        { text: "5 and 50", why: "Those are just ordinary numbers. Computers need an off and an on.", fact: "One letter on a computer usually takes eight of those off and on switches." },
        { text: "2 and 3", why: "There are two numbers, but not those two.", fact: "Some old computers were so big that people could walk about inside them." },
      ],
    },
    {
      q: "In 1947 something was found stuck inside a computer and taped into a notebook. What was it?",
      hint: "We still use this kind of word when a program goes wrong.",
      answer: { text: "A moth", why: "It was stuck in a switch and stopped the machine. The team wrote 'first actual case of bug being found'.", fact: "You can still see the moth, taped to its page, in a museum collection in America." },
      decoys: [
        { text: "A coin", why: "Coins do get stuck in machines, but this thing had wings.", fact: "One of the team was Grace Hopper, who helped to invent ways to write programs with English words." },
        { text: "A mouse", why: "We do use a 'mouse' with a computer, but that wasn't what they found.", fact: "The computer mouse got its name because its wire looked like a tail." },
        { text: "A key", why: "Computers have lots of keys, but this was a living thing.", fact: "The letters on a keyboard aren't in ABC order because of how old typewriters were made." },
      ],
    },
    {
      q: "How does a robot vacuum cleaner avoid falling down the stairs?",
      hint: "It shines something at the floor and waits for it to bounce back.",
      answer: { text: "Sensors check for the floor", why: "Light shines down from underneath. If it doesn't bounce back quickly, there's a drop, and the robot turns round.", fact: "Some robot vacuums make a map of your home and remember where the sofa is." },
      decoys: [
        { text: "It remembers where the stairs are", why: "Some do make a map, but they still need to check, in case they get lost.", fact: "The word 'robot' comes from a Czech play from 1920. It comes from a word for hard work." },
        { text: "It is too wide to fit on stairs", why: "It would easily fit, and go bump, bump, bump! That's why it needs sensors.", fact: "Some very dark carpets can trick the sensors, because black soaks up the light." },
        { text: "It listens for an echo in the hall", why: "Some robots do use sound, but for stairs most of them use light.", fact: "Bees vibrate to shake pollen loose, and scientists have built tiny robots that buzz in the same way." },
      ],
    },
    {
      q: "Which job do robots do better than people in a car factory?",
      hint: "It's the same movement again and again, all day long.",
      answer: { text: "Joining metal in the same spot each time", why: "Robot arms never get bored or tired, and they can be correct to less than the width of a hair.", fact: "A new car can roll off a factory line about once a minute." },
      decoys: [
        { text: "Thinking up what the next car will look like", why: "People use computers to help, but new ideas still come from people.", fact: "Designers make life-size models of new cars from clay." },
        { text: "Deciding whether the seats feel comfortable", why: "People need to sit and try! Robots do test seats by pressing them thousands of times, though.", fact: "One robot tester is shaped like a bottom. It sits down again and again." },
        { text: "Chatting with visitors about their holidays", why: "Robots are good at exact, repeated jobs. People are better at chatting.", fact: "The first factory robot started work in 1961, lifting hot pieces of metal." },
      ],
    },
    {
      q: "How do we teach a computer to spot a cat in a picture?",
      hint: "How did you learn what a cat looks like?",
      answer: { text: "By showing it lots of cat photos", why: "The computer looks at thousands of pictures and finds patterns, such as pointy ears and whiskers. That's called machine learning.", fact: "Computers can get confused. One system mixed up pictures of muffins and small dogs!" },
      decoys: [
        { text: "By typing in a list of cat facts", why: "People tried making lists of rules, but cats look so different that it didn't work well.", fact: "Computers now help doctors to spot signs of illness in scans." },
        { text: "By letting it listen to cats purr", why: "Sound can teach it what cats sound like, but not what they look like.", fact: "A computer beat the world chess champion for the first time in 1997." },
        { text: "By giving it a much better camera", why: "A good camera takes a clear picture, but seeing isn't the same as knowing.", fact: "A computer sees a picture as a big grid of numbers." },
      ],
    },
    {
      q: "What is the internet, really?",
      hint: "Most of it runs under the ground and under the sea.",
      answer: { text: "Computers joined up all over the world", why: "Cables, radio signals and machines pass messages between billions of computers, phones and gadgets.", fact: "More than 500 cables lie on the sea floor. Some are only as thick as a garden hose." },
      decoys: [
        { text: "One giant computer in a secret place", why: "There isn't just one. It's a huge web of them.", fact: "The first message sent was meant to say 'login', but it crashed after 'lo'." },
        { text: "A cloud that floats above the city", why: "People do talk about 'the cloud', but it means computers in big buildings.", fact: "Some computer centres are so warm that their heat is used for homes or swimming pools." },
        { text: "A library with no books on the shelves", why: "You can find out lots of things on it, but it's a network, not a place.", fact: "The World Wide Web was invented by Tim Berners-Lee in 1989, and he gave it away for free." },
      ],
    },
    {
      q: "Why do some robots have hands made of soft rubber?",
      hint: "Would you pick a strawberry with pliers?",
      answer: { text: "To hold delicate things gently", why: "Soft hands can wrap around eggs, fruit or sea creatures without crushing them.", fact: "One soft robot hand is filled with coffee grounds. It goes hard when the air is sucked out." },
      decoys: [
        { text: "To stop them from going rusty", why: "Rubber doesn't rust, but the clever bit is how gently it can grip.", fact: "Some robots can do backflips and dance." },
        { text: "To bounce if they fall off a table", why: "Bouncing might help, but the softness is for holding things.", fact: "Engineers have copied elephants' trunks and octopus arms to make bendy robots." },
        { text: "To be lighter than hands of metal", why: "They may be lighter, but the clever bit is that they squash to fit.", fact: "A robot called Dextre works on the outside of the Space Station, mending things." },
      ],
    },
    {
      q: "What does a 'wake word' do on a smart speaker?",
      hint: "You say it before asking for your favourite song.",
      answer: { text: "Tells it to start listening", why: "The speaker waits to hear its special name. Then it records what you say and sends it to be worked out.", fact: "It can get muddled if somebody on TV says its name." },
      decoys: [
        { text: "Rings an alarm in the morning", why: "You can ask it to set an alarm, but the wake word wakes the speaker, not you.", fact: "Before alarm clocks, people paid 'knocker-uppers' to tap on their windows with a long stick." },
        { text: "Turns the sound up very loud", why: "You can ask for louder music, but you need to get its attention first.", fact: "The first talking computer voices sounded very flat and bumpy." },
        { text: "Locks it so nobody can use it", why: "It does the opposite. It opens it up for a question.", fact: "You can switch off the microphone on most smart speakers with a button." },
      ],
    },
    {
      q: "What was the first computer game that lots of people played in arcades in 1972?",
      hint: "It was a bit like table tennis, with two white lines.",
      answer: { text: "Pong", why: "Two players moved bats up and down to hit a square ball. People loved it.", fact: "One of the first Pong machines stopped working because it was too full of coins." },
      decoys: [
        { text: "Tetris", why: "The falling-blocks game came from Russia in 1984.", fact: "Tetris was the first video game to be played in space." },
        { text: "Pac-Man", why: "The hungry yellow circle came along in 1980.", fact: "Pac-Man's ghosts each chase you in a different way." },
        { text: "Minecraft", why: "That's much newer. It began in 2009.", fact: "A man made Minecraft's creeper by accident when he tried to make a pig." },
      ],
    },
  ],
} satisfies QuizFile
