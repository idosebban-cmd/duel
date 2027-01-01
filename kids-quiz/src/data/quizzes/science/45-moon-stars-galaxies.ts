import type { QuizFile } from '../../types'

export default {
  title: "Moon, Stars & Galaxies",
  emoji: "✨",
  blurb: "Dead stars, giant telescopes and a river of light.",
  questions: [
    {
      q: "What is the Sun?",
      hint: "You see lots of these at night, but much further away.",
      answer: { text: "A star", why: "The Sun is a giant ball of hot gas. It looks so big and bright because it's the nearest star to us.", fact: "More than a million Earths could fit inside the Sun." },
      decoys: [
        { text: "A planet", why: "Planets go round stars and don't make their own light.", fact: "Light from the Sun takes about eight minutes to get here." },
        { text: "A moon", why: "Moons go round planets. Ours shines by bouncing sunlight.", fact: "The Sun looks yellow from here, but in space it's white." },
        { text: "A comet", why: "A comet is a dirty snowball with a long glowing tail.", fact: "A comet's tail always points away from the Sun." },
      ],
    },
    {
      q: "Why does the Moon seem to change shape?",
      hint: "The Moon is a ball, and one side of it is always lit.",
      answer: { text: "We see different amounts of its bright side", why: "As the Moon goes round us, we see more or less of the part that the Sun is shining on.", fact: "It takes about a month to go from full Moon to full Moon." },
      decoys: [
        { text: "The Earth's shadow covers part of it", why: "That does happen, but only in a lunar eclipse. Then the Moon can turn red!", fact: "The best-known maps of the Moon name its dark patches 'seas', but they're dry." },
        { text: "Clouds in space float in front of it", why: "Clouds are in our air, not near the Moon.", fact: "You can often see the Moon in the daytime too." },
        { text: "The Sun shines less on some nights", why: "The Sun lights up half of the Moon all the time.", fact: "Some people see a face in the Moon. Others see a rabbit!" },
      ],
    },
    {
      q: "What is the Milky Way?",
      hint: "We live in it.",
      answer: { text: "The galaxy that our Sun belongs to", why: "It's a huge, flat swirl of more than 100 billion stars. From a dark place, it looks like a pale stripe across the sky.", fact: "In China, it's called the Silver River." },
      decoys: [
        { text: "A path that comets follow round Saturn", why: "Comets go round the Sun. The Milky Way is far bigger.", fact: "The whole Milky Way is spinning. One turn takes over 200 million years." },
        { text: "A white planet covered with thick cloud", why: "It isn't one planet. It has billions of planets in it.", fact: "One day, billions of years from now, our galaxy may crash into one called Andromeda." },
        { text: "A trail left behind by a space rocket", why: "It was there long before any rockets!", fact: "The Milky Way's name comes from a Greek story about spilt milk." },
      ],
    },
    {
      q: "What is special about the North Star?",
      hint: "Sailors loved it because they could trust it.",
      answer: { text: "It always shows where north is", why: "It sits almost right above the North Pole, so other stars seem to turn around it while it stays still.", fact: "To find it, follow the two stars at the end of the Plough, or Big Dipper." },
      decoys: [
        { text: "It's the brightest star in the sky", why: "Lots of people think so, but Sirius, the Dog Star, is much brighter.", fact: "The brightest 'star' after sunset is often not a star, but the planet Venus." },
        { text: "It's the closest star to the Earth", why: "The closest is the Sun. The North Star is hundreds of light years away.", fact: "In the southern half of the world, you can't see the North Star at all." },
        { text: "It only comes out in the winter", why: "You can see it on any clear night in the northern half of the world.", fact: "In thousands of years, a different star will be the North Star, because the Earth wobbles." },
      ],
    },
    {
      q: "Why do stars twinkle?",
      hint: "It isn't the star that's moving.",
      answer: { text: "Their light wobbles in our air", why: "Starlight passes through moving air on the way to your eyes, and it gets bent about.", fact: "Planets don't twinkle so much. That's a good way to spot one!" },
      decoys: [
        { text: "They switch on and off quickly", why: "Stars shine steadily. It's our air that makes them flicker.", fact: "Telescopes in space take sharper pictures, because there's no air in the way." },
        { text: "They are spinning very fast", why: "Stars do spin, but that isn't why they twinkle.", fact: "Some dead stars, called pulsars, spin hundreds of times a second." },
        { text: "They are made out of fire", why: "Stars aren't really on fire. They glow because of atoms squeezing together in the middle.", fact: "The coolest stars are red and the hottest are blue." },
      ],
    },
    {
      q: "What is a black hole?",
      hint: "Not even the fastest thing in the universe can escape.",
      answer: { text: "A place where gravity is super strong", why: "So much stuff is squashed into a small space that nothing can get out, not even light.", fact: "In 2019, scientists shared the first ever picture of the ring of light around one." },
      decoys: [
        { text: "A hole left when a planet blew up", why: "It isn't really a hole. It's a huge amount of stuff squashed up very small.", fact: "There is a giant black hole in the middle of our galaxy." },
        { text: "A patch of sky with no stars in it", why: "Dark patches are often clouds of dust that hide the stars.", fact: "If the Sun became a black hole, the Earth wouldn't get sucked in. It would keep going round." },
        { text: "A burnt spot on the side of a planet", why: "Black holes aren't marks. They're much heavier than any planet.", fact: "Falling into a black hole would stretch you like spaghetti. Scientists call it 'spaghettification'." },
      ],
    },
    {
      q: "How do astronomers see things that are really far away?",
      hint: "It collects much more light than your eye can.",
      answer: { text: "With huge mirrors in telescopes", why: "Big curved mirrors gather faint light and bring it together to make a bright picture.", fact: "The James Webb telescope has a gold-coated mirror taller than a giraffe." },
      decoys: [
        { text: "With the longest binoculars ever", why: "Binoculars are great for the Moon, but not for faraway galaxies.", fact: "Galileo saw Jupiter's moons in 1610 with a telescope that he'd made himself." },
        { text: "By flying past them in a rocket", why: "The stars are much too far. It would take thousands of years to get to the nearest one.", fact: "Voyager 1 is the furthest thing that people have ever sent. It has been flying since 1977." },
        { text: "By waiting for them to come closer", why: "Most galaxies are moving away from us.", fact: "When you look at a star, you see it as it was years ago, because its light took so long to get here." },
      ],
    },
    {
      q: "What is a constellation?",
      hint: "Join the dots!",
      answer: { text: "A pattern of stars that people named", why: "Long ago, people saw shapes in the stars, like a hunter, a lion or a bear, and told stories about them.", fact: "There are 88 official constellations." },
      decoys: [
        { text: "A group of planets in a straight line", why: "Planets do sometimes seem to line up, but that isn't what it means.", fact: "In some Australian Aboriginal stories, an emu is made from the dark gaps in the Milky Way." },
        { text: "A machine for looking at stars", why: "That's a telescope. A constellation is a picture in the sky.", fact: "The stars in a constellation may be very far away from each other. They only look close." },
        { text: "A star that is about to blow up", why: "That's a star near the end of its life. When it explodes, it's a supernova.", fact: "The Orion constellation has a red star, Betelgeuse, that will explode one day." },
      ],
    },
    {
      q: "What made most of the craters on the Moon?",
      hint: "They're a bit like splashes in mud.",
      answer: { text: "Space rocks crashing into it", why: "Rocks have been smashing into the Moon for billions of years. With no weather, the marks stay.", fact: "The Earth got hit too, but wind, rain and plants have hidden most of our craters." },
      decoys: [
        { text: "Volcanoes that fell in on themselves", why: "The Moon did have volcanoes long ago, but most craters came from crashes.", fact: "The Moon has 'moonquakes' that can last for more than ten minutes." },
        { text: "Astronauts digging for Moon dust", why: "Astronauts only scooped up a little, and the craters are far older.", fact: "The astronauts brought back about 380 kilograms of Moon rock." },
        { text: "Bubbles of gas popping in the rock", why: "Some people did wonder about that, but Moon rocks show that crashes made them.", fact: "Scientists think that the Moon was made when something as big as Mars hit the young Earth." },
      ],
    },
    {
      q: "Where was the iron in your blood first made?",
      hint: "It happened long before the Earth was here.",
      answer: { text: "Inside stars", why: "Big stars made it and blew up long ago. The bits became planets, rocks, plants and you. So you're made of stardust!", fact: "The gold in a ring was probably made when dead stars crashed together." },
      decoys: [
        { text: "Inside volcanoes", why: "Volcanoes bring up rock with iron in it, but the iron is older than the Earth.", fact: "Tonnes of space dust fall on to the Earth every day." },
        { text: "Inside your bones", why: "Your bones make new blood, but the iron has to come from your food.", fact: "There's more than one star for every grain of sand on all the Earth's beaches, scientists think." },
        { text: "Under the sea", why: "There's iron on the sea bed, but it wasn't made there.", fact: "On one of Saturn's moons, icy snow shoots up from cracks in the ground." },
      ],
    },
  ],
} satisfies QuizFile
