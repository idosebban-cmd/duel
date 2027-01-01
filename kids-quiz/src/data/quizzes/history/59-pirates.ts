import type { QuizFile } from '../../types'

export default {
  title: "Pirates",
  emoji: "🏴‍☠️",
  blurb: "Real pirate rules, clever flags and women who sailed in disguise.",
  questions: [
    {
      q: "Did pirates really make people walk the plank?",
      hint: "We mostly know about it from books and films.",
      answer: { text: "Hardly ever, if at all", why: "There are very few real reports of it. Writers loved the idea and put it in stories.", fact: "Peter Pan's Captain Hook helped to make walking the plank famous." },
      decoys: [
        { text: "Yes, every time they took a ship", why: "Pirates mostly wanted people to give up quickly, so that nobody got hurt and nothing was broken.", fact: "Many sailors joined the pirates when their ship was taken." },
        { text: "Yes, it was a law in every port", why: "It wasn't a law anywhere. Pirates made their own rules.", fact: "If pirates were caught, they were usually put on trial." },
        { text: "Yes, but only on navy ships", why: "The navy had other harsh punishments, but not that one.", fact: "A ship's carpenter was one of the most important people on board." },
      ],
    },
    {
      q: "What did a pirate flag with a skull on it tell other ships?",
      hint: "It was meant to end a fight before it began.",
      answer: { text: "Give up now and we won't hurt you", why: "Scaring people was easier than fighting. Most ships gave up when they saw it.", fact: "A plain red flag was worse. It meant that no mercy would be shown." },
      decoys: [
        { text: "Stay away, as we're very ill on board", why: "A yellow flag was used for illness.", fact: "Pirate flags could have hourglasses on them, to say, 'Your time is running out.'" },
        { text: "Come over, as we want to trade fish", why: "Pirates often flew a friendly flag first, to get close, then swapped it.", fact: "The pirate flag is called the Jolly Roger, but nobody knows quite why." },
        { text: "Our captain has died and we're sad", why: "It wasn't about their own captain.", fact: "Each famous captain had his own flag. Blackbeard's is said to have shown a skeleton with a spear." },
      ],
    },
    {
      q: "How did Blackbeard make himself look so scary?",
      hint: "Smoke!",
      answer: { text: "He put smoking fuses by his face", why: "The story goes that he tucked slow-burning cords under his hat, so that smoke curled round his beard.", fact: "His real name was probably Edward Teach." },
      decoys: [
        { text: "He painted his face with tar", why: "Tar was for ships. He used smoke and a lot of pistols.", fact: "There's no proof that Blackbeard killed anybody until his last battle." },
        { text: "He covered his coat in skulls", why: "Skulls were on flags, not on his coat.", fact: "Blackbeard once blocked a whole American port, and asked for a chest of medicines." },
        { text: "He shaved off all of his hair", why: "It was just the opposite. He had a huge black beard, sometimes tied with ribbons.", fact: "His ship, Queen Anne's Revenge, was found under the sea in 1996." },
      ],
    },
    {
      q: "How did pirates choose their captain?",
      hint: "It was fairer than in the navy.",
      answer: { text: "They voted", why: "Each man had a vote, and the crew could get rid of a bad captain.", fact: "Pirates had written rules. Some said that lights must be out at eight o'clock." },
      decoys: [
        { text: "They had a race", why: "Being quick was useful, but they wanted someone brave and clever.", fact: "The quartermaster shared out the food and treasure, and could argue with the captain." },
        { text: "They asked the king", why: "Kings wanted to catch pirates! But some did give sailors a letter that let them rob enemy ships.", fact: "Those sailors were called privateers." },
        { text: "They picked the oldest", why: "Age didn't matter as much as skill. Most pirates were in their twenties.", fact: "If a pirate lost a leg or an eye in a fight, he was paid extra money." },
      ],
    },
    {
      q: "What did pirates steal most often?",
      hint: "It was useful, not shiny.",
      answer: { text: "Food, cloth, ropes and medicine", why: "They needed things for the ship, and goods that they could sell. Chests of gold were rare.", fact: "Pirates even stole sails and anchors from other ships." },
      decoys: [
        { text: "Crowns and giant diamonds", why: "Most ships didn't carry those.", fact: "One lucky crew in 1695 took a treasure ship from India, and each man got enough to be rich for life." },
        { text: "Paintings in golden frames", why: "Those would get wet and were hard to sell.", fact: "Sugar, tobacco and cocoa were worth a lot of money." },
        { text: "Maps with an X on them", why: "Real pirates hardly ever buried treasure. That idea is mostly from the book Treasure Island.", fact: "Good sea maps really were precious, and pirates were happy to get one." },
      ],
    },
    {
      q: "Anne Bonny and Mary Read were famous for what?",
      hint: "Most ships didn't let women join the crew.",
      answer: { text: "They were two fierce women pirates", why: "They dressed in men's clothes in battle. When their ship was caught in 1720, they fought on while most of the men hid.", fact: "They sailed with a captain called Calico Jack." },
      decoys: [
        { text: "They wrote the first book on pirates", why: "A book from 1724 tells their story, but they didn't write it.", fact: "Nobody is sure who really wrote that book." },
        { text: "They ran a school for young sailors", why: "They were on ships, not in a classroom.", fact: "Boys as young as eight or nine sometimes worked on ships." },
        { text: "They sewed the first ever black flag", why: "We don't know who made the first one.", fact: "Mary Read had been a soldier before she was a pirate, and nobody knew that she was a woman." },
      ],
    },
    {
      q: "Who commanded one of the biggest pirate fleets ever, with hundreds of ships?",
      hint: "She sailed in the South China Sea about 200 years ago.",
      answer: { text: "Zheng Yi Sao, a Chinese woman", why: "She was in charge of tens of thousands of pirates, with very strict rules. Even the navy couldn't beat her.", fact: "She made a deal, gave up being a pirate and kept her money." },
      decoys: [
        { text: "Captain Kidd, a Scottish sailor", why: "He had just one main ship and came to a bad end.", fact: "Captain Kidd is one of the few pirates who really did bury some treasure." },
        { text: "Long John Silver, with one leg", why: "He's a made-up pirate from the book Treasure Island.", fact: "The author first told the story to his stepson on a rainy holiday in Scotland." },
        { text: "Sir Francis Drake from England", why: "He was a privateer who sailed for the queen, with far fewer ships.", fact: "The Spanish called Drake 'the Dragon'." },
      ],
    },
    {
      q: "What did sailors and pirates often eat on a long trip?",
      hint: "Tap it on the table first, to get the bugs out!",
      answer: { text: "Rock-hard biscuits", why: "They were made of flour and water, baked until they were too dry to go bad. They were called hardtack or ship's biscuit.", fact: "Some ship's biscuits in museums are more than 150 years old." },
      decoys: [
        { text: "Fresh white bread", why: "Bread goes mouldy in a few days at sea.", fact: "Ships carried live hens and goats for eggs, milk and meat." },
        { text: "Fresh milk puddings", why: "Milk goes sour quickly, so that would be a rare treat.", fact: "Pirates loved turtle meat, because live turtles stayed fresh for weeks." },
        { text: "Big green salads", why: "Green food rotted quickly. Without it, sailors got scurvy, and their teeth fell out.", fact: "Lemons and limes cured scurvy. That's why British sailors were called 'limeys'." },
      ],
    },
    {
      q: "Why might some sailors have worn a gold earring?",
      hint: "It was worth a lot of money.",
      answer: { text: "It could pay for their funeral", why: "One story says that if they drowned and washed up far from home, the gold would pay for a proper burial.", fact: "Some sailors also thought that earrings helped them to see better. They don't!" },
      decoys: [
        { text: "It showed who was the ship's cook", why: "Cooks were often men who had been hurt and couldn't climb the ropes.", fact: "A ship's cook had to be careful, because a fire on a wooden ship was a disaster." },
        { text: "It helped them to hear the captain", why: "An earring can't help your hearing.", fact: "Gunners stuffed their ears with cloth, because the cannons were so loud." },
        { text: "It kept mosquitoes off their face", why: "Gold doesn't bother mosquitoes.", fact: "More pirates died of illness than in battle." },
      ],
    },
    {
      q: "Which city in Jamaica was called the wickedest on Earth, before part of it slid into the sea?",
      hint: "It has the word 'royal' in its name.",
      answer: { text: "Port Royal", why: "Pirates spent their money there. In 1692 an earthquake sank much of the town in minutes.", fact: "Divers found a pocket watch there that had stopped at 11:43." },
      decoys: [
        { text: "Nassau", why: "It was a real pirate base too, but it's in the Bahamas.", fact: "The pirates in Nassau were told that they'd be forgiven if they gave up, and lots of them did." },
        { text: "Havana", why: "That's in Cuba. It had big forts to keep pirates out.", fact: "Spanish treasure ships met up in Havana to sail home in a big group." },
        { text: "Tortuga", why: "It's an island near Haiti that pirates used. Its name means 'turtle' or 'tortoise'.", fact: "The word 'buccaneer' comes from a wooden frame for smoking meat." },
      ],
    },
  ],
} satisfies QuizFile
