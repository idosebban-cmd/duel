import type { QuizFile } from '../../types'

export default {
  title: "Brilliant Birds",
  emoji: "🦉",
  blurb: "Silent hunters, clever crows and nests made of spit.",
  questions: [
    {
      q: "How far round can an owl turn its head?",
      hint: "It can't move its eyes, so its neck has to do the work.",
      answer: { text: "Three quarters of a full circle", why: "An owl can turn its head about 270 degrees. It has twice as many neck bones as you.", fact: "An owl's eyes are long tubes, not balls. That's why they can't roll around." },
      decoys: [
        { text: "Just a little, like people can", why: "We can only turn about a quarter of the way each side. Owls do much better.", fact: "Many owls have one ear higher than the other, which helps them to work out where a sound comes from." },
        { text: "All the way round, again and again", why: "It looks like that, but it stops and swings back the other way.", fact: "Owls swallow mice whole, then cough up the bones and fur in a neat pellet." },
        { text: "Not at all, as its neck is stiff", why: "It's just the opposite. Its neck is super bendy.", fact: "A group of owls is called a parliament." },
      ],
    },
    {
      q: "Which bird is the fastest animal in the world when it dives?",
      hint: "It folds its wings and drops like a stone.",
      answer: { text: "The peregrine falcon", why: "It can dive at over 300 kilometres an hour to catch other birds in the air.", fact: "Peregrines nest on tall buildings in cities, because they're a bit like cliffs." },
      decoys: [
        { text: "The golden eagle", why: "Golden eagles are fast too, but not quite as quick in a dive.", fact: "An eagle can spot a rabbit from more than three kilometres away." },
        { text: "The racing pigeon", why: "Pigeons are very fast in level flight, but falcons dive much quicker.", fact: "One racing pigeon was sold for more than a million pounds." },
        { text: "The ostrich", why: "It's the fastest bird on land, but it can't fly.", fact: "An ostrich's eye is bigger than its brain." },
      ],
    },
    {
      q: "How do birds sleep on a branch without falling off?",
      hint: "Something happens to their toes when they bend their legs.",
      answer: { text: "Their toes lock around the branch", why: "When a bird sits down, its legs bend and its toes curl up tight by themselves. It can't let go until it stands up.", fact: "Ducks at the edge of a sleeping group keep one eye open to watch for danger." },
      decoys: [
        { text: "Their feet are sticky underneath", why: "Their feet aren't sticky. They grip by squeezing.", fact: "Swifts can stay in the air for ten months without landing. They even sleep while they fly." },
        { text: "They wedge themselves in a crack", why: "Some birds do squeeze into holes, but most sleep out on a branch.", fact: "Some weaver birds share a giant nest with over 100 rooms." },
        { text: "They lean on the birds beside them", why: "Some birds snuggle up to keep warm, but a bird alone doesn't fall off either.", fact: "Parrots sometimes sleep hanging upside down." },
      ],
    },
    {
      q: "What does a cuckoo do with its egg?",
      hint: "It's a very sneaky sort of parent.",
      answer: { text: "Lays it in another bird's nest", why: "The other bird hatches it and feeds the baby, even when the chick grows much bigger than she is.", fact: "A cuckoo's egg often matches the colours of the other bird's eggs." },
      decoys: [
        { text: "Buries it in warm sand by the sea", why: "Turtles do that. Cuckoos get another bird to do the work.", fact: "Some birds called megapodes bury their eggs in heaps of rotting leaves that stay warm." },
        { text: "Carries it around under its wing", why: "It would be hard to fly like that!", fact: "Emperor penguins keep their egg on top of their feet." },
        { text: "Sits on it for a whole year", why: "Most small birds' eggs hatch in about two weeks.", fact: "The wandering albatross sits on its egg for about 11 weeks, one of the longest waits of any bird." },
      ],
    },
    {
      q: "Why does a woodpecker not hurt its head when it hammers on a tree?",
      hint: "It has a strong, stiff head, and its brain is very small.",
      answer: { text: "Its skull and brain are built for it", why: "Its skull is strong and stiff, and its brain is so small and snug that the knocks don't harm it.", fact: "A woodpecker's tongue is so long that it wraps around the back of its skull." },
      decoys: [
        { text: "It only pecks soft, rotten wood", why: "Rotten wood is easier, but it drills into hard, living trees too.", fact: "Woodpeckers can peck about 20 times in one second." },
        { text: "It hits the tree quite gently", why: "It hits very hard indeed, many times a second.", fact: "Woodpeckers also drum to send messages, because they don't sing much." },
        { text: "It stops to rest after each peck", why: "It hammers very quickly with no rest in between.", fact: "Acorn woodpeckers store thousands of acorns in holes in a single tree." },
      ],
    },
    {
      q: "How do crows in some cities crack open hard nuts?",
      hint: "They wait for the lights to change.",
      answer: { text: "They drop them for cars to run over", why: "In Japan, crows have been seen putting nuts on the road, then collecting the pieces when it's safe.", fact: "Some crows make hooks out of twigs to pull grubs from holes." },
      decoys: [
        { text: "They wait for the sun to split them", why: "That could take for ever. They've found a quicker way.", fact: "Crows have been known to give gifts to people who feed them." },
        { text: "They squash them with their feet", why: "Their feet aren't strong enough to crush a walnut.", fact: "Crows can work out how to raise the water in a jug by dropping in stones." },
        { text: "They soak them in puddles first", why: "Crows do dip dry food in water, but it won't soften a walnut shell.", fact: "Crows that see a dead crow gather round and call, perhaps to learn about danger." },
      ],
    },
    {
      q: "Why do geese fly in a V shape?",
      hint: "Cyclists do something like this in a race.",
      answer: { text: "It saves energy for those behind", why: "Each bird gets a little lift from the air coming off the wing in front. They take turns at the front, where it's hardest.", fact: "Geese honk as they fly, which may help the group to stay together." },
      decoys: [
        { text: "It lets them hear the leader's calls", why: "They do call to each other, but you can hear a goose from anywhere in the flock.", fact: "Some geese fly between Siberia and Britain each year." },
        { text: "It scares away hunting eagles", why: "Being in a group helps to keep them safe, but that isn't why it's a V.", fact: "Young geese learn the route by flying with their parents." },
        { text: "It helps them all to stay dry in rain", why: "Their oily feathers keep them dry.", fact: "People have taught young geese the way south by flying a tiny plane in front of them." },
      ],
    },
    {
      q: "What is a swiftlet's nest made from?",
      hint: "Some people make it into soup.",
      answer: { text: "Its own spit", why: "The bird's sticky spit dries hard, like glue. It builds its nest on cave walls in South-East Asia.", fact: "Bird's nest soup is one of the most expensive foods in the world." },
      decoys: [
        { text: "Wet sand", why: "Flamingos build mud towers for their nests, but swiftlets use something else.", fact: "House martins make nests from about 1,000 little balls of mud." },
        { text: "Old bones", why: "Kingfishers' nest tunnels do end up with fish bones in them.", fact: "The bee hummingbird's nest is so small that its eggs are the size of coffee beans." },
        { text: "Dry leaves", why: "The tailorbird sews leaves together to make a nest, but the swiftlet doesn't use any.", fact: "Bald eagles add to their nests every year. One weighed more than a car." },
      ],
    },
    {
      q: "How does a male bowerbird try to win a mate?",
      hint: "He's an artist, and he loves collecting.",
      answer: { text: "He builds and decorates a display", why: "He makes a little arch of sticks and lays out flowers, shells, berries or bottle tops. Some like only blue things.", fact: "Bowerbirds sometimes steal decorations from each other." },
      decoys: [
        { text: "He shows off how high he can fly", why: "Some birds do win mates with daring flights, but this one stays on the ground.", fact: "The secretary bird stamps on snakes with its long legs." },
        { text: "He brings her the biggest fish", why: "Kingfishers and terns do give fish as presents, but this one prefers to decorate.", fact: "Male Gentoo penguins give pebbles as presents." },
        { text: "He sings the same note all night", why: "He does make sounds, and can copy other noises, but the display matters most.", fact: "The lyrebird can copy chainsaws, cameras and car alarms." },
      ],
    },
    {
      q: "What makes a kiwi, from New Zealand, such an odd bird?",
      hint: "It snuffles about in the dark.",
      answer: { text: "It has nostrils at the tip of its beak", why: "It sniffs out worms at night. It can't fly, and its feathers are more like hair.", fact: "A kiwi's egg is huge. It fills most of the mother's body." },
      decoys: [
        { text: "It has no wings or tail at all", why: "It does have wings, but they're tiny and hidden under its feathers.", fact: "New Zealand also has a parrot that can't fly, called the kakapo." },
        { text: "It lives under water all day", why: "It lives in burrows in the forest.", fact: "Kiwi fruit was named after the bird, because it's small, brown and fuzzy." },
        { text: "It eats nothing but flowers", why: "It eats worms, bugs and berries.", fact: "The moa was a giant bird in New Zealand, taller than a door. It died out about 600 years ago." },
      ],
    },
  ],
} satisfies QuizFile
