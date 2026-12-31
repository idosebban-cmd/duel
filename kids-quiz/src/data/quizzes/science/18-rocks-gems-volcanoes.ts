import type { QuizFile } from '../../types'

export default {
  title: 'Rocks, Gems & Volcanoes',
  emoji: '🌋',
  blurb: 'Floating stones, melted rock and treasure from deep below.',
  questions: [
    {
      q: "Which rock is so full of holes that it can float on water?",
      hint: "People sometimes use it to rub rough skin off their feet.",
      answer: { text: "Pumice", why: "Pumice is frothy lava that cooled quickly. The gas bubbles got trapped inside, so it is very light.", fact: "After an undersea eruption, huge rafts of floating pumice can drift across the ocean." },
      decoys: [
        { text: "Marble", why: "Marble is heavy and smooth. It would sink straight away.", fact: "Marble starts out as limestone, then gets squashed and baked deep underground." },
        { text: "Slate", why: "Slate splits into flat sheets that are great for roofs, but it sinks.", fact: "Children used to do their school work on pieces of slate instead of paper." },
        { text: "Flint", why: "Flint is hard and heavy. Stone Age people chipped it to make sharp tools.", fact: "Hit flint against steel and you get sparks. That's how people used to light fires." },
      ],
    },
    {
      q: "What is the difference between magma and lava?",
      hint: "It's the same stuff. It only depends on where it is.",
      answer: { text: "Magma is below ground, lava is above", why: "Melted rock is called magma while it's under the ground. When it comes out of a volcano, we call it lava.", fact: "Lava can be more than ten times hotter than boiling water." },
      decoys: [
        { text: "Magma is cold and lava is hot", why: "Both are very hot. In fact, magma is usually a bit hotter.", fact: "The middle of the Earth is about as hot as the surface of the Sun." },
        { text: "Magma is black and lava is orange", why: "Both glow when they are hot. Lava turns black as it cools down.", fact: "A volcano in Indonesia sometimes shows electric blue flames at night. They come from burning gas." },
        { text: "Magma is runny and lava is thick", why: "Either one can be runny or thick. It depends on what's mixed in.", fact: "Most lava moves slowly enough that you could walk away from it." },
      ],
    },
    {
      q: "What are diamonds made of?",
      hint: "It's the same stuff that is in the middle of your pencil.",
      answer: { text: "Carbon", why: "Deep in the Earth, heat and a huge squeeze pack carbon so tightly that it becomes a very hard, clear crystal.", fact: "Diamonds reached the surface long ago, carried up by special fast volcanoes." },
      decoys: [
        { text: "Glass", why: "Cut glass looks sparkly, but a diamond can scratch it easily.", fact: "Some saws and dentists' drills have tiny diamonds on them, to cut through hard things." },
        { text: "Ice", why: "Diamonds are sometimes nicknamed 'ice', but they never melt in your hand.", fact: "Scientists think it might rain diamonds deep inside Neptune and Uranus." },
        { text: "Silver", why: "Silver is a shiny metal. It's often used to hold gems in a ring.", fact: "Silver slowly turns black in air, so it needs polishing." },
      ],
    },
    {
      q: "How do most fossils form?",
      hint: "It helps if the animal is buried quickly.",
      answer: { text: "Bones get buried and slowly turn to rock", why: "Mud covers the bones. Over a very long time, minerals from water fill them in, until they are stone.", fact: "Poo can become a fossil too! It's called a coprolite, and it shows what dinosaurs ate." },
      decoys: [
        { text: "Ancient people carved them in stone", why: "Ancient people did carve animals, but fossils are real remains from living things.", fact: "Some old stories about giants and dragons may have started when people found huge fossil bones." },
        { text: "Animals freeze solid in very hard ice", why: "Frozen mammoths have been found, but most fossils are rock.", fact: "A frozen baby mammoth called Lyuba still had milk in her tummy after about 42,000 years." },
        { text: "Rocks grow into the shape of animals", why: "Some rocks do look like animals by accident, but a fossil comes from a real one.", fact: "Fossil seashells have been found near the top of Mount Everest." },
      ],
    },
    {
      q: "What makes a volcano erupt with a big bang?",
      hint: "Think of shaking a bottle of fizzy drink and then taking off the lid.",
      answer: { text: "Gas bubbles trapped in thick magma", why: "The gas wants to escape. If the magma is sticky, the push builds up until it all bursts out.", fact: "When Krakatoa erupted in 1883, people heard it almost 5,000 kilometres away." },
      decoys: [
        { text: "Heavy rain filling the top of it", why: "Water can make steam explosions, but most big eruptions are powered by gas in the magma.", fact: "Some sleeping volcanoes have beautiful lakes in their craters." },
        { text: "The Sun heating up its sides", why: "The Sun warms the outside a bit, but the real heat comes from deep in the Earth.", fact: "Space has volcanoes too. Some icy moons shoot out water instead of lava." },
        { text: "Rocks at the top rolling back inside", why: "Falling rocks don't cause the blast. The push comes from below.", fact: "Volcanic ash isn't soft like ash from a bonfire. It's made of tiny bits of rock and glass." },
      ],
    },
    {
      q: "What do you often find if you crack open a geode, a dull round rock?",
      hint: "It looks plain on the outside, but there is a glittery surprise.",
      answer: { text: "A hollow lined with crystals", why: "Water with minerals seeped into a hole in the rock. The crystals grew inside, very slowly.", fact: "One giant geode in Spain is so big that several people can stand inside it." },
      decoys: [
        { text: "A small pool of warm lava", why: "Lava would have cooled into rock long ago.", fact: "Obsidian is lava that cooled so fast that it turned to black glass. Its edges are super sharp." },
        { text: "A sleeping insect from long ago", why: "Insects do get trapped in amber, which is hard tree sap, not in geodes.", fact: "A piece of amber was found with a feathery dinosaur tail inside it." },
        { text: "A lump of solid gold", why: "Gold turns up in rivers and in cracks in rocks. Geodes have crystals.", fact: "Gold is so soft that a small lump can be hammered into a sheet as big as a room." },
      ],
    },
    {
      q: "How did the islands of Hawaii get there?",
      hint: "Look at what comes out of the mountains there.",
      answer: { text: "Volcanoes built them up from the sea bed", why: "Lava piled up under the water, layer after layer, until it poked out above the waves.", fact: "Measured from the sea floor, the Hawaiian volcano Mauna Kea is taller than Mount Everest." },
      decoys: [
        { text: "They broke off the side of America", why: "Hawaii is thousands of kilometres from America, and it's made of volcano rock.", fact: "Hawaii moves a few centimetres closer to Japan every year." },
        { text: "Coral grew until it reached the air", why: "Some small, flat islands are built by coral, but Hawaii has tall mountains.", fact: "Hawaii has beaches with black sand, and even one with green sand." },
        { text: "People piled up rocks to live on", why: "The islands were there for millions of years before any people arrived.", fact: "The first people to reach Hawaii sailed there in canoes, using the stars to find their way." },
      ],
    },
    {
      q: "Rubies and sapphires look very different. What is the surprising truth about them?",
      hint: "They are like twins wearing different coloured clothes.",
      answer: { text: "They are the same kind of stone", why: "Both are a mineral called corundum. Tiny bits of other stuff turn it red for ruby, or blue for sapphire.", fact: "Sapphires can be pink, yellow or green as well as blue." },
      decoys: [
        { text: "They both come from inside oysters", why: "It's pearls that come from oysters. Rubies and sapphires form in rock.", fact: "A pearl starts when something irritating gets inside a shell. The oyster covers it in shiny layers." },
        { text: "They both glow in the dark at night", why: "They need light to sparkle. In total darkness you wouldn't see them.", fact: "Many rubies do glow bright red under ultraviolet light." },
        { text: "They are both softer than chalk", why: "They are super hard. Only a few things, like diamond, can scratch them.", fact: "Clear man-made sapphire is used to cover some watches and phone cameras." },
      ],
    },
    {
      q: "How does a rough rock turn into a smooth, round pebble?",
      hint: "Visit a river or a beach and listen to the clattering.",
      answer: { text: "It bumps against other rocks in water", why: "Rivers and waves roll stones about for years. The corners get knocked off, little by little.", fact: "The smaller bits that get knocked off can end up as sand." },
      decoys: [
        { text: "It melts a little in the hot sunshine", why: "Sunshine isn't nearly hot enough to melt a rock.", fact: "In Death Valley, heavy rocks slide across a flat lake bed. Thin ice and wind push them along." },
        { text: "Fish and crabs polish it with sand", why: "Sea creatures don't polish stones. Moving water does the work.", fact: "Male Adélie penguins pick out good pebbles for their nests, and sometimes steal them from the neighbours." },
        { text: "Frost and ice slowly sand it smooth", why: "Ice usually cracks rocks and leaves sharp, jagged edges.", fact: "Some dinosaurs swallowed stones to help grind up the plants in their tummies." },
      ],
    },
    {
      q: "Why do people live and farm close to volcanoes, even though it can be dangerous?",
      hint: "Think about what plants like.",
      answer: { text: "The soil is brilliant for growing food", why: "Old lava and ash break down into rich soil, packed with the things that plants need.", fact: "Scientists watch volcanoes day and night. They look for little earthquakes and bulging ground." },
      decoys: [
        { text: "The volcano keeps their houses warm", why: "Volcanoes don't heat the houses around them. But in some places, hot water from underground does.", fact: "In Iceland, people bake bread by burying it in the hot ground." },
        { text: "The land there never has earthquakes", why: "Volcano areas often have more earthquakes, not fewer.", fact: "About three quarters of the world's volcanoes are in a loop around the Pacific Ocean called the Ring of Fire." },
        { text: "The ash scares the wild animals away", why: "Animals live there too. They like the plants that grow on the rich soil.", fact: "In 1943 a volcano began to grow in a farmer's cornfield in Mexico. In a year it was taller than the Eiffel Tower." },
      ],
    },
  ],
} satisfies QuizFile
