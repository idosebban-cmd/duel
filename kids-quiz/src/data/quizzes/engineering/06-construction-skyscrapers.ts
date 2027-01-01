import type { QuizFile } from '../../types'

export default {
  title: 'Construction & Skyscrapers',
  emoji: '🏗️',
  blurb: 'Deep roots, wobbly towers and machines that chew through rock.',
  questions: [
    {
      q: "Before a skyscraper goes up, builders go down. What do they put deep in the ground?",
      hint: "A tall tree has something under the soil that stops it from falling over.",
      answer: { text: "Long posts called piles", why: "Piles are giant posts of concrete or steel. They push down to firm ground and hold up the heavy tower, a bit like tree roots.", fact: "The piles under the Burj Khalifa, the world's tallest building, go down about 50 metres. That's as deep as ten giraffes stacked up." },
      decoys: [
        { text: "Giant metal springs", why: "Some buildings in earthquake places do sit on bouncy pads, but a tower's weight is held up by strong posts.", fact: "Rubber pads under some hospitals let the ground shake while the building stays nearly still." },
        { text: "A thick bed of straw", why: "Straw would squash flat and rot. Skyscrapers need something very strong.", fact: "People really do build cosy houses from straw bales, but only little ones." },
        { text: "Tanks full of air", why: "Air tanks would try to float up, not hold a building down.", fact: "The Empire State Building weighs about as much as 60,000 elephants." },
      ],
    },
    {
      q: "Why does the skyscraper Taipei 101 have a giant golden ball hanging inside it?",
      hint: "Think about strong winds pushing the top of a tall building from side to side.",
      answer: { text: "To stop the tower swaying too much", why: "When the wind pushes the tower one way, the heavy ball swings the other way and calms the movement.", fact: "The ball weighs as much as about 130 elephants, and visitors can go up and see it." },
      decoys: [
        { text: "To ring the time like a bell", why: "It hangs like a bell, but it makes no ding-dong. Its job is to steady the tower.", fact: "The ball has its own cartoon character, called Damper Baby." },
        { text: "To store water for the taps", why: "The ball is solid steel, made from thick round plates. There isn't any water in it.", fact: "Many New York buildings have wooden water tanks on their roofs that look like little rockets." },
        { text: "To pull the lifts up and down", why: "Lifts do use heavy weights, but they hang in the lift shafts. This ball has a different job.", fact: "Lifts in Taipei 101 zoom up so fast that the air inside is changed gently to stop your ears hurting." },
      ],
    },
    {
      q: "Why do builders put steel bars inside concrete?",
      hint: "Concrete is great at being squashed, but not so good at being pulled or bent.",
      answer: { text: "To stop it cracking when it bends", why: "Steel is strong when you pull it. Concrete is strong when you squash it. Together they can cope with almost anything.", fact: "The bars are called rebar. They have little bumps all over, so the concrete can grip them tightly." },
      decoys: [
        { text: "To keep it warm in winter", why: "Metal doesn't keep concrete warm. The bars are there to make it stronger.", fact: "Concrete warms itself up while it hardens. Big dams need cooling pipes inside to carry the heat away." },
        { text: "To make it lighter to lift", why: "Steel is heavier than concrete, so the bars add weight.", fact: "A French gardener called Joseph Monier put wire in concrete flowerpots to make them stronger. Builders loved the idea." },
        { text: "To carry electricity to lights", why: "Electricity goes through separate wires in safe plastic tubes, not through the steel bars.", fact: "Some new concrete has bacteria inside that can fill in tiny cracks by itself." },
      ],
    },
    {
      q: "Why does the drum on a concrete lorry keep turning round and round?",
      hint: "What happens to thick porridge if you stop stirring it?",
      answer: { text: "So the concrete doesn't set", why: "Turning keeps the sand, stones, cement and water mixed. If it stopped for too long, the concrete would start going hard.", fact: "Inside the drum is a spiral blade. Turn one way and it mixes, turn the other way and it pushes the concrete out!" },
      decoys: [
        { text: "So the engine stays cool", why: "Engines have their own radiators and fans for that. The drum is for the concrete.", fact: "If the concrete in a lorry gets too hot and starts to set, adding sugar can slow it down." },
        { text: "So the lorry doesn't tip over", why: "The heavy moving load makes the lorry harder to drive, not easier.", fact: "A full concrete lorry can weigh more than 25 tonnes, the same as about 20 cars." },
        { text: "So the rain can't get inside", why: "The drum has a small opening at the back, and turning doesn't keep the rain out.", fact: "Concrete can harden under water, because it sets by joining up with water, not by drying." },
      ],
    },
    {
      q: "What does a giant tunnel boring machine leave behind it as it chews through the ground?",
      hint: "The hole must not fall in after the machine has gone through.",
      answer: { text: "A finished tunnel wall", why: "While the front digs, machines behind it fit curved concrete pieces together into a strong ring.", fact: "Tunnel machines are given women's names for good luck. Two in London were called Ada and Phyllis." },
      decoys: [
        { text: "A heap of broken rock", why: "The broken rock doesn't stay there. A long moving belt carries it away out of the tunnel.", fact: "Some tunnel machines are longer than a football pitch, with a control room, a toilet and a kitchen inside." },
        { text: "A row of wooden props", why: "Miners used wooden props long ago. Modern machines use curved concrete pieces.", fact: "The idea for tunnel machines came from the shipworm, a sea creature that lines its holes as it chews wood." },
        { text: "A line of tiny explosions", why: "Some tunnels through hard rock are blasted, but this machine grinds with spinning cutters.", fact: "Soil dug out from London's Elizabeth line was used to make a nature reserve for birds." },
      ],
    },
    {
      q: "What is Dubai's Burj Khalifa famous for being?",
      hint: "You would need to tip your head back a very long way to see the top.",
      answer: { text: "The tallest building in the world", why: "It is 828 metres high, which is more than two and a half Eiffel Towers.", fact: "You can watch the sunset from the ground, zoom up in the lift, and watch it set all over again!" },
      decoys: [
        { text: "The oldest building in the world", why: "It opened in 2010, so it is quite young. Some stone buildings are over 5,000 years old.", fact: "It takes cleaners about three months to wash all of its windows." },
        { text: "The widest building in the world", why: "It is tall and thin, and gets narrower towards the top.", fact: "The building with the most floor space on Earth is a giant one in Chengdu, China, with an indoor beach." },
        { text: "The heaviest building in the world", why: "It is very heavy, but the record is held by a huge government building in Romania.", fact: "That heavy palace in Romania has over 1,000 rooms." },
      ],
    },
    {
      q: "Why did people hardly ever build very tall buildings before the 1850s?",
      hint: "Imagine climbing up to the 30th floor with your shopping.",
      answer: { text: "There were no safe lifts", why: "Nobody wanted to climb hundreds of stairs. Then Elisha Otis invented a brake that stopped a lift from falling if the rope snapped.", fact: "Otis showed off his brake by standing on a lift high above a crowd while someone cut the rope!" },
      decoys: [
        { text: "There were no metal nails", why: "People have used metal nails for thousands of years.", fact: "The Romans left nearly a million nails buried at a fort in Scotland." },
        { text: "It was against the law", why: "Some cities do have height rules now, but that isn't what kept buildings low.", fact: "In London, some views of St Paul's Cathedral are protected, so towers can't be built in the way." },
        { text: "Nobody could make big windows", why: "Glass was tricky to make, but you can build a tower with small windows. The problem was getting people to the top.", fact: "Before lifts, the top floor was often the cheapest place to live. Now it's usually the most expensive." },
      ],
    },
    {
      q: "Which big yellow machine is best for digging a deep hole?",
      hint: "It works like your own arm, with a shoulder, an elbow and a cupped hand.",
      answer: { text: "An excavator", why: "An excavator has a long bending arm with a bucket on the end. It can turn right round to tip out the soil.", fact: "Tough oil pushes its arm along. This is called hydraulics, and it works a bit like squirting water through a syringe." },
      decoys: [
        { text: "A bulldozer", why: "A bulldozer pushes soil along with a wide blade. It is better at making ground flat than digging deep.", fact: "Bulldozers have tracks instead of wheels so that they don't sink into mud." },
        { text: "A road roller", why: "A road roller squashes things flat with heavy metal drums. It can't dig at all.", fact: "Some road rollers shake as they roll, to pack the ground down even harder." },
        { text: "A forklift", why: "A forklift slides two metal prongs under things to lift them.", fact: "Forklifts steer with their back wheels, so they can turn in very tight corners." },
      ],
    },
    {
      q: "What are the outside walls of many glass skyscrapers a bit like?",
      hint: "The glass isn't holding up the building. Something inside is.",
      answer: { text: "A curtain hanging on a frame", why: "The steel or concrete frame inside does all the hard work. The glass just hangs on the outside to keep out wind and rain.", fact: "Builders really do call it a curtain wall." },
      decoys: [
        { text: "An eggshell holding itself up", why: "Eggshells are strong because of their curved shape. Flat glass walls need a frame to hold them.", fact: "London's round City Hall was nicknamed the glass egg." },
        { text: "A stack of heavy blocks", why: "Old castles worked like that, with thick walls at the bottom. Glass towers have a skeleton inside.", fact: "One early Chicago tower made of brick needed walls almost two metres thick at the bottom." },
        { text: "A balloon full of air", why: "Some sports domes are held up by air, but skyscrapers aren't.", fact: "A curved London tower once focused sunlight so strongly that it melted parts of a parked car." },
      ],
    },
    {
      q: "Which material can hold up a tall building and also grows back?",
      hint: "Look for something that starts as a tiny seed.",
      answer: { text: "Wood", why: "Thin layers of wood glued together are incredibly strong. Norway has a wooden tower with 18 floors.", fact: "In a fire, the outside of a very thick beam turns to charcoal, which protects the wood inside for a long time." },
      decoys: [
        { text: "Steel", why: "Steel is super strong, but it is made from iron dug out of rocks, so it can't grow back.", fact: "Old steel can be melted and used again and again. A food tin might become part of a bridge." },
        { text: "Granite", why: "Granite is a hard rock. It formed deep underground over a very long time.", fact: "The outside stones of many old banks are granite because it looks strong and hardly wears away." },
        { text: "Glass", why: "Glass is made from melted sand. It can be recycled, but it doesn't grow.", fact: "Some glass floors in tall towers are strong enough to hold the weight of an elephant." },
      ],
    },
  ],
} satisfies QuizFile
