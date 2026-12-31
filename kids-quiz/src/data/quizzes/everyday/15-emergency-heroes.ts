import type { QuizFile } from '../../types'

export default {
  title: 'Emergency Heroes & Rescue Gear',
  emoji: '🚒',
  blurb: 'Fire engines, lifeboats and the clever kit that saves lives.',
  questions: [
    {
      q: "On the front of some ambulances, the word AMBULANCE is written backwards. Why?",
      hint: "Where does the driver of the car in front look to see what's behind?",
      answer: { text: "So drivers can read it in a mirror", why: "Mirrors flip writing round. In a car's mirror, the backwards word looks the right way, so the driver knows to move over.", fact: "Leonardo da Vinci wrote his notebooks in mirror writing. You need a mirror to read them." },
      decoys: [
        { text: "So it can be read from the sky", why: "Helicopters look down on the roof, not the front. Roofs often have big numbers on them.", fact: "Many police cars have a code on the roof so that helicopter crews can tell which car is which." },
        { text: "So people look twice at it", why: "Odd writing does catch your eye, but it was done for mirrors.", fact: "The first ambulances were carts pulled by horses." },
        { text: "So other countries understand it", why: "Backwards writing would be even harder to understand! It's for mirrors.", fact: "You can call 112 for help in lots of different countries, even with your phone locked." },
      ],
    },
    {
      q: "Why did fire stations use to have a pole to slide down?",
      hint: "Every second counts when the alarm rings.",
      answer: { text: "It was quicker than the stairs", why: "Firefighters slept upstairs. Sliding down saved precious seconds, and nobody tripped on the steps.", fact: "The first fire pole was wooden, and it was invented in Chicago in the 1870s." },
      decoys: [
        { text: "It held up the station's roof", why: "Buildings have strong walls and beams for that. The pole was for sliding.", fact: "Some fire stations had spiral stairs, because the fire horses kept trying to climb the ordinary ones!" },
        { text: "It was good exercise for them", why: "Firefighters do need to be very fit, but sliding down isn't much exercise.", fact: "A firefighter's kit, with the air tank, can weigh as much as a seven-year-old child." },
        { text: "It rang a bell when touched", why: "The bell rang first, and then they slid down.", fact: "Dalmatians used to run beside fire carriages to clear the way and calm the horses." },
      ],
    },
    {
      q: "What happens if a big RNLI lifeboat is rolled upside down by a giant wave?",
      hint: "Think of a bath toy that always bobs back up the right way.",
      answer: { text: "It turns itself the right way up", why: "Its heavy parts are low down and its cabin is full of air, so it flips back in a few seconds.", fact: "Most lifeboat crews in Britain are volunteers. They leave their jobs or beds when the pager beeps." },
      decoys: [
        { text: "It turns into a small submarine", why: "Lifeboats are watertight, but they are made to float, not to dive.", fact: "Some early lifeboats were full of cork to help them float." },
        { text: "It splits into two smaller boats", why: "Staying in one piece is much safer! But some big lifeboats do carry a smaller boat inside.", fact: "A brave young woman called Grace Darling helped to row through a storm to save shipwrecked people in 1838." },
        { text: "It shoots a rope up to a helicopter", why: "Helicopters do lower ropes to boats, but a lifeboat can turn over by itself.", fact: "Lifeboat crews strap themselves into bouncy seats, because hitting big waves is like being dropped." },
      ],
    },
    {
      q: "Why are Saint Bernard dogs famous for mountain rescue?",
      hint: "They have thick fur, big paws and a wonderful nose.",
      answer: { text: "They found people lost in the snow", why: "Monks in the Alps kept these huge dogs. They could sniff out travellers buried under deep snow.", fact: "One dog, called Barry, is said to have saved about 40 people. The barrel round the neck is just a story from paintings." },
      decoys: [
        { text: "They pulled sledges full of food", why: "Huskies are the famous sledge dogs. Saint Bernards were known for their noses.", fact: "Snow is full of air, so a dog can smell a person through a metre or more of it." },
        { text: "They guarded sheep from wolves", why: "Other big mountain dogs do that job. These dogs are famous for finding people.", fact: "Today smaller dogs do most snow rescues. They fit in helicopters and don't sink so much." },
        { text: "They warned skiers about storms", why: "There were no weather-dog jobs. Their work was finding people, and they were very gentle.", fact: "A Saint Bernard can weigh more than a grown-up person." },
      ],
    },
    {
      q: "How does a fire engine's ladder reach high windows?",
      hint: "Think of a telescope that a pirate might use.",
      answer: { text: "Sections slide out of each other", why: "The ladder is made of several pieces packed together. An engine pushes them out one after another.", fact: "The tallest fire ladders can reach higher than a 30-storey building." },
      decoys: [
        { text: "Firefighters screw pieces on", why: "That would be much too slow. The whole ladder slides out in about a minute.", fact: "Some ladders are so long that the fire engine has a second driver at the back to steer the rear wheels." },
        { text: "It blows up like a balloon", why: "Firefighters do have big blow-up cushions for people to jump on, but ladders are metal.", fact: "Fire engines put out strong metal legs before the ladder goes up, so that they don't tip over." },
        { text: "It unrolls like a carpet", why: "Hoses are rolled up like that. Ladders have to stay stiff.", fact: "A big fire hose pushes back so hard that it can take two or three people to hold it." },
      ],
    },
    {
      q: "What do the shiny strips on a firefighter's jacket do?",
      hint: "They work best when a torch or a headlight is pointing at them.",
      answer: { text: "Bounce light back so they can be seen", why: "Tiny glass beads in the strips send light straight back. That makes firefighters easy to spot in the dark or in smoke.", fact: "Cats' eyes in the road were invented by a man who saw a real cat's eyes shining at night." },
      decoys: [
        { text: "Glow by using a battery inside", why: "There's no battery. The strips only shine when light hits them.", fact: "Firefighters also carry an alarm that screeches if they stop moving for too long." },
        { text: "Turn red when the fire is too hot", why: "They don't change colour. Firefighters use cameras to see how hot things are.", fact: "A thermal camera can see a warm person through thick smoke." },
        { text: "Show how many fires they put out", why: "They are not like badges. Everyone's strips are for being seen.", fact: "Firefighters spend much of their time teaching people how to stop fires from starting." },
      ],
    },
    {
      q: "What does a defibrillator, the machine you may see in a box on a wall, do?",
      hint: "It has a picture of a heart with a lightning zigzag on it.",
      answer: { text: "Gives a heart a shock to restart its beat", why: "Sometimes a heart wobbles instead of beating. An electric shock can help it to find its rhythm again.", fact: "The machine talks to you and tells you just what to do, so that anybody can use it." },
      decoys: [
        { text: "Pumps clean air into someone's lungs", why: "Paramedics use a mask and a bag for that. A defibrillator is for the heart.", fact: "Some old red phone boxes in Britain now have a defibrillator inside instead of a phone." },
        { text: "Checks if someone's bone is broken", why: "X-ray machines do that at the hospital.", fact: "Paramedics can carry a special scoop stretcher that splits in half and slides under you." },
        { text: "Sends a photo to the nearest doctor", why: "Ambulances can send information to hospitals, but this box has a different job.", fact: "Drones have delivered defibrillators to people in Sweden, and helped to save lives." },
      ],
    },
    {
      q: "How do rescuers find a person who is lost in the mountains at night?",
      hint: "People give off something that a special camera can see.",
      answer: { text: "Cameras that see body heat", why: "A warm person glows brightly on the camera's screen against the cold ground. Helicopters and drones carry them.", fact: "The signal for help in British mountains is six blasts on a whistle, then a one-minute wait." },
      decoys: [
        { text: "Metal detectors on long poles", why: "Metal detectors only work close up. They couldn't search a whole mountain.", fact: "Some ski clothes have a small reflector sewn in that rescuers can find with a special detector." },
        { text: "Satellites that take photos", why: "Satellites are too high up to spot one person in the dark.", fact: "Rescue dogs follow the smell of tiny bits of skin that fall off us all the time." },
        { text: "Loudspeakers that listen for echoes", why: "Bats find things with echoes, but on a rocky mountain every rock would echo back.", fact: "If you are lost, it's best to stay in one place. It makes you easier to find." },
      ],
    },
    {
      q: "How do some planes help to put out huge forest fires?",
      hint: "They swoop low over a lake first.",
      answer: { text: "They scoop up water and drop it", why: "The plane skims across a lake and fills its tanks in about 12 seconds. Then it drops the water on the flames.", fact: "Some planes drop bright red powder mixed with water instead. The colour shows the pilots where they have been." },
      decoys: [
        { text: "They blow the flames out with fans", why: "Wind makes a big fire worse, because it feeds the flames with air.", fact: "Firefighters who parachute from planes into forests are called smokejumpers." },
        { text: "They drop thousands of fire blankets", why: "A fire blanket is great for a small kitchen fire, but not for a whole forest.", fact: "Some pine cones only open and drop their seeds after the heat of a fire." },
        { text: "They pull the burning trees away", why: "Planes can't grab trees. Firefighters on the ground cut gaps to stop fire spreading.", fact: "In some places, goats are used to munch dry bushes, so that fires have less to burn." },
      ],
    },
    {
      q: "Why do ambulances and fire engines change the sound of their siren at a crossroads?",
      hint: "Your ears notice something new more than something that stays the same.",
      answer: { text: "A new sound grabs people's attention", why: "People get used to one noise. A sudden change makes them look up, and helps them to tell where it's coming from.", fact: "A siren sounds higher as it comes towards you and lower as it goes away." },
      decoys: [
        { text: "The old sound has run out of power", why: "Sirens run on the vehicle's electricity, so they don't run out like that.", fact: "Some new sirens rumble so low that you can feel them in your chest." },
        { text: "It turns the traffic lights green", why: "Some cities do have a signal that changes the lights, but the new sound is for people's ears.", fact: "Sirens are named after creatures in Greek stories whose singing made sailors crash." },
        { text: "Each road has its own siren tune", why: "The driver chooses the sound. It doesn't belong to a road.", fact: "Different countries have different siren sounds. In Japan, ambulances also speak to drivers and say thank you." },
      ],
    },
  ],
} satisfies QuizFile
