import type { QuizFile } from '../../types'

export default {
  title: 'Hotels, Chefs & Restaurants',
  emoji: '🛎️',
  blurb: 'Tall hats, icy bedrooms and what really goes on in a busy kitchen.',
  questions: [
    {
      q: "What is a 'sous chef' in a restaurant kitchen?",
      hint: "'Sous' is the French word for 'under'.",
      answer: { text: "The second in charge", why: "The sous chef helps the head chef to run the kitchen and takes over when the head chef is away.", fact: "Big kitchens are organised like an army team, an idea from a French chef called Escoffier, who had been an army cook." },
      decoys: [
        { text: "The chef who makes soup", why: "It does sound like soup! But 'sous' means 'under', as in under the head chef.", fact: "In a big French kitchen, one chef's whole job may be to make sauces." },
        { text: "The youngest helper", why: "A sous chef has lots of experience. Beginners are often called commis chefs.", fact: "New chefs often spend weeks just chopping vegetables, until every piece is the same size." },
        { text: "The washer of dishes", why: "The person who washes up is called a kitchen porter, and no kitchen could manage without them.", fact: "A restaurant dishwasher can clean a rack of plates in about two minutes." },
      ],
    },
    {
      q: "What are the hotels in icy Swedish Lapland that get rebuilt every winter made of?",
      hint: "In spring, the whole hotel turns into a river.",
      answer: { text: "Ice and snow", why: "Builders cut blocks from a frozen river. Guests sleep on ice beds with warm reindeer skins and thick sleeping bags.", fact: "It's about 5 degrees below zero inside, a bit like sleeping in a freezer, but it's much colder outdoors!" },
      decoys: [
        { text: "Straw and mud", why: "Straw and mud make warm houses in some places, but this hotel sparkles.", fact: "In Tanzania there is a hotel room floating in the sea, with a bedroom window under the water." },
        { text: "Logs and moss", why: "Log cabins last for years. This hotel melts away every spring.", fact: "In Sweden you can also stay in a tree house covered in mirrors, so it almost disappears in the forest." },
        { text: "Canvas and rope", why: "That would make a tent. This building is solid and freezing cold.", fact: "Mongolian families live in round tents called gers, which they can pack up and move." },
      ],
    },
    {
      q: "What is a concierge in a hotel there to do?",
      hint: "You might ask them, 'Where can we see dinosaurs near here?'",
      answer: { text: "Help guests plan and book things", why: "A concierge knows the area well. They can book tickets, find a taxi or suggest a good place to eat.", fact: "Top concierges wear a badge with two crossed golden keys." },
      decoys: [
        { text: "Mend broken lights and taps", why: "That's a job for the maintenance team, who fix things all over the hotel.", fact: "A hotel with 1,000 rooms might have more than 10,000 light bulbs to look after." },
        { text: "Cook breakfast for everyone", why: "The kitchen team does that, and some of them start before 5 o'clock in the morning.", fact: "A big hotel can use thousands of eggs in one week." },
        { text: "Guard the money in the safe", why: "Hotels have security staff for that. A concierge helps guests have a good time.", fact: "One hotel in Memphis, America, has a Duckmaster, who leads five ducks to the lobby fountain every day." },
      ],
    },
    {
      q: "Why do chefs' white jackets often have two layers of cloth at the front?",
      hint: "Kitchens are full of hot, splashy things.",
      answer: { text: "To protect them from burns and spills", why: "The thick cloth keeps hot splashes away from the skin. The chef can also swap the flaps over to hide a stain.", fact: "The buttons are often made of knotted cloth, because they don't melt or crack in the heat." },
      decoys: [
        { text: "To carry spoons and small knives", why: "Knives in your jacket would be dangerous! Chefs keep them in a roll or a rack.", fact: "Many chefs carry their own knives from job to job, and hardly ever let anyone borrow them." },
        { text: "To keep them warm in the fridge", why: "Kitchens do have walk-in fridges, but most of the time chefs are far too hot.", fact: "Big restaurant fridges have a handle on the inside, so nobody can get locked in." },
        { text: "To show how many meals they cooked", why: "The jacket doesn't count meals. It's there for safety.", fact: "An old story says that the 100 folds in a tall chef's hat stood for 100 ways to cook an egg." },
      ],
    },
    {
      q: "In a busy kitchen, chefs shout 'Behind!' as they walk along. Why?",
      hint: "Imagine turning round quickly while holding a hot pan.",
      answer: { text: "So nobody bumps into them", why: "Kitchens are full of hot pans and sharp knives. A quick shout tells others not to step back.", fact: "Chefs also shout 'Corner!' when they walk round a corner that they can't see past." },
      decoys: [
        { text: "So the food gets there faster", why: "It helps things run smoothly, but the main reason is safety.", fact: "A ticket printer rattles out each order, and one person calls it out to the whole kitchen." },
        { text: "So the waiters know they are late", why: "If food is running late, chefs talk to the front-of-house team. 'Behind' is about where you are standing.", fact: "When a dish has run out, some kitchens say that it's been 'eighty-sixed'." },
        { text: "So the head chef knows who is in", why: "The head chef already knows who is working. The shout is about not crashing.", fact: "In some restaurants you can sit at a chef's table and watch the cooking close up." },
      ],
    },
    {
      q: "How does a plastic hotel key card open the door?",
      hint: "It is a bit like a secret password that you can hold.",
      answer: { text: "It carries a code the lock can read", why: "The front desk puts a code on the card. The lock checks it and clicks open. When you leave, the code stops working.", fact: "Early hotel key cards had a pattern of holes punched in them, like a slice of Swiss cheese." },
      decoys: [
        { text: "It is shaped to push a tiny lever", why: "That's how metal keys work. Most cards are flat and just need to be tapped or slid.", fact: "The ancient Egyptians had wooden locks with wooden keys as long as your arm." },
        { text: "It is very heavy for its size", why: "Cards are light. Old hotel keys were heavy, so that guests wouldn't forget to give them back.", fact: "Some old hotels still use keys on giant brass weights with tassels." },
        { text: "It has a tiny battery inside", why: "The card has no battery. The power is in the lock.", fact: "In many hotels, you must slot your card in the wall to turn on the lights, which saves electricity." },
      ],
    },
    {
      q: "Which invention from 1958 brings plates of sushi to diners in Japan?",
      hint: "It is a bit like the place where you pick up suitcases at an airport.",
      answer: { text: "A moving belt", why: "Plates glide past, and you take the ones you like. At the end, staff count your empty plates.", fact: "The inventor had the idea after watching bottles go by on a belt in a drinks factory." },
      decoys: [
        { text: "A wooden boat", why: "Sushi is sometimes served on a wooden plate shaped like a boat, but it doesn't sail to you!", fact: "In Thailand there are floating markets, where people sell lunch from real boats." },
        { text: "A robot waiter", why: "Robot waiters are real, but they came along many years later.", fact: "Some cafes in Asia use robots with cat faces to bring food to the table." },
        { text: "A small food lift", why: "Little lifts carry food between floors in some restaurants, but this invention goes round and round.", fact: "A restaurant in Germany used rails like a roller coaster to send food down to its tables." },
      ],
    },
    {
      q: "Why do restaurants put a big metal hood above the cooker?",
      hint: "It makes a loud whooshing noise.",
      answer: { text: "To suck away smoke and steam", why: "Fans pull up the hot, greasy air. Without them, the kitchen would be smoky, sticky and too hot to work in.", fact: "Many hoods have a built-in fire system that sprays foam over the cooker if flames shoot up." },
      decoys: [
        { text: "To keep the plates hot", why: "Chefs do warm the plates, but usually under heat lamps or in a warm cupboard.", fact: "Food cools down faster on a cold plate, because the plate steals its heat." },
        { text: "To hold up the ceiling", why: "The hood hangs from the ceiling. It doesn't hold anything up.", fact: "Some kitchens are in the basement, and the food goes up in a tiny lift called a dumbwaiter." },
        { text: "To shine light on the food", why: "Many hoods do have a lamp, but the big job is sucking.", fact: "Chefs listen to their food. A sizzle tells them that the pan is hot enough." },
      ],
    },
    {
      q: "In some tall hotels, how do bags of dirty sheets get down to the laundry?",
      hint: "There's a small door in the wall on every floor, and the bags whoosh away.",
      answer: { text: "They slide down a long chute", why: "The bags drop down a tube all the way to the basement. It saves many trips in the lift.", fact: "Giant hotel ironing machines can press a big bed sheet in just a few seconds." },
      decoys: [
        { text: "They are lowered on a rope", why: "Ropes would be slow, and guests might get a surprise at the window!", fact: "A hotel in Singapore has a swimming pool on its roof that is longer than an Olympic pool." },
        { text: "They ride on a moving belt", why: "Moving belts are used inside big laundries, but they take up too much room to go down a tall building.", fact: "Giant laundries have washing machines so long that sheets go in dirty at one end and come out clean at the other." },
        { text: "They go in the guests' lift", why: "Hotels like to keep dirty washing out of sight. Many have a separate lift just for staff.", fact: "Old hotel sheets are often cut up and turned into cleaning cloths." },
      ],
    },
    {
      q: "Where did the word 'restaurant' first come from?",
      hint: "Long ago in Paris, people went out for a hot bowl of something when they felt tired.",
      answer: { text: "A soup that made you feel better", why: "'Restaurant' comes from a French word for 'restore'. It was a healthy broth before it was a place.", fact: "One restaurant in Madrid opened in 1725 and is still serving dinner today." },
      decoys: [
        { text: "A man called Mr Restaurant", why: "Some foods are named after people, like the sandwich, but this word isn't.", fact: "The sandwich is named after the Earl of Sandwich, who liked to eat meat between bits of bread." },
        { text: "A chair for having a rest", why: "'Rest' is hiding in the word, but it came from a French word for getting your strength back.", fact: "The word 'menu' comes from French too, and it used to mean 'small' or 'detailed'." },
        { text: "A town where chefs trained", why: "There's no such town. The word came from a bowl of broth.", fact: "People in ancient Pompeii bought hot takeaway food from stone counters with pots set into them." },
      ],
    },
  ],
} satisfies QuizFile
