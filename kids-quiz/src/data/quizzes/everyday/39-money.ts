import type { QuizFile } from '../../types'

export default {
  title: "Money, Coins & Banks",
  emoji: "🪙",
  blurb: "Giant stone coins, plastic banknotes and how to spot a fake.",
  questions: [
    {
      q: "What did people do before money was invented?",
      hint: "You might do this with football cards in the playground.",
      answer: { text: "They swapped things", why: "This is called bartering. You might give three fish for a basket of apples, if the other person wanted fish!", fact: "Long ago, people also used shells, salt, tea bricks and beans as money." },
      decoys: [
        { text: "They got everything for free", why: "Food and tools took hard work to make, so people wanted something in return.", fact: "The word 'salary' comes from the Latin word for salt." },
        { text: "They paid with printed tickets", why: "Printing came much later than trading.", fact: "The first paper money was used in China about 1,000 years ago." },
        { text: "They waited for gifts from their chief", why: "Chiefs did give gifts, but people traded with each other every day.", fact: "Cowrie shells were used as money in parts of Africa and Asia for thousands of years." },
      ],
    },
    {
      q: "On the island of Yap, some old money was very hard to steal. Why?",
      hint: "You'd need lots of strong friends and a pole to move one.",
      answer: { text: "It was made of enormous stones", why: "The biggest stone discs are taller than a grown-up. They often stayed where they were, and everybody just remembered who owned them.", fact: "One stone fell in the sea on the way home. People agreed that it still counted as money!" },
      decoys: [
        { text: "It was hidden in underwater caves", why: "It wasn't hidden. Everyone knew where each piece was and who owned it.", fact: "The stones were carved on another island and brought home by canoe." },
        { text: "It was kept on top of a volcano", why: "The stones were kept in villages and along paths.", fact: "Each stone had a hole in the middle, so that it could be carried on a pole." },
        { text: "It was locked in the chief's house", why: "Most of it stood outside in the open, where everybody could see it.", fact: "People on Yap use ordinary dollars for shopping now, but the stones are still special." },
      ],
    },
    {
      q: "Why do lots of coins have ridges around the edge?",
      hint: "Some sneaky people used to shave bits off.",
      answer: { text: "To stop people clipping off metal", why: "Coins used to be made of silver and gold. With ridges, you could see if somebody had trimmed the edge.", fact: "The scientist Isaac Newton ran the place where England's coins were made, and he hunted down cheats." },
      decoys: [
        { text: "To help them roll into machines", why: "Smooth coins roll very well too.", fact: "Ridges also help people who can't see to tell coins apart by touch." },
        { text: "To make them easier to stack", why: "Flat faces make them stack. The edges don't matter.", fact: "A coin is stamped with a push as strong as the weight of several elephants." },
        { text: "To show how old the coin is", why: "The date is stamped on the front or back.", fact: "Some coins last for more than 25 years in people's pockets." },
      ],
    },
    {
      q: "What are Britain's banknotes made of now?",
      hint: "They can go through the washing machine by accident and come out fine.",
      answer: { text: "Thin, bendy plastic", why: "Plastic notes stay cleaner and last longer than the old paper ones. They have see-through windows too.", fact: "Australia was the first country to switch to plastic notes." },
      decoys: [
        { text: "Thick, shiny paper", why: "They used to be made of cotton paper, but not any more.", fact: "Old, worn-out banknotes can be shredded and turned into compost." },
        { text: "Woven silk thread", why: "Silk would be far too dear to use for every note.", fact: "One of the largest banknotes ever, from the Philippines, was as big as a sheet of writing paper." },
        { text: "Very flat metal", why: "Metal is for coins. Notes need to fold.", fact: "If you printed notes at home, you'd be breaking the law!" },
      ],
    },
    {
      q: "What does a bank do with the money that you save there?",
      hint: "The bank doesn't just put it in a box with your name on it.",
      answer: { text: "Lends some of it to other people", why: "People borrow it to buy a house, for example. They pay back a bit extra, and the bank shares some of that with you.", fact: "The extra money that you get for saving is called interest." },
      decoys: [
        { text: "Keeps it in a drawer with your name on", why: "The bank writes down how much is yours, but it mixes all the money together.", fact: "The word 'bank' comes from an Italian word for the bench where money changers sat." },
        { text: "Gives it to the government to look after", why: "The government makes rules for banks, but the bank keeps hold of your money.", fact: "Some bank vault doors weigh more than five elephants." },
        { text: "Turns it into new coins each year", why: "New coins are made at a special place called a mint, not at your bank.", fact: "The Royal Mint in Wales can make coins for dozens of different countries." },
      ],
    },
    {
      q: "Where are coins made?",
      hint: "It shares its name with a leaf that tastes fresh.",
      answer: { text: "At a mint", why: "A mint cuts blank discs from sheets of metal and stamps pictures on both sides.", fact: "Coins with a mistake on them can be worth far more than perfect ones." },
      decoys: [
        { text: "At a steelworks", why: "A steelworks makes metal for cars and bridges, not money.", fact: "Many copper-coloured British coins are really steel inside, so they stick to a magnet." },
        { text: "At a jeweller's", why: "Jewellers work with gold and silver, but they make rings and necklaces.", fact: "Gold is measured in carats. Pure gold is 24 carats." },
        { text: "At a printer's", why: "Printers make banknotes. Coins have to be stamped.", fact: "Banknote ink can feel bumpy, so you can check it with your fingertip." },
      ],
    },
    {
      q: "How can a shopkeeper check that a banknote is real?",
      hint: "Hold it up to the light and tilt it.",
      answer: { text: "Look for hidden pictures and shiny bits", why: "Real notes have see-through windows, pictures that change when you tilt them, and raised print. Those are hard to copy.", fact: "Some parts glow under ultraviolet light." },
      decoys: [
        { text: "Check if it smells like new paper", why: "Smell won't help, because real notes get old and grubby.", fact: "On British notes, there's tiny writing that you can only read with a magnifying glass." },
        { text: "See if it floats in a glass of water", why: "Real and fake notes could both float. You need to look closely.", fact: "Each banknote has its own number, and no two are the same." },
        { text: "Fold it in half more than seven times", why: "It's very hard to fold any sheet more than seven times, real or fake.", fact: "One student folded a very long roll of toilet paper in half 12 times." },
      ],
    },
    {
      q: "What is a 'budget'?",
      hint: "Imagine you've got £5 to spend at the fair. What should you do first?",
      answer: { text: "A plan for how to use your money", why: "You decide how much to spend, save or give away. Families, schools and countries all have one.", fact: "The word comes from an old French word for a little leather bag." },
      decoys: [
        { text: "A kind of bird that talks a lot", why: "That sounds like a budgie!", fact: "One budgie called Puck learned over 1,700 words." },
        { text: "A machine that gives out cash", why: "That's a cash machine. The first one opened in London in 1967.", fact: "There's a cash machine in Antarctica, for the scientists and workers there." },
        { text: "A very small gold coin", why: "There are tiny gold coins, but they aren't called that.", fact: "One Italian gold coin, the florin, was named after the city of Florence." },
      ],
    },
    {
      q: "Why are piggy banks shaped like pigs?",
      hint: "Long ago, pots were made from a special orange clay with a funny name.",
      answer: { text: "'Pygg' clay may have sounded like 'pig'", why: "People kept coins in clay jars. One story is that potters started making them pig-shaped as a joke.", fact: "In Germany, a pig is a sign of good luck." },
      decoys: [
        { text: "Pigs were once used to guard money", why: "Geese and dogs make good guards, but pigs weren't used for that.", fact: "Geese are said to have saved Rome by honking when enemies crept up at night." },
        { text: "Pigs used to be paid for in gold", why: "Pigs were valuable animals, but that isn't where the idea came from.", fact: "Pigs can learn to play simple video games with their snouts." },
        { text: "The first bank was built on a pig farm", why: "There's no record of that. It probably came from the clay pots.", fact: "A pig-shaped money box from Indonesia is over 600 years old." },
      ],
    },
    {
      q: "How does tapping a bank card pay for something?",
      hint: "There's a tiny aerial hidden inside the plastic.",
      answer: { text: "It sends a secret code by radio", why: "The reader gives the card a little power, and the card replies with a code. The bank checks it and moves the money.", fact: "The code changes each time, so that nobody can copy and use it again." },
      decoys: [
        { text: "It keeps all your money in its chip", why: "Your money isn't inside the card. Numbers just change in the bank's computer.", fact: "In Sweden, hardly anybody uses coins and notes now." },
        { text: "It takes a photo of your face", why: "Some phones check your face, but a card can't see you.", fact: "The long number on the front of a card has a hidden check, to spot typing mistakes." },
        { text: "It shows the reader a hidden barcode", why: "Shops scan barcodes on food, but the card works by radio waves.", fact: "The reader must be very close, just a few centimetres away." },
      ],
    },
  ],
} satisfies QuizFile
