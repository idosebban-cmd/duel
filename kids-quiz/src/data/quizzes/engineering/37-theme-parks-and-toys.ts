import type { QuizFile } from '../../types'

export default {
  title: "Theme Parks & Toys",
  emoji: "🎢",
  blurb: "The science of loops, spins, bricks and bouncy things.",
  questions: [
    {
      q: "Why don't you fall out at the top of a roller coaster loop?",
      hint: "Swing a bucket of water round quickly and the water stays in.",
      answer: { text: "Your speed presses you into your seat", why: "You're moving so fast round the curve that the track keeps pushing you inwards, and you feel stuck to the seat. Safety bars help too.", fact: "Roller coaster loops are shaped like a teardrop, not a circle, because that's kinder to your body." },
      decoys: [
        { text: "Magnets in the seat hold on to you", why: "People aren't magnetic! Some coasters use magnets for launching and braking, though.", fact: "Some coasters go from standing still to 200 kilometres an hour in a few seconds." },
        { text: "The air up there is thick and sticky", why: "Air is the same at the top of the loop.", fact: "You often feel heaviest at the bottom of a loop and lightest at the top." },
        { text: "Gravity stops working upside down", why: "Gravity never takes a break.", fact: "On some hills you float off your seat for a moment. Fans call it 'airtime'." },
      ],
    },
    {
      q: "How do most roller coasters keep going after the first big hill?",
      hint: "There's no engine in the cars.",
      answer: { text: "They roll using the energy from the climb", why: "Climbing stores up energy. Going down turns it into speed, and that carries the cars round the rest of the track.", fact: "That's why the first hill is usually the tallest." },
      decoys: [
        { text: "They are pulled by a cable all the way", why: "A chain or cable often drags them up the first hill, then lets go.", fact: "The click-click-click on the way up is a safety catch that stops the cars rolling back." },
        { text: "They have a small engine in each wheel", why: "Most coaster cars have no engine at all.", fact: "Coaster wheels grip the track from above, below and the side, so they can't come off." },
        { text: "They are blown along by strong fans", why: "Fans couldn't push such heavy cars. Gravity does it for free.", fact: "Early coasters in Russia were giant ice slides, hundreds of years ago." },
      ],
    },
    {
      q: "Why do LEGO bricks hold together so well but still come apart?",
      hint: "The bumps are just a tiny bit too big for the gaps.",
      answer: { text: "The bumps squeeze into the tubes below", why: "The plastic bends a tiny bit as they press together, and friction holds them tight.", fact: "Bricks made in 1958 still fit with the ones made today." },
      decoys: [
        { text: "A thin layer of glue sits on each bump", why: "There's no glue. That's why you can use them again and again.", fact: "Six bricks of the same size and colour, with eight studs each, can be joined in over 900 million ways." },
        { text: "Small magnets are hidden in each brick", why: "Some toys do use magnets, but these bricks use a tight squeeze.", fact: "The name LEGO comes from two Danish words that mean 'play well'." },
        { text: "The bricks shrink when they get cold", why: "They stay almost the same size. The moulds are super exact.", fact: "LEGO makes more tyres each year than any car tyre company, but very small ones!" },
      ],
    },
    {
      q: "Why does a yo-yo come back up?",
      hint: "It keeps on spinning at the bottom.",
      answer: { text: "It is still spinning, so it winds up again", why: "Falling makes it spin fast. At the bottom, the spin makes the string wrap round the other way, and up it climbs.", fact: "Yo-yos have been taken into space by astronauts." },
      decoys: [
        { text: "The string is stretchy and pulls it back", why: "Most yo-yo strings don't stretch much. The spin does the work.", fact: "Children in ancient Greece played with yo-yos made of clay and wood." },
        { text: "There's a battery inside that lifts it", why: "A few have lights and batteries, but they don't need one to come back.", fact: "In a trick called 'walk the dog', the yo-yo spins along the floor." },
        { text: "It is lighter than air when it is moving", why: "Moving doesn't make it lighter. Let go of the string and it will drop.", fact: "The name 'yo-yo' probably comes from the Philippines." },
      ],
    },
    {
      q: "What makes bumper cars, or dodgems, go at many fairgrounds?",
      hint: "Look at the pole on the back and the metal net above.",
      answer: { text: "Electricity from the floor and ceiling", why: "On lots of rides, the pole touches a metal net that carries electricity. It flows through the car's motor to the metal floor.", fact: "The sparks that you see on the ceiling are tiny jumps of electricity." },
      decoys: [
        { text: "Petrol in a tank below the seat", why: "Petrol fumes would be horrible in there. Electric cars are cleaner.", fact: "The rubber band around each car is there to make the bumps safe." },
        { text: "Springs that the workers wind up", why: "Some toy cars wind up, but these are too heavy.", fact: "In Britain, the name 'dodgems' tells you to dodge the others, not hit them!" },
        { text: "Pedals that turn a hidden chain", why: "There is a pedal, but it's only a switch to go.", fact: "Bumper cars have been around for about 100 years." },
      ],
    },
    {
      q: "How does a helium balloon float up?",
      hint: "Think about what weighs less.",
      answer: { text: "Helium is lighter than the air around it", why: "The air pushes the balloon up, like water pushing up a cork.", fact: "It would take thousands of party balloons to lift a grown-up. A few people have really done it, from a chair!" },
      decoys: [
        { text: "Helium is hot, so it rises up", why: "Hot air rises in a hot air balloon, but helium floats even when it's cold.", fact: "Helium was discovered by studying the Sun's light, before it was found on Earth." },
        { text: "The rubber is lighter than air", why: "Rubber is heavier than air, so an empty balloon falls down. It's the gas that does the lifting.", fact: "Shiny foil balloons stay up longer, because the gas can't leak out so easily." },
        { text: "Static electricity pulls it to the sky", why: "Static can stick a rubbed balloon to the wall, but it doesn't make it fly.", fact: "We get helium from under the ground, and it can run out." },
      ],
    },
    {
      q: "What was the teddy bear named after?",
      hint: "He was in charge of the United States more than 120 years ago.",
      answer: { text: "A president called Theodore Roosevelt", why: "'Teddy' Roosevelt refused to shoot a bear that had been tied up. A shop made a toy bear and called it 'Teddy's bear'.", fact: "At about the same time, a German company called Steiff started making toy bears too." },
      decoys: [
        { text: "A real bear called Teddy in Scotland", why: "No real bear called Teddy started it. It was named after a person.", fact: "Brown bears used to live wild in Scotland, more than 1,000 years ago." },
        { text: "A toy maker whose surname was Teddy", why: "The first American ones were made by Morris and Rose Michtom, who ran a sweet shop.", fact: "One old teddy bear was sold for more than a hundred thousand pounds." },
        { text: "A town where the first toys were sewn", why: "It's a person's nickname, not a place.", fact: "Students sent a teddy bear to the edge of space under a weather balloon." },
      ],
    },
    {
      q: "Why does a bouncy ball bounce?",
      hint: "What happens to the ball when it hits the floor?",
      answer: { text: "It squashes, then springs back", why: "The ball squashes flat for a moment. When the rubber pops back to its shape, it pushes off the floor.", fact: "The bounciest balls can get back to about 90 per cent of the height they fell from." },
      decoys: [
        { text: "The floor wobbles and throws it up", why: "A trampoline does that. A ball bounces even on hard stone.", fact: "A warm ball bounces higher than a cold one." },
        { text: "The air under it lifts it again", why: "Air does slow the ball down a little, but it doesn't lift it.", fact: "A glass marble bounces higher than you'd think on a hard steel plate. But don't try it at home!" },
        { text: "It is trying to get back to your hand", why: "It may feel like it, but it's just squash and spring.", fact: "Silly Putty bounces, stretches and snaps, and it was made by accident by people looking for new rubber." },
      ],
    },
    {
      q: "How do Rubik's Cube champions solve one so quickly?",
      hint: "They practise the same moves again and again.",
      answer: { text: "They learn patterns of moves by heart", why: "They spot a pattern and do a set of turns without thinking. The best can do it in less than four seconds!", fact: "There are over 43 quintillion ways to mix it up. That's 43 with 18 zeros!" },
      decoys: [
        { text: "They peel off the stickers and move them", why: "That would be cheating, and much slower.", fact: "The inventor, Ernő Rubik, took about a month to solve his own puzzle the first time." },
        { text: "They always twist it in the same order", why: "Each mixed-up cube is different, so one order won't work for them all.", fact: "Any mixed-up cube can be solved in 20 moves or fewer." },
        { text: "They look at it for an hour before starting", why: "In a contest, you only get 15 seconds to look first.", fact: "A robot has solved one in less than half a second." },
      ],
    },
    {
      q: "How do wooden horses on a merry-go-round go up and down?",
      hint: "Look up at the twisty metal bar above each horse.",
      answer: { text: "Bent rods above them turn round", why: "As the ride spins, gears turn crooked rods called cranks. The horses hang from the bends, so they rise and fall.", fact: "In Britain, the rides usually go clockwise, but in America they go the other way." },
      decoys: [
        { text: "Air is pumped in and out of their legs", why: "Some modern rides use air pressure, but the old galloping horses use rods.", fact: "The first big fairground rides were powered by steam engines, and some still are." },
        { text: "A big spring sits inside each pole", why: "Springs would make a jerky bounce. These horses glide smoothly up and down.", fact: "The word 'carousel' comes from an old word for a game played by knights on horses." },
        { text: "The riders make them move by bouncing", why: "They go up and down even with no one on them.", fact: "Carvers often made the side of the horse that faces the crowd much fancier." },
      ],
    },
  ],
} satisfies QuizFile
