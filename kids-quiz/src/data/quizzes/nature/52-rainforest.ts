import type { QuizFile } from '../../types'

export default {
  title: "Rainforest Animals",
  emoji: "🦥",
  blurb: "Slow sloths, poison frogs and ants that march in armies.",
  questions: [
    {
      q: "Why are some tiny rainforest frogs so brightly coloured?",
      hint: "It's like a big red warning sign.",
      answer: { text: "To warn that they are poisonous", why: "Bright blue, yellow or red says, 'Don't eat me!' Some have enough poison to kill several people.", fact: "In zoos, these frogs aren't poisonous, because the poison comes from the insects they eat in the wild." },
      decoys: [
        { text: "To hide among the bright flowers", why: "They want to be seen! Green frogs are the ones that hide.", fact: "The glass frog has a see-through tummy. You can watch its heart beat." },
        { text: "To show that they are still young", why: "The colours stay when they're grown up.", fact: "Some poison frog mums carry their tadpoles up tall trees to tiny pools in plants." },
        { text: "To soak up more of the sunshine", why: "It's shady on the forest floor. The colours are a message.", fact: "One of the world's smallest frogs could sit on your little fingernail." },
      ],
    },
    {
      q: "How often does a sloth come down from its tree to poo?",
      hint: "It's very good at waiting.",
      answer: { text: "About once a week", why: "Sloths climb down slowly, go at the foot of the tree, and climb back up. They can lose a third of their weight in one go!", fact: "Green algae grow in a sloth's fur, and that helps it to hide." },
      decoys: [
        { text: "About once an hour", why: "Everything in a sloth's body is slow, even its tummy.", fact: "A sloth can take weeks to digest one meal." },
        { text: "About once a year", why: "That would be too long, even for a sloth.", fact: "Sloths are surprisingly good swimmers." },
        { text: "About ten times a day", why: "Birds and mice go that often, but not sloths.", fact: "Three-toed sloths have extra neck bones, so they can turn their heads almost right round." },
      ],
    },
    {
      q: "What do army ants do that is so unusual?",
      hint: "They don't need wood or leaves to build this.",
      answer: { text: "They make a nest out of their own bodies", why: "Hundreds of thousands of ants hold on to each other to make walls and rooms around the queen.", fact: "They also make living bridges, so that others can cross gaps." },
      decoys: [
        { text: "They farm fungus deep underground", why: "That's leafcutter ants. Army ants are hunters.", fact: "Some birds follow army ants to catch the insects that run away from them." },
        { text: "They carry their nest on their backs", why: "They do carry their babies with them, but not a nest.", fact: "Army ants are almost blind, and find their way by scent." },
        { text: "They live alone and never meet up", why: "It's just the opposite. They do everything together.", fact: "A bullet ant's sting is said to be the most painful of any insect." },
      ],
    },
    {
      q: "Why do howler monkeys howl in the morning?",
      hint: "It saves them from having to fight.",
      answer: { text: "To tell other groups to stay away", why: "The howl says, 'This is our patch!' It can be heard up to five kilometres away.", fact: "A howler monkey has a big hollow bone in its throat that makes its voice louder." },
      decoys: [
        { text: "To call their young to breakfast", why: "Babies cling to their mum, so there's no need to shout.", fact: "The dawn chorus in a rainforest can have hundreds of kinds of birds singing." },
        { text: "To show where there is ripe fruit", why: "Some monkeys do call about food, but these howls are a warning.", fact: "Howler monkeys can hang from their tails while they eat." },
        { text: "To warn that rain is on its way", why: "Howlers do sometimes call before storms, but the morning howl has another message.", fact: "A raindrop can take ten minutes to get from the treetops to the forest floor." },
      ],
    },
    {
      q: "Which big cat in the rainforest loves to swim and can bite through a turtle's shell?",
      hint: "It looks a bit like a leopard, but it lives in the Americas.",
      answer: { text: "The jaguar", why: "It has one of the strongest bites of any big cat, and it hunts in rivers as well as on land.", fact: "A jaguar's spots often have little dots inside them. A leopard's usually don't." },
      decoys: [
        { text: "The lion", why: "Lions live mostly on African grassland, in groups called prides.", fact: "A lion's roar can be heard about eight kilometres away." },
        { text: "The cheetah", why: "Cheetahs are sprinters on open plains. They aren't keen on swimming.", fact: "Cheetahs can't roar. They chirp and purr." },
        { text: "The snow leopard", why: "It lives high in cold mountains.", fact: "A snow leopard can wrap its long fluffy tail around itself like a blanket." },
      ],
    },
    {
      q: "What are the layers of a rainforest called at the very top, where the tallest trees poke out?",
      hint: "It comes from a word for coming out into the open.",
      answer: { text: "The emergent layer", why: "The tallest trees stick out above the rest. Eagles live up there, in the wind and sun.", fact: "The next layer down is the canopy, where most of the animals live." },
      decoys: [
        { text: "The shrub layer", why: "That's near the bottom, where the bushes and young trees grow.", fact: "The forest floor is so shady that only a little bit of the sunlight reaches it." },
        { text: "The understorey", why: "That's the shady layer under the treetops.", fact: "Houseplants often come from the understorey, so they don't mind living indoors." },
        { text: "The forest floor", why: "That's the ground, where fallen leaves rot very quickly.", fact: "The goliath bird-eating spider lives on the forest floor. It's as wide as a dinner plate." },
      ],
    },
    {
      q: "How does a boa constrictor catch its dinner?",
      hint: "It gives very tight hugs.",
      answer: { text: "It squeezes its prey", why: "It has no poison. It wraps around an animal and squeezes until the blood stops moving.", fact: "Snakes can open their jaws very wide and swallow things bigger than their own head." },
      decoys: [
        { text: "It spits out poison", why: "Some cobras spit venom, but boas don't have any.", fact: "Spitting cobras aim for the eyes." },
        { text: "It digs deep traps", why: "Snakes have no legs to dig with! They wait quietly and then strike.", fact: "The green anaconda, a cousin of the boa, is the heaviest snake in the world." },
        { text: "It chases it all day", why: "Boas are slow. They hide and wait.", fact: "After a big meal, a boa may not eat again for weeks." },
      ],
    },
    {
      q: "What do orangutans do each evening before they go to sleep?",
      hint: "It takes them about ten minutes.",
      answer: { text: "Build a new bed in a tree", why: "They bend and weave branches into a comfy nest. Some even add a leafy pillow or roof.", fact: "'Orangutan' means 'person of the forest' in the Malay language." },
      decoys: [
        { text: "Climb down to a cave", why: "They feel safest up high, so they sleep in the trees.", fact: "Orangutans are the heaviest animals that live in trees." },
        { text: "Wash in a cool river", why: "Most orangutans stay away from water.", fact: "Orangutans use big leaves as umbrellas when it rains." },
        { text: "Curl up together in a big group", why: "Orangutans live mostly alone, or as a mum with her young one.", fact: "A baby orangutan stays with its mum for about seven years." },
      ],
    },
    {
      q: "Why does a toucan have such an enormous beak?",
      hint: "It's handy for food, but it also works like a radiator.",
      answer: { text: "To reach fruit and lose heat", why: "It can pick fruit from thin twigs, and send warm blood to its beak when it needs to cool down.", fact: "Toucans tuck their beak under a wing when they sleep, to keep warm." },
      decoys: [
        { text: "To dig tunnels under tree roots", why: "Toucans nest in tree holes, often ones made by woodpeckers.", fact: "Toucans throw back their heads to toss food down their throats." },
        { text: "To fight off jaguars at night", why: "It looks scary, but it's too light to be a good weapon.", fact: "Toucans play-fight with their beaks, like fencing with swords." },
        { text: "To crack open hard nuts", why: "Parrots do that. A toucan's beak is light and a bit like a honeycomb inside.", fact: "Toucan chicks hatch with small beaks that take months to grow to full size." },
      ],
    },
    {
      q: "How much of the Earth's land is covered by tropical rainforest, where about half of all kinds of land animals and plants live?",
      hint: "It's much less than you'd think.",
      answer: { text: "Less than a tenth", why: "It's a small area that is packed with life. That's why it's so important to look after it.", fact: "One big rainforest tree can be home to nearly as many kinds of ants as the whole of Britain." },
      decoys: [
        { text: "About half of it", why: "Deserts, grassland, ice and farms take up much more room.", fact: "Rainforests are found near the Equator, where it's warm and wet all year." },
        { text: "Nearly all of it", why: "Long ago there was a lot more forest, but never that much.", fact: "In the Amazon, trees give off so much water that they make their own rain." },
        { text: "None of it any more", why: "There are still big rainforests, but people are cutting them down too fast.", fact: "Scientists find a new kind of plant or animal in the Amazon about every two days." },
      ],
    },
  ],
} satisfies QuizFile
