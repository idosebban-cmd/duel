import type { QuizFile } from '../../types'

export default {
  title: "Films & Cartoons",
  emoji: "🎬",
  blurb: "Coconut horses, green screens and how drawings come alive.",
  questions: [
    {
      q: "How did film makers make the sound of horses' hooves?",
      hint: "You could find it on a tropical island.",
      answer: { text: "By tapping coconut shells together", why: "People who make sounds for films are called Foley artists. Half shells on gravel sound just like a trotting horse.", fact: "Snapping celery makes a good sound of breaking bones." },
      decoys: [
        { text: "By recording thunder far away", why: "Thunder rumbles. Hooves go clip-clop.", fact: "Shaking a thin sheet of metal makes great pretend thunder." },
        { text: "By speeding up a ticking clock", why: "It would sound too thin. Hooves are hollow and woody.", fact: "Squeezing a bag of cornflour sounds like feet walking on snow." },
        { text: "By dropping books on the floor", why: "That makes a thud, not a clip-clop.", fact: "Flapping a pair of leather gloves sounds like a bird's wings." },
      ],
    },
    {
      q: "Why do actors often stand in front of a bright green screen?",
      hint: "Why is that colour a good choice? Think about skin and hair.",
      answer: { text: "A computer swaps the green for a picture", why: "The computer finds everything that's green and puts in a jungle, a castle or space. People don't have green skin, so they aren't swapped.", fact: "If an actor wears a green shirt, their body seems to disappear." },
      decoys: [
        { text: "Green light makes the actors look younger", why: "The light can make people look ill! The green gets taken out later.", fact: "Blue screens work too. They're handy if the hero has a green costume." },
        { text: "Green is the only colour that cameras see", why: "Cameras see all colours. But they're extra good at picking up green.", fact: "TV weather people often stand in front of a plain green wall and point at nothing." },
        { text: "Green hides the shadows of the actors", why: "Shadows still show up on green, so the crew use lots of lamps to get rid of them.", fact: "Some films now use giant screens that show the background while they film." },
      ],
    },
    {
      q: "How is a stop-motion film made, with models that seem to move?",
      hint: "It needs lots and lots of patience.",
      answer: { text: "Move it a bit, take a photo, repeat", why: "The photos are shown quickly, one after another, so the model seems to be alive.", fact: "A team may make only a few seconds of film in a whole day." },
      decoys: [
        { text: "Pull the models on very thin strings", why: "Those are string puppets, called marionettes.", fact: "In 2005 a fire destroyed lots of the old Wallace and Gromit models and sets." },
        { text: "Put a small motor inside each model", why: "Some film robots work like that, but stop-motion models stand still for each photo.", fact: "Model makers may have dozens of mouths for one character, one for each sound." },
        { text: "Film real people dressed as models", why: "Actors in suits are used for some monsters, but this is a different trick.", fact: "You can make your own stop-motion film with a phone and some toys." },
      ],
    },
    {
      q: "What was special about the film Snow White and the Seven Dwarfs in 1937?",
      hint: "Many people said that nobody would sit through it.",
      answer: { text: "It was Disney's first long cartoon", why: "Artists drew and painted it by hand. It used more than a million drawings, and it was a huge hit.", fact: "Walt Disney was given one big Oscar and seven tiny ones for it." },
      decoys: [
        { text: "It was the first film to have colour", why: "There were a few colour films before it.", fact: "Some early films were coloured in by hand, one tiny picture at a time." },
        { text: "It was the first film to have sound", why: "Films with talking began about ten years before.", fact: "When films were silent, a pianist played music in the cinema." },
        { text: "It was the first cartoon ever made", why: "Short cartoons had been around for about 30 years.", fact: "One early cartoon star, in 1914, was a dinosaur called Gertie." },
      ],
    },
    {
      q: "What does a clapperboard do when it goes 'snap!' at the start of a shot?",
      hint: "The camera and the microphone work separately.",
      answer: { text: "It helps to match sound and picture", why: "The editor lines up the snap sound with the picture of it closing. Then the voices fit the lips.", fact: "The board also shows the name of the film and the number of the shot." },
      decoys: [
        { text: "It tells the actors when to stop", why: "The director shouts 'Cut!' for that.", fact: "The best take might be the first one or the fiftieth." },
        { text: "It wakes up the camera's battery", why: "The camera is already running when the board snaps.", fact: "Some directors film the end of the story first." },
        { text: "It tells the crew to be quiet", why: "Somebody shouts 'Quiet on set!' before the board snaps.", fact: "If the board is held upside down, it means that it was snapped at the end." },
      ],
    },
    {
      q: "How do computer cartoon makers give a character like a furry monster so much hair?",
      hint: "Nobody draws each hair by hand.",
      answer: { text: "A computer works out how hairs move", why: "Artists guide a few hairs, and the program fills in millions more and makes them swish.", fact: "In Monsters, Inc., Sulley has over two million hairs." },
      decoys: [
        { text: "They film a dog and copy its coat", why: "Artists do watch real animals to learn, but they don't copy the coat.", fact: "Artists on The Lion King drew real lions that were brought into the studio." },
        { text: "They scan a real fur coat", why: "A scan gives a good idea of the colour, but the hairs still have to move.", fact: "One picture from a modern film can take a computer more than a day to make." },
        { text: "They draw all the hair on top later", why: "Two million hairs would take for ever to draw!", fact: "Water, hair and cloth are some of the hardest things to make in a cartoon." },
      ],
    },
    {
      q: "Who is a stunt double?",
      hint: "They wear the same clothes as the star.",
      answer: { text: "Someone who does the dangerous bits", why: "A trained person takes the actor's place for falls, fights and car chases. They practise a lot, with pads and ropes.", fact: "They often fall on to big air bags or piles of cardboard boxes." },
      decoys: [
        { text: "Someone who has a twin in the film", why: "One actor can play twins with camera tricks.", fact: "Films often use real twins to play one baby, so that each can rest." },
        { text: "Someone who remembers all the words", why: "Each actor learns their own lines. A helper called a prompter can whisper them in a theatre.", fact: "Some actors put notes around the set to help them to remember." },
        { text: "Someone who plays two parts", why: "Some actors do play two people in one film, but that's called a double role.", fact: "In India, film makers turn out more than 1,000 films a year." },
      ],
    },
    {
      q: "What were the very first films, in the 1890s, usually about?",
      hint: "They were only about a minute long.",
      answer: { text: "Everyday things, like a train arriving", why: "People were amazed just to see pictures move. One of them showed workers leaving a factory.", fact: "There's a story that people jumped back when they saw the train come towards them." },
      decoys: [
        { text: "Long adventures in space with aliens", why: "A Trip to the Moon came in 1902. It showed a rocket landing in the Moon's eye!", fact: "That film was made by a magician, Georges Méliès." },
        { text: "Talking animals that sang funny songs", why: "The films had no sound at all.", fact: "Early film cameras were turned by hand with a handle." },
        { text: "Famous football matches from abroad", why: "Some sport was filmed, but there was no way to show a whole match.", fact: "A roll of old film could catch fire very easily." },
      ],
    },
    {
      q: "Why does scary music make a film feel frightening?",
      hint: "Try watching with the sound off.",
      answer: { text: "It tells your brain that danger is near", why: "Low, slow or screechy sounds make us feel nervous, a bit like hearing a growl or a scream.", fact: "The shark music in Jaws is mostly just two notes." },
      decoys: [
        { text: "It is always played louder than the talking", why: "Some scary music is very quiet, and that can be even worse!", fact: "Composers watch the film many times and write music to fit each moment." },
        { text: "It is too high for grown-ups to hear", why: "Everyone in the cinema can hear it.", fact: "Most of the music in big films is played by a real orchestra." },
        { text: "It makes the cinema seats shake slightly", why: "Loud, deep sounds can do that, but quiet ones are scary too.", fact: "Some special cinemas have seats that really move, and even spray water." },
      ],
    },
    {
      q: "What did cartoon artists draw on before computers, so that they didn't have to redraw the background each time?",
      hint: "You could see right through it.",
      answer: { text: "Clear plastic sheets", why: "Only the moving character was painted on each see-through sheet, called a cel. It was laid over the painted background.", fact: "Old cels from famous cartoons are now worth lots of money." },
      decoys: [
        { text: "Thin baking paper", why: "It isn't clear enough. But artists did use thin paper for their first sketches.", fact: "Cartoon characters often have only three fingers and a thumb, because that's quicker to draw." },
        { text: "Wet plaster walls", why: "That's for frescoes, which stay in one place.", fact: "A flick book is the easiest way to make your own cartoon." },
        { text: "White silk cloth", why: "Cloth would wrinkle, and you couldn't see through it well.", fact: "For one second of smooth cartoon, artists may need 24 pictures." },
      ],
    },
  ],
} satisfies QuizFile
