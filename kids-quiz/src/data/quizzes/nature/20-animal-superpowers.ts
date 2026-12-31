import type { QuizFile } from '../../types'

export default {
  title: 'Animal Superpowers',
  emoji: '🦎',
  blurb: 'Square poo, frozen frogs and other wonderfully weird tricks.',
  questions: [
    {
      q: "Which animal does poo shaped like cubes?",
      hint: "It is a furry digger from Australia.",
      answer: { text: "Wombat", why: "The stretchy walls of its gut squeeze unevenly and make cube shapes. The cubes don't roll away, so they are good for marking its home.", fact: "A wombat's bottom is so tough that it can block its burrow with it to keep out enemies." },
      decoys: [
        { text: "Koala", why: "Koalas do lots of small, oval poos, more than 100 a day.", fact: "Koalas sleep for up to 20 hours a day, because their leafy food gives them so little energy." },
        { text: "Hedgehog", why: "Hedgehog poo is dark and shaped like a little sausage.", fact: "A grown-up hedgehog has about 5,000 spines." },
        { text: "Kangaroo", why: "Kangaroo poo comes in roundish lumps, not neat cubes.", fact: "A newborn kangaroo is only about as big as a jelly bean." },
      ],
    },
    {
      q: "What can a wood frog do in winter that would kill most animals?",
      hint: "It lives in very cold places like Alaska.",
      answer: { text: "Freeze solid and then thaw out", why: "Its heart stops and ice forms in its body. Sugary stuff in its blood protects it until spring.", fact: "When it warms up, the frog's heart starts again first, and soon it hops away." },
      decoys: [
        { text: "Stay underwater without any air", why: "Some frogs do spend winter in ponds, breathing through their skin. The wood frog has a stranger trick.", fact: "Some turtles can take in oxygen through their bottoms while they rest under the ice." },
        { text: "Grow thick fur for the snowy months", why: "Frogs can't grow fur. Only mammals have it.", fact: "A sea otter has up to a million hairs in a patch of skin the size of a postage stamp." },
        { text: "Fly south to a warmer country", why: "Lots of birds do that, but frogs have to stay put.", fact: "The Arctic tern flies from the Arctic to the Antarctic and back every year." },
      ],
    },
    {
      q: "How does a chameleon catch an insect?",
      hint: "The answer is rolled up inside its mouth.",
      answer: { text: "It shoots out a long, sticky tongue", why: "The tongue can be twice as long as its body. It flies out faster than you can blink.", fact: "A chameleon can move each eye by itself, so it can look forwards and backwards at once." },
      decoys: [
        { text: "It spins a web between two branches", why: "Spiders do that. Chameleons sit still and take aim.", fact: "Chameleons change colour mostly to show their mood or to warm up, not just to hide." },
        { text: "It grabs it with its curly tail", why: "Its tail is for holding on to branches, like an extra hand.", fact: "The smallest chameleon could sit on the tip of your finger." },
        { text: "It leaps out and traps it with its feet", why: "Chameleons are slow walkers. Their tongue is the speedy part.", fact: "Chameleons' feet are shaped like mittens, with toes joined in two bundles for gripping twigs." },
      ],
    },
    {
      q: "What can an axolotl do if it loses a leg?",
      hint: "It would be a very handy trick for a broken toy.",
      answer: { text: "Grow a brand-new one", why: "Axolotls can regrow legs, tails and even parts of their heart and brain. Scientists study them to learn how.", fact: "Wild axolotls live only in some canals in Mexico City." },
      decoys: [
        { text: "Swim using its frilly gills", why: "Those feathery frills on its head are for breathing under water, not for swimming.", fact: "Axolotls stay like babies all their lives and hardly ever walk out on to land." },
        { text: "Borrow a shell to hide in", why: "Hermit crabs live in borrowed shells. Axolotls have smooth, soft skin.", fact: "Hermit crabs sometimes line up in order of size, and then all swap shells." },
        { text: "Turn its tail into a leg", why: "Its tail stays a tail, and it doesn't need to swap parts.", fact: "Some lizards drop their tail to escape. It keeps wriggling to distract the hunter." },
      ],
    },
    {
      q: "Why is the skin on a giraffe's legs as tight as a stretchy sock?",
      hint: "Its heart has to push blood a long, long way.",
      answer: { text: "Tight skin stops blood pooling in its feet", why: "A giraffe has strong blood pressure to reach its head. Tight skin on its legs keeps the blood from gathering at the bottom.", fact: "A giraffe has just seven bones in its neck, the same number as you!" },
      decoys: [
        { text: "Tight skin keeps its legs warm at night", why: "African nights can be cool, but the tight skin is all about the blood.", fact: "Giraffes only sleep for a few minutes at a time, often standing up." },
        { text: "Tight skin makes the lions' teeth slip", why: "Giraffe skin is thick, but that isn't why their legs are so tight. A strong kick is the best way to beat a lion.", fact: "A baby giraffe drops nearly two metres to the ground when it's born, and it can stand within an hour." },
        { text: "Tight skin helps it to jump over trees", why: "Giraffes can run fast, but they are not great jumpers.", fact: "A giraffe's tongue is dark purple and as long as your arm." },
      ],
    },
    {
      q: "How does a platypus find its food in muddy water with its eyes shut?",
      hint: "Living things give off tiny amounts of something that also powers a torch.",
      answer: { text: "Its bill senses electricity", why: "When a shrimp moves, its muscles make tiny electric signals. The platypus feels them with its bill.", fact: "A platypus is a mammal, but it lays eggs. The males also have a venomous spike on their back legs." },
      decoys: [
        { text: "Its tail tastes the water", why: "A platypus stores fat in its tail, and uses it to steer.", fact: "When scientists first saw a stuffed platypus, some thought it was a joke, with a duck's beak sewn on." },
        { text: "Its fur glows to light the way", why: "Platypus fur does glow under ultraviolet light, but that doesn't help it to hunt.", fact: "A mother platypus has no nipples. Her milk seeps out on to her tummy." },
        { text: "Its feet feel for wriggling in the mud", why: "Its webbed feet are for paddling and digging. The bill does the finding.", fact: "A platypus has no stomach. Its food goes straight to its gut." },
      ],
    },
    {
      q: "What does a mimic octopus do when it feels in danger?",
      hint: "It would win first prize at a fancy dress party.",
      answer: { text: "Pretends to be a different animal", why: "It changes its shape and stripes to look like a poisonous flatfish, a lionfish or a sea snake.", fact: "An octopus has three hearts, and its blood is blue." },
      decoys: [
        { text: "Puffs itself up into a spiky ball", why: "That's what a pufferfish does. An octopus has no spikes.", fact: "Some pufferfish make beautiful circles in the sand to impress a mate." },
        { text: "Calls for help from its big family", why: "Most octopuses live alone, so there is nobody to call.", fact: "About two thirds of an octopus's brain cells are in its arms." },
        { text: "Snaps its hard shell tightly shut", why: "Clams do that. An octopus has no shell, so it can squeeze through tiny gaps.", fact: "The coconut octopus carries coconut shells about and hides under them." },
      ],
    },
    {
      q: "Why do flamingos often stand on one leg?",
      hint: "Try it yourself. Now imagine it was easier than standing on two!",
      answer: { text: "It takes them hardly any effort", why: "Their leg locks into place, so they can balance without using their muscles. It may keep the other foot warm too.", fact: "What looks like a flamingo's backwards knee is really its ankle." },
      decoys: [
        { text: "Their other leg is much shorter", why: "Both legs are the same length. They swap from one to the other.", fact: "Flamingos eat with their heads upside down." },
        { text: "They want to keep their feathers dry", why: "Standing on two legs would keep their feathers just as dry. They love wading in water.", fact: "A group of flamingos is called a flamboyance." },
        { text: "It helps them to look out for danger", why: "Standing on one leg doesn't help them to see any further. It's for resting.", fact: "Flamingo parents feed their chicks bright red milk, made in their throats." },
      ],
    },
    {
      q: "How can a tiny pistol shrimp stun its prey?",
      hint: "It has one giant claw, and it's really noisy.",
      answer: { text: "It snaps its claw to shoot a bubble", why: "The claw shuts so fast that it makes a bubble. When the bubble bursts, there's a loud bang and a flash of heat.", fact: "Groups of these shrimps are so noisy that they can confuse the sonar on submarines." },
      decoys: [
        { text: "It gives an electric shock like an eel", why: "Electric eels and some rays do that. The shrimp uses a bubble.", fact: "Some pistol shrimps share a burrow with a little fish, which keeps watch for them." },
        { text: "It squirts a cloud of sleepy ink", why: "Octopuses and squid squirt ink to hide. The shrimp makes a bang.", fact: "If a pistol shrimp loses its big claw, its small claw grows into a new big one." },
        { text: "It traps it in a net of sticky slime", why: "The shrimp doesn't make a net. Its snap is powerful enough.", fact: "Some crabs hold a stinging sea anemone in each claw, like boxing gloves." },
      ],
    },
    {
      q: "Which of these animals can sleep with half of its brain while the other half stays awake?",
      hint: "It lives in the sea but must come up to breathe.",
      answer: { text: "Dolphin", why: "A dolphin has to remember to come up for air. One half of its brain rests while the other half keeps watch.", fact: "Dolphins have their own special whistles that work a bit like names." },
      decoys: [
        { text: "Goldfish", why: "Goldfish do rest, but they don't need to come up for air like a dolphin does.", fact: "Goldfish can remember things for months, not just a few seconds." },
        { text: "Tortoise", why: "Tortoises can sleep safely inside their shells, so they don't need to stay half awake.", fact: "A giant tortoise called Jonathan was born in about 1832." },
        { text: "Hamster", why: "Hamsters sleep in cosy burrows with their whole brain.", fact: "A hamster's cheek pouches can stretch all the way back to its hips." },
      ],
    },
  ],
} satisfies QuizFile
