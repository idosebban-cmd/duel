import type { QuizFile } from '../../types'

export default {
  title: 'Cool Transport & Vehicles',
  emoji: '🚄',
  blurb: 'Trains that float, ships that crush ice and boats that dive.',
  questions: [
    {
      q: "How does a maglev train move along without touching its track?",
      hint: "Have you ever tried to push two fridge magnets together and felt them push back?",
      answer: { text: "Powerful magnets hold it up", why: "Magnets lift the train a tiny bit and pull it forward. With nothing rubbing, it can go super fast.", fact: "A maglev train in Japan reached 603 kilometres an hour. That's faster than some planes!" },
      decoys: [
        { text: "Jets of steam lift it", why: "Old trains used steam to turn their wheels, but steam can't hold up a whole train.", fact: "The fastest steam engine ever, Mallard, reached 126 miles an hour in 1938." },
        { text: "Tiny wings keep it up", why: "Trains don't have wings for flying. This one floats because of magnets.", fact: "Very fast trains push so much air that they can make a loud boom when they leave a tunnel." },
        { text: "Hidden cables pull it along", why: "Cable cars hang from cables, but a maglev floats above its track.", fact: "San Francisco's cable cars grab on to a moving cable hidden under the road." },
      ],
    },
    {
      q: "What does a hovercraft ride on?",
      hint: "It has big fans and a stretchy rubber skirt.",
      answer: { text: "A cushion of air", why: "Fans blow air down under the skirt. The hovercraft lifts up and can glide over water, sand, mud or ice.", fact: "The inventor, Christopher Cockerell, tested his idea with an empty cat food tin inside a coffee tin, and something to blow the air." },
      decoys: [
        { text: "A layer of bubbles", why: "Some big ships do blow bubbles underneath to slip along more easily, but a hovercraft uses blown air.", fact: "Penguins let out tiny bubbles from their feathers to help them zoom through the water." },
        { text: "Hidden rubber wheels", why: "There are no wheels under there. Wheels would sink in soft mud.", fact: "Lifeboat crews use hovercraft to rescue people who are stuck in deep mud." },
        { text: "Two long skis", why: "Skis are for snowmobiles and some small planes.", fact: "Planes in Antarctica can land on skis instead of wheels." },
      ],
    },
    {
      q: "How does an icebreaker ship get through thick sea ice?",
      hint: "The front of the ship is curved, like the bottom of a spoon.",
      answer: { text: "It slides on top and crushes it", why: "The rounded front rides up onto the ice, and then the ship's huge weight snaps the ice below.", fact: "Some icebreakers can pump water from side to side to rock themselves free if they get stuck." },
      decoys: [
        { text: "It melts it with hot water", why: "Melting that much ice would take far too long. Crushing is quicker.", fact: "The strongest icebreakers are powered by nuclear energy and can break ice about three metres thick." },
        { text: "It saws it with a giant blade", why: "Icebreakers don't have a big saw on the front. They use their weight.", fact: "People once sawed ice from frozen lakes and shipped it to hot countries to keep food cold." },
        { text: "It dives down underneath it", why: "Submarines can go under the ice, but icebreakers stay on top.", fact: "In 1958 a submarine called Nautilus travelled right underneath the North Pole." },
      ],
    },
    {
      q: "How does a submarine sink down into the sea when it wants to?",
      hint: "A bottle full of air floats. What happens if you let water in?",
      answer: { text: "It lets water into its tanks", why: "Water makes the submarine heavier, so it sinks. To come up, it blows air into the tanks and pushes the water out.", fact: "Submarines can make drinking water and air to breathe out of sea water." },
      decoys: [
        { text: "It drops a heavy anchor", why: "An anchor holds a ship in one place. It wouldn't take a submarine up and down.", fact: "The biggest ship anchors weigh more than three elephants." },
        { text: "It points its nose straight down", why: "Little fins do help it to tilt gently, but first it has to get heavier.", fact: "Submarines are shaped like fat cigars because round shapes are good at not being squashed." },
        { text: "It pumps out all its air", why: "The crew need that air to breathe! The tanks are separate from the rooms.", fact: "On some submarines, sailors share bunks. One sleeps while another works." },
      ],
    },
    {
      q: "Why do bullet trains in Japan have such long, pointy noses?",
      hint: "An engineer who loved birdwatching had the idea. The bird dives into water with hardly a splash.",
      answer: { text: "To slip quietly through the air", why: "One bullet train copied the beak of a kingfisher. Its smooth shape stopped it making a loud boom in tunnels.", fact: "Bullet trains are so punctual that a delay of a minute or so gets noticed." },
      decoys: [
        { text: "To make room for the engine", why: "The motors are spread out under the floor, all along the train. The nose is that shape for the air.", fact: "Japan does have a few sleeper trains, with tiny bedrooms and even showers." },
        { text: "To push snow off the tracks", why: "Snowploughs have a wedge-shaped blade. A bullet train's nose is for smooth air.", fact: "In snowy parts of Japan, sprinklers spray warm water to melt the snow on the tracks." },
        { text: "To join on to other trains", why: "Some bullet trains do link up, using a hook hidden behind a little hatch. But that isn't why the nose is long.", fact: "A yellow bullet train nicknamed Doctor Yellow checks the tracks for problems. Spotting it is meant to be lucky." },
      ],
    },
    {
      q: "What makes a hot air balloon rise into the sky?",
      hint: "Think about where the warm air goes in a room.",
      answer: { text: "Hot air is lighter than cold air", why: "A burner heats the air in the balloon. Warm air spreads out, so it weighs less than the cooler air outside and floats up.", fact: "The first passengers in a hot air balloon were a sheep, a duck and a cockerel, in France in 1783." },
      decoys: [
        { text: "The flame pushes it like a rocket", why: "Rocket fire blasts downwards. A balloon's flame points up and just warms the air.", fact: "Balloon pilots can't steer. They go up or down to find a wind blowing the right way." },
        { text: "The basket is made of light wood", why: "The basket is often woven from wicker, but it isn't what makes the balloon go up.", fact: "Wicker is still used for baskets because it bends a little and makes landings less bumpy." },
        { text: "The wind lifts it off the ground", why: "Too much wind makes it dangerous to take off. Balloons like calm mornings.", fact: "Riding in a balloon feels very still, because you are moving along with the wind." },
      ],
    },
    {
      q: "Why are the back wheels of a tractor so big and chunky?",
      hint: "Think about what happens to thin wheels on soft, muddy ground.",
      answer: { text: "To grip mud without sinking", why: "Wide tyres spread the tractor's weight out. The deep ridges bite into the soil and push it forward.", fact: "Farmers sometimes put water inside tractor tyres to make them heavier and grippier." },
      decoys: [
        { text: "To go faster on the road", why: "Tractors are slow on roads. Their big wheels are for power, not speed.", fact: "One special racing tractor has gone at 247 kilometres an hour." },
        { text: "To help the farmer see further", why: "Sitting up high is handy, but the tyres are that big for grip.", fact: "Many new tractors can steer themselves in straight lines using satellites in space." },
        { text: "To squash weeds in the field", why: "Farmers try not to squash the soil, because plants need air around their roots.", fact: "The first tractors were steam engines that were pulled to the farm by horses." },
      ],
    },
    {
      q: "How do trains stay on their rails when they go round a bend?",
      hint: "Look closely at the shape of a train's wheel. It isn't flat like a car's.",
      answer: { text: "Their wheels are sloped like cones", why: "On a bend, the sloped wheels slide sideways a bit and steer the train back to the middle by themselves.", fact: "Each wheel also has a lip on the inside edge, just in case." },
      decoys: [
        { text: "The driver turns a steering wheel", why: "Train drivers don't have a steering wheel. They control how fast the train goes.", fact: "A long, fast train can need more than a kilometre to stop." },
        { text: "Magnets hold the wheels down", why: "Ordinary trains have no magnets holding them down. Their own weight and wheel shape do the job.", fact: "A steel train wheel touches the rail in a spot only about as big as a small coin." },
        { text: "The wheels sit in deep grooves", why: "Trams in city streets do run in grooves, but train wheels sit on top of smooth rails.", fact: "Some trains drop sand in front of their wheels when the rails are wet, to stop them slipping." },
      ],
    },
    {
      q: "In Wuppertal, in Germany, there is a train that does something strange. What is it?",
      hint: "Look up! The rails are above the roof.",
      answer: { text: "It hangs upside down from its track", why: "The carriages dangle from a rail in the air. The train has glided over the river and streets since 1901.", fact: "In 1950 a baby elephant called Tuffi rode on it, got scared, jumped out into the river and was fine!" },
      decoys: [
        { text: "It drives along the river bed", why: "It does follow a river, but high above the water, not under it.", fact: "The Channel Tunnel, between England and France, is the longest undersea stretch of any train tunnel." },
        { text: "It climbs up the side of a wall", why: "Some mountain trains climb very steep slopes with toothed wheels, but not this one.", fact: "A Swiss mountain railway called Stoosbahn has round cabins that turn, so you always stand level." },
        { text: "It turns into a boat at the end", why: "Some buses can drive into water and float, but this train stays in the air.", fact: "Some trains do ride on ships. In Italy, a train rolls onto a ferry to get to the island of Sicily." },
      ],
    },
    {
      q: "Why doesn't a moving bicycle fall over as easily as a bicycle that is standing still?",
      hint: "Think about what you do with the handlebars when you start to wobble.",
      answer: { text: "Tiny steering moves keep it balanced", why: "When a moving bike tips, the front wheel turns that way a little. That puts the wheels back under you.", fact: "Scientists gave a riderless bike a push and it rolled along and balanced by itself!" },
      decoys: [
        { text: "The tyres stick to the ground", why: "Tyres do grip the road, but they don't glue you upright. Stop, and you will tip.", fact: "The first bikes with air in the tyres were made by a man whose son had a bumpy tricycle." },
        { text: "The pedals are very heavy", why: "Pedals are light. They push the bike along but don't hold it up.", fact: "An early bicycle from 1817 had no pedals at all. You pushed along with your feet." },
        { text: "The air underneath holds it up", why: "Air can hold up a hovercraft, but not a bicycle. There isn't enough push.", fact: "The fastest bike riders, tucked behind a car that blocks the wind, have gone faster than most racing cars." },
      ],
    },
  ],
} satisfies QuizFile
