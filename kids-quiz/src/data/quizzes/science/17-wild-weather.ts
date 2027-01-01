import type { QuizFile } from '../../types'

export default {
  title: 'Wild Weather & Extreme Storms',
  emoji: '⛈️',
  blurb: 'Why thunder rumbles, what clouds weigh and how to spot a rainbow.',
  questions: [
    {
      q: "Why do you see lightning before you hear the thunder?",
      hint: "They both start at the same moment, but they race to reach you.",
      answer: { text: "Light travels faster than sound", why: "Light reaches you almost at once. Sound is much slower, so the boom arrives later.", fact: "Count the seconds between the flash and the bang. Every three seconds means about one kilometre away." },
      decoys: [
        { text: "Thunder happens in a different cloud", why: "Thunder comes from the lightning itself. The air gets so hot that it bursts outwards with a bang.", fact: "Lightning is about five times hotter than the surface of the Sun." },
        { text: "Your eyes wake up faster than your ears", why: "Your ears are actually very quick. It's the sound that takes time to get to you.", fact: "Somewhere on Earth, lightning flashes about 40 times every second." },
        { text: "The rain slows the thunder down", why: "Rain makes noise, but it hardly changes how fast sound moves.", fact: "Thunder can be heard about 15 kilometres away." },
      ],
    },
    {
      q: "Where should you look for a rainbow when the Sun comes out during rain?",
      hint: "Your shadow points towards it.",
      answer: { text: "On the opposite side to the Sun", why: "Sunlight goes into raindrops, bounces off the back and comes out split into colours. You need the Sun behind you.", fact: "From a plane, you can sometimes see a rainbow as a complete circle." },
      decoys: [
        { text: "Right next to the Sun", why: "The raindrops need to send the light back to you, so the Sun must be behind you. Never look straight at the Sun!", fact: "Sometimes the Sun does have bright spots beside it, called sun dogs. Ice crystals make them." },
        { text: "Straight up above your head", why: "Rainbows make a curve in front of you, not above you.", fact: "No two people see exactly the same rainbow, because each person's light comes from different drops." },
        { text: "Always towards the north", why: "It depends on where the Sun is, not on the compass.", fact: "The Moon can make a rainbow too. It's called a moonbow, and it looks almost white." },
      ],
    },
    {
      q: "What are clouds made of?",
      hint: "When you walk through fog, your face gets damp.",
      answer: { text: "Tiny drops of water or ice", why: "The drops are so small that they hang in the air. When they join together and get heavy, they fall as rain.", fact: "A fluffy white cloud can weigh as much as 100 elephants. It floats because its drops are tiny and spread out." },
      decoys: [
        { text: "Puffs of smoke from chimneys", why: "Smoke can help drops to form, but clouds are mostly water.", fact: "Every raindrop starts with a speck of dust, smoke or salt in the middle." },
        { text: "Very thin, stretched-out snow", why: "Some high clouds have ice in them, but lots of clouds are just water drops.", fact: "The highest wispy clouds are called cirrus, which means 'curl of hair'." },
        { text: "Air that has turned white", why: "Air has no colour. Clouds look white because the drops bounce sunlight around.", fact: "Clouds look dark before rain because they are so thick that light can't get through." },
      ],
    },
    {
      q: "What shape is a small falling raindrop?",
      hint: "It isn't like the pointy ones in cartoons.",
      answer: { text: "Round, like a tiny ball", why: "Water pulls itself into a ball. Bigger drops get flattened by the air, so they look like the top half of a burger bun.", fact: "Very big raindrops break apart as they fall, so rain never comes in giant blobs." },
      decoys: [
        { text: "Pointed at the top, like a tear", why: "That's how we draw them, but real raindrops never have a point.", fact: "A raindrop from a high cloud can take a few minutes to reach the ground." },
        { text: "Long and thin, like a pencil", why: "Rain looks like lines because it's moving fast. Each drop is really round.", fact: "In a hot desert, rain can dry up before it lands. That is called virga." },
        { text: "Flat with six sides, like a snowflake", why: "Snowflakes have six sides because of the way ice grows. Raindrops are liquid.", fact: "Fresh rain can make a lovely earthy smell. It has its own name: petrichor." },
      ],
    },
    {
      q: "What is the calm, clear hole in the middle of a hurricane called?",
      hint: "You have two of them, and you're using them to look around.",
      answer: { text: "The eye", why: "Winds spin fiercely all around, but in the middle it can be quiet and even sunny. Then the other side of the storm arrives.", fact: "Special pilots called Hurricane Hunters fly right into the eye to measure the storm." },
      decoys: [
        { text: "The mouth", why: "A storm does seem to swallow things, but the middle has a different name.", fact: "Hurricanes, typhoons and cyclones are all the same kind of storm. The name depends on where you are." },
        { text: "The heart", why: "It is in the centre, like a heart, but that's not the word people use.", fact: "Hurricanes get their energy from warm sea water, and fade away over land." },
        { text: "The belly", why: "Good guess, but scientists chose another part of the body.", fact: "Hurricanes are given names from a list. The names of the worst storms are never used again." },
      ],
    },
    {
      q: "What does a tornado look like?",
      hint: "It touches both the cloud and the ground.",
      answer: { text: "A spinning tube of wind", why: "It stretches down from a big storm cloud. The fastest winds on the ground happen inside tornadoes.", fact: "Tornadoes have picked up fish and frogs from ponds and dropped them somewhere else." },
      decoys: [
        { text: "A wall of tall sea water", why: "That sounds like a tsunami, which is a giant wave made by an earthquake.", fact: "In the open sea a tsunami can travel as fast as a jet plane." },
        { text: "A flat, wide sheet of snow", why: "When wind blows thick snow about, it's called a blizzard.", fact: "In a whiteout, you can't tell where the snow ends and the sky begins." },
        { text: "A rolling cloud of desert dust", why: "That's a dust storm. It can be taller than a skyscraper, but it isn't a spinning tube.", fact: "Dust from the Sahara blows across the ocean and helps to feed the Amazon rainforest." },
      ],
    },
    {
      q: "How does hail grow into big, hard lumps of ice?",
      hint: "Imagine a yo-yo inside a storm cloud.",
      answer: { text: "Winds keep lifting it back up", why: "Strong winds toss a bit of ice about in a cold cloud. Each time, more water freezes on, until it's too heavy to stay up.", fact: "The heaviest hailstone ever measured weighed about one kilogram. Ouch!" },
      decoys: [
        { text: "Snowflakes land and stick together", why: "Snowflakes make fluffy clumps, not hard balls. Hail grows up in storm clouds.", fact: "Cut a big hailstone in half and you may see rings, like an onion." },
        { text: "Raindrops freeze when they hit the road", why: "That's freezing rain, and it makes roads very slippery. Hail is already ice when it falls.", fact: "Hail happens a lot in spring and summer, because that's when big storms grow." },
        { text: "Ice breaks off planes and falls down", why: "That can happen, but it's very rare. Hail grows inside storm clouds.", fact: "Hail can dent metal, so some car makers hang nets over their new cars." },
      ],
    },
    {
      q: "How do weather forecasters know what's coming tomorrow?",
      hint: "They need lots of measurements and something that can do sums very quickly.",
      answer: { text: "Supercomputers study measurements", why: "Satellites, ships, balloons and weather stations send in numbers. Giant computers work out what will happen next.", fact: "Twice a day, about 900 places around the world let go of weather balloons at the same time." },
      decoys: [
        { text: "They ring people in the next country", why: "Countries do share their weather news, but forecasters need computers to put it all together.", fact: "The first weather maps by telegraph were made in the 1800s." },
        { text: "They copy last year's weather", why: "Last year can give you a rough idea, but each day is different.", fact: "A forecast for tomorrow is right about nine times out of ten." },
        { text: "They watch how the cows sit", why: "Lots of people say that cows lie down before rain, but it isn't a good way to tell.", fact: "The colder it is, the slower crickets chirp. You can work out the temperature by counting!" },
      ],
    },
    {
      q: "What is always true about the shape of a snowflake?",
      hint: "Count its arms.",
      answer: { text: "It has six sides or arms", why: "Tiny bits of water join up in a six-sided pattern when they freeze, so snow crystals have six sides.", fact: "In the 1880s a farmer called Wilson Bentley took photos of more than 5,000 snowflakes through a microscope." },
      decoys: [
        { text: "It has eight arms like a spider", why: "Paper snowflakes sometimes have eight, but real ones are built on sixes.", fact: "Snow isn't really white. Each crystal is clear, but together they scatter light." },
        { text: "It is round until it lands", why: "Snowflakes grow their pattern up in the cloud as they fall.", fact: "A snowflake takes about an hour to drift down to the ground." },
        { text: "It matches the one next to it", why: "Each flake has a different journey through the cloud, so big ones nearly never match.", fact: "The coldest place on Earth, Antarctica, gets so little snow that it counts as a desert." },
      ],
    },
    {
      q: "What makes the wind blow?",
      hint: "Warm air goes up. Something has to fill the space it leaves.",
      answer: { text: "The Sun warming some air more than others", why: "Warm air rises and cooler air rushes in to take its place. That rushing air is the wind.", fact: "The windiest continent is Antarctica, where cold air slides down off the ice." },
      decoys: [
        { text: "Trees waving their branches about", why: "It's the other way round! The wind makes the trees wave.", fact: "Some trees on windy coasts grow bent over to one side." },
        { text: "Clouds pushing against each other", why: "Clouds don't push the wind. The wind pushes the clouds.", fact: "High up there are fast rivers of wind called jet streams. Planes use them to save fuel." },
        { text: "Waves pushing the air towards the land", why: "Wind makes most waves, not the other way round.", fact: "A wave can travel right across an ocean from a storm on the other side." },
      ],
    },
  ],
} satisfies QuizFile
