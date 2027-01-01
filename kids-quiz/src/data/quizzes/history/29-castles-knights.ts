import type { QuizFile } from '../../types'

export default {
  title: 'Castles, Knights & Medieval Life',
  emoji: '🛡️',
  blurb: 'Smelly toilets, sneaky stairs and what it took to become a knight.',
  questions: [
    {
      q: "What was a garderobe in a castle?",
      hint: "It stuck out from the wall, with a hole in the seat.",
      answer: { text: "A toilet", why: "It was a small room with a hole. Everything dropped down the outside wall, often into the moat. Yuck!", fact: "People may have hung clothes there, because they thought that the smell kept moths away." },
      decoys: [
        { text: "A kitchen", why: "Castle kitchens were big, hot rooms with huge fires. They were often kept apart in case they burned down.", fact: "In later times, some kitchens had a little dog running in a wheel to turn the meat over the fire." },
        { text: "A prison", why: "Prisoners were locked in towers or cellars. A garderobe was somewhere you went by choice!", fact: "Important prisoners were often treated well, because their families would pay to get them back." },
        { text: "A bed", why: "Rich people slept in beds with curtains. Many servants slept on the floor.", fact: "The lord's bed was so valuable that he often took it with him when he travelled." },
      ],
    },
    {
      q: "Why did many castles have a moat?",
      hint: "Imagine that you're an attacker with a shovel.",
      answer: { text: "To make it hard to attack or dig under", why: "Enemies couldn't easily push ladders or towers up to the walls. Tunnels under the walls would flood too.", fact: "Not all moats had water. Some were just deep, dry ditches." },
      decoys: [
        { text: "To give the horses somewhere to swim", why: "Moat water was often filthy, because the toilets emptied into it!", fact: "A knight's big war horse could be worth more than a small farm." },
        { text: "To keep crocodiles as guards", why: "That's just in cartoons. But some moats were stocked with fish for dinner.", fact: "At one Czech castle, bears have lived in the moat for hundreds of years." },
        { text: "To collect clean water for drinking", why: "Drinking water came from a deep well inside the walls.", fact: "If enemies surrounded a castle, a good well could save everybody's lives." },
      ],
    },
    {
      q: "How old were boys when they often started training to become a knight?",
      hint: "They might have been just a year older than you!",
      answer: { text: "About 7", why: "They began as a page, learning manners, riding and serving at table. At about 14 they became a squire and helped a knight.", fact: "Pages practised fighting with wooden swords, and sometimes rode on wooden horses with wheels." },
      decoys: [
        { text: "About 16", why: "By 16 they had been training for years, and were squires with real weapons.", fact: "A squire had to help his knight to get dressed, and to clean his armour with sand and vinegar." },
        { text: "About 21", why: "Around 21 is when many squires finally became knights.", fact: "To make someone a knight, a king or lord tapped them on the shoulders with a sword." },
        { text: "About 30", why: "At 30, a knight could already have been fighting for years.", fact: "Knights could be made on the battlefield if they were very brave." },
      ],
    },
    {
      q: "Could a knight move about easily in a full suit of metal armour?",
      hint: "The weight was spread out all over his body.",
      answer: { text: "Yes, he could even run and climb", why: "Good armour was made to fit, with lots of moving joints. It weighed about as much as a modern firefighter's or soldier's kit.", fact: "One famous French knight, Boucicaut, could do a somersault in most of his armour." },
      decoys: [
        { text: "No, a crane had to lift him on to his horse", why: "That's a story made popular by a film! Knights climbed on by themselves.", fact: "The biggest problem with armour was getting too hot." },
        { text: "No, he had to stay on his horse all day", why: "Knights often fought on foot.", fact: "Horses sometimes wore armour too, including a metal mask called a shaffron." },
        { text: "Yes, because it was made of painted wood", why: "Shields were made of wood, but plate armour was real steel.", fact: "Chain mail was made from thousands of little metal rings, joined one by one." },
      ],
    },
    {
      q: "What were the slits in castle walls for?",
      hint: "They're thin on the outside, but wide on the inside.",
      answer: { text: "Shooting arrows out safely", why: "An archer inside had room to aim, but enemies outside had only a tiny gap to hit.", fact: "A good archer could shoot about ten arrows in a minute." },
      decoys: [
        { text: "Letting smoke out of the kitchen", why: "Smoke went up chimneys or through holes in the roof.", fact: "Early castles had fires in the middle of the hall, so everyone got smoky." },
        { text: "Passing letters to messengers", why: "Messengers came in through the gate.", fact: "Letters were sealed with a blob of wax, stamped with a special ring." },
        { text: "Giving birds a place to nest", why: "Birds did nest in some castles, in special towers called dovecotes.", fact: "Pigeons were kept for fresh meat and eggs in the winter." },
      ],
    },
    {
      q: "What did a trebuchet do in a siege?",
      hint: "It worked like a giant seesaw with a sling.",
      answer: { text: "Hurled huge rocks at the walls", why: "A very heavy weight dropped at one end, and the other end swung up and flung a rock through the air.", fact: "Sometimes attackers threw beehives or dead animals over the walls instead." },
      decoys: [
        { text: "Lifted soldiers over the moat", why: "Soldiers used ladders and tall towers on wheels. Riding a trebuchet would be a terrible idea!", fact: "Siege towers were covered in wet animal skins, so that they wouldn't catch fire." },
        { text: "Knocked down the gate with a log", why: "That was a battering ram, swung by a team of soldiers under a roof.", fact: "Castle defenders dropped rocks and hot sand through gaps called murder holes." },
        { text: "Dug a tunnel beneath the towers", why: "Miners dug those by hand, then burned the wooden props to make the wall fall.", fact: "At Rochester Castle, the fat of 40 pigs was used to burn the props and bring down a tower." },
      ],
    },
    {
      q: "What did people in the Middle Ages often use as a plate?",
      hint: "You could eat it afterwards, or give it to the dog.",
      answer: { text: "A thick slice of stale bread", why: "It's called a trencher. The gravy soaked in and made it soft. At feasts, the used ones were often given to poor people.", fact: "Forks were hardly used in England until the 1600s. People ate with fingers, knives and spoons." },
      decoys: [
        { text: "A flat stone from the river", why: "Stones would be cold and heavy. Bread was cheap and tasty.", fact: "Most people ate a thick vegetable soup, called pottage, nearly every day." },
        { text: "A large leaf from the garden", why: "In parts of India, people do serve food on banana leaves. In medieval Europe, they used bread.", fact: "Potatoes, tomatoes and chocolate were unknown in Europe in the time of the knights." },
        { text: "A dish made of shiny glass", why: "Glass was rare and expensive.", fact: "At big feasts, cooks made pies with live birds inside that flew out when the pie was cut." },
      ],
    },
    {
      q: "Why did knights have colourful patterns and animals on their shields?",
      hint: "Everyone's face was hidden inside a helmet.",
      answer: { text: "So people could tell who they were", why: "Each family had its own design, called a coat of arms. It worked like a football shirt.", fact: "Experts called heralds had to remember hundreds of these patterns." },
      decoys: [
        { text: "So their enemies would feel dizzy", why: "The patterns weren't meant to confuse. They were made to be recognised.", fact: "In the First World War, ships were painted with wild zigzags so that it was hard to tell which way they were going." },
        { text: "So the wood wouldn't go rotten", why: "Paint does protect wood a bit, but the designs had a meaning.", fact: "The words for the colours are old French ones: gules is red and azure is blue." },
        { text: "So the king knew their ages", why: "Shields didn't show how old you were. They showed your family.", fact: "Some coats of arms are jokes. The Bowes-Lyon family has bows and lions on theirs." },
      ],
    },
    {
      q: "What was a jester's job at a royal court?",
      hint: "They might wear bells and tell cheeky jokes.",
      answer: { text: "Making everyone laugh", why: "Jesters told jokes, juggled, sang and did tricks. Some could even tease the king without getting into trouble.", fact: "One English jester called Roland was given land for doing a jump, a whistle and a fart every Christmas!" },
      decoys: [
        { text: "Tasting the king's food first", why: "That was a food taster, who checked for poison.", fact: "Some kings thought that a unicorn's horn could detect poison. It was really a narwhal's tusk." },
        { text: "Teaching the princes to read", why: "Tutors and priests did that job.", fact: "Many medieval kings could read but let a clerk do their writing." },
        { text: "Looking after the royal crown", why: "The crown was locked away and guarded by trusted people.", fact: "In 1671 a man called Thomas Blood nearly stole the Crown Jewels. The king let him go!" },
      ],
    },
    {
      q: "How did medieval people tell the time at night or on a cloudy day?",
      hint: "It gets shorter and shorter as it burns.",
      answer: { text: "With candles marked in lines", why: "A candle burns at a steady speed. When it reached the next line, you knew that time had passed.", fact: "Some people pushed a nail into the wax. When it dropped out with a clang, it worked like an alarm clock!" },
      decoys: [
        { text: "With sundials in the garden", why: "A sundial needs sunshine to make a shadow, so it's no use in the dark.", fact: "Cockerels crow before dawn, because they have a clock in their bodies." },
        { text: "With watches on their wrists", why: "Wristwatches came along hundreds of years later.", fact: "The first mechanical clocks had no hands. They just rang bells." },
        { text: "With the phases of the Moon", why: "The Moon helps you to count days and months, not hours, and you can't see it through clouds.", fact: "The word 'month' comes from 'moon'." },
      ],
    },
  ],
} satisfies QuizFile
