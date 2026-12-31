import type { QuizFile } from '../../types'

export default {
  title: 'London Secrets',
  emoji: '🚇',
  blurb: 'Pretend houses, park pelicans and what hides under the streets.',
  questions: [
    {
      q: "How much of the London Underground is really under the ground?",
      hint: "Think about Tube trains near the edges of London. Can passengers see trees and gardens out of the window?",
      answer: { text: "Less than half of it", why: "Only about 45 out of every 100 miles of Tube track are in tunnels. The rest runs outside in the daylight.", fact: "The Tube is the oldest underground railway in the world. It opened in 1863, with steam trains puffing through the tunnels!" },
      decoys: [
        { text: "All of it", why: "The name tricks nearly everybody! Many Tube trains pop out of the tunnels and rattle past back gardens.", fact: "Chesham, the station furthest from the middle of London, is out among green hills and fields." },
        { text: "All of it except one station", why: "There are lots of open-air stations, not just one. More than half of the track is above ground.", fact: "Hampstead is the deepest Tube station. Its platforms are about as far down as a 15-storey building is tall." },
        { text: "None of it any more", why: "Tube trains still use tunnels every day, especially in the busy middle of the city.", fact: "Tube tunnels stay warm all year, because the clay around them has been soaking up heat from the trains for over 100 years." },
      ],
    },
    {
      q: "Which bright green birds fly wild around London's parks?",
      hint: "You might expect to meet this noisy bird in a jungle or a pet shop.",
      answer: { text: "Parakeets", why: "Thousands of ring-necked parakeets live wild in London. They came from pet birds that escaped or were let go.", fact: "Parakeets from warm countries can manage London winters because some of their family live in the chilly hills of the Himalayas." },
      decoys: [
        { text: "Hummingbirds", why: "Hummingbirds only live wild in North and South America, so none visit London's flowers.", fact: "A hummingbird can fly backwards, which almost no other bird can do." },
        { text: "Toucans", why: "Toucans live in the rainforests of Central and South America. London's winters would be far too cold for them.", fact: "A toucan's giant beak is mostly full of air pockets, so it is much lighter than it looks." },
        { text: "Peacocks", why: "A few peacocks live in fancy London gardens, but they are looked after by people and are mostly blue. They don't fly wild in flocks.", fact: "Peacock feathers have hardly any blue colour in them. Tiny shapes in the feather bounce blue light back at you." },
      ],
    },
    {
      q: "Which huge-beaked birds have lived in St James's Park for over 350 years?",
      hint: "This bird has a stretchy pouch under its beak that works like a fishing net.",
      answer: { text: "Pelicans", why: "A Russian ambassador gave pelicans to King Charles II as a present in 1664, and pelicans have lived in the park ever since.", fact: "One of the park's pelicans used to fly over to London Zoo to steal fish from the penguins and other animals." },
      decoys: [
        { text: "Flamingos", why: "Flamingos live at London Zoo, not on the lake in St James's Park.", fact: "Flamingo chicks hatch grey. They turn pink from the food they eat." },
        { text: "Storks", why: "Storks have long pointy beaks, but the park's famous old residents have a big pouch.", fact: "White storks can't sing. They clatter their beaks together to say hello." },
        { text: "Vultures", why: "Vultures eat dead animals and would not enjoy life on a city duck pond.", fact: "Some vultures have such strong stomach acid that it kills dangerous germs in their food." },
      ],
    },
    {
      q: "Two houses in Leinster Gardens have painted-on windows and nobody inside. What are they hiding?",
      hint: "Long ago, trains under London made lots of smoke and steam that had to escape somewhere.",
      answer: { text: "A gap above a railway line", why: "Steam trains needed an open space to puff out their smoke. The pretend house fronts were built to hide the hole and keep the street looking smart.", fact: "The wall of the pretend houses is only about as thick as a tall child is high, with nothing behind it but fresh air and train tracks!" },
      decoys: [
        { text: "A secret spy office", why: "It would be a great spy base, but there are no rooms behind the front wall at all.", fact: "London's real MI6 spies work in a giant green and cream building right beside the Thames that everyone can see." },
        { text: "An underground swimming pool", why: "There is no pool there. Look behind the wall and you see railway tracks down below.", fact: "Some London houses really do have pools dug deep under their gardens. People call them iceberg homes." },
        { text: "A store for theatre scenery", why: "The fronts do look like stage scenery! But they are a real wall, built in the 1860s to cover a gap.", fact: "Theatre scenery is often painted on flat frames, so a whole castle can be carried by a few people." },
      ],
    },
    {
      q: "What did little trains with no drivers carry under London for more than 75 years?",
      hint: "People dropped these things into red boxes on the street.",
      answer: { text: "Letters and parcels", why: "The Post Office had its own tiny railway called Mail Rail. It whizzed post under the busy streets from 1927 until 2003.", fact: "Today you can squeeze into a small train and ride through the old Mail Rail tunnels at the Postal Museum." },
      decoys: [
        { text: "Fresh milk", why: "Milk travelled into London on ordinary big railways, then went to doorsteps on carts and milk floats.", fact: "Milk floats were some of the first electric vehicles that lots of people saw every day." },
        { text: "Library books", why: "Library books moved around by van, not on their own secret railway.", fact: "The British Library in London has so many books that some of them are stored in rooms deep underground." },
        { text: "Gold bars", why: "London's gold sits in vaults under the Bank of England. It didn't ride round on little trains every day.", fact: "Each big gold bar in the Bank of England weighs about 12 kilograms, as much as a toddler." },
      ],
    },
    {
      q: "In 1952 a bus was crossing Tower Bridge when the road began to lift. What did the driver do?",
      hint: "There was no time to stop, so the driver had to be very brave and very quick.",
      answer: { text: "Sped up and jumped the gap", why: "Albert Gunter put his foot down and the double-decker bus leapt over the gap, landing on the other side. Everybody survived.", fact: "Albert was given a £10 reward for his quick thinking, and a day off work!" },
      decoys: [
        { text: "Reversed back to the start", why: "The road was already rising under the bus, so there was no time to back up.", fact: "Tower Bridge still lifts about 800 times a year to let tall ships through." },
        { text: "Climbed out and ran for help", why: "The driver stayed at the wheel to look after the passengers.", fact: "In 1968 a pilot flew a fast jet right through Tower Bridge, between the road and the high walkways." },
        { text: "Hooted until the road stopped", why: "The bridge workers were too far away to stop it in time. There were only seconds to act.", fact: "Tower Bridge lifts now use electricity and oil, but they used to be powered by steam engines." },
      ],
    },
    {
      q: "What does the little Rolling Bridge in Paddington do that most bridges can't?",
      hint: "Think of how a woodlouse or a hedgehog protects itself.",
      answer: { text: "Curls up into a ball shape", why: "The bridge has eight sections. Pistons push them up until the ends meet and the bridge sits on the bank in an eight-sided ring.", fact: "Its designer, Thomas Heatherwick, also designed the London 2012 Olympic cauldron and the newer red London buses." },
      decoys: [
        { text: "Sinks under the water", why: "This one goes up, not down! Some other bridges really do sink to let boats pass over them.", fact: "Greece has sinking bridges at the Corinth Canal, and people sometimes find fish on them when they rise up again." },
        { text: "Folds shut like a fan", why: "Close! That is a different bridge just along the water, called the Fan Bridge, which opens in five long fingers.", fact: "Folding fans were probably invented in Japan over 1,000 years ago." },
        { text: "Floats off down the canal", why: "The Rolling Bridge is fixed to one bank, so it can't drift away.", fact: "Floating bridges do exist. One near Seattle, in America, is longer than 20 football pitches in a row." },
      ],
    },
    {
      q: "Why do hundreds of deer live in Richmond Park?",
      hint: "Long ago, kings had a favourite hobby that needed horses, dogs and a big open space.",
      answer: { text: "A king wanted to hunt them", why: "King Charles I came to Richmond in the 1600s to escape the plague in London. He put a wall round the land and filled it with deer to hunt.", fact: "Nobody hunts for fun there now. The deer munch low branches, so many trees have a perfectly straight bottom edge." },
      decoys: [
        { text: "They escaped from a zoo", why: "Nobody lost them! They were put there on purpose, nearly 400 years ago.", fact: "London Zoo opened in 1828 for scientists. Ordinary visitors were not allowed in until 1847." },
        { text: "They swam over from France", why: "Deer can swim, but these were brought to the park by people.", fact: "Red deer really do swim between Scottish islands to find better grass." },
        { text: "Farmers keep them for milk", why: "The deer are not milked. They roam free and look after themselves.", fact: "In snowy parts of the world, some people do milk reindeer. The milk is much creamier than cow's milk." },
      ],
    },
    {
      q: "What are the giant silver hoods standing in a row across the River Thames for?",
      hint: "London is close to the sea, and sometimes storms push the sea up the river.",
      answer: { text: "Stopping the city from flooding", why: "They are part of the Thames Barrier. When a very high tide is coming, huge steel gates swing up to hold back the water.", fact: "Each of the biggest gates is as tall as a five-storey building when it is raised, and as wide as Tower Bridge's opening." },
      decoys: [
        { text: "Catching rubbish in the river", why: "The Thames does have floating rubbish traps, but they are small. These giant hoods cover machines that move the flood gates.", fact: "Seals, seahorses and even small sharks live in the Thames, so keeping it clean matters." },
        { text: "Making electricity from waves", why: "They look like power machines, but they don't make electricity. They cover the engines that lift flood gates.", fact: "The Tate Modern art gallery, further up the river, used to be a power station." },
        { text: "Giving ships a place to park", why: "Ships sail between the silver hoods, but they don't park there.", fact: "London was once the busiest port in the world, with ships bringing in tea, sugar and even elephants." },
      ],
    },
    {
      q: "What must a London black cab driver do before they get their badge?",
      hint: "The test is called The Knowledge, and it takes most people three or four years.",
      answer: { text: "Learn thousands of streets by heart", why: "Drivers must remember about 25,000 streets and the places along them, without looking at a map.", fact: "Scientists looked at cab drivers' brains and found that a part used for remembering places had grown bigger!" },
      decoys: [
        { text: "Drive a red bus for one year", why: "Bus drivers have their own training. Cab drivers have a different and very tricky test.", fact: "Some London buses have run partly on fuel made from old cooking oil." },
        { text: "Win a race around the city", why: "Speed isn't the point. Knowing the best way to go is what counts.", fact: "In the rush hour, a bicycle can often cross the middle of London faster than a car." },
        { text: "Build their own taxi engine", why: "Drivers don't have to build engines, just know the way perfectly.", fact: "Black cabs can turn round in a really tiny space. That helps them get out of narrow London streets." },
      ],
    },
  ],
} satisfies QuizFile
