import type { QuizFile } from '../../types'

export default {
  title: "Books, Comics & Fairytales",
  emoji: '📚',
  blurb: 'Where stories came from, and the secrets of how books get made.',
  questions: [
    {
      q: "The Brothers Grimm wrote down stories like Hansel and Gretel. Where did they get them?",
      hint: "Before most people had books, how did stories get passed on?",
      answer: { text: "From people who told them aloud", why: "Stories were shared for hundreds of years before anyone wrote them down. The brothers collected them from friends and neighbours.", fact: "Jacob and Wilhelm Grimm also worked on a giant dictionary. It took other people over 100 years to finish it." },
      decoys: [
        { text: "From dreams that they both had", why: "The stories were already old when the brothers were born. They were collectors.", fact: "The idea for Frankenstein came to Mary Shelley in a sort of waking dream when she was just 18." },
        { text: "From stones with carved pictures", why: "Some ancient stories were carved in stone, but the Grimms listened to people.", fact: "One of the oldest written stories, about King Gilgamesh, was pressed into clay tablets." },
        { text: "From letters sent by a princess", why: "Friends did send them some tales, but there was no secret princess.", fact: "In the first printed version of Rapunzel, the prince climbs up her hair, just as he does today." },
      ],
    },
    {
      q: "A Cinderella story from China is over 1,000 years old. Who helps Ye Xian, the girl in the story?",
      hint: "This helper lives in a pond.",
      answer: { text: "A magical fish", why: "Ye Xian looks after a golden-eyed fish. After it dies, its bones grant her wishes, and she loses a golden shoe.", fact: "There are hundreds of Cinderella stories from around the world. One old one from Egypt has an eagle that steals a sandal." },
      decoys: [
        { text: "A fairy godmother", why: "She came along later, in a French version written by Charles Perrault in 1697.", fact: "Perrault's version also gave us the pumpkin coach and the glass slipper." },
        { text: "A talking mirror", why: "A talking mirror belongs to the wicked queen in Snow White.", fact: "In the Grimms' story, Snow White's helpers don't have names. Names like Dopey were added for the film." },
        { text: "A flying carpet", why: "Flying carpets are found in tales from the Middle East, not in this one.", fact: "The stories in the Arabian Nights are told by Scheherazade, who always stops at an exciting bit." },
      ],
    },
    {
      q: "Beatrix Potter wrote Peter Rabbit. How did the story begin?",
      hint: "She wanted to cheer up a little boy called Noel.",
      answer: { text: "As a picture letter to a sick child", why: "She wrote it in 1893 to the poorly son of a friend. Years later, she turned the letter into a book.", fact: "Peter was based on her own pet rabbit, Peter Piper, who went for walks on a lead." },
      decoys: [
        { text: "As a song that she sang on the stage", why: "She was rather shy and loved painting and nature, not performing.", fact: "Beatrix Potter was also an expert on mushrooms, and painted hundreds of them." },
        { text: "As a school project about farm animals", why: "She didn't go to school. She was taught at home and kept lots of pets.", fact: "She and her brother secretly kept mice, lizards, a bat and a hedgehog." },
        { text: "As an advert for a shop selling carrots", why: "It was a gift, not an advert. In the story, Peter eats lettuces and radishes!", fact: "Six publishers said no to Peter Rabbit, so she paid to print the first copies herself." },
      ],
    },
    {
      q: "In a comic, what does a thought bubble look like?",
      hint: "A speech bubble has a pointy tail. This one is a bit different.",
      answer: { text: "A cloud with little circles below", why: "The cloud shape tells you that the person is thinking, not speaking. The small circles lead to their head.", fact: "The oldest speech bubbles are hundreds of years old. Some medieval paintings had words on ribbons coming out of mouths." },
      decoys: [
        { text: "A box along the top of the picture", why: "That's a caption. It tells you things like 'Later that night'.", fact: "The white gap between comic pictures is called the gutter." },
        { text: "A spiky star with thick letters", why: "Spiky shapes are for loud noises, like BANG! or CRASH!", fact: "Words that sound like a noise, such as 'splat', are called onomatopoeia." },
        { text: "A long tail pointing at the feet", why: "A tail on a bubble points to the mouth of the person who is speaking.", fact: "Japanese comics, called manga, are read from right to left." },
      ],
    },
    {
      q: "Before printing presses, how were most books in Europe made?",
      hint: "It took a very long time and made your hand ache.",
      answer: { text: "Copied out by hand", why: "Monks and other writers copied each word with a feather pen. One big book could take more than a year.", fact: "Some monks wrote little complaints in the edges, such as how cold it was. One old book even has a cat's inky paw prints on it!" },
      decoys: [
        { text: "Painted on silk by machines", why: "There were no book machines then. In China, though, some old books were written on silk.", fact: "Medieval pages were made from animal skin. One big Bible could need the skins of about 200 animals." },
        { text: "Stamped into soft metal sheets", why: "Metal would make very heavy books! Most were ink on animal skin.", fact: "A giant book from medieval times, the Codex Gigas, is so heavy that it takes two people to lift it." },
        { text: "Knitted with coloured wool", why: "Some stories were told in cloth, like the Bayeux Tapestry, but books were written in ink.", fact: "The Bayeux Tapestry is nearly 70 metres long, and it tells the story of a battle in 1066." },
      ],
    },
    {
      q: "Why do so many picture books have exactly 32 pages?",
      hint: "Fold a sheet of paper in half, again and again, and count the parts.",
      answer: { text: "Big printed sheets are folded up", why: "Printers put lots of pages on one giant sheet, then fold and cut it. Folding in half gives 2, 4, 8, 16, then 32.", fact: "On the giant sheet, some pages are printed upside down, so that they come out right when it's folded." },
      decoys: [
        { text: "Longer books fall apart at the glue", why: "Books can be much longer than that! Some have over 1,000 pages and hold together well.", fact: "In the picture book Rosie's Walk, the words never mention the fox. Only the pictures do!" },
        { text: "A law says how long they can be", why: "There's no law about it. It's just a handy number for printers.", fact: "The idea for the holes in The Very Hungry Caterpillar came from playing with a hole punch." },
        { text: "Artists can only paint one a day", why: "Some pictures take much longer than a day, and that isn't what sets the number.", fact: "The Very Hungry Caterpillar was first going to be a worm called Willi." },
      ],
    },
    {
      q: "The Little Mermaid was written by Hans Christian Andersen. Which country was he from?",
      hint: "A statue of the mermaid sits on a rock in the capital city, Copenhagen.",
      answer: { text: "Denmark", why: "He was born in Denmark and wrote more than 150 fairy tales, including The Ugly Duckling and The Snow Queen.", fact: "Andersen was so worried about fire that he took a rope on his travels, to climb out of windows." },
      decoys: [
        { text: "France", why: "Sleeping Beauty and Puss in Boots were made famous in France by Charles Perrault.", fact: "Beauty and the Beast was written down by a French woman nearly 300 years ago." },
        { text: "Italy", why: "Pinocchio is the famous one from Italy. He was carved from a talking piece of wood.", fact: "In the first Pinocchio story, the puppet throws a hammer at the talking cricket!" },
        { text: "Germany", why: "The Brothers Grimm were from Germany, but Andersen lived further north.", fact: "In Germany there is a Fairy Tale Route, a long trail past castles and forests from the stories." },
      ],
    },
    {
      q: "Winnie-the-Pooh was named after a real animal. Where did the real Winnie live?",
      hint: "A boy called Christopher Robin loved to visit her there.",
      answer: { text: "At London Zoo", why: "Winnie was a black bear from Canada. A soldier brought her to England, and she lived at the zoo, where children could even feed her.", fact: "She was called Winnie after Winnipeg, the soldier's home city." },
      decoys: [
        { text: "In a forest in Sussex", why: "Ashdown Forest in Sussex is the real place behind the Hundred Acre Wood, but no bear lived there.", fact: "People still play Poohsticks on a bridge there, and there's even a world championship." },
        { text: "In a travelling circus", why: "Winnie came with soldiers, not with a circus.", fact: "Christopher Robin's real toys, Eeyore, Tigger, Kanga and Piglet, are in a library in New York." },
        { text: "In a king's private garden", why: "Kings of England did once keep bears at the Tower of London, but that was much earlier.", fact: "About 770 years ago, a polar bear lived at the Tower of London and fished in the Thames." },
      ],
    },
    {
      q: "How do people who can't see read books with their fingers?",
      hint: "Run your fingers over the page and you'll feel something.",
      answer: { text: "They feel patterns of raised dots", why: "It's called Braille. Each letter is a pattern made from up to six bumps, and fast readers use both hands.", fact: "Braille came from a code that was made for soldiers to read in the dark." },
      decoys: [
        { text: "They touch warm and cold spots", why: "It's a neat idea, but fingers are much better at feeling bumps.", fact: "Your fingertips are among the most sensitive parts of your body." },
        { text: "They trace letters cut from sandpaper", why: "Some children learn letters that way, but whole books are made with dots.", fact: "Some special picture books have fluffy, bumpy pictures that you can explore by touch." },
        { text: "They press buttons that speak", why: "Talking books are great too, but that's listening, not reading with your fingers.", fact: "Some computers have a strip of tiny pins that pop up to make Braille letters." },
      ],
    },
    {
      q: "Many old fairytales were different from the ones we know. What did Little Red Riding Hood warn children about?",
      hint: "Who does she meet on the path?",
      answer: { text: "Trusting strangers", why: "The story was a warning to be careful. The wolf seems friendly, but he is up to no good.", fact: "Stories that teach a lesson are found everywhere. Aesop's fables have been told for over 2,500 years." },
      decoys: [
        { text: "Eating too much cake", why: "She does carry cake to her granny, but the danger is on the path.", fact: "In a similar story from China, a tiger or a wolf pretends to be the children's granny." },
        { text: "Forgetting to wear a coat", why: "Her red hood is famous, but the story isn't about the cold.", fact: "The red hood was added by Charles Perrault. Older tellings don't always mention it." },
        { text: "Staying up past bedtime", why: "Lots of tales were told at bedtime, but this one is about the wolf.", fact: "Real wolves are shy, and nearly always run away from people." },
      ],
    },
  ],
} satisfies QuizFile
