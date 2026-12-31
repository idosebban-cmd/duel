import type { QuizFile } from '../../types'

export default {
  title: 'Deep Ocean & Coral Reefs',
  emoji: '🐙',
  blurb: 'Glowing fish, seahorse dads and life in the darkest place on Earth.',
  questions: [
    {
      q: "Why does the anglerfish have a glowing blob dangling in front of its mouth?",
      hint: "What does a person with a fishing rod put on the end of the line?",
      answer: { text: "To tempt other fish to come close", why: "In the dark, small fish swim over to look at the light. Then, snap! They become dinner.", fact: "The light is made by glowing bacteria that live inside the blob." },
      decoys: [
        { text: "To light the way so it doesn't get lost", why: "Its little lamp is too weak to be a torch. It works as bait.", fact: "Only female anglerfish have the light. The males are tiny by comparison." },
        { text: "To warm up the freezing water around it", why: "Light from living things is cold. It doesn't give out heat.", fact: "About three quarters of the animals in open sea water can make their own light." },
        { text: "To warn ships that rocks are close by", why: "That's what lighthouses do. Anglerfish live far too deep for ships to see.", fact: "Some anglerfish can swallow fish that are bigger than they are." },
      ],
    },
    {
      q: "In seahorse families, who carries the babies in a pouch until they are born?",
      hint: "It's not who you might expect.",
      answer: { text: "The dad", why: "The mum puts her eggs in the dad's pouch. He looks after them, then pushes out lots of tiny seahorses.", fact: "Some seahorse dads can have more than 1,000 babies in one go." },
      decoys: [
        { text: "The mum", why: "She makes the eggs, but then she passes them to someone else to look after.", fact: "Many seahorse pairs dance together every morning, and sometimes change colour as they do it." },
        { text: "A helper from the group", why: "Some animals share the babysitting, but seahorses don't. They live in pairs.", fact: "Killer whale grannies help their families to find fish when there isn't much about." },
        { text: "Nobody", why: "Many fish do leave their eggs, but seahorses take good care of theirs.", fact: "Seahorses have no stomach, so they have to eat nearly all the time." },
      ],
    },
    {
      q: "Clownfish live among stinging sea anemones. Why don't they get hurt?",
      hint: "They are covered in something slippery.",
      answer: { text: "Slimy mucus protects their skin", why: "Their special slime stops the anemone from stinging. The fish gets a safe home, and it chases away fish that nibble the anemone.", fact: "All clownfish are born male. The biggest one in the group turns into a female!" },
      decoys: [
        { text: "They have hard scales like armour", why: "Their scales are ordinary. It's the slime that keeps them safe.", fact: "Some fish really are armoured. The boxfish has a hard case like a little box." },
        { text: "They bite off all the stingers first", why: "Then the anemone couldn't protect them! They need those stingers to keep enemies away.", fact: "Sea slugs eat stinging creatures and save the stingers to use for themselves." },
        { text: "They only visit when it is asleep", why: "Clownfish live there day and night.", fact: "Sea anemones look like flowers, but they are animals that eat fish and shrimps." },
      ],
    },
    {
      q: "How big is a jellyfish's brain?",
      hint: "Jellyfish are very, very simple animals.",
      answer: { text: "It hasn't got a brain", why: "Jellyfish have no brain, no heart and no bones. A net of nerves helps them to react to touch and light.", fact: "Jellyfish were in the sea long before the dinosaurs." },
      decoys: [
        { text: "As big as its whole body", why: "It might look a bit like a brain! But a jellyfish is mostly water.", fact: "One kind of jellyfish can turn itself back into a baby when it is hurt or old." },
        { text: "About as big as a walnut", why: "There's no brain in there. The round bell squeezes to push the jellyfish along.", fact: "The lion's mane jellyfish can have tentacles longer than a blue whale." },
        { text: "Tiny, with one in each tentacle", why: "The tentacles have stingers, not brains.", fact: "The box jellyfish has 24 eyes, even though it has no brain." },
      ],
    },
    {
      q: "What is the deepest place in the ocean called?",
      hint: "It is a long, deep crack near an island group in the Pacific.",
      answer: { text: "The Mariana Trench", why: "It is about 11 kilometres deep. If you put Mount Everest in it, the top would still be under water.", fact: "More people have been into space than to the very bottom of this trench." },
      decoys: [
        { text: "The Bermuda Triangle", why: "That is an area of sea famous for spooky stories, but it isn't the deepest.", fact: "Ships don't really disappear more often in the Bermuda Triangle than in other busy seas." },
        { text: "The English Channel", why: "The Channel is quite shallow. You could stand a big church on the bottom, and its tower would poke out.", fact: "Thousands of years ago, people could walk from Britain to France." },
        { text: "The Great Blue Hole", why: "It's a deep, round hole in the sea near Belize, but the trench is far deeper.", fact: "The Great Blue Hole was once a dry cave. The sea rose and its roof fell in." },
      ],
    },
    {
      q: "How do cleaner shrimps and cleaner fish get their food on a coral reef?",
      hint: "Bigger fish queue up and open their mouths wide, like at the dentist.",
      answer: { text: "They nibble pests off bigger fish", why: "The big fish gets clean teeth and skin, and the little cleaner gets a meal. Nobody gets eaten!", fact: "Cleaner fish do a wiggly dance to tell customers that they are open for business." },
      decoys: [
        { text: "They sift out crumbs from the sand", why: "Plenty of sea creatures do that, but the cleaners find their food on other animals.", fact: "Sea cucumbers eat sandy mud and poo out cleaner sand." },
        { text: "They hunt smaller fish after dark", why: "Cleaner fish work in the daytime and sleep at night.", fact: "Parrotfish sleep in a bubble of their own slime, like a sleeping bag." },
        { text: "They scrape paint off sunken ships", why: "Fish do nibble plants on shipwrecks, but cleaners work on other animals.", fact: "Turtles have cleaners too. Fish nibble the green algae off their shells." },
      ],
    },
    {
      q: "Which sea animal has the biggest eyes in the world, about as big as a football?",
      hint: "It lives deep down and has ten long arms and tentacles.",
      answer: { text: "The colossal squid", why: "In the dark, huge eyes catch every scrap of light. They may help it to spot hungry sperm whales coming.", fact: "Nobody filmed a live colossal squid in its deep-sea home until 2025, and that one was just a baby." },
      decoys: [
        { text: "The great white shark", why: "A shark's eyes are much smaller. It finds food with its amazing sense of smell and electricity.", fact: "Sharks don't have bones. Their skeletons are made of bendy stuff, like your ears." },
        { text: "The blue whale", why: "It's the biggest animal ever, but its eyes are only about the size of a grapefruit.", fact: "A blue whale's heart weighs about as much as a small piano." },
        { text: "The giant seahorse", why: "The biggest seahorses are only about as long as your forearm.", fact: "Seahorses can look in two directions at once, because each eye moves by itself." },
      ],
    },
    {
      q: "Around some hot springs on the deep sea floor, there are crowds of animals but no sunlight. What does their food chain start with?",
      hint: "The very smallest living things do the cooking here.",
      answer: { text: "Bacteria that use chemicals", why: "Special bacteria make food from chemicals in the hot water. Giant worms and crabs live off the bacteria.", fact: "Giant tube worms there grow taller than a grown-up and have no mouth." },
      decoys: [
        { text: "Seaweed that grows in the dark", why: "Seaweed needs sunlight, so it can't grow down there.", fact: "Giant kelp near the surface can grow half a metre in a day." },
        { text: "Leaves washed down by rivers", why: "Leaves do reach the sea, but there aren't enough of them to feed a whole crowd.", fact: "A dead whale on the sea floor can feed animals for many years." },
        { text: "Heat from the water itself", why: "The warmth is nice, but animals can't eat heat. Something has to turn it into food.", fact: "The water from some of these springs is hot enough to melt lead." },
      ],
    },
    {
      q: "Why do some corals turn white when the sea gets too warm?",
      hint: "Tiny colourful lodgers live inside healthy coral.",
      answer: { text: "They lose the algae that live inside", why: "Stressed coral pushes out its tiny algae. They gave the coral its colour and most of its food, so it goes pale and hungry.", fact: "If the water cools down soon enough, the algae can come back and the coral can recover." },
      decoys: [
        { text: "They put on white skin like sun cream", why: "Coral does make some of its own sunscreen, but going white means that it's in trouble.", fact: "Some sun creams can harm coral, so people choose reef-safe ones." },
        { text: "They get covered in salt from the sea", why: "Salt stays mixed in the water. The white you see is the coral's own skeleton.", fact: "Coral reefs cover a tiny part of the sea floor, but about a quarter of all sea fish use them." },
        { text: "They fall asleep until it is winter", why: "Corals don't sleep through the year. They need help from their algae.", fact: "Scientists grow baby corals in nurseries and plant them back on the reef." },
      ],
    },
    {
      q: "How does a flying fish escape from a hungry tuna?",
      hint: "Its fins open out like wings.",
      answer: { text: "It leaps out and glides over the waves", why: "It swims very fast, shoots out of the water and spreads its big fins. It can glide further than a football pitch.", fact: "A flying fish was filmed staying in the air for 45 seconds." },
      decoys: [
        { text: "It flaps its fins and flies like a bird", why: "It doesn't flap. It glides like a paper plane.", fact: "Some squid can glide above the water too, by squirting out a jet." },
        { text: "It digs deep down into the soft sand", why: "Flatfish and some eels hide in sand. The flying fish goes up instead!", fact: "Garden eels poke out of the sand in big groups, waving like grass." },
        { text: "It climbs on to a passing turtle", why: "Some small fish do travel with turtles, but this one uses its fins.", fact: "Fish called remoras have a sucker on their heads to hitch rides on sharks and turtles." },
      ],
    },
  ],
} satisfies QuizFile
