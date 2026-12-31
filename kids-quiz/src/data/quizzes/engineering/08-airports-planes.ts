import type { QuizFile } from '../../types'

export default {
  title: 'Airports & How Planes Fly',
  emoji: '✈️',
  blurb: 'Follow your suitcase, meet the controllers and find out what keeps a plane up.',
  questions: [
    {
      q: "What makes a heavy plane lift up into the sky?",
      hint: "Hold your hand flat out in a strong wind, then tilt it a little. What happens?",
      answer: { text: "Air pushing up on its wings", why: "Wings are curved and tilted. As the plane speeds forward, they push air down, and the air pushes the plane up.", fact: "A big jet's wings can bend upwards by several metres while it is flying, and that's perfectly safe." },
      decoys: [
        { text: "Light gas hidden in the roof", why: "Airships float with light gas, but planes don't have any. They need speed.", fact: "Airships once carried passengers across the Atlantic Ocean, with a dining room on board." },
        { text: "Engines that point at the ground", why: "Most plane engines push backwards to go forwards. The wings do the lifting.", fact: "A few special jets, like the Harrier, can point their engine blast down and take off straight up." },
        { text: "A strong spring in the runway", why: "Runways are just very long, smooth, hard strips. The plane needs the room to get up to speed.", fact: "On some navy ships, a giant catapult does help to throw planes into the air." },
      ],
    },
    {
      q: "How does your suitcase find the right plane at a big airport?",
      hint: "Something gets stuck on the handle when you drop it off.",
      answer: { text: "Machines read the code on its label", why: "The label has a barcode. Scanners read it and send the bag along moving belts to the correct flight.", fact: "Some airports have many kilometres of suitcase belts hidden under the floor, like a secret roller coaster." },
      decoys: [
        { text: "Sniffer dogs match it to its owner", why: "Airport dogs do have a job, but it's sniffing for things that aren't allowed.", fact: "A dog called a beagle often works at airports, sniffing for food that could carry plant diseases." },
        { text: "Pilots pick out bags by colour", why: "Pilots are busy checking the plane. And there are far too many black suitcases!", fact: "Two pilots on the same flight often eat different meals, in case one meal makes someone ill." },
        { text: "Each airline has its own bag shape", why: "Bags come in every shape and size. It's the label that matters.", fact: "Suitcases that are never collected may be sold in an auction, with the contents a surprise." },
      ],
    },
    {
      q: "What do air traffic controllers do?",
      hint: "Imagine a police officer directing traffic, but in the sky.",
      answer: { text: "Tell pilots when it's safe to move", why: "Controllers watch planes on screens and talk to pilots by radio, so the planes always stay far apart.", fact: "Pilots say 'niner' instead of 'nine' on the radio, so it doesn't get mixed up with 'five'." },
      decoys: [
        { text: "Fly the planes from the ground", why: "Pilots do the flying. Controllers tell them where to go and when.", fact: "Planes have an autopilot that can steer for hours, while the pilots check everything is going well." },
        { text: "Check that people have tickets", why: "Other airport staff do that at the gate. Controllers work in the tower or a quiet dark room.", fact: "Control towers have tilted windows, so that the controllers don't see reflections." },
        { text: "Load all the food on board", why: "Special catering trucks do that. They lift up on legs to reach the plane door.", fact: "Food tastes less salty and sweet high in the sky, so airlines often add extra flavour." },
      ],
    },
    {
      q: "Why do your ears sometimes pop when a plane goes up?",
      hint: "There's something all around you that presses on you, even though you can't see it.",
      answer: { text: "The air pressure is changing", why: "There's less air pressing on you up high. The pop is air moving out of your ears to even things up.", fact: "Swallowing, yawning or sucking a sweet can help your ears to pop." },
      decoys: [
        { text: "The engines are very noisy", why: "Engines are loud, but noise doesn't make your ears pop.", fact: "Some of the quietest seats on a plane are near the front, ahead of the engines." },
        { text: "The plane air is too dry", why: "Plane air is very dry, and it can make your nose and lips dry, but it doesn't cause the pop.", fact: "Plane air can be drier than the air in a desert." },
        { text: "The seat belt is too tight", why: "A seat belt goes round your tummy, so it can't do anything to your ears.", fact: "Pilots switch on the seat belt sign before bumps, which are caused by swirly air called turbulence." },
      ],
    },
    {
      q: "What do the big painted numbers on a runway tell the pilot?",
      hint: "Think about a compass.",
      answer: { text: "Which direction the runway points", why: "The number is the compass direction with the last zero taken off. Runway 27 points to 270 degrees, which is west.", fact: "The Earth's magnetic north slowly moves, so airports sometimes have to repaint their runway numbers." },
      decoys: [
        { text: "How long the runway is", why: "Pilots check the length on their charts. The painted number means something else.", fact: "Some runways are over five kilometres long. It would take you more than an hour to walk along one." },
        { text: "How many planes are waiting", why: "Paint can't change every minute. Controllers tell pilots about queues on the radio.", fact: "At busy airports, a plane may land or take off about every 45 seconds." },
        { text: "How fast the wind is blowing", why: "Pilots look at a windsock or listen to the weather report for that.", fact: "Planes like to take off into the wind, because it gives their wings extra lift." },
      ],
    },
    {
      q: "Why do some airports have hawks or falcons working there?",
      hint: "What could be a danger to a plane's engine near the ground?",
      answer: { text: "To scare smaller birds away", why: "Birds can get sucked into engines or hit the plane. When they see a hawk, they fly off somewhere safer.", fact: "Some airports use a robot bird that flaps its wings just like a real falcon." },
      decoys: [
        { text: "To carry notes to the pilots", why: "Pilots use radios for messages. The birds are there to frighten other birds.", fact: "Pigeons did carry messages for armies, and some even won medals." },
        { text: "To catch mice in the terminal", why: "Hawks do eat mice, but they work outside, near the runways.", fact: "A kestrel can hang almost still in the air while it looks for mice below." },
        { text: "To entertain waiting passengers", why: "They have a serious safety job, not a show.", fact: "Some airports do have fun for passengers. Singapore's has a butterfly garden and a giant slide." },
      ],
    },
    {
      q: "What is the 'black box' that helps people to find out what happened on a flight?",
      hint: "It listens and remembers.",
      answer: { text: "A super-tough recorder", why: "It records the plane's height, speed and the pilots' voices. If something goes wrong, experts can learn how to make flying safer.", fact: "Black boxes are bright orange, so that they are easy to find!" },
      decoys: [
        { text: "A spare engine", why: "Planes don't carry a spare engine inside, but a jet with two engines can still fly on just one.", fact: "A big jet engine can be wider than a bus." },
        { text: "A locked safe", why: "Planes do sometimes carry valuable things, but the black box isn't for money.", fact: "Racehorses fly on planes too, in special stalls with a groom to look after them." },
        { text: "A first aid kit", why: "Planes do carry first aid kits, but this box stores information.", fact: "A black box sends out a ping under water for at least 30 days, so searchers can find it." },
      ],
    },
    {
      q: "What do the white lines behind a high-flying plane come from?",
      hint: "Breathe out on a freezing cold day. What do you see?",
      answer: { text: "Steam freezing into ice crystals", why: "Hot engines give off water. In the icy air up high, it freezes into a long, thin cloud called a contrail.", fact: "If contrails last a long time, the air up there is damp, and rain could be on its way." },
      decoys: [
        { text: "Smoke from burning tyres", why: "Tyres do puff smoke when they touch down, but they are folded away during the flight.", fact: "Plane tyres are often filled with nitrogen gas, because it is safer than ordinary air." },
        { text: "Paint rubbing off the wings", why: "Paint stays on the plane for years. The lines are really thin clouds.", fact: "Painting a jumbo jet can take hundreds of litres of paint, and that makes the plane heavier." },
        { text: "Dust shaken from the wheels", why: "The wheels are tucked inside, and there's very little dust so high up.", fact: "Planes cruise about 10 kilometres up, higher than Mount Everest." },
      ],
    },
    {
      q: "Why do aeroplane windows have rounded corners?",
      hint: "If you want to tear a packet, where is it easiest to start?",
      answer: { text: "Square corners could crack", why: "Air pushes hard on the walls from inside. The push piles up at sharp corners, but flows smoothly round curves.", fact: "Engineers learned this in the 1950s, after an early jet called the Comet had serious accidents." },
      decoys: [
        { text: "Round ones let in more light", why: "A square window the same width would let in a bit more light. The shape is for safety.", fact: "On some new planes, you press a button to turn the window dark instead of pulling a blind." },
        { text: "Round glass is cheaper to make", why: "Cutting curves is actually harder. It's worth it to stop cracks.", fact: "Plane windows are made of tough plastic in layers, not ordinary glass." },
        { text: "They look like ships' portholes", why: "They do look a bit like that, but planes copy the shape because it's strong.", fact: "Many plane windows have a tiny hole at the bottom, which lets air through and stops them steaming up." },
      ],
    },
    {
      q: "What must workers spray on a plane before take-off when it is icy?",
      hint: "Grown-ups may do the same thing to a car window on a frosty morning.",
      answer: { text: "Warm liquid that melts ice", why: "Ice changes the shape of the wings, so they can't lift as well. The liquid clears it and stops more ice forming.", fact: "The liquid is often dyed orange or green, so the workers can see which parts they have covered." },
      decoys: [
        { text: "Soapy foam to clean the paint", why: "Planes do get washed, but not just before take-off in the freezing cold.", fact: "When some pilots retire, fire engines spray an arch of water over their plane to say goodbye." },
        { text: "Oil to make it more slippery", why: "Making it slippery won't get rid of ice, and that's the real danger.", fact: "Sharkskin has tiny ridges that help it slip through water. Some planes have a film that copies it." },
        { text: "Grit to help the wheels grip", why: "Grit goes on icy roads. Little stones could be sucked into a jet engine.", fact: "Airports have giant snow-clearing teams. The machines drive in a slanted line, like a flock of geese." },
      ],
    },
  ],
} satisfies QuizFile
