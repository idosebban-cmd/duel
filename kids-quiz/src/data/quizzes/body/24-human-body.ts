import type { QuizFile } from '../../types'

export default {
  title: 'Amazing Human Body',
  emoji: '🧠',
  blurb: 'Hiccups, goosebumps and why your fingers wrinkle in the bath.',
  questions: [
    {
      q: "What makes you hiccup?",
      hint: "There's a big, stretchy muscle under your lungs that helps you breathe.",
      answer: { text: "Your breathing muscle twitches", why: "The muscle is called the diaphragm. When it jerks, you gulp in air, and a little flap in your throat snaps shut: hic!", fact: "One American man had hiccups for 68 years." },
      decoys: [
        { text: "Your heart skips one of its beats", why: "Your heart keeps going as normal. The jerk comes from a muscle under your lungs.", fact: "Your heart beats about 100,000 times every day." },
        { text: "Your tummy is asking for more food", why: "A hungry tummy rumbles instead. Eating too fast can set off hiccups, though.", fact: "A tummy rumble is the sound of air and juices being squeezed along." },
        { text: "Your tongue gets stuck for a moment", why: "Your tongue has nothing to do with it. The 'hic' comes from your throat.", fact: "Babies can hiccup before they are even born." },
      ],
    },
    {
      q: "Why do you get goosebumps when you're cold?",
      hint: "Think about what a cat's fur does when it is cold or frightened.",
      answer: { text: "Tiny muscles pull your hairs up", why: "Fluffed-up fur traps warm air on a furry animal. We don't have enough hair for it to work well, but our bodies still try.", fact: "You have about as many hairs on your body as a chimpanzee, but yours are much finer." },
      decoys: [
        { text: "Your skin is starting to freeze", why: "It feels chilly, but your skin is nowhere near frozen.", fact: "Your skin is your body's biggest organ. A grown-up's could cover a single bed." },
        { text: "Little air bubbles form in your skin", why: "There's no air in there. The bumps are made by muscles at the bottom of each hair.", fact: "Beautiful music gives some people goosebumps too." },
        { text: "Your blood is getting thicker", why: "Blood moves away from your skin when you're cold, but it doesn't make bumps.", fact: "All your blood vessels in one long line would stretch for thousands of kilometres." },
      ],
    },
    {
      q: "Who usually has more bones: a baby or a grown-up?",
      hint: "Some of the bones join together as you get bigger.",
      answer: { text: "A baby", why: "A newborn has up to about 300 bony parts. As you grow, some join up, and grown-ups end up with 206.", fact: "More than half of a grown-up's bones are in the hands and feet." },
      decoys: [
        { text: "A grown-up", why: "It sounds right, but grown-ups have fewer. Theirs are just bigger.", fact: "The smallest bone in your body is in your ear. It's smaller than a grain of rice." },
        { text: "They have exactly the same number", why: "The number changes as you grow, because some bones join together.", fact: "The strongest and longest bone is your thigh bone." },
        { text: "It depends on how tall you are", why: "Tall people have longer bones, not more of them.", fact: "You're a tiny bit taller in the morning than at night, because your back squashes down in the day." },
      ],
    },
    {
      q: "Why do your fingers go wrinkly after a long bath?",
      hint: "Think about the pattern on a car's tyres.",
      answer: { text: "To help you grip wet things", why: "Your nerves make the skin fold up. The wrinkles let water run away, a bit like the grooves in a tyre.", fact: "If the nerves in a finger are damaged, it doesn't go wrinkly in water. That's how doctors knew it wasn't just soggy skin." },
      decoys: [
        { text: "Because the soap has shrunk your skin", why: "It happens in plain water too, with no soap at all.", fact: "Soap has a clever shape. One end grabs grease and the other end grabs water." },
        { text: "Because water is leaking out of you", why: "Water isn't pouring out of your fingers. Your body is making the wrinkles on purpose.", fact: "More than half of your body is water." },
        { text: "To let your skin breathe in the water", why: "Frogs can breathe through their skin, but people need their lungs.", fact: "Your fingerprints are different from everyone else's, even if you have an identical twin." },
      ],
    },
    {
      q: "What is your body busy doing while you're asleep?",
      hint: "It isn't having the night off!",
      answer: { text: "Growing, mending and sorting memories", why: "Your body makes growing chemicals, fixes little cuts, and your brain files away what you learned.", fact: "You spend about a third of your whole life asleep." },
      decoys: [
        { text: "Resting, with your brain switched off", why: "Your brain never switches off. In dreams, it's almost as busy as when you're awake.", fact: "Most people have several dreams every night, but forget nearly all of them." },
        { text: "Storing up air for the next day", why: "You can't store air. You breathe all night long.", fact: "You take about 20,000 breaths every day." },
        { text: "Filling up your muscles with water", why: "You actually lose a bit of water as you sleep, just by breathing.", fact: "You nearly always stay still in dreams, because your brain stops your arms and legs from acting them out." },
      ],
    },
    {
      q: "What's the job of the sticky snot in your nose?",
      hint: "Think about what a spider's web does.",
      answer: { text: "Trapping dust and germs", why: "Snot catches dirt before it gets to your lungs. Then tiny hairs sweep it away to your throat.", fact: "You make about a big bottle of snot every day, and you swallow most of it without noticing." },
      decoys: [
        { text: "Keeping your brain cool", why: "Your brain is kept cool by your blood. Snot stays in your nose.", fact: "Your brain uses about a fifth of all your energy." },
        { text: "Helping you to smell better", why: "A bit of dampness does help, but too much snot blocks your smell. Its main job is to guard your lungs.", fact: "When your nose is blocked, food doesn't taste of much, because taste needs smell." },
        { text: "Gluing your nose hairs together", why: "The hairs work best when they are free to wave and catch things.", fact: "A sneeze can shoot thousands of tiny drops across a room." },
      ],
    },
    {
      q: "Why does it hurt when you bite your tongue but not when you cut your hair?",
      hint: "Your tongue has something in it that sends messages to your brain.",
      answer: { text: "Hair has no nerves", why: "Nerves carry pain messages to your brain. Your tongue is full of them, but the hair that you can see isn't alive.", fact: "Hair and fingernails are made from the same stuff as a rhino's horn." },
      decoys: [
        { text: "Hair is too thin to hurt", why: "Thin things can hurt. It's having no nerves that matters.", fact: "Your hair grows about one centimetre every month." },
        { text: "Your tongue is much weaker", why: "Your tongue is strong. It's working all the time when you talk and eat.", fact: "Your tongue print is as special to you as your fingerprint." },
        { text: "Scissors are softer than teeth", why: "Scissors are made of hard metal! It's the hair that can't feel.", fact: "The hard coat on your teeth is the hardest stuff in your whole body." },
      ],
    },
    {
      q: "Why does a cut stop bleeding after a while?",
      hint: "Your blood can make its own plaster.",
      answer: { text: "Tiny bits in the blood plug the hole", why: "Little pieces called platelets stick together and make a net. It dries into a scab while new skin grows underneath.", fact: "One drop of blood has millions of red blood cells in it." },
      decoys: [
        { text: "All the blood near the cut runs out", why: "Blood keeps flowing round your body. The hole gets blocked up.", fact: "Your heart sends blood all the way round your body in about one minute." },
        { text: "The air turns the blood into skin", why: "Air dries the scab, but the new skin is made by your body from below.", fact: "Horseshoe crabs have blue blood that helps scientists to test medicines." },
        { text: "The bone underneath soaks it all up", why: "Bones don't mop up blood. In fact, many of your bones make new blood inside!", fact: "Your body makes about two million red blood cells every second." },
      ],
    },
    {
      q: "Why do you blink so often?",
      hint: "Windscreen wipers do the same job for a car.",
      answer: { text: "To keep your eyes clean and wet", why: "Each blink spreads a thin layer of tears over your eye and wipes away dust.", fact: "You blink about 15 times a minute, but less when you stare at a screen." },
      decoys: [
        { text: "To give your brain a quick sleep", why: "A blink is much too short for a sleep. It's over in less than half a second.", fact: "Your brain fills in the gap, so you don't notice the world going dark when you blink." },
        { text: "To let the light out of your eyes", why: "Light goes into your eyes, not out. That's how you see.", fact: "The picture at the back of your eye is upside down. Your brain turns it the right way up." },
        { text: "To push your eyelashes into place", why: "Eyelashes help to keep out dust, but they don't need pushing about.", fact: "A tiny pink lump in the corner of your eye is left over from a third eyelid." },
      ],
    },
    {
      q: "Why do your baby teeth fall out?",
      hint: "Your mouth is growing, but teeth can't get any bigger.",
      answer: { text: "Bigger teeth push up from below", why: "Your grown-up teeth press on the roots of the baby teeth. The roots melt away and the tooth goes wobbly.", fact: "Your grown-up teeth were already forming in your gums when you were a baby." },
      decoys: [
        { text: "They get worn down by chewing", why: "Teeth do wear a little, but baby teeth fall out to make room.", fact: "Rabbits' teeth never stop growing. They wear them down by munching." },
        { text: "They dry up as you get older", why: "It isn't about drying. The new tooth underneath is pushing for space.", fact: "In lots of countries, it's a little mouse, not a fairy, that comes for your tooth." },
        { text: "They turn into part of your jaw", why: "They come right out! But the roots do get absorbed by your body.", fact: "Elephants get six sets of big chewing teeth in their lives. We only get two sets." },
      ],
    },
  ],
} satisfies QuizFile
