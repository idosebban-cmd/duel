import type { QuizFile } from '../../types'

export default {
  title: 'Musical Instruments & Sound',
  emoji: '🎺',
  blurb: 'Buzzing lips, hidden hammers and an instrument you never touch.',
  questions: [
    {
      q: "What happens inside a piano when you press a key?",
      hint: "Hidden under the lid are lots of long metal strings.",
      answer: { text: "A soft hammer hits a string", why: "Each key makes a little hammer covered in felt jump up and strike the strings, so they wobble and sing.", fact: "A piano has about 230 strings, pulling as hard as the weight of several elephants." },
      decoys: [
        { text: "A small bell rings", why: "One instrument like that is the celesta, which has metal bars. A piano has strings.", fact: "The celesta makes the tinkly tune for the Sugar Plum Fairy in The Nutcracker." },
        { text: "Air blows through a pipe", why: "That's how a church organ works. A piano doesn't use air.", fact: "The biggest organ in the world has more than 33,000 pipes." },
        { text: "A tiny hook plucks a string", why: "That's a harpsichord, an older cousin of the piano. It can't play loud and soft like a piano can.", fact: "The piano's full name is pianoforte, which means 'soft-loud' in Italian." },
      ],
    },
    {
      q: "How does a trumpet player make a sound?",
      hint: "Press your lips together and blow a raspberry!",
      answer: { text: "By buzzing their lips", why: "The buzz goes into the trumpet, and the long tube makes it louder and turns it into a clear note.", fact: "If you unrolled a trumpet, it would be about as long as a small car is wide." },
      decoys: [
        { text: "By humming a tune", why: "A kazoo works by humming. A trumpet needs a buzz from the lips.", fact: "People have used conch shells as trumpets for thousands of years." },
        { text: "By whistling into it", why: "A whistle won't do it. The lips have to buzz.", fact: "On the island of La Gomera, people can talk to each other across valleys by whistling." },
        { text: "By tapping the buttons", why: "The three buttons change the note, but without the buzz there is no sound.", fact: "Two trumpets found in Tutankhamun's tomb still worked after more than 3,000 years." },
      ],
    },
    {
      q: "Why does a big double bass sound lower than a little violin?",
      hint: "Think about long, thick strings and how quickly they can wobble.",
      answer: { text: "Its long, heavy strings move slowly", why: "Longer and thicker strings wobble more slowly, and slow wobbles make low notes.", fact: "The biggest instrument in the violin family, the octobass, is so tall that you stand on a platform to play it." },
      decoys: [
        { text: "Its player presses down harder", why: "Pressing harder with the bow makes it louder or scratchier, not lower.", fact: "Violin bows are strung with real hair from horses' tails." },
        { text: "Its wood is painted a dark colour", why: "Colour doesn't change the note. Size does.", fact: "Some violins made 300 years ago by Stradivari have been sold for millions of pounds." },
        { text: "It stands on the floor, not a shoulder", why: "You couldn't fit it on your shoulder! But where it sits isn't what makes it low.", fact: "A cello's sound is close to the range of a human voice." },
      ],
    },
    {
      q: "How do you play a theremin?",
      hint: "It looks a bit like magic, and you don't get fingerprints on it.",
      answer: { text: "By waving your hands near it", why: "It has two metal aerials that sense your hands. One hand changes the note and the other changes how loud it is.", fact: "Its spooky, wobbly sound has been used in films about aliens." },
      decoys: [
        { text: "By stamping on foot pedals", why: "Church organs have foot pedals. The theremin needs only your hands in the air.", fact: "Organ players sometimes wear special thin shoes, so that they can feel the pedals." },
        { text: "By spinning it like a top", why: "It stands quite still. Only the player moves.", fact: "The bullroarer is a piece of wood that you whirl on a string to make a deep roar." },
        { text: "By dipping it into water", why: "Water and electric instruments don't mix!", fact: "The glass armonica uses wet fingers on spinning glass bowls. Benjamin Franklin invented it." },
      ],
    },
    {
      q: "What do bagpipes use the bag for?",
      hint: "A player needs to breathe in sometimes, but the music never stops.",
      answer: { text: "Storing air to keep the sound going", why: "The player blows air into the bag and squeezes it with an arm. The pipes keep playing while they take a breath.", fact: "Bagpipes aren't only Scottish. People in Spain, Turkey, Bulgaria and many other countries play them." },
      decoys: [
        { text: "Carrying spare pipes for a long march", why: "The pipes are all fixed on. The bag needs to be full of air.", fact: "Bagpipes are so loud that many players wear ear plugs." },
        { text: "Resting an arm on for comfort", why: "The arm is working hard, squeezing at just the right speed.", fact: "The long pipes that rest on the shoulder play one steady note, called a drone." },
        { text: "Keeping the player's hands warm", why: "It might be cosy, but the fingers need to be free to play the tune.", fact: "The bag used to be made from a whole sheep or goat skin." },
      ],
    },
    {
      q: "What does the person with the stick at the front of an orchestra do?",
      hint: "They don't make a single sound, but everybody watches them.",
      answer: { text: "Keeps everyone playing together", why: "The conductor shows how fast, how loud and when to play, using their hands and a stick called a baton.", fact: "Long ago, one conductor banged a heavy pole on the floor to keep time. He hit his own foot, and it made him very ill." },
      decoys: [
        { text: "Points out who made a mistake", why: "They do help players to get better in practice, but in a concert they guide everyone.", fact: "Before a concert, the whole orchestra tunes up to one note from the oboe." },
        { text: "Turns the pages for the players", why: "Players turn their own pages. Violinists share a stand, and one of them does the turning.", fact: "A big orchestra can have about 100 players." },
        { text: "Writes the music as they play it", why: "The music was written before, by a composer.", fact: "Beethoven went on writing amazing music after he had lost his hearing." },
      ],
    },
    {
      q: "What is hidden inside a traditional rainstick, which sounds like falling rain when you tip it?",
      hint: "Something small has to trickle past lots of little spikes.",
      answer: { text: "Pebbles, beans or seeds", why: "The small bits bounce off thorns or pins inside the tube as they fall. It sounds just like a shower.", fact: "Rainsticks from Chile are made from dead cactus, with the cactus's own thorns pushed inside." },
      decoys: [
        { text: "A cup of real water", why: "It sounds wet, but it's completely dry inside.", fact: "Film sound makers sometimes fry bacon to make the sound of rain." },
        { text: "A long metal spring", why: "A spring makes a boingy sound. One called a spring drum sounds like thunder!", fact: "Steel drums from Trinidad were first made from old oil barrels." },
        { text: "Hundreds of glass beads", why: "Glass beads would be noisy, but the traditional stick uses things from nature.", fact: "Maracas make their sound in a similar way. They were first made from dried gourds." },
      ],
    },
    {
      q: "Why is there a hole in the front of an acoustic guitar?",
      hint: "The hollow body is full of air, and that air wobbles too.",
      answer: { text: "To help the sound get out", why: "The strings shake the wood, and the wood shakes the air inside. The hole lets that air push the sound out.", fact: "Without its hollow body, a guitar would be nearly as quiet as a rubber band." },
      decoys: [
        { text: "To store spare guitar picks", why: "Lots of picks do fall in there, and it's hard to shake them out! But that isn't what it's for.", fact: "The oldest guitar picks were made from feathers, bone or tortoise shell." },
        { text: "To make the guitar less heavy", why: "The hole hardly changes the weight. It's there for the sound.", fact: "Electric guitars can be solid, because they use magnets and an amplifier." },
        { text: "To let the player look inside", why: "You can peek at the maker's label, but that's just a bonus.", fact: "Astronaut Chris Hadfield recorded a song on a guitar that lives on the Space Station." },
      ],
    },
    {
      q: "Which family does the saxophone belong to?",
      hint: "It's made of shiny brass, but look at the thin strip on its mouthpiece.",
      answer: { text: "Woodwind", why: "It uses a thin piece of cane, called a reed, that wobbles when you blow. That makes it woodwind, even though it's metal.", fact: "Its inventor, Adolphe Sax, had lots of accidents as a child, such as falling downstairs and swallowing a pin." },
      decoys: [
        { text: "Brass", why: "It's made of brass, but in the brass family you have to buzz your lips.", fact: "The tuba is the lowest member of the brass family, and it has about five metres of tube." },
        { text: "Strings", why: "There are no strings on a saxophone. Violins and harps are in that family.", fact: "A big concert harp has 47 strings, and some are coloured to help the player." },
        { text: "Percussion", why: "Percussion instruments are ones that you hit, shake or scrape, like drums.", fact: "The triangle looks easy to play, but it's very hard to make it ring perfectly." },
      ],
    },
    {
      q: "What was one of the oldest instruments ever found, more than 35,000 years old, made from?",
      hint: "Light, hollow things make good flutes.",
      answer: { text: "The wing bone of a vulture", why: "It's a flute with finger holes, found in a cave in Germany. Bird bones are hollow, so they make good flutes.", fact: "The same people made flutes from mammoth tusks. They had to split the ivory, hollow it out and glue it back together." },
      decoys: [
        { text: "The shell of a giant turtle", why: "Turtle shells were made into rattles and early harps in some places, but this was a flute.", fact: "In a Greek story, the god Hermes made the first lyre from a tortoise shell." },
        { text: "The trunk of a hollow tree", why: "Wood rots away, so we'd be very lucky to find any that old.", fact: "The didgeridoo from Australia is made from a tree that has been hollowed out by termites." },
        { text: "The horn of a woolly rhino", why: "Horns do make good trumpets, but this instrument was a thin flute.", fact: "Viking horns with finger holes, made from cow horn, have been found in Sweden." },
      ],
    },
  ],
} satisfies QuizFile
