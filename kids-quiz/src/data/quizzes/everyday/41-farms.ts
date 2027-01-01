import type { QuizFile } from '../../types'

export default {
  title: "Farms & Growing Food",
  emoji: "🚜",
  blurb: "Milking robots, floating fields and cows with four-part stomachs.",
  questions: [
    {
      q: "Why does a cow spend so long chewing, even when it isn't eating grass?",
      hint: "It's the same mouthful, second time around.",
      answer: { text: "It brings food back up to chew again", why: "Grass is tough. A cow swallows it, then burps it back up and chews it again. This is called chewing the cud.", fact: "A cow's stomach has four parts." },
      decoys: [
        { text: "It is trying to clean its teeth", why: "Cows have no top front teeth at all, just a hard pad.", fact: "A cow can chew for about eight hours a day." },
        { text: "It is grinding its teeth to sharpen them", why: "Chewing does wear their teeth down, but it's grass that they're working on.", fact: "Cows get stressed when they are kept away from their best friend." },
        { text: "It keeps grass in its cheeks for later", why: "Hamsters store food in their cheeks, but cows use their stomachs.", fact: "Cows burp out a lot of gas, and that gas helps to warm up the Earth." },
      ],
    },
    {
      q: "How can some modern cows be milked without a farmer there?",
      hint: "The cow decides when to go, and gets a tasty snack.",
      answer: { text: "A robot does the milking", why: "The cow walks in when she likes. Lasers help the robot to find her teats, and it cleans and milks her gently.", fact: "Each cow wears a tag, so the robot knows who she is and how much milk she gives." },
      decoys: [
        { text: "The calves drink all of the milk", why: "Calves do drink some milk, but a dairy cow makes far more than one calf needs.", fact: "A newborn calf can stand up within about an hour." },
        { text: "The milk drips out as she walks", why: "The milk has to be squeezed or sucked out.", fact: "Cows have a pattern of bumps on their noses that's as special as a fingerprint." },
        { text: "Cows learn to press a pump", why: "Cows can learn to press buttons for food or a back scratch, but they don't milk themselves.", fact: "A good sheepdog can understand dozens of whistles and words." },
      ],
    },
    {
      q: "Why do farmers grow different crops in a field from one year to the next?",
      hint: "The soil gets tired of the same thing.",
      answer: { text: "It keeps the soil healthy", why: "Each plant takes different food from the soil. Beans and peas even put some goodness back. Changing also stops pests from settling in.", fact: "One teaspoon of good soil can have about a billion tiny living things in it." },
      decoys: [
        { text: "It makes the field look pretty", why: "Farms can be lovely to look at, but the reason is in the soil.", fact: "Sunflowers turn to follow the Sun when they're young." },
        { text: "It gives the bees a change", why: "Bees do like lots of different flowers, but the main reason is in the soil.", fact: "Some farmers play music to cows. Slow songs may help them to give more milk." },
        { text: "It is a rule made by supermarkets", why: "Shops ask for certain foods, but farmers have been doing this for hundreds of years.", fact: "In the Middle Ages, farmers left one field empty each year so that it could rest." },
      ],
    },
    {
      q: "Where does rice like to grow?",
      hint: "Farmers often wear boots or go barefoot for this job.",
      answer: { text: "In shallow, flooded fields", why: "Rice can live with its feet in water, but weeds can't. So flooding helps farmers to keep weeds away.", fact: "In some places, ducks are let into the rice fields to eat the pests." },
      decoys: [
        { text: "On tall trees in the forest", why: "Rice is a kind of grass, so it grows low down.", fact: "In the Philippines, rice steps were cut into the mountains by hand, about 400 to 2,000 years ago." },
        { text: "Deep under the cold ground", why: "We eat the seeds from the top of the plant, not the roots.", fact: "About half of all the people in the world eat rice as their main food." },
        { text: "In dry sand by the beach", why: "Rice needs lots of water and mud.", fact: "There are black, red and purple kinds of rice, as well as white and brown." },
      ],
    },
    {
      q: "What does a combine harvester do?",
      hint: "It does three jobs at once.",
      answer: { text: "Cuts wheat and shakes out the grain", why: "It cuts the crop, knocks the grain loose, and drops the straw behind.", fact: "It's called 'combine' because it combines jobs that used to need lots of people." },
      decoys: [
        { text: "Plants seeds in very neat rows", why: "That's a seed drill, pulled by a tractor.", fact: "The seed drill was made famous by a man called Jethro Tull, about 300 years ago." },
        { text: "Turns the soil over before winter", why: "That's the job of a plough.", fact: "Gulls follow ploughs to gobble up the worms." },
        { text: "Squashes grapes to get their juice", why: "Grapes go to a press. Some people still squash them with their feet!", fact: "One big combine can harvest enough wheat for hundreds of thousands of loaves in a day." },
      ],
    },
    {
      q: "Why do some farmers keep bees near their fruit trees?",
      hint: "Without a visit from a bee, the blossom won't become an apple.",
      answer: { text: "Bees help the flowers make fruit", why: "Bees carry yellow dust, called pollen, from flower to flower. That's how many fruits get started.", fact: "In California, lorries bring billions of bees to the almond trees each spring." },
      decoys: [
        { text: "Bees scare away hungry birds", why: "Birds aren't usually scared of bees. Scarecrows and nets work better.", fact: "In Africa, farmers hang beehives on fences to keep elephants away. Elephants hate bees!" },
        { text: "Bees eat up harmful insects", why: "Ladybirds do that job. Bees only want nectar and pollen.", fact: "Some fruit farmers light small fires in spring, so that frost doesn't spoil the blossom." },
        { text: "Bees eat the rotten apples", why: "Bees like nectar and pollen. Wasps are the ones who love old fruit.", fact: "Tomato flowers need a good shake, and bumblebees do it by buzzing." },
      ],
    },
    {
      q: "How can farmers grow vegetables in a building with no sunlight and no soil?",
      hint: "They need something to take the place of the Sun.",
      answer: { text: "With special lamps and water", why: "The roots sit in water or mist with plant food added, and coloured lamps give light. It's called vertical farming.", fact: "In London, salad has been grown in old tunnels deep under the streets." },
      decoys: [
        { text: "With warm air and plant pills", why: "Warmth and plant food both help, but a plant can't grow without light.", fact: "Plants look green because they bounce back green light and use the red and blue." },
        { text: "With magnets under the floor", why: "Plants don't grow by magnets.", fact: "Astronauts have grown lettuce, chillies and flowers on the Space Station." },
        { text: "With sand from a hot desert", why: "Sand isn't much use without light and food.", fact: "Saudi Arabia has giant round green fields in the desert, watered by a long arm that turns in a circle." },
      ],
    },
    {
      q: "What does a scarecrow do?",
      hint: "Birds think it might be a person.",
      answer: { text: "Frightens birds away from seeds", why: "Birds stay away for a while, but crows are clever and soon find out the truth.", fact: "Long ago, children were paid to run about in the fields, shouting and shaking rattles at the birds." },
      decoys: [
        { text: "Shows where the farm begins", why: "Farms have fences and gates for that.", fact: "Some farms now use lasers or kites shaped like hawks." },
        { text: "Marks where seeds were sown", why: "Farmers use sticks or labels for that. This one is made to look alive.", fact: "Crows can remember a person's face for years." },
        { text: "Points to where the wind blows", why: "That's a weathervane, and it's often shaped like a cockerel.", fact: "In Japan, the village of Nagoro has more scarecrows than people." },
      ],
    },
    {
      q: "Why do farm sheep need a haircut every year?",
      hint: "Think about why you need to visit the hairdresser.",
      answer: { text: "Their wool never stops growing", why: "Without a trim, they would get too hot and too heavy to move well. Shearing doesn't hurt them.", fact: "A champion shearer can clip a sheep in under a minute." },
      decoys: [
        { text: "Short wool keeps them warmer", why: "Long wool is warmer. That's why farmers wait for the warm weather.", fact: "A lamb can find its mum in a big flock by the sound of her voice." },
        { text: "Old wool turns poisonous", why: "Old wool isn't poisonous, just hot, heavy and dirty.", fact: "Sheep can remember the faces of about 50 other sheep for years." },
        { text: "Dogs can't herd woolly sheep", why: "Sheepdogs can manage any sheep, woolly or not.", fact: "Sheep have sideways pupils, so they can see almost all the way around them." },
      ],
    },
    {
      q: "How did the Aztecs grow crops in the middle of a lake?",
      hint: "They made their own land.",
      answer: { text: "They built garden islands from mud", why: "They piled up mud and plants in shallow water to make long, rich plots called chinampas, with canals between them.", fact: "You can still ride a boat between some of these gardens in Mexico City today." },
      decoys: [
        { text: "They floated pots on wooden rafts", why: "Their gardens looked as if they floated, but they were really fixed to the lake bed.", fact: "The Aztecs gave us words such as 'avocado', 'chilli' and 'tomato'." },
        { text: "They drained all the water away", why: "The Aztecs used the water. It was the Spanish, later on, who drained most of the lake.", fact: "The Aztec city had a clean water pipe and streets that were swept each day." },
        { text: "They hung baskets from tall trees", why: "Some plants do grow in baskets, but this was a whole farm.", fact: "Aztec farmers grew maize, beans and squash, which help each other to grow." },
      ],
    },
  ],
} satisfies QuizFile
