import type { QuizFile } from '../../types'

export default {
  title: 'Light, Sound & Illusions',
  emoji: '🌈',
  blurb: 'Bendy straws, bouncing echoes and tricks your brain plays on you.',
  questions: [
    {
      q: "Why does a straw look bent when it stands in a glass of water?",
      hint: "The straw hasn't changed. Something is happening to the light.",
      answer: { text: "Light changes direction as it leaves water", why: "Light moves slower in water than in air, so it bends as it comes out. Your eyes see the straw in the wrong place.", fact: "Archerfish spit water at insects above the surface, and they have to allow for this bending trick." },
      decoys: [
        { text: "Water makes the straw go soft and floppy", why: "Take it out and look. It's just as straight as before!", fact: "The first paper straws were made in the 1880s, by rolling paper around a pencil." },
        { text: "The glass squeezes the straw sideways", why: "The glass can make things look bigger, but nothing is squeezing the straw.", fact: "A round glass of water works like a magnifying glass. Hold it in front of an arrow, and the arrow can flip!" },
        { text: "The water pushes harder on one side", why: "Water pushes on all sides of the straw equally.", fact: "Swimming pools are deeper than they look, because of the same light trick." },
      ],
    },
    {
      q: "What is an echo?",
      hint: "Try shouting in a tunnel or near a cliff.",
      answer: { text: "Sound bouncing back to you", why: "Your voice hits something hard, like a wall or a cliff, and comes back a moment later.", fact: "Bats squeak and listen for echoes to find insects in the dark." },
      decoys: [
        { text: "Someone copying you from far away", why: "It sounds just like that, but it's really your own voice coming back.", fact: "In Greek stories, Echo was a mountain spirit who could only repeat other people's words." },
        { text: "Sound getting stuck in your ears", why: "Sounds go into your ears and stop. An echo comes from outside.", fact: "Your ears never switch off. They still hear when you're asleep, but your brain ignores most of it." },
        { text: "Wind blowing through the rocks", why: "Wind can whistle and hum, but it can't repeat your words.", fact: "Some sand dunes hum loudly when the sand slides down them." },
      ],
    },
    {
      q: "Why is the sky blue in the daytime?",
      hint: "Sunlight is a mix of all the rainbow colours, and one gets scattered about the most.",
      answer: { text: "Air scatters blue light the most", why: "Blue light bounces off the tiny bits that make up air. It spreads all over the sky, so blue comes from every direction.", fact: "At sunset the light travels through more air. Most of the blue is gone, so we see red and orange." },
      decoys: [
        { text: "It's a reflection of the blue sea", why: "It's almost the other way round. Some of the sea's blue is a reflection of the sky.", fact: "Water itself is a tiny bit blue, but you need a lot of it to notice." },
        { text: "Space is dark blue behind the air", why: "Space is black. Astronauts see a black sky even when the Sun is shining.", fact: "From space, the air around the Earth looks like a thin, glowing blue line." },
        { text: "The clouds leave blue colour behind", why: "Clouds don't have any dye in them. The sky is blue even with no clouds.", fact: "Bees can see ultraviolet light in the sky, which we can't see at all." },
      ],
    },
    {
      q: "Why can't anyone hear a bell ringing in space?",
      hint: "Sound needs something to wobble through.",
      answer: { text: "There is no air to carry the sound", why: "Sound is a wobble that passes through air, water or solid things. Space is almost empty, so the wobble can't travel.", fact: "Astronauts on a spacewalk talk by radio, because radio waves can cross empty space." },
      decoys: [
        { text: "It is far too cold for bells to ring", why: "A cold bell can still wobble. It's the empty space around it that keeps it quiet.", fact: "Sound travels about four times faster through water than through air." },
        { text: "The stars are much too noisy", why: "Stars don't make sounds that can reach us, because space is silent.", fact: "Whales sing songs that can be heard hundreds of kilometres away under the sea." },
        { text: "Metal goes soft without gravity", why: "Metal stays hard in space. That's why we can build spaceships from it.", fact: "Astronauts have played the guitar, flute and keyboard on the Space Station, where there is air." },
      ],
    },
    {
      q: "What makes a sound high, like a whistle, or low, like a rumble?",
      hint: "Twang a short, tight rubber band, then a long, loose one.",
      answer: { text: "How fast something wobbles", why: "Fast wobbles make high sounds. Slow wobbles make low ones.", fact: "Dog whistles are so high that people can't hear them, but dogs can." },
      decoys: [
        { text: "How big your ears are", why: "Big ears help to catch quiet sounds, but they don't change high to low.", fact: "Elephants make rumbles so low that we can't hear them, and other elephants feel them through their feet." },
        { text: "How far away you stand", why: "Moving away makes a sound quieter, not lower.", fact: "The blue whale is louder than a jet plane, but its voice is mostly too low for us." },
        { text: "How hard you hit it", why: "Hitting harder makes a louder sound. The note stays about the same.", fact: "An opera singer can break a glass by singing just the right note, very loudly." },
      ],
    },
    {
      q: "Mix red, green and blue paint and you get mud. What do you get if you mix red, green and blue light?",
      hint: "Look at the light coming from a lamp or a blank screen.",
      answer: { text: "White light", why: "Mixing light adds colours together. All three make white. Mixing paint takes light away, so it gets darker.", fact: "Your TV makes every picture with tiny red, green and blue dots." },
      decoys: [
        { text: "Black light", why: "Black is what you see when there's no light at all. Adding lights makes things brighter.", fact: "The blackest paint in the world makes a crumpled ball look like a flat hole." },
        { text: "Brown light", why: "Paint goes brown because it soaks up light. Coloured lights do the opposite.", fact: "There's no brown in the rainbow. Brown is really a dark orange." },
        { text: "Purple light", why: "Red and blue light make a purply pink. Add green as well and you get another colour.", fact: "The mantis shrimp has far more kinds of colour sensor in its eyes than we do." },
      ],
    },
    {
      q: "On a hot day, why does a road sometimes look wet when it is dry?",
      hint: "Desert travellers were tricked by this too.",
      answer: { text: "Hot air bends light from the sky", why: "The air just above the road is very hot. It bends light so that you see a bit of sky on the ground, and it looks like a puddle.", fact: "This trick is called a mirage. In cold places, it can make ships look as if they are flying." },
      decoys: [
        { text: "The road is starting to melt", why: "Roads can go a bit sticky in great heat, but the shiny 'puddle' is only light.", fact: "Some cities paint their roads white to keep them cooler." },
        { text: "Rain is stuck beneath the road", why: "Walk up to it and the puddle disappears. There's no water there.", fact: "Camels don't keep water in their humps. The humps are full of fat." },
        { text: "Car tyres leave a wet trail", why: "Tyres don't leave water on a dry day. The shine moves away as you get closer.", fact: "Your brain sees bright sky on the ground and guesses that it must be water." },
      ],
    },
    {
      q: "How do cartoons and films seem to move?",
      hint: "Have you ever flicked the pages of a little book with drawings on them?",
      answer: { text: "Lots of still pictures flash by quickly", why: "Films show about 24 pictures every second. Your brain joins them up and sees smooth movement.", fact: "Pigeons see faster than we do, so our old films might look jerky to them." },
      decoys: [
        { text: "The pictures slide about on the screen", why: "Each picture stays still. It's just swapped for the next one very quickly.", fact: "It can take a week to make just a few seconds of film with clay models." },
        { text: "The screen wobbles from side to side", why: "The screen stays still. The movement is made in your brain.", fact: "One of the first films showed a train arriving. People tell stories that it scared the audience." },
        { text: "Tiny motors move the drawings", why: "Moving models can be used in films, but on the screen it's just pictures.", fact: "The first long cartoon film, Snow White, needed more than a million drawings and paintings." },
      ],
    },
    {
      q: "What makes a shadow?",
      hint: "Your hand can make a rabbit on the wall if you have a torch.",
      answer: { text: "Something blocking the light", why: "Light travels in straight lines and can't go round you. The dark shape is where the light didn't reach.", fact: "The Moon's shadow can fall on the Earth. That is a solar eclipse, and it turns day into night." },
      decoys: [
        { text: "Dark light coming from the wall", why: "There's no such thing as dark light. Dark is just where light is missing.", fact: "People told the time with sundials, which use a moving shadow, for thousands of years." },
        { text: "Light passing right through you", why: "Light goes through clear things like windows. It can't get through you, so there's a dark patch.", fact: "X-rays are a kind of light that can go through skin, but not so well through bone." },
        { text: "Your reflection in the ground", why: "Reflections happen on shiny things and show your face and colours. A shadow is just a dark shape.", fact: "Your shadow is longest in the early morning and evening, when the Sun is low." },
      ],
    },
    {
      q: "The full Moon looks huge when it is near the ground and smaller when it is high up. What's going on?",
      hint: "Measure it with your thumb held out, and you'll get a surprise.",
      answer: { text: "Your brain is being tricked", why: "The Moon is the same size all night. Near trees and houses, your brain guesses that it must be enormous.", fact: "Look at the big Moon upside down between your legs, and it may seem to shrink!" },
      decoys: [
        { text: "The Moon comes closer at bedtime", why: "The Moon's distance does change a bit over a month, but not from one hour to the next.", fact: "Thirty Earths could fit in a line between us and the Moon." },
        { text: "The air makes it look bigger", why: "Air can make the low Moon look orange or squashed, but it doesn't make it bigger.", fact: "The Moon doesn't make its own light. It shines because the Sun is lighting it up." },
        { text: "It puffs up when it gets warm", why: "The Moon is solid rock, so it can't puff up like that.", fact: "We always see the same side of the Moon. People only saw the far side when a spacecraft took photos in 1959." },
      ],
    },
  ],
} satisfies QuizFile
