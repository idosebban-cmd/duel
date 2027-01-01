import type { QuizFile } from '../../types'

export default {
  title: 'How Food Is Made',
  emoji: '🍫',
  blurb: 'Chocolate trees, holey cheese and the science in your kitchen.',
  questions: [
    {
      q: "What makes bread dough puff up?",
      hint: "It's alive, but it's too small to see.",
      answer: { text: "Yeast burping out gas", why: "Yeast is a tiny fungus. It eats sugar in the dough and gives off gas bubbles that get trapped and make it rise.", fact: "One small packet of yeast has billions of living cells in it." },
      decoys: [
        { text: "Salt growing when it is warm", why: "Salt adds taste, but it doesn't grow. Too much salt actually slows the rising.", fact: "Salt used to be so precious that wars were fought over it." },
        { text: "Air blown in by the baker", why: "Kneading adds a little air, but it's the yeast that does the puffing.", fact: "The bubbles are what leave the holes in a slice of bread." },
        { text: "Flour soaking up the oven's heat", why: "Heat helps the bubbles to swell, but the gas comes from something in the mix.", fact: "In Ancient Egypt, some workers were paid in bread." },
      ],
    },
    {
      q: "What does chocolate start out as?",
      hint: "It grows inside a big, colourful pod on a tree.",
      answer: { text: "Seeds from a cacao tree", why: "The seeds are left to ferment, then dried, roasted and ground up. After that, sugar and sometimes milk are added.", fact: "The Aztecs used cacao beans as money." },
      decoys: [
        { text: "Sap from a rubber tree", why: "Rubber tree sap is used for tyres and gloves. You wouldn't want to eat it!", fact: "Fresh cacao seeds are covered in white pulp that tastes a bit like lemon." },
        { text: "Roots of a jungle plant", why: "Chocolate doesn't come from a root. It grows in pods on tree trunks.", fact: "Carrots used to be mostly purple, white or yellow. Orange ones came later." },
        { text: "Leaves of the vanilla plant", why: "Vanilla is often added to chocolate, but it comes from the pods of an orchid.", fact: "Vanilla flowers are often pollinated by hand, one by one." },
      ],
    },
    {
      q: "How do bees turn runny nectar into thick honey?",
      hint: "They need to get rid of lots of water.",
      answer: { text: "They fan it with their wings", why: "Bees pass nectar from mouth to mouth, then put it in the honeycomb. They fan it until most of the water has dried off.", fact: "Bees visit about two million flowers to make one jar of honey." },
      decoys: [
        { text: "They leave it to bake in the sun", why: "The honeycomb is inside the dark hive, out of the sun.", fact: "Bees keep the middle of the hive at about 35 degrees all year round." },
        { text: "They mix in their own soft wax", why: "Wax is used to build the comb and to put a lid on it, not to thicken honey.", fact: "The six-sided shape of honeycomb holds the most honey for the least wax." },
        { text: "They squash it flat with their feet", why: "Squashing wouldn't get the water out. They use a breeze instead.", fact: "Honey can taste of lavender, orange or heather, depending on which flowers the bees visited." },
      ],
    },
    {
      q: "Where do the holes in Swiss cheese come from?",
      hint: "It's the same sort of thing that makes bread puffy.",
      answer: { text: "Bubbles of gas trapped inside", why: "Friendly bacteria in the cheese give off gas as it ripens. The gas makes round holes, which are called eyes.", fact: "Tiny specks of hay in the milk help the bubbles to start. When milk became cleaner, the holes got smaller!" },
      decoys: [
        { text: "A machine that pokes it with rods", why: "Some blue cheeses are poked with needles to let air in, but Swiss cheese makes its own holes.", fact: "The blue bits in blue cheese are a safe kind of mould." },
        { text: "Mice that nibble it in the cellar", why: "That's just in cartoons! Cheese makers keep mice well away.", fact: "It takes about 10 litres of milk to make one kilogram of hard cheese." },
        { text: "Drops of water that dry up inside", why: "Cheese does lose water as it gets older, but that makes it harder, not holey.", fact: "Some Italian banks keep big wheels of Parmesan cheese in their vaults." },
      ],
    },
    {
      q: "What makes popcorn pop?",
      hint: "There's a tiny drop of something hidden inside each kernel.",
      answer: { text: "Water inside turning to steam", why: "Heat turns the drop of water to steam. It pushes harder and harder until the shell bursts and the soft inside puffs out.", fact: "A piece of popcorn can jump about as high as a one-year-old child." },
      decoys: [
        { text: "Oil in the pan catching fire", why: "Nothing should catch fire! Popcorn even pops in hot air, with no oil.", fact: "People have eaten popcorn for thousands of years. Very old popped corn has been found in Peru." },
        { text: "A baby corn plant growing fast", why: "The seed isn't growing. The heat makes it burst.", fact: "The kernels that never pop have a nickname: old maids." },
        { text: "Sugar that melts and goes bang", why: "Popcorn is mostly starch, and the bang comes from something else.", fact: "Popcorn makers call the shapes 'butterfly' and 'mushroom'." },
      ],
    },
    {
      q: "What is the secret of soft ice cream that isn't one hard, icy lump?",
      hint: "You can't see this ingredient, and it's free.",
      answer: { text: "Lots of air is stirred in", why: "Churning mixes in tiny air bubbles and keeps the ice crystals small. That makes it light and creamy.", fact: "Before freezers, people made ice cream with ice and salt. Salt makes ice get even colder." },
      decoys: [
        { text: "It is kept warm in the shop", why: "It's kept very cold, or it would turn into a puddle.", fact: "You get 'brain freeze' when something very cold touches the roof of your mouth." },
        { text: "It is made with hot butter", why: "Cream has fat in it that helps, but hot butter isn't the secret.", fact: "You can turn cream into butter just by shaking it in a jar." },
        { text: "It is cut into very thin slices", why: "It's scooped or squirted, not sliced. The secret goes in while it's freezing.", fact: "In Turkey there is a stretchy ice cream so chewy that you can eat it with a knife and fork." },
      ],
    },
    {
      q: "Why do onions make you cry when you chop them?",
      hint: "Something floats up from the onion to your face.",
      answer: { text: "They let out a stinging gas", why: "Cutting an onion mixes its chemicals and makes a gas. When it reaches your eyes, tears come to wash it away.", fact: "Chilling the onion first can help, because less gas floats up." },
      decoys: [
        { text: "They squirt salt in your eyes", why: "It isn't salt. Your tears are salty, though!", fact: "You make three kinds of tears: for keeping eyes wet, for washing things out, and for feelings." },
        { text: "They have tiny invisible hairs", why: "Some plants, like nettles, have stinging hairs, but onions don't.", fact: "Nettles lose their sting when you cook them, and people make soup from them." },
        { text: "They have a very strong smell", why: "The strong smell isn't what stings. It's a gas that gets into your eyes.", fact: "Workers on the pyramids in Egypt ate lots of onions, garlic and bread." },
      ],
    },
    {
      q: "Which of these grows under the ground?",
      hint: "You might find it in your sandwich, and its plant is related to peas.",
      answer: { text: "Peanuts", why: "The peanut plant flowers above the soil, then pushes its stalks down so the pods grow underground.", fact: "Peanuts aren't really nuts. They belong to the same family as beans." },
      decoys: [
        { text: "Pineapples", why: "A pineapple grows in the middle of a spiky plant, just above the ground.", fact: "A pineapple takes about two years to grow." },
        { text: "Pumpkins", why: "Pumpkins sit on top of the soil on long, trailing stems.", fact: "The heaviest pumpkins weigh more than a car." },
        { text: "Olives", why: "Olives grow on trees. People shake the branches to make them fall.", fact: "Olives straight from the tree taste horribly bitter. They have to be soaked first." },
      ],
    },
    {
      q: "What is spaghetti mostly made from?",
      hint: "A golden plant that sways in fields and is ground into powder.",
      answer: { text: "Wheat flour and water", why: "Hard wheat is ground up, mixed with water, pushed through little holes and dried.", fact: "In 1957 a BBC joke for April Fools' Day showed people picking spaghetti from trees. Lots of viewers believed it!" },
      decoys: [
        { text: "Rice flour and milk", why: "Rice flour makes some Asian noodles, but spaghetti is made from wheat.", fact: "People in Asia have eaten noodles for thousands of years. A 4,000-year-old bowl was found in China." },
        { text: "Mashed potato and egg", why: "Potato is used to make gnocchi, which are little Italian dumplings.", fact: "Potatoes first came from the mountains of South America." },
        { text: "Dried cheese and oil", why: "Cheese goes on top! The strands themselves are made from a grain.", fact: "There are more than 300 shapes of pasta, including bow ties, wheels and little ears." },
      ],
    },
    {
      q: "Why does an egg go hard when you boil it?",
      hint: "Tangled strings are happening inside.",
      answer: { text: "Heat makes its proteins tangle up", why: "Raw egg has lots of tiny folded strings called proteins. Heat unfolds them, and they knot together into a solid.", fact: "To tell if an egg is boiled, spin it. A boiled egg spins fast, but a raw one wobbles." },
      decoys: [
        { text: "All its water leaks out of the shell", why: "Nearly all of the water stays inside. A boiled egg is still quite wet.", fact: "A fresh egg sinks in water, but an old egg floats." },
        { text: "The shell melts into the middle", why: "The shell stays on the outside until you peel it.", fact: "An ostrich egg weighs as much as about 24 hen's eggs." },
        { text: "The yolk dries out into a powder", why: "A very hard yolk can be crumbly, but it isn't dry. Something else makes it solid.", fact: "Hens can lay brown, white, blue or green eggs. They all taste the same." },
      ],
    },
  ],
} satisfies QuizFile
