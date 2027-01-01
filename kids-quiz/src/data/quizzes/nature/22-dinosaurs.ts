import type { QuizFile } from '../../types'

export default {
  title: 'Dinosaurs & Prehistoric Giants',
  emoji: '🦖',
  blurb: 'Feathery hunters, giant sloths and clues hidden in stone.',
  questions: [
    {
      q: "Which animals alive today are living dinosaurs?",
      hint: "You might see one on your window sill, eating crumbs.",
      answer: { text: "Birds", why: "Birds came from small, feathery, meat-eating dinosaurs. So a robin is a kind of dinosaur!", fact: "Tyrannosaurus rex is more closely related to a chicken than to a crocodile." },
      decoys: [
        { text: "Crocodiles", why: "Crocodiles are cousins of the dinosaurs, but they belong to a different branch of the family.", fact: "Long ago there was a crocodile relative as long as a bus. It may have eaten dinosaurs." },
        { text: "Lizards", why: "'Dinosaur' means 'terrible lizard', but dinosaurs weren't really lizards.", fact: "Dinosaurs' legs went straight down under them. Lizards' legs stick out to the sides." },
        { text: "Turtles", why: "Turtles lived at the same time as dinosaurs, but they are not dinosaurs.", fact: "A giant sea turtle called Archelon was as long as a car." },
      ],
    },
    {
      q: "What do scientists think killed off the big dinosaurs 66 million years ago?",
      hint: "It came from space and left a giant crater in Mexico.",
      answer: { text: "A huge asteroid hitting the Earth", why: "The crash threw up dust that blocked the sunlight. Plants died, and then many animals had nothing to eat.", fact: "The space rock was about 10 kilometres wide, bigger than Mount Everest is tall." },
      decoys: [
        { text: "Cave people hunting them for food", why: "People came along more than 60 million years after the big dinosaurs died out.", fact: "Tyrannosaurus rex lived closer in time to us than to Stegosaurus." },
        { text: "The whole Earth freezing into ice", why: "It did get dark and chilly after the crash, but ice ages came much later.", fact: "In the time of the dinosaurs, there were forests near the South Pole." },
        { text: "A great flood covering all the land", why: "There were giant waves after the crash, but the main problem was the darkness.", fact: "Small, furry mammals survived, perhaps by hiding in burrows. We are their relatives." },
      ],
    },
    {
      q: "How do we know that some dinosaurs looked after their babies?",
      hint: "Scientists found a place with something that you'd also find in a tree.",
      answer: { text: "Fossil nests with parents or young inside", why: "Some fossils show a dinosaur sitting on its eggs. Others show nests with babies that had been fed.", fact: "Maiasaura was named for this. Its name means 'good mother lizard'." },
      decoys: [
        { text: "Cave paintings of dinosaur families", why: "Cave people painted horses and mammoths. They never met a big dinosaur.", fact: "Some cave paintings were done by blowing paint over a hand, leaving its shape on the wall." },
        { text: "Tooth marks on the bones of babies", why: "Tooth marks would tell us that something had tried to eat them!", fact: "Even the giant long-necked dinosaurs hatched from eggs not much bigger than a football." },
        { text: "Old stories told by the first people", why: "No people were around then, so nobody saw a dinosaur family. Fossils tell us instead.", fact: "The dinosaur Parasaurolophus had a hollow crest that may have worked like a trombone." },
      ],
    },
    {
      q: "What did Triceratops probably use its horns and big frill for?",
      hint: "Think of why a stag has antlers.",
      answer: { text: "Showing off and fighting", why: "Scratches on fossil frills show that they pushed and jabbed at each other, a bit like deer do.", fact: "A Triceratops skull could be longer than a grown-up is tall." },
      decoys: [
        { text: "Digging deep holes for water", why: "Those long horns would be awkward for digging.", fact: "Triceratops had hundreds of teeth, stacked up in rows so that there were always new ones ready." },
        { text: "Catching fish from the river", why: "Triceratops ate plants. It had a beak for snipping them.", fact: "Spinosaurus is the dinosaur that probably ate lots of fish. It had a mouth like a crocodile's." },
        { text: "Carrying branches to its nest", why: "It could have carried things in its beak, but the horns had a different use.", fact: "Triceratops means 'three-horned face'." },
      ],
    },
    {
      q: "What colour were dinosaurs?",
      hint: "A few very special fossils still have clues in their feathers.",
      answer: { text: "Mostly a mystery, but we know a few", why: "Tiny shapes in some fossil feathers show the colour. A small dinosaur called Sinosauropteryx had an orange and white stripy tail.", fact: "A dinosaur called Microraptor had shiny black feathers, like a crow." },
      decoys: [
        { text: "All green, like the ones in old books", why: "Artists used to guess! Now we know that some had stripes and patterns.", fact: "An armoured dinosaur called Borealopelta was reddish-brown on top and lighter below, to help it hide." },
        { text: "All grey, like elephants and rhinos", why: "Some big ones might have been grey, but we don't know for sure.", fact: "A few fossils show dinosaur skin. It was covered in bumpy scales." },
        { text: "All brown, because bones are brown", why: "Fossil bones take their colour from the rock around them, not from the animal.", fact: "In Australia, some fossils have turned into sparkling opal." },
      ],
    },
    {
      q: "What does a scientist who studies fossils do with a bone in the ground?",
      hint: "They use brushes, and they wrap it like a broken arm.",
      answer: { text: "Dig slowly and cover it in plaster", why: "Fossils are easy to break. Scientists brush away the soil and wrap the bone in a hard plaster case to move it.", fact: "It can take years to clean one big skeleton, using tiny tools like a dentist's." },
      decoys: [
        { text: "Pull it out quickly with a digger", why: "Diggers may clear the soil above, but they would smash the bone itself.", fact: "Many big finds are made by people who are just out for a walk." },
        { text: "Wash it out with a very strong hose", why: "A strong hose could break it into pieces. Slow and gentle is best.", fact: "Mary Anning found amazing sea fossils on an English beach. She made one of her first big finds at the age of 12." },
        { text: "Leave it there and draw a picture", why: "They do draw and take photos first, but then they take it to a museum.", fact: "Many skeletons in museums are copies. The real bones are too heavy or too precious." },
      ],
    },
    {
      q: "What was the megalodon?",
      hint: "Its teeth were as big as a grown-up's hand.",
      answer: { text: "A gigantic shark", why: "It swam in warm seas millions of years ago and could grow longer than a bus. It ate whales!", fact: "Sharks lose thousands of teeth in their lives, so people still find megalodon teeth today." },
      decoys: [
        { text: "A flying reptile", why: "The giant flying reptiles were called pterosaurs, and they lived much earlier.", fact: "One pterosaur, Quetzalcoatlus, stood as tall as a giraffe and could fly." },
        { text: "A long-necked dinosaur", why: "The biggest long-necks, such as Patagotitan, lived on land.", fact: "Patagotitan weighed as much as about ten elephants." },
        { text: "A sabre-toothed cat", why: "The famous one is called Smilodon. Its front teeth were almost as long as a school ruler.", fact: "Smilodon could open its mouth twice as wide as a lion can." },
      ],
    },
    {
      q: "Why might Stegosaurus have had big plates along its back?",
      hint: "Peacocks have big tails for a similar reason.",
      answer: { text: "To impress others and control its heat", why: "The plates were full of blood vessels. They may have worked like a flag for showing off, and helped it warm up or cool down.", fact: "The spikes on its tail are called a thagomizer. The name came from a joke in a cartoon!" },
      decoys: [
        { text: "To glide down safely from tall cliffs", why: "Stegosaurus was as heavy as an elephant. It wasn't gliding anywhere!", fact: "Stegosaurus's brain was only about the size of a lime." },
        { text: "To push itself along in the water", why: "It lived on land and munched low plants.", fact: "Dimetrodon had a big sail on its back too, but it wasn't a dinosaur. It lived long before them." },
        { text: "To protect it from falling rocks", why: "The plates were thin and stood upright, so they wouldn't have made a good shield.", fact: "Baby Stegosaurus footprints have been found. They're small enough to fit in your hand." },
      ],
    },
    {
      q: "Woolly mammoths were still alive when people were building something famous. What was it?",
      hint: "It is in a hot desert and has a pointy top.",
      answer: { text: "The pyramids of Egypt", why: "Most mammoths had died out, but a few lived on a cold island near Russia until about 4,000 years ago.", fact: "Woolly mammoths had small ears, so they didn't lose too much heat." },
      decoys: [
        { text: "The Eiffel Tower in Paris", why: "The Eiffel Tower is less than 150 years old. The mammoths were long gone.", fact: "People built huts from mammoth bones in the Ice Age, because there were so few trees." },
        { text: "The first steam railway", why: "Railways came about 200 years ago, thousands of years too late.", fact: "A mammoth's tusks could be longer than a car." },
        { text: "The castles of the knights", why: "Knights lived about 1,000 years ago. Mammoths had been gone for 3,000 years by then.", fact: "Scientists have found mammoth hair, and some of it was ginger." },
      ],
    },
    {
      q: "Megatherium was a prehistoric giant as big as an elephant. Which slow animal is it related to?",
      hint: "Its modern cousin hangs upside down in the rainforest.",
      answer: { text: "The sloth", why: "Megatherium was a giant ground sloth. It walked on land and pulled down branches with its huge claws.", fact: "Giant sloths dug tunnels in South America that are big enough for you to walk through." },
      decoys: [
        { text: "The snail", why: "Snails are slow, but they have no bones. Megatherium had a massive skeleton.", fact: "The biggest land snail can be as long as your foot." },
        { text: "The tortoise", why: "Tortoises had prehistoric giants too, but Megatherium was a furry one.", fact: "An ancient freshwater turtle called Stupendemys had a shell as long as a small car." },
        { text: "The koala", why: "Koalas are from Australia. Megatherium lived in South America.", fact: "Prehistoric Australia had a giant wombat relative as big as a rhino." },
      ],
    },
  ],
} satisfies QuizFile
