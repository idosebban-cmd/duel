import type { QuizFile } from '../../types'

export default {
  title: "Time, Clocks & Calendars",
  emoji: "⏰",
  blurb: "Leap years, missing days and clocks that run on atoms.",
  questions: [
    {
      q: "Why do we have day and night?",
      hint: "Shine a torch at a ball and slowly turn the ball.",
      answer: { text: "The Earth spins round", why: "Our side faces the Sun in the day and turns away at night. One full spin takes about 24 hours.", fact: "At the Equator, the spin carries you along faster than a jet plane, but you can't feel it." },
      decoys: [
        { text: "The Sun goes round the Earth", why: "It looks like that! But it's really the Earth that's turning.", fact: "People argued about this for hundreds of years. Galileo got into big trouble for saying that the Earth moves." },
        { text: "The Moon covers up the Sun", why: "That only happens in a solar eclipse, and it's over in minutes.", fact: "Days on Earth are getting longer, but only by about two thousandths of a second every hundred years." },
        { text: "The clouds block out the light", why: "Clouds make a day grey, but it's still day.", fact: "In the time of the dinosaurs, a day was only about 23 hours long." },
      ],
    },
    {
      q: "Why do we add an extra day in February every four years?",
      hint: "It takes the Earth slightly longer than a year to go round the Sun.",
      answer: { text: "To keep the calendar in step", why: "The Earth takes about 365 and a quarter days to go round the Sun. Four quarters make one extra day.", fact: "Somebody born on 29 February has a real birthday only every four years." },
      decoys: [
        { text: "To make the winter a bit longer", why: "The seasons don't change. The extra day stops them drifting.", fact: "Without leap years, after about 700 years Christmas in Britain would be in summer." },
        { text: "To give everybody a day off", why: "It's usually a normal day for work and school.", fact: "Some years ending in 00 skip the extra day. The year 1900 did, but 2000 didn't." },
        { text: "To let the Moon catch up", why: "The Moon has its own timing. This day is about the Sun.", fact: "The Chinese calendar sometimes adds a whole extra month." },
      ],
    },
    {
      q: "Why do clocks tell different times in different countries?",
      hint: "When you're eating breakfast, somebody else is going to bed.",
      answer: { text: "The Sun rises at different times", why: "As the Earth turns, morning comes to each place in turn. So the world is split into time zones.", fact: "All of China uses one time zone, so in the far west the Sun can rise at ten in the morning." },
      decoys: [
        { text: "Each country makes its own clocks", why: "Clocks work the same way all over the world. They're just set differently.", fact: "France uses more time zones than any other country, because of its faraway islands." },
        { text: "Some countries have longer hours", why: "An hour is the same length everywhere.", fact: "On the Space Station, astronauts use the same time as London in winter." },
        { text: "Hot places make clocks run slowly", why: "Heat could upset an old pendulum clock a bit, but that isn't the reason.", fact: "If you fly from Japan to Hawaii, you can land 'before' you took off!" },
      ],
    },
    {
      q: "Who decided that an hour has 60 minutes?",
      hint: "They lived over 4,000 years ago, in what is now Iraq, and they loved counting in sixties.",
      answer: { text: "The Babylonians and their neighbours", why: "Sixty is handy because you can split it evenly in lots of ways: by 2, 3, 4, 5, 6, 10 and 12.", fact: "They gave us 360 degrees in a circle as well." },
      decoys: [
        { text: "The Romans with their long roads", why: "The Romans gave us the names of many months, such as July, named after Julius Caesar.", fact: "The Roman year once had just ten months. That's why 'December' has the word for ten in it." },
        { text: "The first train drivers in Britain", why: "Trains did change time. Before them, each town had its own!", fact: "Clocks in Bristol used to be about ten minutes behind London." },
        { text: "Scientists in a space laboratory", why: "The idea is thousands of years older than space travel.", fact: "For a few years, France tried days with just ten hours. People didn't like it." },
      ],
    },
    {
      q: "What does the pendulum do in a grandfather clock?",
      hint: "Tick, tock, tick, tock.",
      answer: { text: "Swings to keep a steady beat", why: "Each swing takes the same time, so it lets the cogs move by just one tooth at a time.", fact: "A longer pendulum swings more slowly." },
      decoys: [
        { text: "Rings the bell on the hour", why: "A small hammer does that. The pendulum keeps time.", fact: "The world's first accurate pendulum clock was made in 1656, in the Netherlands." },
        { text: "Stops the clock falling over", why: "The heavy case does that.", fact: "An old song about 'my grandfather's clock' gave these tall clocks their name." },
        { text: "Points to the right number", why: "The hands do the pointing.", fact: "The hour hand on a clock moves so slowly that you can't see it move." },
      ],
    },
    {
      q: "Why are the best clocks in the world called atomic clocks?",
      hint: "They use something too tiny to see.",
      answer: { text: "They count the wobbles of atoms", why: "Atoms wobble billions of times a second and always at the same speed. That makes an amazing clock.", fact: "The best ones would be wrong by less than a second after billions of years." },
      decoys: [
        { text: "They are as small as an atom", why: "They can be as big as a room. It's what they measure that is tiny.", fact: "A second is now officially measured by counting over nine billion wobbles of a caesium atom." },
        { text: "They run on nuclear power", why: "They plug in like other machines. The name comes from what they count.", fact: "Satellites need atomic clocks, so that your map app works." },
        { text: "They were first used on a submarine", why: "They were first made in science laboratories.", fact: "'Atom' comes from a Greek word that means 'can't be cut'." },
      ],
    },
    {
      q: "How did the ancient Egyptians measure time indoors or at night?",
      hint: "Imagine a flowerpot with a small hole in the bottom.",
      answer: { text: "With water dripping from a pot", why: "The water dropped slowly, and lines inside the pot showed how much time had gone.", fact: "In Greece, water clocks were used to stop people from talking for too long in court." },
      decoys: [
        { text: "With a cuckoo in a wooden box", why: "Cuckoo clocks came from Germany, thousands of years later.", fact: "The cuckoo sound in a clock is made by two tiny pipes with bellows." },
        { text: "With the height of the River Nile", why: "The Nile rose once a year, so it told them about seasons, not hours.", fact: "In China, some clocks used slow-burning incense with a different smell for each hour." },
        { text: "With the crowing of a cockerel", why: "Cockerels crow when they like, so you can't count hours with them.", fact: "In ancient Egypt, people slept until sunrise and some used an early sort of sundial." },
      ],
    },
    {
      q: "Which month did the Romans name after a god with two faces?",
      hint: "One face looks back at the old year, and one looks forward to the new.",
      answer: { text: "January", why: "Janus was the god of doors and beginnings, so he's perfect for the start of the year.", fact: "March was named after Mars, the god of war, because armies set off in spring." },
      decoys: [
        { text: "August", why: "August was named after the first Roman emperor, Augustus.", fact: "July and August both have 31 days, and they're right next to each other." },
        { text: "October", why: "'Octo' means eight. It was the eighth month when the Roman year began in March.", fact: "An octopus gets its name from eight too." },
        { text: "May", why: "May was probably named after Maia, a goddess of growing things.", fact: "In Britain, some people wash their faces in the morning dew on the first of May." },
      ],
    },
    {
      q: "What is a 'body clock'?",
      hint: "It makes you sleepy at night, even if you can't see a clock.",
      answer: { text: "Your body's own sense of time", why: "Your brain notices daylight and tells you when to wake, eat and sleep.", fact: "If you fly to the other side of the world, your body clock gets muddled. That's called jet lag." },
      decoys: [
        { text: "A watch that tests your heartbeat", why: "Some watches do that, but a body clock is inside you.", fact: "Plants have body clocks too. Some flowers open at the same time each day." },
        { text: "A clock shaped like a person", why: "It would be fun, but it isn't a thing that you can hang on the wall.", fact: "A scientist called Linnaeus planned a garden clock, with flowers that opened at different hours." },
        { text: "The beat made by your footsteps", why: "Footsteps can be steady, but they don't tell you when it's bedtime.", fact: "Teenagers' body clocks run later, so they really do find it hard to get up." },
      ],
    },
    {
      q: "What happened to people in Britain in September 1752?",
      hint: "They went to bed on the 2nd and woke up on a strange date.",
      answer: { text: "They skipped 11 days", why: "Britain changed to a better calendar. The day after the 2nd of September was the 14th!", fact: "Sweden once had a 30th of February, when it got in a muddle with its own change." },
      decoys: [
        { text: "They had two Christmas Days", why: "They had just one. But some people did keep celebrating on the old date.", fact: "In the Scottish island of Foula, people still have Christmas on 6 January." },
        { text: "They stopped using clocks", why: "Clocks kept ticking as usual. It was the calendar that jumped.", fact: "Russia didn't change its calendar until 1918." },
        { text: "They had a day with no Sun", why: "There wasn't a dark day. The dates were changed on paper.", fact: "The calendar that most of the world uses is named after Pope Gregory." },
      ],
    },
  ],
} satisfies QuizFile
