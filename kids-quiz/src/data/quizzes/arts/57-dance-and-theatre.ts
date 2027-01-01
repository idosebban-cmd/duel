import type { QuizFile } from '../../types'

export default {
  title: "Dance & Theatre",
  emoji: "🎭",
  blurb: "Spinning on toes, secret trapdoors and plays that lasted all day.",
  questions: [
    {
      q: "How do ballet dancers stand on the tips of their toes?",
      hint: "Look at what's on their feet.",
      answer: { text: "They wear shoes with stiff, hard ends", why: "Pointe shoes have layers of cloth and glue that make a strong box for the toes. Dancers train for years before they use them.", fact: "A top dancer can wear out a pair of pointe shoes in a single show." },
      decoys: [
        { text: "They hang from wires that we can't see", why: "Some shows do fly actors on wires, but ballet dancers do this with their own strength.", fact: "The first famous dancer on pointe was Marie Taglioni, about 190 years ago." },
        { text: "They have a spring fitted in each heel", why: "Springs would make them wobble. They need something firm.", fact: "Dancers often bash new shoes on the floor to make them quieter." },
        { text: "They balance with weights in their skirt", why: "A ballet skirt, called a tutu, is very light.", fact: "One tutu can have more than ten layers of net." },
      ],
    },
    {
      q: "Who played the girls' parts when Shakespeare's plays were first acted, about 400 years ago?",
      hint: "Women weren't allowed on the stage in England then.",
      answer: { text: "Boys and young men", why: "They wore dresses, wigs and make-up, and spoke in high voices. So Juliet was first played by a boy!", fact: "Shakespeare's plays were performed in the daytime, because there were no electric lights." },
      decoys: [
        { text: "The queen's own ladies", why: "Rich ladies did act in private shows at court, but not in public theatres.", fact: "Queen Elizabeth I loved plays, and the actors came to her palace." },
        { text: "Puppets on long sticks", why: "There were puppet shows, but not for these plays.", fact: "People who stood to watch paid one penny, and were called groundlings." },
        { text: "Nobody, as there weren't any", why: "There are lots of great girls and women in his plays.", fact: "Shakespeare's theatre, the Globe, burned down after a cannon set fire to its roof." },
      ],
    },
    {
      q: "What does it mean when actors say 'break a leg'?",
      hint: "It's a topsy-turvy sort of wish.",
      answer: { text: "Good luck", why: "Many actors think that saying 'good luck' brings bad luck, so they say the opposite. Nobody is sure how it began.", fact: "Some actors won't say the name 'Macbeth' in a theatre. They call it 'the Scottish play'." },
      decoys: [
        { text: "Be careful", why: "It sounds like a warning, but it's a kind wish.", fact: "Whistling in a theatre was once thought to be unlucky, because sailors worked the ropes and used whistles as signals." },
        { text: "Speak up", why: "Actors learn to make their voice reach the back row without shouting.", fact: "Ancient Greek theatres were built so well that you could hear from the very back." },
        { text: "Hurry up", why: "When it's time to go on, they're told, 'Beginners, please!'", fact: "The room where actors wait is called the green room, even if it isn't green." },
      ],
    },
    {
      q: "Why did actors in ancient Greece wear big masks?",
      hint: "Some theatres held more than 14,000 people.",
      answer: { text: "So that everyone could see the feelings", why: "A huge happy or sad face could be seen from far away. It also let one actor play several parts.", fact: "The smiling and sad masks are still a sign for theatre today." },
      decoys: [
        { text: "So that the sun didn't burn their noses", why: "Plays were held in the sun, but the masks were for telling the story.", fact: "In Greece, plays were part of a festival that went on for days, with prizes." },
        { text: "So that they could breathe in the dust", why: "The masks had a big open mouth for speaking, so dust could still get in.", fact: "Greek actors were all men." },
        { text: "So that the gods wouldn't know them", why: "Plays were put on to please the god Dionysus, so nobody was hiding.", fact: "Greek theatres had a crane to make 'gods' fly in." },
      ],
    },
    {
      q: "What do the dancers' hands do in classical Indian dance?",
      hint: "The hands can 'say' flower, bird or river.",
      answer: { text: "They tell the story with shapes", why: "Each hand shape has its own meaning. Dancers use their eyes and eyebrows too.", fact: "Dancers wear rows of little bells on their ankles, sometimes more than 100 on each leg." },
      decoys: [
        { text: "They hold up heavy pots of water", why: "There are folk dances with pots on the head, but these hands need to be free.", fact: "In one dance from Rajasthan, women balance a tower of pots on their head." },
        { text: "They beat a drum tied to the waist", why: "Musicians play the drums, and the dancers' feet stamp out the beat.", fact: "The oldest book about Indian dance is around 2,000 years old." },
        { text: "They stay quite still at their sides", why: "In Irish dancing the arms stay down, but not in this one.", fact: "Irish dancers' feet move so fast that they can be hard to follow." },
      ],
    },
    {
      q: "What makes the sound in tap dancing?",
      hint: "Look under the shoes.",
      answer: { text: "Metal plates on the shoes", why: "There's one under the toe and one under the heel. The dancer is a drummer and a dancer at once.", fact: "Tap grew in America from African and Irish dances." },
      decoys: [
        { text: "Wooden blocks on strings", why: "Clogs make a good wooden clack, but tap shoes use something else.", fact: "Dancers used to put wood on their soles before they used metal." },
        { text: "A drummer behind the stage", why: "There's often music too, but the taps come from the feet.", fact: "A very fast tapper can make more than 1,000 taps in a minute." },
        { text: "Microphones in the floor", why: "Those can make it louder, but they don't make the taps.", fact: "In the film Happy Feet, a penguin tap-dances. A real dancer, Savion Glover, did the steps." },
      ],
    },
    {
      q: "How do stage ghosts or genies suddenly pop up out of nowhere?",
      hint: "Look down.",
      answer: { text: "Through a trapdoor in the floor", why: "The actor stands on a little lift under the stage. Whoosh, up they come, often with a puff of smoke.", fact: "In Shakespeare's time, the space under the stage was called 'hell'." },
      decoys: [
        { text: "From a box in the front row", why: "The audience would see them walk up. The secret is under the stage.", fact: "An old trick called Pepper's Ghost uses a sheet of glass to make a see-through ghost." },
        { text: "By running on really fast", why: "You'd still see them coming.", fact: "Stage smoke is often made with dry ice, which is frozen gas." },
        { text: "By painting them on a curtain", why: "A painted ghost can't walk about or speak.", fact: "Some huge theatre sets weigh more than a lorry and move by computer." },
      ],
    },
    {
      q: "What is the haka, danced by people in New Zealand?",
      hint: "You might see it before a rugby match.",
      answer: { text: "A powerful Māori dance", why: "It has stamping, chanting, big eyes and stuck-out tongues. It can welcome guests, honour people or show strength.", fact: "There are many different haka, for weddings, funerals and sport." },
      decoys: [
        { text: "A slow dance for two people", why: "That sounds more like a waltz.", fact: "When the waltz was new, some people were shocked to see dancers hold each other so close." },
        { text: "A dance done on tall sticks", why: "Stilt dancing is done in parts of Africa and the Caribbean.", fact: "The Moko Jumbies of Trinidad dance on very high stilts." },
        { text: "A dance with a paper dragon", why: "That's the dragon dance from China.", fact: "The longest dragon dance costume was over five kilometres long." },
      ],
    },
    {
      q: "What is a lion dance at Chinese New Year?",
      hint: "Count the legs.",
      answer: { text: "Two people dancing inside one costume", why: "One is the head and front legs, and the other is the back. They leap and shake to loud drums.", fact: "Shopkeepers hang up a lettuce for the lion to 'eat'. It spits the leaves out to spread good luck." },
      decoys: [
        { text: "One strong person on all fours", why: "It would be very hard for one person to leap about like that!", fact: "The dancers often train in kung fu, because they need to be strong." },
        { text: "A giant balloon pulled by children", why: "Some parades use balloons, but this is a costume with people in it.", fact: "The best lion dancers jump along the tops of tall poles." },
        { text: "A long row of people with poles", why: "That's the dragon dance. The dragon is much longer, and held up on poles.", fact: "The lion's eyes can blink, and its ears can wiggle." },
      ],
    },
    {
      q: "What did plays in Japan's kabuki theatre have that made them exciting, over 250 years ago?",
      hint: "Strong men under the floor had to push.",
      answer: { text: "A stage that turned round", why: "It could spin to show a new place in seconds. Japan had this long before Europe did.", fact: "Kabuki actors wear white make-up with bold stripes. Red often means a hero, and blue a baddie." },
      decoys: [
        { text: "A roof that showed films", why: "Films hadn't been invented yet.", fact: "Kabuki actors stop and hold a dramatic pose, and people in the audience call out their name." },
        { text: "A stage that was on ice", why: "Ice shows came much later, when people could make ice indoors.", fact: "In Japan's bunraku theatre, three people work one big puppet." },
        { text: "A screen that had words", why: "Words on screens are modern. People knew the stories well.", fact: "Early kabuki shows could go on from morning until evening." },
      ],
    },
  ],
} satisfies QuizFile
