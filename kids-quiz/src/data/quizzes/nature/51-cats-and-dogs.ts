import type { QuizFile } from '../../types'

export default {
  title: "Cats, Dogs & Pets",
  emoji: "🐶",
  blurb: "Wet noses, purring, and how wolves became our best friends.",
  questions: [
    {
      q: "Which wild animal did dogs come from?",
      hint: "It howls.",
      answer: { text: "Wolves", why: "Some wolves began to live near people many thousands of years ago. Over time, their puppies became tamer and turned into dogs.", fact: "Every dog, from a tiny chihuahua to a Great Dane, is the same kind of animal." },
      decoys: [
        { text: "Foxes", why: "Foxes are cousins of dogs, but dogs didn't come from them.", fact: "In Russia, scientists bred tame foxes, and some of them grew floppy ears and wagged their tails." },
        { text: "Bears", why: "Bears and dogs are only very distant relatives.", fact: "Sniffer dogs have been trained to find bears, to help scientists." },
        { text: "Hyenas", why: "They look a bit like dogs, but they're closer to cats and mongooses!", fact: "Spotted hyenas make a giggling noise when they're excited or nervous." },
      ],
    },
    {
      q: "What can a dog do about 10,000 times better than you?",
      hint: "Look at what's at the front of its face.",
      answer: { text: "Smell", why: "A dog's nose can pick out tiny traces of scent. Dogs can find lost people and even sniff out some illnesses.", fact: "The pattern on a dog's nose is different for every dog." },
      decoys: [
        { text: "See colours", why: "Dogs see fewer colours than we do. They see mostly blues and yellows.", fact: "Red toys on green grass are hard for a dog to spot." },
        { text: "Taste food", why: "People have far more taste buds than dogs.", fact: "A dog's wet nose helps it to catch smells." },
        { text: "Remember faces", why: "Dogs do know their owners' faces, but people are brilliant at faces.", fact: "Dogs can learn the names of their toys. One called Chaser knew more than 1,000!" },
      ],
    },
    {
      q: "Why do cats have whiskers?",
      hint: "They're as wide as the cat's body.",
      answer: { text: "To feel whether they can fit through gaps", why: "Whiskers sense touch and tiny movements of air. They help a cat to find its way in the dark.", fact: "Cats have whiskers on the backs of their front legs too." },
      decoys: [
        { text: "To keep crumbs out of their mouth", why: "They do get messy, but that isn't their job.", fact: "A cat's tongue is covered in tiny hooks, which work like a comb." },
        { text: "To show other cats how old they are", why: "Whiskers don't count birthdays. They feel things.", fact: "The oldest cat ever, called Creme Puff, lived for 38 years." },
        { text: "To warm the air before they breathe", why: "The nose does that.", fact: "You should never cut a cat's whiskers. It would be like putting on a blindfold." },
      ],
    },
    {
      q: "How do cats nearly always land on their feet?",
      hint: "They do a clever twist.",
      answer: { text: "They turn their bendy body in the air", why: "A cat twists its front half first, then its back half, and gets its legs ready to land.", fact: "Cats don't have a proper collarbone joint like ours, so they can squeeze through small gaps." },
      decoys: [
        { text: "Their paws are heavier than the rest", why: "Paws are light. The secret is in the spine.", fact: "Cats walk on their toes." },
        { text: "Their tail pulls them round like a rope", why: "A tail helps a bit, but cats with no tail can do it too.", fact: "Manx cats, from the Isle of Man, often have no tail." },
        { text: "They puff up to fall more slowly", why: "Spreading out does slow a cat a little, but it's the twist that turns it over.", fact: "A cat has more than 20 muscles to move each ear." },
      ],
    },
    {
      q: "Why do rabbits thump the ground with a back foot?",
      hint: "It's like an alarm.",
      answer: { text: "To warn others of danger", why: "The thump travels through the ground, so rabbits in the burrow feel it and stay safe.", fact: "A happy rabbit leaps and twists in the air. It's called a binky." },
      decoys: [
        { text: "To dig up carrots for tea", why: "Wild rabbits eat grass and leaves. Carrots are like sweets to them.", fact: "Rabbits eat some of their own droppings, to get more goodness out of their food." },
        { text: "To shake the rain off their fur", why: "They shake and lick themselves to get dry.", fact: "A rabbit's ears let out heat, so they help to keep it cool." },
        { text: "To test if the ground is hard enough", why: "They test the ground by scratching at it. A thump is a message.", fact: "Rabbits can see almost all the way around them without turning their head." },
      ],
    },
    {
      q: "What does it often mean when a cat blinks slowly at you?",
      hint: "It's like a little smile.",
      answer: { text: "It feels safe and friendly", why: "Closing its eyes near you shows trust. Try blinking slowly back!", fact: "Grown-up cats mostly miaow at people, not at other cats." },
      decoys: [
        { text: "It can't see in bright light", why: "Its pupils go thin to cope with bright light. A slow blink is a message.", fact: "Cats can see in light about six times dimmer than we need." },
        { text: "It has dust in both eyes", why: "Dust would make it rub its eyes. A calm blink means something else.", fact: "Cats have a third eyelid that slides across from the side." },
        { text: "It wants to play a chasing game", why: "A cat that wants to play has big wide eyes and a twitchy tail.", fact: "Cats sleep for about 12 to 16 hours a day." },
      ],
    },
    {
      q: "Why do dogs pant with their tongues out?",
      hint: "They can't take off their coats.",
      answer: { text: "To cool down", why: "Dogs don't sweat much through their skin. Panting makes water dry off their tongue, and that carries heat away.", fact: "Dogs do sweat a tiny bit through their paws." },
      decoys: [
        { text: "To taste the air", why: "Snakes taste the air with their tongues. Dogs use their noses.", fact: "A snake flicks its forked tongue to work out where a smell is coming from." },
        { text: "To ask for food", why: "Dogs beg with their eyes! Panting is about heat.", fact: "Dogs have a special muscle that helps them to do 'puppy eyes'. Wolves hardly have it." },
        { text: "To show their teeth", why: "Showing teeth can be a warning, but panting is relaxed.", fact: "A grown-up dog has 42 teeth, ten more than most grown-up people." },
      ],
    },
    {
      q: "What do goldfish keep doing that surprises people who own them?",
      hint: "It depends on how much space they've got.",
      answer: { text: "Growing much bigger than you'd think", why: "In a big pond, a goldfish can grow longer than a ruler. They need far more room than a bowl.", fact: "Goldfish let loose in lakes have grown as big as footballs." },
      decoys: [
        { text: "Growing legs when they're older", why: "Tadpoles turn into frogs. Goldfish stay goldfish.", fact: "Goldfish came from wild carp, and people in China have kept them for over 1,000 years." },
        { text: "Sleeping on top of the water", why: "They rest near the bottom. A fish that's stuck at the top may be ill.", fact: "Fish have no eyelids, so they sleep with their eyes open." },
        { text: "Forgetting things in three seconds", why: "That's an old myth! Goldfish can remember things for months.", fact: "Goldfish can go pale if they live in the dark for a long time." },
      ],
    },
    {
      q: "What is a guinea pig, if it isn't a pig?",
      hint: "It's related to mice and squirrels.",
      answer: { text: "A rodent from South America", why: "It comes from the Andes mountains, where people have kept guinea pigs for thousands of years.", fact: "When guinea pigs are happy, they hop in the air. It's called popcorning." },
      decoys: [
        { text: "A tiny pig from Guinea", why: "It isn't a pig, and it isn't from Guinea! Nobody is sure how it got the name.", fact: "A mother guinea pig is called a sow, and a father is called a boar, just like pigs." },
        { text: "A kind of rabbit with short ears", why: "Rabbits are in a different group, though they eat similar food.", fact: "Guinea pigs need vitamin C in their food, just like us." },
        { text: "A hamster that has lost its tail", why: "Hamsters are rodents too, but they're a different animal, and they do have tiny tails.", fact: "Guinea pig babies are born with fur, and can run about within hours." },
      ],
    },
    {
      q: "How can some parrots talk?",
      hint: "They don't have lips.",
      answer: { text: "They copy sounds with a special voice box", why: "Parrots live in chatty groups, so they love to copy. They shape the sound with their throat and tongue.", fact: "A grey parrot called Alex could name colours and shapes, and count up to six." },
      decoys: [
        { text: "They understand every word like a person", why: "They can learn what some words mean, but mostly they're copying.", fact: "Parrots can live for a very long time. Some have reached 80." },
        { text: "They have lips hidden inside their beak", why: "They manage without any lips at all.", fact: "In the wild, parrot parents seem to give each chick its own special call, like a name." },
        { text: "They were taught by other kinds of birds", why: "They learn from whoever is around them. That's people, if they're pets.", fact: "Starlings and mynah birds can copy speech as well." },
      ],
    },
  ],
} satisfies QuizFile
