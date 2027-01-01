import type { Puzzle } from "lib/types";

type UnstructuredWeek = [
  Puzzle<string>,
  Puzzle<string>,
  Puzzle<string>,
  Puzzle<string>,
  Puzzle<string>,
  Puzzle<string>,
  Puzzle<string>,
];

// Legacy authoring unit. week15..week62 predate the block format and keep their
// fixed category slots. Do not add new weeks; author new content as blocks.
type Week = [
  Puzzle<string>,
  Puzzle<"Actors">,
  Puzzle<"Songs">,
  Puzzle<"Animals">,
  Puzzle<"Movies" | "TV Shows">,
  Puzzle<"Bands" | "Musicians">,
  Puzzle<"Baseball" | "Basketball" | "Football">,
];

// Current authoring unit: a block of 28 puzzles with no fixed category slots.
// Diversity (title cap, anchor quota, domain spread) is checked by
// scripts/validate-puzzles.ts, not by the type. See the create-puzzles skill.
export type Block = [Puzzle<string>, ...Array<Puzzle<string>>];

let demo: [Puzzle<string> | Puzzle<"Demo Puzzle">] = [
  {
    groups: {
      Color: ["Orange", "Grape", "Pine", "Purple"],
      Fruit: ["Orange", "Grape", "Apple", "Watermelon"],
      Tree: ["Orange", "Pine", "Apple", "Cedar"],
    },
    hint: "Palette, Food, Bark",
    title: "Demo Puzzle",
  },
  // {
  //   groups: {
  //     "Yellow Circle": ["Brown", "Green", "Orange", "Yellow"],
  //     "Blue Circle": ["Brown", "Green", "Purple", "Blue"],
  //     "Red Circle": ["Brown", "Orange", "Purple", "Red"]
  //   },
  //   hint: "",
  //   title: ""
  // }
];

let week1: UnstructuredWeek = [
  {
    creator: "Andrea Alcalá Vásquez",
    groups: {
      Aquatic: ["Penguin", "Duck", "Seal", "Flying Fish"],
      Bird: ["Penguin", "Duck", "Ostrich", "Eagle"],
      "Does Not Fly": ["Penguin", "Seal", "Ostrich", "Zebra"],
    },
    hint: "Habitat, Feathers, Grounded",
    title: "Animals",
  },
  {
    creator: "Margaret Monis",
    groups: {
      "Police Show": [
        "Cagney and Lacey",
        "Blue Bloods",
        "Rizzoli and Isles",
        "Miami Vice",
      ],
      "Set in New York City": [
        "Cagney and Lacey",
        "Blue Bloods",
        "Sex and the City",
        "Friends",
      ],
      "Female Leads": [
        "Cagney and Lacey",
        "Rizzoli and Isles",
        "Sex and the City",
        "Designing Women",
      ],
    },
    hint: "Justice, Metropolis, Heroines",
    title: "TV Shows",
  },
  {
    creator: "Hannah Monis",
    groups: {
      "Contains Alcohol": [
        "French Onion",
        "Coq au Vin",
        "Beer Cheese",
        "Chicken Marsala",
      ],
      French: ["French Onion", "Coq au Vin", "Vichyssoise", "Brioche"],
      Soup: ["French Onion", "Beer Cheese", "Vichyssoise", "Italian Wedding"],
    },
    hint: "Liquor, Nationality, Broth",
    title: "Food",
  },
  {
    groups: {
      "Won Best Picture": [
        "The King's Speech",
        "The Silence of the Lambs",
        "12 Years a Slave",
        "The Hurt Locker",
      ],
      "Set in the 20th Century": [
        "The King's Speech",
        "The Silence of the Lambs",
        "The Imitation Game",
        "Back to the Future",
      ],
      "Based on a True Story": [
        "The King's Speech",
        "12 Years a Slave",
        "The Imitation Game",
        "The Social Network",
      ],
    },
    hint: "Academy, Century, Inspiration",
    title: "Movies",
  },
  {
    groups: {
      "Constitutional Monarchy": ["Canada", "Sweden", "Australia", "Japan"],
      "Touches the Arctic Circle": ["Canada", "Sweden", "USA", "Russia"],
      "English is Official Language": [
        "Canada",
        "Australia",
        "USA",
        "South Africa",
      ],
    },
    hint: "Government, Latitude, Language",
    title: "Countries",
  },
  {
    groups: {
      "Released in the 1990s": ["Spice", "Ten", "OK Computer", "Nevermind"],
      "Debut Album": ["Spice", "Ten", "Led Zeppelin", "The Doors"],
      British: ["Spice", "OK Computer", "Led Zeppelin", "Abbey Road"],
    },
    hint: "Decade, Debut, Nationality",
    title: "Albums",
  },
  {
    creator: "Evan Williams",
    groups: {
      "Drafted Out of High School": [
        "Dwight Howard",
        "LeBron James",
        "Kevin Garnett",
        "Kobe Bryant",
      ],
      "Drafted First Overall": [
        "Dwight Howard",
        "LeBron James",
        "Hakeem Olajuwon",
        "Shaquille O'Neal",
      ],
      "Won Defensive Player of the Year": [
        "Dwight Howard",
        "Kevin Garnett",
        "Hakeem Olajuwon",
        "Ben Wallace",
      ],
    },
    hint: "School, Draft, Defense",
    title: "Basketball",
  },
];

let week2: UnstructuredWeek = [
  {
    creator: "Hannah Monis",
    groups: {
      "Commonly Eaten": ["Shrimp", "Rabbit", "Lobster", "Cow"],
      "Often Kept as Pet": ["Shrimp", "Rabbit", "Newt", "Dog"],
      "Lives in Water": ["Shrimp", "Lobster", "Newt", "Box Jellyfish"],
    },
    hint: "Food, Friend, Habitat",
    title: "Animals",
  },
  {
    creator: "Andrea Alcalá Vásquez",
    groups: {
      "100 Million Physical Records Sold": [
        "Michael Jackson",
        "Eagles",
        "Celine Dion",
        "Led Zeppelin",
      ],
      American: ["Michael Jackson", "Eagles", "Lady Gaga", "Kings of Leon"],
      "Pop Singer": ["Michael Jackson", "Celine Dion", "Lady Gaga", "Dua Lipa"],
    },
    hint: "Sales, Nationality, Genre",
    title: "Musicians",
  },
  {
    creator: "Paul T",
    groups: {
      British: [
        "Aston Martin Vanquish",
        "Jaguar E-Type",
        "Land Rover Series III",
        "Bentley Bentayga",
      ],
      "Two-Door Coupe": [
        "Aston Martin Vanquish",
        "Jaguar E-Type",
        "Ford Mustang Mach 1",
        "Chevrolet Camaro",
      ],
      "Driven by James Bond": [
        "Aston Martin Vanquish",
        "Ford Mustang Mach 1",
        "Land Rover Series III",
        "Mercedes-Benz S 300",
      ],
    },
    hint: "Nationality, Doors, 007",
    title: "Cars",
  },
  {
    groups: {
      Book: [
        "The Handmaid's Tale",
        "No Country For Old Men",
        "Big Little Lies",
        "A Confederacy of Dunces",
      ],
      Movie: [
        "The Handmaid's Tale",
        "No Country For Old Men",
        "Fargo",
        "The Big Lebowski",
      ],
      "TV Show": ["The Handmaid's Tale", "Fargo", "Big Little Lies", "Lost"],
    },
    hint: "Bestseller, Premiere, Series",
    title: "Entertainment",
  },
  {
    groups: {
      Italian: ["Michelangelo", "Raphael", "Donatello", "Antonio Vivaldi"],
      Painter: ["Michelangelo", "Raphael", "Pablo Picasso", "Frida Kahlo"],
      Sculptor: ["Michelangelo", "Donatello", "Pablo Picasso", "Auguste Rodin"],
    },
    hint: "Nationality, Canvas, Marble",
    title: "Artists",
  },
  {
    groups: {
      "Led a Nation During Wartime": [
        "Abraham Lincoln",
        "Winston Churchill",
        "Czar Nicholas II",
        "Joseph Stalin",
      ],
      "Killed with a Firearm": [
        "Abraham Lincoln",
        "Mahatma Gandhi",
        "Czar Nicholas II",
        "Franz Ferdinand",
      ],
      "Appears on Modern Currency": [
        "Abraham Lincoln",
        "Mahatma Gandhi",
        "Winston Churchill",
        "Thomas Jefferson",
      ],
    },
    hint: "War, Death, Money",
    title: "Historical Figures",
  },
  {
    groups: {
      "Involves Throwing": ["Baseball", "Football", "Shotput", "Soccer"],
      "Players Wear Helmets": ["Baseball", "Football", "Auto Racing", "Hockey"],
      "No Game Clock": ["Baseball", "Shotput", "Auto Racing", "Golf"],
    },
    hint: "Throw, Helmet, Clock",
    title: "Sports",
  },
];

let week3: UnstructuredWeek = [
  {
    groups: {
      "Big Cat": ["Leopard", "Cheetah", "Tiger", "Puma"],
      "Has Spots": ["Leopard", "Cheetah", "Spotted Deer", "Giraffe"],
      "Found in India": [
        "Leopard",
        "Tiger",
        "Spotted Deer",
        "Indian Rhinoceros",
      ],
    },
    hint: "Feline, Fur, Region",
    title: "Animals",
  },
  {
    creator: "Andrea Alcalá Vásquez",
    groups: {
      "Oscar Winner": [
        "Daniel Day-Lewis",
        "Rachel Weisz",
        "Tom Hanks",
        "Emma Stone",
      ],
      British: [
        "Daniel Day-Lewis",
        "Rachel Weisz",
        "Hugh Laurie",
        "Idris Elba",
      ],
      "Born in the 1950s": [
        "Daniel Day-Lewis",
        "Tom Hanks",
        "Hugh Laurie",
        "Bruce Willis",
      ],
    },
    hint: "Academy, Nationality, DOB",
    title: "Actors",
  },
  {
    groups: {
      "Hosted Olympics": ["London", "Tokyo", "Turin", "Rio de Janeiro"],
      "National Capital": ["London", "Tokyo", "Cairo", "Panama City"],
      "Located Within Roman Empire": ["London", "Turin", "Cairo", "Istanbul"],
    },
    hint: "Olympiad, Capital, Rome",
    title: "Cities",
  },
  {
    creator: "Margaret Monis",
    groups: {
      British: [
        "Charlotte Brontë",
        "J. K. Rowling",
        "Charles Dickens",
        "Ian McEwan",
      ],
      Female: [
        "Charlotte Brontë",
        "J. K. Rowling",
        "Louisa May Alcott",
        "Margaret Atwood",
      ],
      "Active in the 19th Century": [
        "Charlotte Brontë",
        "Charles Dickens",
        "Louisa May Alcott",
        "Jules Verne",
      ],
    },
    hint: "Nationality, Gender, Century",
    title: "Authors",
  },
  {
    groups: {
      "Won Best Director Oscar": [
        "Steven Spielberg",
        "Peter Jackson",
        "Clint Eastwood",
        "Alfonso Cuarón",
      ],
      "Directed a Film Which Grossed $1B": [
        "Steven Spielberg",
        "Peter Jackson",
        "J. J. Abrams",
        "David Yates",
      ],
      American: [
        "Steven Spielberg",
        "Clint Eastwood",
        "J. J. Abrams",
        "Quentin Tarantino",
      ],
    },
    hint: "Academy, Box Office, Nationality",
    title: "Directors",
  },
  {
    groups: {
      "Happened in 1950s": [
        "Hungarian Revolution",
        "Cuban Revolution",
        "Treaty of Rome",
        "Korean War",
      ],
      "Political Revolution": [
        "Hungarian Revolution",
        "Cuban Revolution",
        "Russian Revolution",
        "Chinese Communist Revolution",
      ],
      "Happened in Europe": [
        "Hungarian Revolution",
        "Treaty of Rome",
        "Russian Revolution",
        "Creation of Berlin Wall",
      ],
    },
    hint: "Decade, Uprising, Region",
    title: "20th Century History",
  },
  {
    groups: {
      "Track & Field Athlete": [
        "Usain Bolt",
        "Merlene Ottey",
        "Carl Lewis",
        "Steve Prefontaine",
      ],
      "Not American": [
        "Usain Bolt",
        "Merlene Ottey",
        "Nadia Comăneci",
        "Elvis Stojko",
      ],
      "Olympic Gold Medalist": [
        "Usain Bolt",
        "Carl Lewis",
        "Michael Phelps",
        "Nadia Comăneci",
      ],
    },
    hint: "Sport, Nationality, Medal",
    title: "Olympians",
  },
];

let week4: UnstructuredWeek = [
  {
    groups: {
      Carnivore: ["Crocodile", "Eagle", "Great White Shark", "Tasmanian Devil"],
      "Lays Eggs": ["Crocodile", "Eagle", "Sea Turtle", "Tortoise"],
      "Lives in Water": [
        "Crocodile",
        "Great White Shark",
        "Sea Turtle",
        "Manatee",
      ],
    },
    hint: "Diet, Reproduction, Habitat",
    title: "Animals",
  },
  {
    creator: "Andrea Alcalá Vásquez",
    groups: {
      British: [
        "Elton John",
        "Jeremy Irons",
        "Andrew Lloyd Webber",
        "Hugh Grant",
      ],
      "Contributed to Disney Soundtrack": [
        "Elton John",
        "Jeremy Irons",
        "Alan Menken",
        "Josh Gad",
      ],
      "EGOT Winner": [
        "Elton John",
        "Andrew Lloyd Webber",
        "Alan Menken",
        "Viola Davis",
      ],
    },
    hint: "Nationality, Disney, Awards",
    title: "Entertainment",
  },
  {
    groups: {
      "Former Vice President": [
        "Richard Nixon",
        "Joe Biden",
        "Theodore Roosevelt",
        "Thomas Jefferson",
      ],
      "Born in the 20th Century": [
        "Richard Nixon",
        "Joe Biden",
        "Ronald Reagan",
        "Barack Obama",
      ],
      Republican: [
        "Richard Nixon",
        "Theodore Roosevelt",
        "Ronald Reagan",
        "Abraham Lincoln",
      ],
    },
    hint: "VP, DOB, Party",
    title: "US Presidents",
  },
  {
    groups: {
      "One-Word Title": ["Believe", "Bad", "Linger", "Clocks"],
      "Billboard Hot 100 #1 Hit": [
        "Believe",
        "Bad",
        "I Will Always Love You",
        "Hey Jude",
      ],
      "Released in the 1990s": [
        "Believe",
        "Linger",
        "Smells Like Teen Spirit",
        "I Will Always Love You",
      ],
    },
    hint: "Title, Peak, Decade",
    title: "Songs",
  },
  {
    groups: {
      "Not Located in the Americas": [
        "Taj Mahal",
        "Great Wall of China",
        "Petra",
        "Colosseum",
      ],
      "Completed After 1400 AD": [
        "Taj Mahal",
        "Great Wall of China",
        "Machu Picchu",
        "Christ the Redeemer",
      ],
      "Name is not Translated": [
        "Taj Mahal",
        "Petra",
        "Machu Picchu",
        "Chichén Itzá",
      ],
    },
    hint: "Region, Completion, Name",
    title: "Wonders of the World",
  },
  {
    groups: {
      "Nominated for Best Picture": [
        "The Return of the King",
        "Inception",
        "Atonement",
        "Lady Bird",
      ],
      "Grossed over $300M worldwide": [
        "The Return of the King",
        "Inception",
        "Twilight",
        "Transformers",
      ],
      "Based on a Book": [
        "The Return of the King",
        "Atonement",
        "Twilight",
        "The Perks of Being a Wallflower",
      ],
    },
    hint: "Nomination, Box Office, Inspiration",
    title: "Movies",
  },
  {
    groups: {
      "3000 Career Hits": [
        "Miguel Cabrera",
        "Albert Pujols",
        "Ichiro Suzuki",
        "Cal Ripken, Jr.",
      ],
      "500 Career Homeruns": [
        "Miguel Cabrera",
        "Albert Pujols",
        "Ted Williams",
        "Mickey Mantle",
      ],
      ".300 Career Batting Average": [
        "Miguel Cabrera",
        "Ichiro Suzuki",
        "Ted Williams",
        "Vladimir Guerrero",
      ],
    },
    hint: "Hits, Homers, Average",
    title: "Baseball",
  },
];

let week5: UnstructuredWeek = [
  {
    groups: {
      "Commonly Ridden": ["Elephant", "Water Buffalo", "Camel", "Horse"],
      "Found in Southeast Asia": [
        "Elephant",
        "Water Buffalo",
        "Orangutan",
        "Bornean Bearded Pig",
      ],
      "No Hooves": ["Elephant", "Camel", "Orangutan", "Raccoon"],
    },
    hint: "Saddle, Region, Feet",
    title: "Animals",
  },
  {
    groups: {
      "One-Word Stage Name": ["Beyoncé", "Cher", "Adele", "Shakira"],
      "Started in a Group/Duo": [
        "Beyoncé",
        "Cher",
        "Paul McCartney",
        "Brandon Flowers",
      ],
      "Has 10+ Grammy Wins": [
        "Beyoncé",
        "Adele",
        "Paul McCartney",
        "Stevie Wonder",
      ],
    },
    hint: "Name, Band, Grammys",
    title: "Musicians",
  },
  {
    groups: {
      "Tech Founder": ["Elon Musk", "Jack Ma", "Bill Gates", "Michael Dell"],
      "Born Outside the United States": [
        "Elon Musk",
        "Jack Ma",
        "Bernard Arnault",
        "Roman Abramovich",
      ],
      "Has Topped Forbes List": [
        "Elon Musk",
        "Bill Gates",
        "Bernard Arnault",
        "Warren Buffett",
      ],
    },
    hint: "Tech, Nationality, Forbes",
    title: "Billionaires",
  },
  {
    groups: {
      "Published in the 19th Century": [
        "Little Women",
        "Adventures of Huckleberry Finn",
        "Jane Eyre",
        "Crime and Punishment",
      ],
      "Set in the United States": [
        "Little Women",
        "Adventures of Huckleberry Finn",
        "Beloved",
        "The Great Gatsby",
      ],
      "Written by a Woman": [
        "Little Women",
        "Jane Eyre",
        "Beloved",
        "Mrs Dalloway",
      ],
    },
    hint: "Century, Setting, Author",
    title: "Literature",
  },
  {
    groups: {
      "Won Best Picture Oscar": [
        "The Apartment",
        "The Sound of Music",
        "The Artist",
        "Gandhi",
      ],
      "Released Before 1970": [
        "The Apartment",
        "The Sound of Music",
        "Psycho",
        "2001: A Space Odyssey",
      ],
      "Black-and-White": [
        "The Apartment",
        "The Artist",
        "Psycho",
        "Raging Bull",
      ],
    },
    hint: "Academy, Era, Color",
    title: "Movies",
  },
  {
    groups: {
      "Nobel Prize Winner": [
        "Albert Einstein",
        "Alexander Fleming",
        "Richard Feynman",
        "Dorothy Hodgkin",
      ],
      "Born before 1900": [
        "Albert Einstein",
        "Alexander Fleming",
        "James Clerk Maxwell",
        "Gregor Mendel",
      ],
      Physicist: [
        "Albert Einstein",
        "Richard Feynman",
        "James Clerk Maxwell",
        "Stephen Hawking",
      ],
    },
    hint: "Prize, DOB, Field",
    title: "Scientists",
  },
  {
    groups: {
      "60,000 Passing Yards": [
        "Peyton Manning",
        "Brett Favre",
        "Drew Brees",
        "Ben Roethlisberger",
      ],
      "Won MVP": ["Peyton Manning", "Brett Favre", "Joe Montana", "Cam Newton"],
      "Won Super Bowl MVP": [
        "Peyton Manning",
        "Drew Brees",
        "Joe Montana",
        "Eli Manning",
      ],
    },
    hint: "Yards, MVP, SB MVP",
    title: "Quarterbacks",
  },
];

let week6: UnstructuredWeek = [
  {
    groups: {
      "Found in North America": ["Beaver", "Mouse", "Otter", "Raccoon"],
      Rodent: ["Beaver", "Mouse", "Capybara", "Guinea Pig"],
      "Semi-Aquatic": ["Beaver", "Capybara", "Otter", "Hippopotamus"],
    },
    hint: "Region, Teeth, Habitat",
    title: "Animals",
  },
  {
    groups: {
      "Oscar Winner": [
        "Anthony Hopkins",
        "Brie Larson",
        "Kate Winslet",
        "Frances McDormand",
      ],
      "Appeared in the MCU": [
        "Anthony Hopkins",
        "Brie Larson",
        "Tom Hiddleston",
        "Chris Evans",
      ],
      British: [
        "Anthony Hopkins",
        "Kate Winslet",
        "Tom Hiddleston",
        "Hugh Grant",
      ],
    },
    hint: "Academy, Marvel, Nationality",
    title: "Actors",
  },
  {
    groups: {
      Sculpture: [
        "Mount Rushmore",
        "Venus de Milo",
        "Statue of Liberty",
        "The Thinker",
      ],
      "Made of Stone": [
        "Mount Rushmore",
        "Venus de Milo",
        "Great Pyramid of Giza",
        "Rosetta Stone",
      ],
      Commemorative: [
        "Mount Rushmore",
        "Statue of Liberty",
        "Great Pyramid of Giza",
        "Liberty Bell",
      ],
    },
    hint: "Medium, Material, Memorial",
    title: "Works of Art",
  },
  {
    groups: {
      "Majority Muslim": ["Indonesia", "Pakistan", "Maldives", "Afghanistan"],
      "Population Exceeds 100 Million": [
        "Indonesia",
        "Pakistan",
        "Brazil",
        "China",
      ],
      "Touches Equator": ["Indonesia", "Maldives", "Brazil", "Ecuador"],
    },
    hint: "Religion, Population, Latitude",
    title: "Countries",
  },
  {
    groups: {
      British: ["Charles I", "Queen Victoria", "Anne Boleyn", "Charles Darwin"],
      Executed: ["Charles I", "Louis XVI", "Anne Boleyn", "Socrates"],
      Monarch: [
        "Charles I",
        "Queen Victoria",
        "Louis XVI",
        "Suleiman the Magnificent",
      ],
    },
    hint: "Nationality, Death, Throne",
    title: "Historical Figures",
  },
  {
    groups: {
      "Appears in a Novel": [
        "Jay Gatsby",
        "Atticus Finch",
        "Tess Durbeyfield",
        "Elizabeth Bennet",
      ],
      Male: ["Jay Gatsby", "Atticus Finch", "Romeo", "Prospero"],
      "Dies by the End": ["Jay Gatsby", "Tess Durbeyfield", "Romeo", "Ophelia"],
    },
    hint: "Book, Gender, Death",
    title: "Literary Characters",
  },
  {
    groups: {
      "Won Ballon d'Or": [
        "Lionel Messi",
        "Cristiano Ronaldo",
        "Fabio Cannavaro",
        "Johan Cruyff",
      ],
      "Won Champions League": [
        "Lionel Messi",
        "Cristiano Ronaldo",
        "Andrés Iniesta",
        "Paolo Maldini",
      ],
      "Won World Cup": [
        "Lionel Messi",
        "Fabio Cannavaro",
        "Andrés Iniesta",
        "Pelé",
      ],
    },
    hint: "MVP, Club, Country",
    title: "Soccer",
  },
];

let week7: UnstructuredWeek = [
  {
    groups: {
      "Can Fly": ["Elf Owl", "Roadrunner", "Fruit Bat", "Swan"],
      "Lives in the Desert": ["Elf Owl", "Roadrunner", "Scorpion", "Camel"],
      Nocturnal: ["Elf Owl", "Fruit Bat", "Scorpion", "Raccoon"],
    },
    hint: "Wings, Habitat, Night",
    title: "Animals",
  },
  {
    groups: {
      Animated: [
        "The Simpsons",
        "SpongeBob SquarePants",
        "Bob's Burgers",
        "Avatar: The Last Airbender",
      ],
      "Aired in the 1990s": [
        "The Simpsons",
        "SpongeBob SquarePants",
        "The X-Files",
        "ER",
      ],
      "Originally Aired on FOX": [
        "The Simpsons",
        "Bob's Burgers",
        "The X-Files",
        "Prison Break",
      ],
    },
    hint: "Animation, Decade, Network",
    title: "TV Shows",
  },
  {
    groups: {
      Spanish: [
        "Salvador Dalí",
        "Francisco Goya",
        "Eduardo Chillida",
        "Miguel de Cervantes",
      ],
      Painter: [
        "Salvador Dalí",
        "Francisco Goya",
        "Jackson Pollock",
        "Jan van Eyck",
      ],
      "Active in the 20th Century": [
        "Salvador Dalí",
        "Eduardo Chillida",
        "Jackson Pollock",
        "Igor Stravinsky",
      ],
    },
    hint: "Nationality, Easel, Century",
    title: "Artists",
  },
  {
    groups: {
      Caribbean: ["Venezuela", "Suriname", "Cuba", "Jamaica"],
      "Contains Amazon Rainforest": ["Venezuela", "Suriname", "Peru", "Brazil"],
      "Spanish is Official Language": ["Venezuela", "Cuba", "Peru", "Spain"],
    },
    hint: "Beaches, Trees, Language",
    title: "Countries",
  },
  {
    groups: {
      "Won an Acting Oscar": [
        "Gary Oldman",
        "Sean Penn",
        "Eddie Redmayne",
        "Julia Roberts",
      ],
      "Has Directed a Feature Film": [
        "Gary Oldman",
        "Sean Penn",
        "Ralph Fiennes",
        "Ben Affleck",
      ],
      British: [
        "Gary Oldman",
        "Eddie Redmayne",
        "Ralph Fiennes",
        "Keira Knightley",
      ],
    },
    hint: "Academy, Director, Nationality",
    title: "Actors",
  },
  {
    groups: {
      "Official Language of the UN": [
        "English",
        "French",
        "Mandarin Chinese",
        "Russian",
      ],
      "Uses Latin Script": ["English", "French", "Portuguese", "Vietnamese"],
      "200M+ Native Speakers": [
        "English",
        "Mandarin Chinese",
        "Portuguese",
        "Hindi",
      ],
    },
    hint: "UN, Script, Native Speakers",
    title: "Languages",
  },
  {
    groups: {
      "Judged Event": [
        "Snowboard Halfpipe",
        "Skateboarding Park",
        "Figure Skating",
        "Diving",
      ],
      "Board Sport": [
        "Snowboard Halfpipe",
        "Skateboarding Park",
        "Snowboard Cross",
        "Windsurfing",
      ],
      "Winter Sport": [
        "Snowboard Halfpipe",
        "Snowboard Cross",
        "Figure Skating",
        "Speed Skating",
      ],
    },
    hint: "Scoring, Board, Season",
    title: "Olympics",
  },
];

let week8: UnstructuredWeek = [
  {
    groups: {
      Venomous: [
        "Inland Taipan",
        "King Cobra",
        "Common Death Adder",
        "Rattlesnake",
      ],
      "Lays Eggs": ["Inland Taipan", "King Cobra", "Emu", "Chicken"],
      "Found in Australia": [
        "Inland Taipan",
        "Common Death Adder",
        "Emu",
        "Koala",
      ],
    },
    hint: "Venom, Eggs, Region",
    title: "Animals",
  },
  {
    groups: {
      "Won Best Picture": [
        "The English Patient",
        "Braveheart",
        "The Godfather",
        "The Departed",
      ],
      "Released in the 1990s": [
        "The English Patient",
        "Braveheart",
        "Fight Club",
        "Pulp Fiction",
      ],
      "Based on a Book": [
        "The English Patient",
        "The Godfather",
        "Fight Club",
        "Gone Girl",
      ],
    },
    hint: "Academy, Decade, Source",
    title: "Movies",
  },
  {
    groups: {
      "UNESCO World Heritage Site": [
        "Mont-Saint-Michel",
        "Acropolis of Athens",
        "Robben Island",
        "Machu Picchu",
      ],
      "Located in Europe": [
        "Mont-Saint-Michel",
        "Acropolis of Athens",
        "Blue Lagoon",
        "Eiffel Tower",
      ],
      "Located on an Island": [
        "Mont-Saint-Michel",
        "Robben Island",
        "Blue Lagoon",
        "Alcatraz",
      ],
    },
    hint: "UNESCO, Region, Island",
    title: "Landmarks",
  },
  {
    groups: {
      "Female Leads": ["Girls", "Insecure", "Broad City", "Charmed"],
      "Aired On HBO": ["Girls", "Insecure", "Succession", "Westworld"],
      "Set in New York City": [
        "Girls",
        "Broad City",
        "Succession",
        "How I Met Your Mother",
      ],
    },
    hint: "Heroines, Network, Metropolis",
    title: "TV Shows",
  },
  {
    groups: {
      "Written by Shakespeare": [
        "The Winter's Tale",
        "A Midsummer Night's Dream",
        "King Lear",
        "Timon of Athens",
      ],
      Comedy: [
        "The Winter's Tale",
        "A Midsummer Night's Dream",
        "The King and I",
        "Noises Off",
      ],
      "Features a Royal Family": [
        "The Winter's Tale",
        "King Lear",
        "The King and I",
        "The Lion in Winter",
      ],
    },
    hint: "Playwright, Tone, Throne",
    title: "Plays",
  },
  {
    groups: {
      Philosopher: ["Plato", "Socrates", "Aristotle", "Thales"],
      "From Athens": ["Plato", "Socrates", "Aristophanes", "Pericles"],
      "Wrote Surviving Works": ["Plato", "Aristotle", "Aristophanes", "Homer"],
    },
    hint: "School, City, Texts",
    title: "Ancient Greeks",
  },
  {
    groups: {
      "Won MVP": ["Larry Bird", "Tim Duncan", "Kevin Garnett", "Derrick Rose"],
      "Won Finals MVP": [
        "Larry Bird",
        "Tim Duncan",
        "Paul Pierce",
        "Andre Iguodala",
      ],
      "Played for Boston Celtics": [
        "Larry Bird",
        "Kevin Garnett",
        "Paul Pierce",
        "Ray Allen",
      ],
    },
    hint: "Russell Trophy, Jordan Trophy, Beantown",
    title: "Basketball",
  },
];

let week9: UnstructuredWeek = [
  {
    groups: {
      "Has Feathers": ["Barn Owl", "Sparrow", "Kākāpō", "Ostrich"],
      "Can Fly": ["Barn Owl", "Sparrow", "Bat", "Dragonfly"],
      "Is Nocturnal": ["Barn Owl", "Kākāpō", "Bat", "Hedgehog"],
    },
    hint: "Feathers, Flight, Night",
    title: "Animals",
  },
  {
    groups: {
      "Appeared in a Quentin Tarantino Film": [
        "Leonardo DiCaprio",
        "Christoph Waltz",
        "Eli Roth",
        "Michael Madsen",
      ],
      "Golden Globe Winner": [
        "Leonardo DiCaprio",
        "Christoph Waltz",
        "Joaquin Phoenix",
        "Meryl Streep",
      ],
      "Born in the 1970s": [
        "Leonardo DiCaprio",
        "Eli Roth",
        "Joaquin Phoenix",
        "Rachel McAdams",
      ],
    },
    hint: "Tarantino, Globes, DOB",
    title: "Actors",
  },
  {
    groups: {
      Italian: [
        "The Creation of Adam",
        "Lamentation (The Mourning of Christ)",
        "Mona Lisa",
        "The Birth of Venus",
      ],
      Religious: [
        "The Creation of Adam",
        "Lamentation (The Mourning of Christ)",
        "Isenheim Altarpiece",
        "Ghent Altarpiece",
      ],
      "16th Century": [
        "The Creation of Adam",
        "Mona Lisa",
        "Isenheim Altarpiece",
        "The Ambassadors",
      ],
    },
    hint: "Country, Faith, Century",
    title: "Works of Art",
  },
  {
    groups: {
      "Happened in the 18th Century": [
        "American Revolution",
        "Boston Tea Party",
        "French Revolution",
        "Cook's First Voyage",
      ],
      "Happened in North America": [
        "American Revolution",
        "Boston Tea Party",
        "Mexican Revolution",
        "California Gold Rush",
      ],
      Revolution: [
        "American Revolution",
        "Mexican Revolution",
        "French Revolution",
        "Russian Revolution",
      ],
    },
    hint: "Century, Continent, Uprising",
    title: "History",
  },
  {
    groups: {
      "Won Best Actor Oscar": [
        "Ray",
        "My Left Foot",
        "Training Day",
        "Forrest Gump",
      ],
      "Based on a True Story": [
        "Ray",
        "My Left Foot",
        "A Beautiful Mind",
        "Apollo 13",
      ],
      "Released in the 2000s": [
        "Ray",
        "Training Day",
        "A Beautiful Mind",
        "Eternal Sunshine of the Spotless Mind",
      ],
    },
    hint: "Actor, True Story, Decade",
    title: "Movies",
  },
  {
    groups: {
      "Commonly Used in Desserts": [
        "Mango",
        "Cherry",
        "Pineapple",
        "Strawberry",
      ],
      "Has a Pit": ["Mango", "Cherry", "Avocado", "Olive"],
      Tropical: ["Mango", "Pineapple", "Avocado", "Breadfruit"],
    },
    hint: "Sweet, Stone, Climate",
    title: "Fruits",
  },
  {
    groups: {
      "Won Multiple World Series": [
        "Derek Jeter",
        "David Ortiz",
        "Reggie Jackson",
        "Buster Posey",
      ],
      "Never Won MVP": [
        "Derek Jeter",
        "David Ortiz",
        "Alfonso Soriano",
        "Adrián Beltré",
      ],
      "Played for New York Yankees": [
        "Derek Jeter",
        "Reggie Jackson",
        "Alfonso Soriano",
        "Don Mattingly",
      ],
    },
    hint: "Rings, No MVP, Bronx",
    title: "Baseball",
  },
];

let week10: UnstructuredWeek = [
  {
    groups: {
      "Bird of Prey": [
        "American Kestrel",
        "Common Kestrel",
        "Bald Eagle",
        "Eurasian Eagle-Owl",
      ],
      "Can Hover": [
        "American Kestrel",
        "Common Kestrel",
        "Ruby-throated Hummingbird",
        "Pied Kingfisher",
      ],
      "Native to the Americas": [
        "American Kestrel",
        "Bald Eagle",
        "Ruby-throated Hummingbird",
        "Blue Jay",
      ],
    },
    hint: "Raptor, Hover, Region",
    title: "Birds",
  },
  {
    groups: {
      "Won Best Picture": [
        "Schindler's List",
        "The Bridge on the River Kwai",
        "Argo",
        "The Artist",
      ],
      "Set during World War II": [
        "Schindler's List",
        "The Bridge on the River Kwai",
        "The Imitation Game",
        "Life Is Beautiful",
      ],
      "Based on a True Story": [
        "Schindler's List",
        "Argo",
        "The Imitation Game",
        "Catch Me If You Can",
      ],
    },
    hint: "War, Academy, Nonfiction",
    title: "Movies",
  },
  {
    groups: {
      "Highest Point in its Country": [
        "Kilimanjaro",
        "Mount Fuji",
        "Aconcagua",
        "Ben Nevis",
      ],
      Volcanic: [
        "Kilimanjaro",
        "Mount Fuji",
        "Mount Rainier",
        "Mount Vesuvius",
      ],
      "Over 4,000 Meters Tall": [
        "Kilimanjaro",
        "Aconcagua",
        "Mount Rainier",
        "Mount Whitney",
      ],
    },
    hint: "National Record, Lava, Height",
    title: "Mountains",
  },
  {
    groups: {
      "Released in the 1980s": [
        "Careless Whisper",
        "Billie Jean",
        "Love Will Tear Us Apart",
        "Blister in the Sun",
      ],
      "#1 on Billboard Hot 100": [
        "Careless Whisper",
        "Billie Jean",
        "Rolling in the Deep",
        "Please Please Please",
      ],
      "By a British Artist": [
        "Careless Whisper",
        "Love Will Tear Us Apart",
        "Rolling in the Deep",
        "Wonderwall",
      ],
    },
    hint: "Decade, Chart, Nationality",
    title: "Songs",
  },
  {
    groups: {
      German: [
        "Martin Heidegger",
        "Friedrich Nietzsche",
        "Jürgen Habermas",
        "Gottfried Wilhelm Leibniz",
      ],
      Existentialist: [
        "Martin Heidegger",
        "Friedrich Nietzsche",
        "Jean-Paul Sartre",
        "Søren Kierkegaard",
      ],
      "Major 20th-Century Work": [
        "Martin Heidegger",
        "Jürgen Habermas",
        "Jean-Paul Sartre",
        "Ludwig Wittgenstein",
      ],
    },
    hint: "Nationality, Movement, Century",
    title: "Philosophers",
  },
  {
    groups: {
      Animated: [
        "Rick and Morty",
        "South Park",
        "Gravity Falls",
        "The Flintstones",
      ],
      "Contain Mature Content": [
        "Rick and Morty",
        "South Park",
        "Fleabag",
        "Breaking Bad",
      ],
      "Premiered in the 2010s": [
        "Rick and Morty",
        "Gravity Falls",
        "Fleabag",
        "Young Sheldon",
      ],
    },
    hint: "Animation, Rating, Decade",
    title: "TV Shows",
  },
  {
    groups: {
      "Led League in Assists Per Game": [
        "LeBron James",
        "James Harden",
        "Magic Johnson",
        "Steve Nash",
      ],
      "Led League in Points Per Game": [
        "LeBron James",
        "James Harden",
        "Michael Jordan",
        "Allen Iverson",
      ],
      "Won Finals MVP": [
        "LeBron James",
        "Magic Johnson",
        "Michael Jordan",
        "Andre Iguodala",
      ],
    },
    hint: "PPG, APG, Finals MVP",
    title: "Basketball",
  },
];

let week11: UnstructuredWeek = [
  {
    groups: {
      "Released in the 1970s": [
        "The Wall",
        "Physical Graffiti",
        "The Rise and Fall of Ziggy Stardust",
        "Rumours",
      ],
      "Double Album": [
        "The Wall",
        "Physical Graffiti",
        "Tommy",
        "The Beatles (White Album)",
      ],
      "Concept Album": [
        "The Wall",
        "The Rise and Fall of Ziggy Stardust",
        "Tommy",
        "Good Kid, M.A.A.D City",
      ],
    },
    hint: "Decade, Length, Theme",
    title: "Albums",
  },
  {
    groups: {
      "Released in the 1980s": [
        "How Will I Know",
        "Billie Jean",
        "Fast Car",
        "In the Air Tonight",
      ],
      "#1 on Billboard Hot 100": [
        "How Will I Know",
        "Billie Jean",
        "Rolling in the Deep",
        "Shape of You",
      ],
      "Female Vocalist": [
        "How Will I Know",
        "Fast Car",
        "Rolling in the Deep",
        "Chandelier",
      ],
    },
    hint: "Decade, Chart, Vocalist",
    title: "Songs",
  },
  {
    groups: {
      British: ["John Lennon", "Freddie Mercury", "Brian May", "John Deacon"],
      "Lead Singer": [
        "John Lennon",
        "Freddie Mercury",
        "Jimi Hendrix",
        "Beyoncé",
      ],
      Guitarist: [
        "John Lennon",
        "Brian May",
        "Jimi Hendrix",
        "Eddie Van Halen",
      ],
    },
    hint: "Nationality, Role, Instrument",
    title: "Musicians",
  },
  {
    groups: {
      "Appears in John Wick Universe": [
        "Keanu Reeves",
        "Lawrence Fishburne",
        "Ana de Armas",
        "Bridget Moynahan",
      ],
      "Appears in The Matrix": [
        "Keanu Reeves",
        "Lawrence Fishburne",
        "Hugo Weaving",
        "Joe Pantoliano",
      ],
      "Not American": [
        "Keanu Reeves",
        "Ana de Armas",
        "Hugo Weaving",
        "Margot Robbie",
      ],
    },
    hint: "Wick, Neo, Nationality",
    title: "Actors",
  },
  {
    groups: {
      Spinoff: ["Frasier", "Better Call Saul", "Angel", "The Jeffersons"],
      "Main Characters are Brothers": [
        "Frasier",
        "Better Call Saul",
        "Everybody Loves Raymond",
        "Arrested Development",
      ],
      "Debuted in the 1990s": [
        "Frasier",
        "Angel",
        "Everybody Loves Raymond",
        "The X-Files",
      ],
    },
    hint: "Spinoff, Siblings, Decade",
    title: "TV Shows",
  },
  {
    groups: {
      "Coen Brothers Film": [
        "Fargo",
        "Raising Arizona",
        "The Big Lebowski",
        "Inside Llewyn Davis",
      ],
      "Features Frances McDormand": [
        "Fargo",
        "Raising Arizona",
        "Primal Fear",
        "Moonrise Kingdom",
      ],
      "Released in the 1990s": [
        "Fargo",
        "The Big Lebowski",
        "Primal Fear",
        "The Mummy",
      ],
    },
    hint: "Coens, Frances, Decade",
    title: "Movies",
  },
  {
    groups: {
      "Won Super Bowl as Coach": [
        "Tony Dungy",
        "Mike Ditka",
        "Chuck Noll",
        "Don Shula",
      ],
      "Won Super Bowl as Player": [
        "Tony Dungy",
        "Mike Ditka",
        "Terry Bradshaw",
        "Emmitt Smith",
      ],
      "Pittsburgh Steeler": [
        "Tony Dungy",
        "Chuck Noll",
        "Terry Bradshaw",
        "Dermontti Dawson",
      ],
    },
    hint: "Coach, Player, Steel City",
    title: "Football",
  },
];

let week12: UnstructuredWeek = [
  {
    groups: {
      "#1 on Billboard 200": [
        "American Idiot",
        "Nevermind",
        "Stadium Arcadium",
        "The Miseducation of Lauryn Hill",
      ],
      "By a Trio": [
        "American Idiot",
        "Nevermind",
        "Try!",
        "Enema of the State",
      ],
      "Released in the 2000s": [
        "American Idiot",
        "Try!",
        "Stadium Arcadium",
        "The College Dropout",
      ],
    },
    hint: "Chart, Trio, Decade",
    title: "Albums",
  },
  {
    groups: {
      "Female Vocalist": [
        "Teenage Dream",
        "Tik Tok",
        "Super Bass",
        "Just Dance",
      ],
      "Written by Benny Blanco": [
        "Teenage Dream",
        "Tik Tok",
        "Castle on the Hill",
        "Don't Trust Me",
      ],
      "Released in the 2010s": [
        "Teenage Dream",
        "Super Bass",
        "Castle on the Hill",
        "DNA",
      ],
    },
    hint: "Gender, Writer, Decade",
    title: "Songs",
  },
  {
    groups: {
      "Born in California": [
        "Kendrick Lamar",
        "Nipsey Hussle",
        "Snoop Dogg",
        "Olivia Rodrigo",
      ],
      "Born in the 1980s": [
        "Kendrick Lamar",
        "Rihanna",
        "Nipsey Hussle",
        "J. Cole",
      ],
      "Performed at Super Bowl Halftime": [
        "Kendrick Lamar",
        "Snoop Dogg",
        "Rihanna",
        "Shakira",
      ],
    },
    hint: "State, DOB, Halftime",
    title: "Musicians",
  },
  {
    groups: {
      "Appeared in Superbad": [
        "Seth Rogen",
        "Michael Cera",
        "Bill Hader",
        "Emma Stone",
      ],
      "Appeared in Pineapple Express": [
        "Seth Rogen",
        "Bill Hader",
        "James Franco",
        "Rosie Perez",
      ],
      "Appeared in This is the End": [
        "Seth Rogen",
        "Michael Cera",
        "James Franco",
        "Paul Rudd",
      ],
    },
    hint: "Superbad, Pineapple, End",
    title: "Actors",
  },
  {
    groups: {
      "Set in Philadelphia": [
        "Abbott Elementary",
        "It's Always Sunny in Philadelphia",
        "Boy Meets World",
        "How to Get Away With Murder",
      ],
      "Stars its Creator(s)": [
        "Abbott Elementary",
        "It's Always Sunny in Philadelphia",
        "Welcome Back, Kotter",
        "Atlanta",
      ],
      "Takes Place Largely in School": [
        "Abbott Elementary",
        "Boy Meets World",
        "Welcome Back, Kotter",
        "Glee",
      ],
    },
    hint: "City, Creator, School",
    title: "TV Shows",
  },
  {
    groups: {
      "Set in Boston": [
        "Good Will Hunting",
        "The Town",
        "The Departed",
        "Spotlight",
      ],
      "Stars Ben Affleck": [
        "Good Will Hunting",
        "The Town",
        "The Last Duel",
        "Gone Girl",
      ],
      "Stars Matt Damon": [
        "Good Will Hunting",
        "The Departed",
        "The Last Duel",
        "The Martian",
      ],
    },
    hint: "City, Ben, Matt",
    title: "Movies",
  },
  {
    groups: {
      Japanese: [
        "Shohei Ohtani",
        "Ichiro Suzuki",
        "Hideki Matsui",
        "Hideo Nomo",
      ],
      "30+ Steals in a Season": [
        "Shohei Ohtani",
        "Ichiro Suzuki",
        "Mike Trout",
        "José Reyes",
      ],
      "30+ Homeruns in a Season": [
        "Shohei Ohtani",
        "Hideki Matsui",
        "Mike Trout",
        "Albert Pujols",
      ],
    },
    hint: "Nationality, Steals, Homers",
    title: "Baseball",
  },
];

let week13: UnstructuredWeek = [
  {
    groups: {
      "Debut Studio Album": [
        "The Miseducation of Lauryn Hill",
        "Are You Experienced",
        "When We All Fall Asleep, Where Do We Go?",
        "Parachutes",
      ],
      "Released Before 2000": [
        "The Miseducation of Lauryn Hill",
        "Are You Experienced",
        "Rumours",
        "OK Computer",
      ],
      "Won Album of the Year Grammy": [
        "The Miseducation of Lauryn Hill",
        "When We All Fall Asleep, Where Do We Go?",
        "Rumours",
        "Golden Hour",
      ],
    },
    hint: "Debut, Era, Grammy",
    title: "Albums",
  },
  {
    groups: {
      "Title Includes Animal Name": [
        "I Am the Walrus",
        "Blackbird",
        "A Horse with No Name",
        "War Pigs",
      ],
      "By the Beatles": [
        "I Am the Walrus",
        "Blackbird",
        "Penny Lane",
        "In My Life",
      ],
      "Released as a Single": [
        "I Am the Walrus",
        "A Horse with No Name",
        "Penny Lane",
        "My Generation",
      ],
    },
    hint: "Animal, Band, Single",
    title: "Songs",
  },
  {
    groups: {
      "Lead Singer also Bassist": [
        "The Police",
        "Rush",
        "Level 42",
        "Thin Lizzy",
      ],
      Trio: ["The Police", "Rush", "Muse", "Green Day"],
      British: ["The Police", "Level 42", "Muse", "Arctic Monkeys"],
    },
    hint: "Bass, Trio, Nationality",
    title: "Bands",
  },
  {
    groups: {
      Australian: [
        "Heath Ledger",
        "Cate Blanchett",
        "Mel Gibson",
        "Rose Byrne",
      ],
      "Won Academy Award for Acting": [
        "Heath Ledger",
        "Cate Blanchett",
        "Chris Cooper",
        "Anne Hathaway",
      ],
      "Appeared in The Patriot": [
        "Heath Ledger",
        "Mel Gibson",
        "Chris Cooper",
        "Jason Isaacs",
      ],
    },
    hint: "Nationality, Academy, Patriot",
    title: "Actors",
  },
  {
    groups: {
      "Set in New York City": [
        "30 Rock",
        "Broad City",
        "Seinfeld",
        "How I Met Your Mother",
      ],
      "Single-Camera": [
        "30 Rock",
        "Broad City",
        "The Office (US)",
        "Arrested Development",
      ],
      "Originally Aired on NBC": [
        "30 Rock",
        "Seinfeld",
        "The Office (US)",
        "Frasier",
      ],
    },
    hint: "City, Format, Network",
    title: "TV Shows",
  },
  {
    groups: {
      "Animated Feature": [
        "Frozen",
        "Toy Story 3",
        "Tangled",
        "The Iron Giant",
      ],
      "Grossed over $1B worldwide": [
        "Frozen",
        "Toy Story 3",
        "Beauty and the Beast (2017)",
        "Titanic",
      ],
      "Fairy Tale": [
        "Frozen",
        "Tangled",
        "Beauty and the Beast (2017)",
        "Cinderella (2015)",
      ],
    },
    hint: "Animation, Box Office, Fairy Tale",
    title: "Movies",
  },
  {
    groups: {
      "Won Triple Crown": [
        "Ted Williams",
        "Carl Yastrzemski",
        "Ty Cobb",
        "Frank Robinson",
      ],
      "Played for Red Sox": [
        "Ted Williams",
        "Carl Yastrzemski",
        "Manny Ramírez",
        "David Ortiz",
      ],
      "Career .300 Hitter": [
        "Ted Williams",
        "Ty Cobb",
        "Manny Ramírez",
        "Roberto Clemente",
      ],
    },
    hint: "Triple Crown, Boston, Career Average",
    title: "Baseball",
  },
];

let week14: UnstructuredWeek = [
  {
    groups: {
      Australian: [
        "Nicole Kidman",
        "Mia Wasikowska",
        "Hugh Jackman",
        "Chris Hemsworth",
      ],
      Female: [
        "Nicole Kidman",
        "Mia Wasikowska",
        "Halle Berry",
        "Saoirse Ronan",
      ],
      "Born in the 1960s": [
        "Nicole Kidman",
        "Hugh Jackman",
        "Halle Berry",
        "Brad Pitt",
      ],
    },
    hint: "Nationality, Gender, DOB",
    title: "Actors",
  },
  {
    groups: {
      "Written by Sia": [
        "Diamonds",
        "Sledgehammer (Rihanna song)",
        "Cheap Thrills",
        "Pretty Hurts",
      ],
      "Originally Performed by Rihanna": [
        "Diamonds",
        "Sledgehammer (Rihanna song)",
        "Umbrella",
        "Pon de Replay",
      ],
      "Billboard Hot 100 #1 Hit": [
        "Diamonds",
        "Cheap Thrills",
        "Umbrella",
        "Not Like Us",
      ],
    },
    hint: "Writer, Artist, Chart",
    title: "Songs",
  },
  {
    groups: {
      "Lives in a Group": ["Orca", "Wolf", "Salmon", "Ant"],
      Aquatic: ["Orca", "Salmon", "Blue Whale", "Tiger Shark"],
      Mammal: ["Orca", "Wolf", "Blue Whale", "Moose"],
    },
    hint: "Sociality, Habitat, Class",
    title: "Animals",
  },
  {
    groups: {
      "Set in New York City": [
        "The Godfather",
        "Birdman",
        "Taxi Driver",
        "Gangs of New York",
      ],
      "Won Best Picture": [
        "The Godfather",
        "Birdman",
        "Gandhi",
        "Slumdog Millionaire",
      ],
      "Released in 20th Century": [
        "The Godfather",
        "Taxi Driver",
        "Gandhi",
        "Jurassic Park",
      ],
    },
    hint: "City, Academy, Century",
    title: "Movies",
  },
  {
    groups: {
      "From the Caribbean": [
        "Gloria Estefan",
        "Bad Bunny",
        "Nicki Minaj",
        "Bob Marley",
      ],
      "Native Spanish Speaker": [
        "Gloria Estefan",
        "Bad Bunny",
        "Rosalía",
        "Alejandro Sanz",
      ],
      Female: ["Gloria Estefan", "Nicki Minaj", "Rosalía", "Billie Eilish"],
    },
    hint: "Region, Language, Gender",
    title: "Musicians",
  },
  {
    groups: {
      "Duke University": [
        "Kyrie Irving",
        "Jayson Tatum",
        "Carlos Boozer",
        "Zion Williamson",
      ],
      "Boston Celtics": [
        "Kyrie Irving",
        "Jayson Tatum",
        "Isaiah Thomas",
        "Jaylen Brown",
      ],
      "Cleveland Cavaliers": [
        "Kyrie Irving",
        "Carlos Boozer",
        "Isaiah Thomas",
        "Donovan Mitchell",
      ],
    },
    hint: "Devils, Cs, Cavs",
    title: "Basketball",
  },
  {
    groups: {
      Landlocked: ["Switzerland", "Burkina Faso", "Austria", "Bolivia"],
      "French Speaking": ["Switzerland", "Burkina Faso", "France", "Senegal"],
      European: ["Switzerland", "Austria", "France", "Spain"],
    },
    hint: "Noncoastal, Language, Continent",
    title: "Countries",
  },
];

let week15: Week = [
  {
    groups: {
      European: ["London", "Vienna", "Saint Petersburg", "Lyon"],
      "National Capital": ["London", "Vienna", "Cairo", "Brasília"],
      "Metro Population over 5 Million": [
        "London",
        "Saint Petersburg",
        "Cairo",
        "São Paulo",
      ],
    },
    hint: "Continent, Government, Population",
    title: "Cities",
  },
  {
    groups: {
      "Oscar Winner": [
        "Will Smith",
        "Rami Malek",
        "Paul McCartney",
        "Katharine Hepburn",
      ],
      "Played the Lead Role in a TV Show": [
        "Will Smith",
        "Rami Malek",
        "Donald Glover",
        "Larry David",
      ],
      "Also a Recording Artist": [
        "Will Smith",
        "Paul McCartney",
        "Donald Glover",
        "Rihanna",
      ],
    },
    hint: "Academy, Television, Music",
    title: "Actors",
  },
  {
    groups: {
      "Title Contains a Color": [
        "Purple Rain",
        "Blue Monday",
        "Brown Eyed Girl",
        "Yellow Submarine",
      ],
      "Released in the 1980s": [
        "Purple Rain",
        "Blue Monday",
        "Billie Jean",
        "Every Breath You Take",
      ],
      "By a Solo Artist": [
        "Purple Rain",
        "Brown Eyed Girl",
        "Billie Jean",
        "Imagine",
      ],
    },
    hint: "Title, Decade, Solo",
    title: "Songs",
  },
  {
    groups: {
      Carnivore: ["Ocelot", "Leopard", "Caiman", "Gray Wolf"],
      "Lives in Trees": ["Ocelot", "Leopard", "Sloth", "Koala"],
      "Native to South America": ["Ocelot", "Caiman", "Sloth", "Capybara"],
    },
    hint: "Diet, Habitat, Continent",
    title: "Animals",
  },
  {
    groups: {
      "Originally Aired on NBC": [
        "The Good Place",
        "Parks and Recreation",
        "Cheers",
        "ER",
      ],
      "Created by Michael Schur": [
        "The Good Place",
        "Parks and Recreation",
        "A Man on the Inside",
        "Brooklyn Nine-Nine",
      ],
      "Stars Ted Danson": [
        "The Good Place",
        "Cheers",
        "A Man on the Inside",
        "Damages",
      ],
    },
    hint: "Network, Creator, Star",
    title: "TV Shows",
  },
  {
    groups: {
      English: ["The Rolling Stones", "Led Zeppelin", "Oasis", "Joy Division"],
      "Founded in the 1960s": [
        "The Rolling Stones",
        "Led Zeppelin",
        "ZZ Top",
        "The Velvet Underground",
      ],
      "Toured in the 21st Century": [
        "The Rolling Stones",
        "ZZ Top",
        "Oasis",
        "Pearl Jam",
      ],
    },
    hint: "Nationality, Decade, Longevity",
    title: "Bands",
  },
  {
    groups: {
      "Los Angeles Lakers": [
        "Shaquille O'Neal",
        "Dwight Howard",
        "LeBron James",
        "Anthony Davis",
      ],
      "Orlando Magic": [
        "Shaquille O'Neal",
        "Dwight Howard",
        "Victor Oladipo",
        "Tracy McGrady",
      ],
      "Miami Heat": [
        "Shaquille O'Neal",
        "LeBron James",
        "Victor Oladipo",
        "Dwyane Wade",
      ],
    },
    hint: "Hollywood, Disney World, Vice City",
    title: "Basketball",
  },
];

let week16: Week = [
  {
    groups: {
      "Lived Before the Common Era": [
        "Alexander the Great",
        "Socrates",
        "Tutankhamun",
        "Confucius",
      ],
      European: [
        "Alexander the Great",
        "Socrates",
        "Charlemagne",
        "Marco Polo",
      ],
      "Ruled an Empire": [
        "Alexander the Great",
        "Tutankhamun",
        "Charlemagne",
        "Genghis Khan",
      ],
    },
    hint: "Era, Continent, Throne",
    title: "Historical Figures",
  },
  {
    groups: {
      "Appeared in Pirates of the Caribbean": [
        "Zoe Saldaña",
        "Stellan Skarsgård",
        "Johnny Depp",
        "Keira Knightley",
      ],
      "Appeared in the MCU": [
        "Zoe Saldaña",
        "Stellan Skarsgård",
        "Scarlett Johansson",
        "Florence Pugh",
      ],
      American: [
        "Zoe Saldaña",
        "Johnny Depp",
        "Scarlett Johansson",
        "Jennifer Aniston",
      ],
    },
    hint: "Black Pearl, Stan Lee, Nationality",
    title: "Actors",
  },
  {
    groups: {
      "Title Includes Bird(s)": [
        "Free Bird",
        "Three Little Birds",
        "Surfin' Bird",
        "I'm Like a Bird",
      ],
      "Released in the 1970s": [
        "Free Bird",
        "Three Little Birds",
        "Hotel California",
        "T.N.T.",
      ],
      American: [
        "Free Bird",
        "Surfin' Bird",
        "Hotel California",
        "Black Hole Sun",
      ],
    },
    hint: "Title, Decade, Nationality",
    title: "Songs",
  },
  {
    groups: {
      "No Legs": ["Rattlesnake", "Black Mamba", "Slug", "Electric Eel"],
      Venomous: ["Rattlesnake", "Black Mamba", "Black Widow", "Platypus"],
      "Found in North America": [
        "Rattlesnake",
        "Black Widow",
        "Slug",
        "Coyote",
      ],
    },
    hint: "Limbless, Toxic, Continent",
    title: "Animals",
  },
  {
    groups: {
      "Set in Outer Space": [
        "Alien",
        "The Martian",
        "2001: A Space Odyssey",
        "Avatar",
      ],
      "Directed by Ridley Scott": [
        "Alien",
        "The Martian",
        "Blade Runner",
        "Kingdom of Heaven",
      ],
      "Released in the 20th Century": [
        "Alien",
        "2001: A Space Odyssey",
        "Blade Runner",
        "The Terminator",
      ],
    },
    hint: "Setting, Director, Century",
    title: "Movies",
  },
  {
    groups: {
      "From Texas": [
        "Willie Nelson",
        "Buddy Holly",
        "George Strait",
        "Stevie Ray Vaughn",
      ],
      "Born in the 1930s": [
        "Willie Nelson",
        "Buddy Holly",
        "Frankie Valli",
        "Elvis Presley",
      ],
      "Active in the 21st Century": [
        "Willie Nelson",
        "George Strait",
        "Frankie Valli",
        "Mariah Carey",
      ],
    },
    hint: "State, Decade, Longevity",
    title: "Musicians",
  },
  {
    groups: {
      "Heisman Trophy Winner": [
        "Marcus Allen",
        "Roger Staubach",
        "Barry Sanders",
        "Herschel Walker",
      ],
      "Super Bowl MVP": [
        "Marcus Allen",
        "Roger Staubach",
        "Kurt Warner",
        "Cooper Kupp",
      ],
      "NFL MVP": ["Marcus Allen", "Barry Sanders", "Kurt Warner", "Matt Ryan"],
    },
    hint: "Awards (one college, two pro)",
    title: "Football",
  },
];

let week17: Week = [
  {
    groups: {
      "Touches the Atlantic Ocean": ["Colombia", "Canada", "Spain", "Portugal"],
      "Touches the Pacific Ocean": ["Colombia", "Canada", "Ecuador", "Japan"],
      "Spanish is Official Language": [
        "Colombia",
        "Spain",
        "Ecuador",
        "Paraguay",
      ],
    },
    hint: "Two Oceans, One Language",
    title: "Countries",
  },
  {
    groups: {
      "From Africa": [
        "Charlize Theron",
        "Lupita Nyong'o",
        "Sharlto Copley",
        "Djimon Hounsou",
      ],
      "Oscar Winner": [
        "Charlize Theron",
        "Lupita Nyong'o",
        "Octavia Spencer",
        "Mikey Madison",
      ],
      "Born in the 1970s": [
        "Charlize Theron",
        "Sharlto Copley",
        "Octavia Spencer",
        "Melissa McCarthy",
      ],
    },
    hint: "Continent, Academy, Decade",
    title: "Actors",
  },
  {
    groups: {
      "About New York": [
        "Empire State of Mind",
        "New York City Cops",
        "N.Y. State of Mind",
        "New York State of Mind",
      ],
      "Released in the 2000s": [
        "Empire State of Mind",
        "New York City Cops",
        "Homecoming",
        "No One",
      ],
      Rap: [
        "Empire State of Mind",
        "N.Y. State of Mind",
        "Homecoming",
        "California Love",
      ],
    },
    hint: "City, Decade, Genre",
    title: "Songs",
  },
  {
    groups: {
      "Has Shell": ["Tortoise", "Armadillo", "Sea Turtle", "Snail"],
      Quadruped: ["Tortoise", "Armadillo", "Elephant", "Mouse"],
      "50+ Year Natural Lifespan": [
        "Tortoise",
        "Sea Turtle",
        "Elephant",
        "Cockatoo",
      ],
    },
    hint: "Armor, Feet, Age",
    title: "Animals",
  },
  {
    groups: {
      British: ["Luther", "Sherlock", "Peaky Blinders", "Fleabag"],
      "Main Character is a Detective": [
        "Luther",
        "Sherlock",
        "Columbo",
        "True Detective",
      ],
      "Also Movie(s)": ["Luther", "Peaky Blinders", "Columbo", "M*A*S*H"],
    },
    hint: "Country, Investigation, Film",
    title: "TV Shows",
  },
  {
    groups: {
      "British Lead Vocalist(s)": ["Cream", "Muse", "The Beatles", "Blur"],
      "Three-Piece": [
        "Cream",
        "Muse",
        "The Jimi Hendrix Experience",
        "Blink-182",
      ],
      "Broke Up Before 1975": [
        "Cream",
        "The Beatles",
        "The Jimi Hendrix Experience",
        "Creedence Clearwater Revival",
      ],
    },
    hint: "Nationality, Members, Breakup",
    title: "Bands",
  },
  {
    groups: {
      "Won MVP": [
        "Clayton Kershaw",
        "Justin Verlander",
        "Bob Gibson",
        "Rollie Fingers",
      ],
      "Played in the 21st Century": [
        "Clayton Kershaw",
        "Justin Verlander",
        "Adam Wainwright",
        "Max Scherzer",
      ],
      "Played for Only One Team": [
        "Clayton Kershaw",
        "Bob Gibson",
        "Adam Wainwright",
        "Jim Palmer",
      ],
    },
    hint: "Award, Century, Lifer",
    title: "Baseball",
  },
];

let week18: Week = [
  {
    groups: {
      "Home to an MLB Team": ["Chicago", "Toronto", "Kansas City", "San Diego"],
      "Home to an NBA Team": [
        "Chicago",
        "Toronto",
        "Indianapolis",
        "San Antonio",
      ],
      "Home to an NFL Team": [
        "Chicago",
        "Kansas City",
        "Indianapolis",
        "Green Bay",
      ],
    },
    hint: "Baseball, Basketball, Football",
    title: "Cities",
  },
  {
    groups: {
      "Married an Athlete": [
        "Hailee Steinfeld",
        "Hilary Duff",
        "Kate Upton",
        "Eva Longoria",
      ],
      "Also a Recording Artist": [
        "Hailee Steinfeld",
        "Hilary Duff",
        "Ariana Grande",
        "Cher",
      ],
      "Born in the 1990s": [
        "Hailee Steinfeld",
        "Kate Upton",
        "Ariana Grande",
        "Saoirse Ronan",
      ],
    },
    hint: "Husband, Music, Decade",
    title: "Actors",
  },
  {
    groups: {
      "Released in the 1980s": [
        "Time After Time",
        "Let's Go Crazy",
        "Gloria",
        "Don't Stop Believin'",
      ],
      "Billboard Hot 100 #1 Hit": [
        "Time After Time",
        "Let's Go Crazy",
        "Good 4 U",
        "Humble",
      ],
      "Female Lead Vocalist": [
        "Time After Time",
        "Gloria",
        "Good 4 U",
        "You Oughta Know",
      ],
    },
    hint: "Decade, Chart, Gender",
    title: "Songs",
  },
  {
    groups: {
      "Looney Toons Character": [
        "Duck",
        "Frog",
        "Roadrunner",
        "Tasmanian Devil",
      ],
      "Lives in Water": ["Duck", "Frog", "Pelican", "Porpoise"],
      Bird: ["Duck", "Roadrunner", "Pelican", "Peregrine Falcon"],
    },
    hint: "Warner Bros, Habitat, Feathers",
    title: "Animals",
  },
  {
    groups: {
      "Features Talking Animals": [
        "Babe",
        "Dolittle",
        "The Lion King",
        "Bambi",
      ],
      "Live Action Film": ["Babe", "Dolittle", "The Piano", "Poor Things"],
      "Released in the 1990s": [
        "Babe",
        "The Lion King",
        "The Piano",
        "The Iron Giant",
      ],
    },
    hint: "Anthropomorphic, Animation, Decade",
    title: "Movies",
  },
  {
    groups: {
      "Has Famous Parent": [
        "Miley Cyrus",
        "Robin Thicke",
        "Liza Minelli",
        "Ziggy Marley",
      ],
      "Has Billboard Hot 100 #1 Hit(s)": [
        "Miley Cyrus",
        "Robin Thicke",
        "Dolly Parton",
        "Elton John",
      ],
      Female: ["Miley Cyrus", "Liza Minelli", "Dolly Parton", "Patti Smith"],
    },
    hint: "Lineage, Chart, Gender",
    title: "Musicians",
  },
  {
    groups: {
      "Won MVP": [
        "Giannis Antetokounmpo",
        "Steph Curry",
        "David Robinson",
        "Steve Nash",
      ],
      "Won Finals MVP": [
        "Giannis Antetokounmpo",
        "Steph Curry",
        "Kawhi Leonard",
        "Tony Parker",
      ],
      "Won DPOY": [
        "Giannis Antetokounmpo",
        "David Robinson",
        "Kawhi Leonard",
        "Draymond Green",
      ],
    },
    hint: "Three Awards",
    title: "Basketball",
  },
];

let week19: Week = [
  {
    groups: {
      African: ["Niger", "Uganda", "Senegal", "Nigeria"],
      Landlocked: ["Niger", "Uganda", "Laos", "Hungary"],
      "Former French Colony": ["Niger", "Senegal", "Laos", "Vietnam"],
    },
    hint: "Continent, Geography, History",
    title: "Countries",
  },
  {
    groups: {
      "Brother is Also a Famous Actor": [
        "Owen Wilson",
        "Chris Hemsworth",
        "Joan Cusack",
        "Maggie Gyllenhaal",
      ],
      Male: ["Owen Wilson", "Chris Hemsworth", "Daniel Craig", "Ryan Gosling"],
      "Born in the 1960s": [
        "Owen Wilson",
        "Joan Cusack",
        "Daniel Craig",
        "Marisa Tomei",
      ],
    },
    hint: "Sibling, Gender, Decade",
    title: "Actors",
  },
  {
    groups: {
      "Won Grammy(s)": ["Royals", "Uptown Funk", "Fast Car", "Michelle"],
      "Released in the 2010s": [
        "Royals",
        "Uptown Funk",
        "Call Me Maybe",
        "Gangnam Style",
      ],
      "By a Female Artist": [
        "Royals",
        "Fast Car",
        "Call Me Maybe",
        "True Colors",
      ],
    },
    hint: "Award, Decade, Gender",
    title: "Songs",
  },
  {
    groups: {
      Mammal: ["Thylacine", "Tiger", "Kangaroo", "Elephant"],
      "Has Stripes": ["Thylacine", "Tiger", "Tiger Snake", "Coral Snake"],
      "Found in Australia": ["Thylacine", "Kangaroo", "Tiger Snake", "Emu"],
    },
    hint: "Class, Appearance, Continent",
    title: "Animals",
  },
  {
    groups: {
      Sitcom: [
        "Friends",
        "3rd Rock From the Sun",
        "All in the Family",
        "Sanford and Son",
      ],
      "Originally Aired on NBC": [
        "Friends",
        "3rd Rock From the Sun",
        "Law & Order",
        "ER",
      ],
      "Set in New York City": [
        "Friends",
        "All in the Family",
        "Law & Order",
        "Gossip Girl",
      ],
    },
    hint: "Genre, Network, City",
    title: "TV Shows",
  },
  {
    groups: {
      British: ["Coldplay", "Spice Girls", "The Cure", "The Beatles"],
      "Formed in the 1990s": [
        "Coldplay",
        "Spice Girls",
        "Weezer",
        "Backstreet Boys",
      ],
      "Alternative Rock": [
        "Coldplay",
        "The Cure",
        "Weezer",
        "Red Hot Chili Peppers",
      ],
    },
    hint: "Nationality, Decade, Genre",
    title: "Bands",
  },
  {
    groups: {
      Quarterback: [
        "Tom Brady",
        "Patrick Mahomes",
        "Drew Bledsoe",
        "Dan Marino",
      ],
      "Won Multiple Super Bowls": [
        "Tom Brady",
        "Patrick Mahomes",
        "Rob Gronkowski",
        "Travis Kelce",
      ],
      "Played for New England": [
        "Tom Brady",
        "Drew Bledsoe",
        "Rob Gronkowski",
        "Randy Moss",
      ],
    },
    hint: "Position, Rings, Team",
    title: "Football",
  },
];

let week20: Week = [
  {
    groups: {
      "Head of State": [
        "Marcus Aurelius",
        "Napoleon",
        "John Adams",
        "Queen Elizabeth II",
      ],
      "Military Commander": [
        "Marcus Aurelius",
        "Napoleon",
        "Sun Tzu",
        "Douglas MacArthur",
      ],
      "Influential Thinker": [
        "Marcus Aurelius",
        "John Adams",
        "Sun Tzu",
        "Aristotle",
      ],
    },
    hint: "Leader, Soldier, Philosopher",
    title: "Historical Figures",
  },
  {
    groups: {
      "Oscar Winner": [
        "Jamie Foxx",
        "Jared Leto",
        "Helen Hunt",
        "Geoffrey Rush",
      ],
      "Recording Artist": [
        "Jamie Foxx",
        "Jared Leto",
        "Reba McEntire",
        "Dean Martin",
      ],
      "Starred in a Sitcom": [
        "Jamie Foxx",
        "Helen Hunt",
        "Reba McEntire",
        "Matthew Perry",
      ],
    },
    hint: "Academy, Music, Situational Comedy",
    title: "Actors",
  },
  {
    groups: {
      "Released in the 1990s": [
        "My Heart Will Go On",
        "Tears in Heaven",
        "Ice Ice Baby",
        "Champagne Supernova",
      ],
      "Won Grammy(s)": [
        "My Heart Will Go On",
        "Tears in Heaven",
        "Bad Guy",
        "Get Lucky",
      ],
      "#1 on Billboard Hot 100": [
        "My Heart Will Go On",
        "Ice Ice Baby",
        "Bad Guy",
        "Texas Hold 'Em",
      ],
    },
    hint: "Decade, Award, Chart",
    title: "Songs",
  },
  {
    groups: {
      Mammal: ["Platypus", "Echidna", "Dolphin", "Baboon"],
      "Lays Eggs": ["Platypus", "Echidna", "Salmon", "Turkey"],
      Aquatic: ["Platypus", "Dolphin", "Salmon", "Shark"],
    },
    hint: "Class, Reproduction, Habitat",
    title: "Animals",
  },
  {
    groups: {
      "Won Best Picture Oscar": [
        "The Sound of Music",
        "Chicago",
        "Schindler's List",
        "Crash",
      ],
      Musical: [
        "The Sound of Music",
        "Chicago",
        "Les Misérables",
        "La La Land",
      ],
      "Set in Europe": [
        "The Sound of Music",
        "Schindler's List",
        "Les Misérables",
        "Midnight in Paris",
      ],
    },
    hint: "Academy, Genre, Continent",
    title: "Movies",
  },
  {
    groups: {
      "Grammy Winner": [
        "Jacob Collier",
        "Alicia Keys",
        "Dua Lipa",
        "Shania Twain",
      ],
      "Pianist/Keyboardist": [
        "Jacob Collier",
        "Alicia Keys",
        "Rick Wakeman",
        "Liberace",
      ],
      British: ["Jacob Collier", "Dua Lipa", "Rick Wakeman", "Sid Vicious"],
    },
    hint: "Award, Instrument, Nationality",
    title: "Musicians",
  },
  {
    groups: {
      "Played for the Yankees": [
        "Derek Jeter",
        "Lou Gehrig",
        "Hideki Matsui",
        "Orlando Hernández",
      ],
      "Hall of Famer": [
        "Derek Jeter",
        "Lou Gehrig",
        "Sandy Koufax",
        "Carl Yastrzemski",
      ],
      "Won World Series MVP": [
        "Derek Jeter",
        "Hideki Matsui",
        "Sandy Koufax",
        "David Freese",
      ],
    },
    hint: "NY, HOF, WS MVP",
    title: "Baseball",
  },
];

let week21: Week = [
  {
    groups: {
      "National Capital": ["Lisbon", "Tokyo", "Madrid", "Ottawa"],
      "Located on the Coast": ["Lisbon", "Tokyo", "Barcelona", "Miami"],
      European: ["Lisbon", "Madrid", "Barcelona", "Munich"],
    },
    hint: "Government, Shoreline, Continent",
    title: "Cities",
  },
  {
    groups: {
      "Oscar Nominee": [
        "Sean Connery",
        "James McAvoy",
        "Henry Fonda",
        "Melissa McCarthy",
      ],
      Scottish: ["Sean Connery", "James McAvoy", "Brian Cox", "Karen Gillan"],
      "Born Before 1950": [
        "Sean Connery",
        "Brian Cox",
        "Henry Fonda",
        "Jayne Mansfield",
      ],
    },
    hint: "Academy Nod, Nationality, DOB",
    title: "Actors",
  },
  {
    groups: {
      "Released in the 1990s": [
        "Vision of Love",
        "Lovefool",
        "Kiss from a Rose",
        "When I Come Around",
      ],
      'Title Includes "Love"': [
        "Vision of Love",
        "Lovefool",
        "Crazy in Love",
        "And I Love Her",
      ],
      "Won Grammy(s)": [
        "Vision of Love",
        "Kiss from a Rose",
        "Crazy in Love",
        "Leave the Door Open",
      ],
    },
    hint: "Decade, Title, Award",
    title: "Songs",
  },
  {
    groups: {
      "Namesake of Superhero/Villain": [
        "Wolverine",
        "Black Widow",
        "Black Panther",
        "Penguin",
      ],
      "Found in North America": [
        "Wolverine",
        "Black Widow",
        "Opossum",
        "Garter Snake",
      ],
      Mammal: ["Wolverine", "Black Panther", "Opossum", "Lemur"],
    },
    hint: "Marvel/DC, Continent, Class",
    title: "Animals",
  },
  {
    groups: {
      "Animated Series": [
        "Bob's Burgers",
        "South Park",
        "X-Men: The Animated Series",
        "Avatar: The Last Airbender",
      ],
      Sitcom: [
        "Bob's Burgers",
        "South Park",
        "Married... with Children",
        "Newhart",
      ],
      "Aired on Fox": [
        "Bob's Burgers",
        "X-Men: The Animated Series",
        "Married... with Children",
        "24",
      ],
    },
    hint: "Animation, Genre, Network",
    title: "TV Shows",
  },
  {
    groups: {
      "Member(s) Named John": [
        "The Beatles",
        "Creedence Clearwater Revival",
        "Queen",
        "Led Zeppelin",
      ],
      "Broke Up in the 1970s": [
        "The Beatles",
        "Creedence Clearwater Revival",
        "Faces",
        "Derek and the Dominos",
      ],
      "Knighted Member(s)": ["The Beatles", "Queen", "Faces", "The Kinks"],
    },
    hint: "John, Breakup, Knighthood",
    title: "Bands",
  },
  {
    groups: {
      "NCAA Champion": [
        "Kareem Abdul-Jabbar",
        "Richard Hamilton",
        "Carmelo Anthony",
        "Patrick Ewing",
      ],
      "NBA Champion": [
        "Kareem Abdul-Jabbar",
        "Richard Hamilton",
        "Kevin Durant",
        "Jrue Holiday",
      ],
      "NBA Scoring Champ": [
        "Kareem Abdul-Jabbar",
        "Carmelo Anthony",
        "Kevin Durant",
        "George Gervin",
      ],
    },
    hint: "March Madness, Finals, PPG",
    title: "Basketball",
  },
];

let week22: Week = [
  {
    groups: {
      "EU Member": ["Spain", "Austria", "Poland", "Hungary"],
      "Uses the Euro": ["Spain", "Austria", "Montenegro", "Kosovo"],
      "Not Landlocked": ["Spain", "Poland", "Montenegro", "Norway"],
    },
    hint: "Union, Currency, Coastline",
    title: "Countries",
  },
  {
    groups: {
      "Child Actor": [
        "Jodie Foster",
        "Drew Barrymore",
        "Christian Bale",
        "Jonathan Lipnicki",
      ],
      Female: [
        "Jodie Foster",
        "Drew Barrymore",
        "Octavia Spencer",
        "Kristen Wiig",
      ],
      "Oscar Winner": [
        "Jodie Foster",
        "Octavia Spencer",
        "Christian Bale",
        "Christopher Plummer",
      ],
    },
    hint: "Childhood, Gender, Academy",
    title: "Actors",
  },
  {
    groups: {
      Motown: [
        "What's Going On",
        "Touch Me in the Morning",
        "Ain't Too Proud to Beg",
        "Heat Wave",
      ],
      "Released in the 1970s": [
        "What's Going On",
        "Touch Me in the Morning",
        "Dream On",
        "It's Too Late",
      ],
      "Male Vocalist(s)": [
        "What's Going On",
        "Ain't Too Proud to Beg",
        "Dream On",
        "Sweet Child o' Mine",
      ],
    },
    hint: "Label, Decade, Gender",
    title: "Songs",
  },
  {
    groups: {
      "Can Fly": [
        "Ghost Bat",
        "Common Vampire Bat",
        "Sulphur-crested Cockatoo",
        "Bald Eagle",
      ],
      Nocturnal: ["Ghost Bat", "Common Vampire Bat", "Bilby", "Raccoon"],
      "Found in Australia": [
        "Ghost Bat",
        "Sulphur-crested Cockatoo",
        "Bilby",
        "Red Kangaroo",
      ],
    },
    hint: "Wings, Night, Continent",
    title: "Animals",
  },
  {
    groups: {
      "Features Dinosaurs": [
        "The Land Before Time",
        "The Good Dinosaur",
        "The Flintstones",
        "Jurassic World",
      ],
      Animated: [
        "The Land Before Time",
        "The Good Dinosaur",
        "An American Tail",
        "The Wild Robot",
      ],
      "Released in the 20th Century": [
        "The Land Before Time",
        "The Flintstones",
        "An American Tail",
        "Uncle Buck",
      ],
    },
    hint: "Prehistoric, Drawn, Century",
    title: "Movies",
  },
  {
    groups: {
      Australian: ["Sia", "Kylie Minogue", "Andy Gibb", "Kevin Parker"],
      Female: ["Sia", "Kylie Minogue", "Tiffany", "Sarah McLachlan"],
      "Has Billboard Hot 100 Number 1 Hit(s)": [
        "Sia",
        "Andy Gibb",
        "Tiffany",
        "50 Cent",
      ],
    },
    hint: "Nationality, Gender, Charts",
    title: "Musicians",
  },
  {
    groups: {
      "Wide Receiver": [
        "Michael Irvin",
        "Andre Johnson",
        "Dez Bryant",
        "Steve Smith Sr.",
      ],
      "Played for Miami Hurricanes": [
        "Michael Irvin",
        "Andre Johnson",
        "Russell Maryland",
        "Sean Taylor",
      ],
      "Played for Dallas Cowboys": [
        "Michael Irvin",
        "Dez Bryant",
        "Russell Maryland",
        "Tony Romo",
      ],
    },
    hint: "Position, College, Pro Team",
    title: "Football",
  },
];

let week23: Week = [
  {
    groups: {
      "Occurred in Europe": [
        "Franco-Prussian War",
        "Battle of the Somme",
        "Treaty of Berlin",
        "Fall of the Berlin Wall",
      ],
      "Armed Conflict": [
        "Franco-Prussian War",
        "Battle of the Somme",
        "American Civil War",
        "Korean War",
      ],
      "19th Century": [
        "Franco-Prussian War",
        "Treaty of Berlin",
        "American Civil War",
        "Meiji Restoration",
      ],
    },
    hint: "Continent, Violence, Century",
    title: "Historical Events",
  },
  {
    groups: {
      "Named Sam/Samuel": [
        "Samuel L. Jackson",
        "Sam Neill",
        "Sam Rockwell",
        "Sam Worthington",
      ],
      "Born in the 1940s": [
        "Samuel L. Jackson",
        "Sam Neill",
        "Diane Keaton",
        "Helen Mirren",
      ],
      American: [
        "Samuel L. Jackson",
        "Sam Rockwell",
        "Diane Keaton",
        "Zac Efron",
      ],
    },
    hint: "Name, Decade, Nationality",
    title: "Actors",
  },
  {
    groups: {
      "Written by Max Martin": [
        "Can't Feel My Face",
        "I Want it That Way",
        "I Kissed a Girl",
        "...Baby One More Time",
      ],
      "Male Vocalist(s)": [
        "Can't Feel My Face",
        "I Want it That Way",
        "Take Me to Church",
        "Don't Dream It's Over",
      ],
      "Released in 21st Century": [
        "Can't Feel My Face",
        "I Kissed a Girl",
        "Take Me to Church",
        "Birds of a Feather",
      ],
    },
    hint: "Songwriter, Gender, Century",
    title: "Songs",
  },
  {
    groups: {
      "Has Shell": [
        "Freshwater Snail",
        "Painted Turtle",
        "Abalone",
        "Tortoise",
      ],
      "Lives in Freshwater": [
        "Freshwater Snail",
        "Painted Turtle",
        "Leech",
        "Pike",
      ],
      Invertebrate: ["Freshwater Snail", "Abalone", "Leech", "Earthworm"],
    },
    hint: "Armor, Habitat, Backbone",
    title: "Animals",
  },
  {
    groups: {
      "Features Allison Janney": [
        "The Diplomat",
        "The West Wing",
        "Palm Royale",
        "Mom",
      ],
      "Features Bradley Whitford": [
        "The Diplomat",
        "The West Wing",
        "The Handmaid's Tale",
        "Valley of the Boom",
      ],
      "Originally Aired on Streaming Service": [
        "The Diplomat",
        "Palm Royale",
        "The Handmaid's Tale",
        "Stranger Things",
      ],
    },
    hint: "Janney, Whitford, Streamer",
    title: "TV Shows",
  },
  {
    groups: {
      "Name Includes Color": [
        "Pink Floyd",
        "Simply Red",
        "Redbone",
        "The White Stripes",
      ],
      British: ["Pink Floyd", "Simply Red", "The Yardbirds", "Coldplay"],
      "Formed in the 1960s": [
        "Pink Floyd",
        "Redbone",
        "The Yardbirds",
        "Steppenwolf",
      ],
    },
    hint: "Name, Nationality, Decade",
    title: "Bands",
  },
  {
    groups: {
      Pitcher: [
        "Roger Clemens",
        "Curt Schilling",
        "Mike Mussina",
        "Jack Morris",
      ],
      "Played for Red Sox": [
        "Roger Clemens",
        "Curt Schilling",
        "Johnny Damon",
        "Dustin Pedroia",
      ],
      "Played for Yankees": [
        "Roger Clemens",
        "Johnny Damon",
        "Mike Mussina",
        "Jorge Posada",
      ],
    },
    hint: "Position, Boston, New York",
    title: "Baseball",
  },
];

let week24: Week = [
  {
    groups: {
      "Invented in the 19th Century": [
        "Steamboat",
        "Bicycle",
        "Typewriter",
        "Dynamite",
      ],
      "Used for Transportation": [
        "Steamboat",
        "Bicycle",
        "Airplane",
        "Sailboat",
      ],
      "American Inventor(s)": [
        "Steamboat",
        "Typewriter",
        "Airplane",
        "Television",
      ],
    },
    hint: "Century, Purpose, Nationality",
    title: "Inventions",
  },
  {
    groups: {
      "Won Acting Academy Award(s)": [
        "Matthew McConaughey",
        "Anne Hathaway",
        "Robert De Niro",
        "Kate Winslet",
      ],
      "Appeared in Christopher Nolan Film(s)": [
        "Matthew McConaughey",
        "Anne Hathaway",
        "Matt Damon",
        "Cillian Murphy",
      ],
      "Appeared in Martin Scorsese Film(s)": [
        "Matthew McConaughey",
        "Robert De Niro",
        "Matt Damon",
        "Joe Pesci",
      ],
    },
    hint: "Academy, Nolan, Scorsese",
    title: "Actors",
  },
  {
    title: "Songs",
    groups: {
      "Written by Original Performer": [
        "50 Ways to Leave Your Lover",
        "Set Fire to the Rain",
        "Wild World",
        "Adia",
      ],
      "Billboard Hot 100 #1 Hit": [
        "50 Ways to Leave Your Lover",
        "Set Fire to the Rain",
        "Half-Breed",
        "Genie in a Bottle",
      ],
      "Released in the 1970s": [
        "50 Ways to Leave Your Lover",
        "Half-Breed",
        "Wild World",
        "Summer Nights",
      ],
    },
    hint: "Writer, Chart, Decade",
  },
  {
    groups: {
      "Can Fly": ["Swallow", "Pigeon", "Monarch Butterfly", "Housefly"],
      Bird: ["Swallow", "Pigeon", "Emperor Penguin", "Kiwi"],
      Migratory: ["Swallow", "Monarch Butterfly", "Emperor Penguin", "Caribou"],
    },
    hint: "Flight, Feathers, Travel",
    title: "Animals",
  },
  {
    groups: {
      "Won Best Picture": [
        "The Return of the King",
        "The English Patient",
        "Birdman",
        "Gladiator",
      ],
      "Based on a Novel": [
        "The Return of the King",
        "The English Patient",
        "The Hunger Games",
        "Jurassic Park",
      ],
      "Released in the 21st Century": [
        "The Return of the King",
        "Birdman",
        "The Hunger Games",
        "Inception",
      ],
    },
    hint: "Academy, Source, Century",
    title: "Movies",
  },
  {
    groups: {
      American: ["Miles Davis", "Yo-Yo Ma", "Ella Fitzgerald", "Madonna"],
      Instrumentalist: [
        "Miles Davis",
        "Yo-Yo Ma",
        "Oscar Peterson",
        "Ravi Shankar",
      ],
      "Jazz Performer": [
        "Miles Davis",
        "Ella Fitzgerald",
        "Oscar Peterson",
        "Michael Bublé",
      ],
    },
    hint: "Nationality, Instruments, Genra",
    title: "Musicians",
  },
  {
    groups: {
      "Coached By Phil Jackson": [
        "Michael Jordan",
        "Kobe Bryant",
        "Dennis Rodman",
        "Pau Gasol",
      ],
      "Won NBA MVP": [
        "Michael Jordan",
        "Kobe Bryant",
        "Giannis Antetokounmpo",
        "Dirk Nowitzki",
      ],
      "Won Defensive Player of the Year": [
        "Michael Jordan",
        "Dennis Rodman",
        "Giannis Antetokounmpo",
        "Dikembe Mutumbo",
      ],
    },
    hint: "Coach, MVP, DPOY",
    title: "Basketball",
  },
];

let week25: Week = [
  {
    groups: {
      "US President": [
        "Abraham Lincoln",
        "John F Kennedy",
        "Franklin Delano Roosevelt",
        "Jimmy Carter",
      ],
      Assassinated: [
        "Abraham Lincoln",
        "John F Kennedy",
        "Julius Caesar",
        "Archduke Franz Ferdinand",
      ],
      "Wartime Leader": [
        "Abraham Lincoln",
        "Franklin Delano Roosevelt",
        "Julius Caesar",
        "Genghis Khan",
      ],
    },
    hint: "Title, Death, Conflict",
    title: "World Leaders",
  },
  {
    groups: {
      "Appeared in Ocean's Eleven": [
        "George Clooney",
        "Topher Grace",
        "Matt Damon",
        "Julia Roberts",
      ],
      "Began Career on Television": [
        "George Clooney",
        "Topher Grace",
        "Mark Strong",
        "Bryan Cranston",
      ],
      "Appeared in Syriana": [
        "George Clooney",
        "Matt Damon",
        "Mark Strong",
        "Amanda Peet",
      ],
    },
    hint: "Ocean's Eleven, Syriana, TV",
    title: "Actors",
  },
  {
    groups: {
      "Title Includes Place Name": [
        "Sweet Home Alabama",
        "I'm Shipping Up to Boston",
        "London Calling",
        "It's a Long Way to Tipperary",
      ],
      American: [
        "Sweet Home Alabama",
        "I'm Shipping Up to Boston",
        "Superstition",
        "What Was I Made For?",
      ],
      "Released in the 1970s": [
        "Sweet Home Alabama",
        "London Calling",
        "Superstition",
        "Dancing Queen",
      ],
    },
    hint: "Title, Nationality, Decade",
    title: "Songs",
  },
  {
    groups: {
      "Has More Than Four Limbs": ["Ladybug", "King Crab", "Spider", "Octopus"],
      "Has a Shell": ["Ladybug", "King Crab", "Armadillo", "Sea Turtle"],
      "Lives on Land": ["Ladybug", "Spider", "Armadillo", "Squirrel"],
    },
    hint: "Limbs, Armor, Habitat",
    title: "Animals",
  },
  {
    groups: {
      "About Doctors": ["Scrubs", "ER", "House", "Doogie Howser, M.D."],
      "Originally Aired on NBC": [
        "Scrubs",
        "ER",
        "30 Rock",
        "Saturday Night Live",
      ],
      "Debuted in the 21st Century": ["Scrubs", "House", "30 Rock", "Insecure"],
    },
    hint: "Hospital, Network, Century",
    title: "TV Shows",
  },
  {
    groups: {
      "Super Bowl Halftime Performer": [
        "Tom Petty and the Heartbreakers",
        "Maroon 5",
        "U2",
        "Coldplay",
      ],
      American: [
        "Tom Petty and the Heartbreakers",
        "Maroon 5",
        "Van Halen",
        "Soundgarden",
      ],
      "Formed in the 1970s": [
        "Tom Petty and the Heartbreakers",
        "U2",
        "Van Halen",
        "The Cure",
      ],
    },
    hint: "Halftime, Nationality, Decade",
    title: "Bands",
  },
  {
    groups: {
      "Won Super Bowl as Player": [
        "Mike Ditka",
        "Tony Dungy",
        "Troy Aikman",
        "Reggie White",
      ],
      "Won Super Bowl as Coach": [
        "Mike Ditka",
        "Tony Dungy",
        "Jimmy Johnson",
        "Andy Reid",
      ],
      "Won Super Bowl with Cowboys": [
        "Mike Ditka",
        "Troy Aikman",
        "Jimmy Johnson",
        "Jerry Jones",
      ],
    },
    hint: "Coach, Player, Dallas",
    title: "Football",
  },
];

let week26: Week = [
  {
    groups: {
      "Northern Hemisphere": ["Mongolia", "Kazakhstan", "Ukraine", "Canada"],
      Landlocked: ["Mongolia", "Kazakhstan", "Botswana", "Bolivia"],
      "Capital is Largest City": ["Mongolia", "Ukraine", "Botswana", "Chile"],
    },
    hint: "Latitude, Landlocked, Largest/Capital",
    title: "Countries",
  },
  {
    groups: {
      "From Mainland Europe": [
        "Javier Bardem",
        "Marion Cotillard",
        "Jean-Claude Van Damme",
        "Brigitte Bardot",
      ],
      "Won Acting Oscar(s)": [
        "Javier Bardem",
        "Marion Cotillard",
        "Russell Crowe",
        "Anna Paquin",
      ],
      Male: [
        "Javier Bardem",
        "Jean-Claude Van Damme",
        "Russell Crowe",
        "Bruce Lee",
      ],
    },
    hint: "Continent, Academy, Gender",
    title: "Actors",
  },
  {
    groups: {
      Spanglish: [
        "Hips Don't Lie",
        "I Know You Want Me (Calle Ocho)",
        "La Isla Bonita",
        "Livin' la Vida Loca",
      ],
      "Released in the 21st Century": [
        "Hips Don't Lie",
        "I Know You Want Me (Calle Ocho)",
        "New Rules",
        "No Role Modelz",
      ],
      "Female Vocalist": [
        "Hips Don't Lie",
        "La Isla Bonita",
        "New Rules",
        "Love Is a Battlefield",
      ],
    },
    hint: "Bilingual, Century, Gender",
    title: "Songs",
  },
  {
    groups: {
      "Has Opposable Digits": [
        "African Chameleon",
        "Koala",
        "Gorilla",
        "Orangutan",
      ],
      "Has Claws": ["African Chameleon", "Koala", "Lion", "Lynx"],
      "Found in Africa": ["African Chameleon", "Gorilla", "Lion", "Wildebeest"],
    },
    hint: "Thumbs, Claws, Continent",
    title: "Animals",
  },
  {
    groups: {
      "Won Best Picture Oscar": [
        "The English Patient",
        "Slumdog Millionaire",
        "Casablanca",
        "Everything Everywhere All at Once",
      ],
      "Based on a Novel": [
        "The English Patient",
        "Slumdog Millionaire",
        "Atonement",
        "The Constant Gardener",
      ],
      "Set During WWII": [
        "The English Patient",
        "Casablanca",
        "Atonement",
        "Pearl Harbor",
      ],
    },
    hint: "Academy, Novel, War",
    title: "Movies",
  },
  {
    groups: {
      "Lead Singer": [
        "Phil Collins",
        "Don Henley",
        "Ozzie Osbourne",
        "Steven Tyler",
      ],
      Drummer: ["Phil Collins", "Don Henley", "John Bonham", "Neil Peart"],
      British: ["Phil Collins", "John Bonham", "Ozzie Osbourne", "Brian May"],
    },
    hint: "Vocals, Instrument, Nationality",
    title: "Musicians",
  },
  {
    groups: {
      "Led League in Homeruns": [
        "Willie Mays",
        "Ty Cobb",
        "Johnny Bench",
        "Harmon Killebrew",
      ],
      "Led League in Steals": [
        "Willie Mays",
        "Ty Cobb",
        "Lou Brock",
        "Vince Coleman",
      ],
      "Won World Series": [
        "Willie Mays",
        "Johnny Bench",
        "Lou Brock",
        "Chase Utley",
      ],
    },
    hint: "Homers, Steals, Championship",
    title: "Baseball",
  },
];

let week27: Week = [
  {
    groups: {
      Series: [
        "A Song of Ice and Fire",
        "The Hunger Games",
        "The Chronicles of Narnia",
        "Harry Potter",
      ],
      "American Author": [
        "A Song of Ice and Fire",
        "The Hunger Games",
        "The Grapes of Wrath",
        "The Help",
      ],
      "Male Author": [
        "A Song of Ice and Fire",
        "The Chronicles of Narnia",
        "The Grapes of Wrath",
        "A Brief History of Time",
      ],
    },
    hint: "Saga, Nationality, Gender",
    title: "Books",
  },
  {
    groups: {
      "Known for Activism": [
        "Jane Fonda",
        "Leonardo DiCaprio",
        "Emma Watson",
        "Ed Begley Jr.",
      ],
      "Acting Oscar Winner": [
        "Jane Fonda",
        "Leonardo DiCaprio",
        "Mikey Madison",
        "Laurence Olivier",
      ],
      Female: ["Jane Fonda", "Emma Watson", "Mikey Madison", "Anna Faris"],
    },
    hint: "Activist, Academy, Gender",
    title: "Actors",
  },
  {
    groups: {
      "Teenage Performer": [
        "Drivers License",
        "Baby",
        "Over the Rainbow",
        "Uptight (Everything's Alright)",
      ],
      "Female Singer": [
        "Drivers License",
        "Over the Rainbow",
        "Rehab",
        "I Say a Little Prayer",
      ],
      "Released in 21st Century": [
        "Drivers License",
        "Baby",
        "Rehab",
        "Grenade",
      ],
    },
    hint: "Age, Gender, Century",
    title: "Songs",
  },
  {
    groups: {
      Red: ["Northern Cardinal", "Red Fox", "Scarlet Ibis", "Red Panda"],
      "Found in North America": [
        "Northern Cardinal",
        "Red Fox",
        "Seagull",
        "Eastern Cottontail",
      ],
      "Can Fly": [
        "Northern Cardinal",
        "Scarlet Ibis",
        "Seagull",
        "Andean Condor",
      ],
    },
    hint: "Color, Continent, Flight",
    title: "Animals",
  },
  {
    groups: {
      "Primarily Set in Europe": [
        "Dark",
        "Emily in Paris",
        "La Piovra",
        "Killing Eve",
      ],
      "Originally Not in English": [
        "Dark",
        "Squid Game",
        "La Piovra",
        "Dragon Ball Z",
      ],
      "Debuted on Netflix": ["Dark", "Emily in Paris", "Squid Game", "Ozark"],
    },
    hint: "Continent, Language, Streamer",
    title: "TV Shows",
  },
  {
    groups: {
      "Formed in the 21st Century": [
        "BTS",
        "Blackpink",
        "Arctic Monkeys",
        "Paramore",
      ],
      "Primary Language is Not English": [
        "BTS",
        "Blackpink",
        "Soda Stereo",
        "Nena",
      ],
      "Male Singer(s)": ["BTS", "Soda Stereo", "Arctic Monkeys", "INXS"],
    },
    hint: "Century, Language, Gender",
    title: "Bands",
  },
  {
    groups: {
      "Assist Champ": [
        "Jerry West",
        "Steve Nash",
        "Isiah Thomas",
        "John Stockton",
      ],
      "Los Angeles Laker": [
        "Jerry West",
        "Steve Nash",
        "James Worthy",
        "Elgin Baylor",
      ],
      "NBA Finals MVP": [
        "Jerry West",
        "James Worthy",
        "Isiah Thomas",
        "John Havlicek",
      ],
    },
    hint: "APG, LAL, Finals",
    title: "Basketball",
  },
];

let week28: Week = [
  {
    groups: {
      "Occurred in the 21st Century": [
        "Hurricane Katrina",
        "2004 Indian Ocean Tsunami",
        "September 11 Attacks",
        "Brexit",
      ],
      "Occurred in North America": [
        "Hurricane Katrina",
        "1906 San Francisco Earthquake",
        "September 11 Attacks",
        "War of 1812",
      ],
      "Natural Disaster": [
        "Hurricane Katrina",
        "1906 San Francisco Earthquake",
        "2004 Indian Ocean Tsunami",
        "Destruction of Pompeii",
      ],
    },
    hint: "Century, Continent, Act of God",
    title: "Historical Events",
  },
  {
    groups: {
      "Born in the 1980s": [
        "Lindsay Lohan",
        "Chris Evans",
        "Emily Blunt",
        "Andrew Garfield",
      ],
      American: [
        "Lindsay Lohan",
        "Chris Evans",
        "Julianne Moore",
        "Nicolas Cage",
      ],
      Female: [
        "Lindsay Lohan",
        "Emily Blunt",
        "Julianne Moore",
        "Cate Blanchett",
      ],
    },
    hint: "Decade, Nationality, Gender",
    title: "Actors",
  },
  {
    groups: {
      'Title Includes "Heaven"': [
        "Stairway to Heaven",
        "Heaven Is a Place on Earth",
        "Locked Out of Heaven",
        "Inside Your Heaven",
      ],
      "Released in the 20th Century": [
        "Stairway to Heaven",
        "Heaven Is a Place on Earth",
        "Need You Tonight",
        "I Have Nothing",
      ],
      "Male Vocalist(s)": [
        "Stairway to Heaven",
        "Locked Out of Heaven",
        "Need You Tonight",
        "Someone You Loved",
      ],
    },
    hint: "Title, Century, Gender",
    title: "Songs",
  },
  {
    groups: {
      "Eats Mammals": ["Grizzly Bear", "Chimpanzee", "Lynx", "Tiger"],
      "Eats Plants": ["Grizzly Bear", "Chimpanzee", "Bison", "Giraffe"],
      "Found in North America": [
        "Grizzly Bear",
        "Lynx",
        "Bison",
        "Little Brown Bat",
      ],
    },
    hint: "Meat, Plants, Continent",
    title: "Animals",
  },
  {
    groups: {
      "Won Best Picture Oscar": [
        "Platoon",
        "Annie Hall",
        "The Hurt Locker",
        "Anora",
      ],
      "Set in the 20th Century": [
        "Platoon",
        "Annie Hall",
        "Full Metal Jacket",
        "Some Like It Hot",
      ],
      "War Film": [
        "Platoon",
        "The Hurt Locker",
        "Full Metal Jacket",
        "American Sniper",
      ],
    },
    hint: "Academy, Century, Genre",
    title: "Movies",
  },
  {
    groups: {
      "Name or Surname is Michael": [
        "Michael Jackson",
        "George Michael",
        "Michael Bublé",
        "Michael Hutchence",
      ],
      "Successful in Group and Solo": [
        "Michael Jackson",
        "George Michael",
        "Diana Ross",
        "Harry Styles",
      ],
      "North American": [
        "Michael Jackson",
        "Michael Bublé",
        "Diana Ross",
        "Doechii",
      ],
    },
    hint: "Name, Group/Solo, Continent",
    title: "Musicians",
  },
  {
    groups: {
      "Super Bowl MVP": [
        "Drew Brees",
        "John Elway",
        "Steve Young",
        "Nick Foles",
      ],
      "Led League in Passing Yards": [
        "Drew Brees",
        "John Elway",
        "Dan Marino",
        "Matt Schaub",
      ],
      "Led League in Passing Touchdowns": [
        "Drew Brees",
        "Steve Young",
        "Dan Marino",
        "Carson Palmer",
      ],
    },
    hint: "SB MVP, Yardage, Touchdowns",
    title: "Football",
  },
];

let week29: Week = [
  {
    groups: {
      "Runs on Rails": [
        "Subway Train",
        "Electric Freight Train",
        "Commuter Train",
        "Rail Handcar",
      ],
      "Powered by Electricity": [
        "Subway Train",
        "Electric Freight Train",
        "Electric Bus",
        "Electric Scooter",
      ],
      "Public Transit": [
        "Subway Train",
        "Commuter Train",
        "Electric Bus",
        "Ferry",
      ],
    },
    hint: "Rails, Power, Passengers",
    title: "Modes of Transportation",
  },
  {
    groups: {
      Canadian: ["Rachel McAdams", "Ryan Gosling", "Sandra Oh", "Jim Carrey"],
      "Appeared in The Notebook": [
        "Rachel McAdams",
        "Ryan Gosling",
        "Gena Rowlands",
        "James Garner",
      ],
      Female: ["Rachel McAdams", "Sandra Oh", "Gena Rowlands", "Isla Fisher"],
    },
    hint: "Nationality, Notebook, Gender",
    title: "Actors",
  },
  {
    groups: {
      "Male and Female Singers": [
        "APT.",
        "I Remember Everything",
        "Finesse",
        "Endless Love",
      ],
      "Released in the 2020s": [
        "APT.",
        "I Remember Everything",
        "I Just Might",
        "Espresso",
      ],
      "Features Bruno Mars": ["APT.", "Finesse", "I Just Might", "Grenade"],
    },
    hint: "Collaboration, Decade, Artist",
    title: "Songs",
  },
  {
    groups: {
      "Fits in a Mailbox": [
        "Hummingbird",
        "Fruit Bat",
        "Vole",
        "Elephant Shrew",
      ],
      Migrates: ["Hummingbird", "Fruit Bat", "Humpback Whale", "Wildebeest"],
      "Found in North America": [
        "Hummingbird",
        "Humpback Whale",
        "Vole",
        "Moose",
      ],
    },
    hint: "Size, Migration, Continent",
    title: "Animals",
  },
  {
    groups: {
      "Features Milo Ventimiglia": [
        "Heroes",
        "This Is Us",
        "Gilmore Girls",
        "The Company You Keep",
      ],
      "Originally Aired on NBC": [
        "Heroes",
        "This Is Us",
        "My Name is Earl",
        "The Golden Girls",
      ],
      "Debuted in 2000s": [
        "Heroes",
        "Gilmore Girls",
        "My Name is Earl",
        "Chappelle's Show",
      ],
    },
    hint: "Star, Network, Decade",
    title: "TV Shows",
  },
  {
    groups: {
      American: ["Hanson", "Jackson 5", "Linkin Park", "Grateful Dead"],
      "Includes Brothers": ["Hanson", "Jackson 5", "Oasis", "The Kinks"],
      "Founded in 1990s": ["Hanson", "Oasis", "Linkin Park", "Coldplay"],
    },
    hint: "Nationality, Siblings, Decade",
    title: "Bands",
  },
  {
    groups: {
      "3000 Career Hits": [
        "Albert Pujols",
        "Eddie Murray",
        "Adrian Beltré",
        "Rickey Henderson",
      ],
      "500 Career Homeruns": [
        "Albert Pujols",
        "Eddie Murray",
        "Manny Ramírez",
        "Mark McGwire",
      ],
      Dominican: [
        "Albert Pujols",
        "Adrian Beltré",
        "Manny Ramírez",
        "Pedro Martínez",
      ],
    },
    hint: "Hits, Homers, Nationality",
    title: "Baseball",
  },
];

let week30: Week = [
  {
    groups: {
      "Larger Than a Grapefruit": [
        "Basketball",
        "10 Pin Bowling Ball",
        "Football",
        "Bean Bag Chair",
      ],
      Spherical: [
        "Basketball",
        "10 Pin Bowling Ball",
        "Ping Pong Ball",
        "Billiards Ball",
      ],
      Hollow: ["Basketball", "Football", "Ping Pong Ball", "Ring Box"],
    },
    hint: "Size, Shape, Density",
    title: "Objects",
  },
  {
    groups: {
      "Named Christopher": [
        "Chris Pine",
        "Christopher Walken",
        "Chris Hemsworth",
        "Christopher Plummer",
      ],
      American: [
        "Chris Pine",
        "Christopher Walken",
        "Emile Hirsch",
        "Marlon Brando",
      ],
      "Born in the 1980s": [
        "Chris Pine",
        "Chris Hemsworth",
        "Emile Hirsch",
        "Priyanka Chopra",
      ],
    },
    hint: "Name, Nationality, Decade",
    title: "Actors",
  },
  {
    groups: {
      "Released Posthumously": [
        "Hypnotize",
        "A Change Is Gonna Come",
        "What I Got",
        "Love Will Tear Us Apart",
      ],
      "By a Solo Artist": [
        "Hypnotize",
        "A Change Is Gonna Come",
        "Fantasy",
        "No Tears Left to Cry",
      ],
      "Released in the 1990s": [
        "Hypnotize",
        "What I Got",
        "Fantasy",
        "Even Flow",
      ],
    },
    hint: "Death, Solo, Decade",
    title: "Songs",
  },
  {
    groups: {
      "Has Multiple Stomachs": ["Giraffe", "Ostrich", "Yak", "Kangaroo"],
      "Found in Africa": ["Giraffe", "Ostrich", "Hyena", "Shoebill"],
      "Has Four Legs": ["Giraffe", "Yak", "Hyena", "Coyote"],
    },
    hint: "Stomachs, Continent, Legs",
    title: "Animals",
  },
  {
    groups: {
      "Based on a Musical": [
        "Grease",
        "Chicago",
        "The Sound of Music",
        "Sweeney Todd",
      ],
      "Set in the USA": [
        "Grease",
        "Chicago",
        "In the Heat of the Night",
        "Burn After Reading",
      ],
      "Released in the 20th Century": [
        "Grease",
        "The Sound of Music",
        "In the Heat of the Night",
        "Seven Samurai",
      ],
    },
    hint: "Musical, Country, Century",
    title: "Movies",
  },
  {
    groups: {
      "Famous Before Adulthood": [
        "Billie Eilish",
        "Olivia Rodrigo",
        "Donny Osmond",
        "Justin Bieber",
      ],
      "From California": [
        "Billie Eilish",
        "Olivia Rodrigo",
        "Brian Wilson",
        "Snoop Dogg",
      ],
      "Collaborated with Sibling(s)": [
        "Billie Eilish",
        "Brian Wilson",
        "Donny Osmond",
        "Angus Young",
      ],
    },
    hint: "Youth, State, Siblings",
    title: "Musicians",
  },
  {
    groups: {
      "Scored 70+ Points in a Game": [
        "Wilt Chamberlain",
        "David Robinson",
        "Elgin Baylor",
        "Damian Lillard",
      ],
      "NBA Champion": [
        "Wilt Chamberlain",
        "David Robinson",
        "Willis Reed",
        "Robert Parish",
      ],
      "Played in the 1960s": [
        "Wilt Chamberlain",
        "Elgin Baylor",
        "Willis Reed",
        "Lenny Wilkens",
      ],
    },
    hint: "70+, Ring, Decade",
    title: "Basketball",
  },
];

let week31: Week = [
  {
    groups: {
      "Contains Cheese": [
        "Lasagna",
        "Cheese Soufflé",
        "Caprese Salad",
        "Cheeseburger",
      ],
      "Is Baked": ["Lasagna", "Cheese Soufflé", "Focaccia", "Peach Pie"],
      "From Italy": ["Lasagna", "Caprese Salad", "Focaccia", "Minestrone"],
    },
    hint: "Dairy, Oven, Country",
    title: "Foods",
  },
  {
    groups: {
      "Named Jennifer": [
        "Jennifer Connelly",
        "Jennifer Hudson",
        "Jennifer Garner",
        "Jennifer Coolidge",
      ],
      "Academy Award Winner": [
        "Jennifer Connelly",
        "Jennifer Hudson",
        "Mahershala Ali",
        "Meryl Streep",
      ],
      "Born in the 1970s": [
        "Jennifer Connelly",
        "Jennifer Garner",
        "Mahershala Ali",
        "Liv Tyler",
      ],
    },
    hint: "Name, Academy, Decade",
    title: "Actors",
  },
  {
    groups: {
      Duet: [
        "Under Pressure",
        "Don't Go Breaking My Heart",
        "Endless Love",
        "Shallow",
      ],
      "By British Artist(s)": [
        "Under Pressure",
        "Don't Go Breaking My Heart",
        "Careless Whisper",
        "Easy on Me",
      ],
      "Released in the 1980s": [
        "Under Pressure",
        "Endless Love",
        "Careless Whisper",
        "Sweet Child o' Mine",
      ],
    },
    hint: "Collaboration, Country, Decade",
    title: "Songs",
  },
  {
    groups: {
      "Can Fly": [
        "Barn Owl",
        "Flying Fox",
        "Bald Eagle",
        "African Grey Parrot",
      ],
      Nocturnal: ["Barn Owl", "Flying Fox", "Raccoon", "Aye-aye"],
      "Found in North America": ["Barn Owl", "Bald Eagle", "Raccoon", "Bison"],
    },
    hint: "Flight, Night, Continent",
    title: "Animals",
  },
  {
    groups: {
      Sitcom: ["Seinfeld", "How I Met Your Mother", "Frasier", "The Office"],
      "Set in New York City": [
        "Seinfeld",
        "How I Met Your Mother",
        "Law & Order",
        "Gossip Girl",
      ],
      "Aired in the 1990s": [
        "Seinfeld",
        "Frasier",
        "Law & Order",
        "The X-Files",
      ],
    },
    hint: "Genre, City, Decade",
    title: "TV Shows",
  },
  {
    groups: {
      "From California": [
        "Black Eyed Peas",
        "Incubus",
        "Red Hot Chili Peppers",
        "The Beach Boys",
      ],
      "Formed in the 1990s": [
        "Black Eyed Peas",
        "Incubus",
        "The White Stripes",
        "Coldplay",
      ],
      "Name Includes a Color": [
        "Black Eyed Peas",
        "Red Hot Chili Peppers",
        "The White Stripes",
        "Blue Oyster Cult",
      ],
    },
    hint: "State, Decade, Name",
    title: "Bands",
  },
  {
    groups: {
      "Won Super Bowl MVP": [
        "Aaron Rodgers",
        "Marcus Allen",
        "Julian Edelman",
        "Doug Williams",
      ],
      "Won League MVP": [
        "Aaron Rodgers",
        "Marcus Allen",
        "Adrian Peterson",
        "Barry Sanders",
      ],
      "Played in the 2010s": [
        "Aaron Rodgers",
        "Julian Edelman",
        "Adrian Peterson",
        "Larry Fitzgerald",
      ],
    },
    hint: "SB MVP, League MVP, Decade",
    title: "Football",
  },
];

let week32: Week = [
  {
    groups: {
      "Powered by Electricity": [
        "Toaster",
        "Blender",
        "Space Heater",
        "Electric Toothbrush",
      ],
      "Used in the Kitchen": [
        "Toaster",
        "Blender",
        "Gas Stove Burner",
        "Cutting Board",
      ],
      "Has a Heating Element": [
        "Toaster",
        "Space Heater",
        "Gas Stove Burner",
        "Charcoal Grill",
      ],
    },
    hint: "Power, Cooking, Heat",
    title: "Appliances",
  },
  {
    groups: {
      "Appeared in Star Wars": [
        "Alec Guinness",
        "Natalie Portman",
        "Ewan McGregor",
        "Harrison Ford",
      ],
      "Academy Award Winner": [
        "Alec Guinness",
        "Natalie Portman",
        "Kate Winslet",
        "Denzel Washington",
      ],
      "Born in the UK": [
        "Alec Guinness",
        "Ewan McGregor",
        "Kate Winslet",
        "Idris Elba",
      ],
    },
    hint: "Franchise, Academy, Country",
    title: "Actors",
  },
  {
    groups: {
      "Won Record of the Year Grammy": [
        "Tears in Heaven",
        "All I Wanna Do",
        "Stay With Me",
        "Bad Guy",
      ],
      "Released in the 1990s": [
        "Tears in Heaven",
        "All I Wanna Do",
        "Wonderwall",
        "Smells Like Teen Spirit",
      ],
      "By a British Artist": [
        "Tears in Heaven",
        "Stay With Me",
        "Wonderwall",
        "Hey Jude",
      ],
    },
    hint: "Award, Decade, Country",
    title: "Songs",
  },
  {
    groups: {
      "Is a Reptile": ["Sea Snake", "Alligator", "King Cobra", "Tortoise"],
      "Lives in Water": [
        "Sea Snake",
        "Alligator",
        "Blue-Ringed Octopus",
        "Dolphin",
      ],
      Venomous: [
        "Sea Snake",
        "King Cobra",
        "Blue-Ringed Octopus",
        "Black Widow",
      ],
    },
    hint: "Class, Habitat, Defense",
    title: "Animals",
  },
  {
    groups: {
      Animated: ["The Lion King", "The Iron Giant", "Frozen", "Spirited Away"],
      "Released in the 1990s": [
        "The Lion King",
        "The Iron Giant",
        "The Parent Trap",
        "Fight Club",
      ],
      "Disney Film": [
        "The Lion King",
        "Frozen",
        "The Parent Trap",
        "Pirates of the Caribbean",
      ],
    },
    hint: "Style, Decade, Studio",
    title: "Movies",
  },
  {
    groups: {
      Canadian: [
        "Barenaked Ladies",
        "Alanis Morissette",
        "Arcade Fire",
        "Justin Bieber",
      ],
      "Debuted in the 1990s": [
        "Barenaked Ladies",
        "Alanis Morissette",
        "Radiohead",
        "Britney Spears",
      ],
      Band: ["Barenaked Ladies", "Arcade Fire", "Radiohead", "Imagine Dragons"],
    },
    hint: "Country, Decade, Group",
    title: "Musicians",
  },
  {
    groups: {
      "World Series MVP": [
        "Reggie Jackson",
        "Hideki Matsui",
        "Johnny Bench",
        "Liván Hernández",
      ],
      "Played for the Yankees": [
        "Reggie Jackson",
        "Hideki Matsui",
        "Whitey Ford",
        "Brett Gardner",
      ],
      "Hall of Famer": [
        "Reggie Jackson",
        "Johnny Bench",
        "Whitey Ford",
        "Ken Griffey Jr.",
      ],
    },
    hint: "WS MVP, Team, Hall",
    title: "Baseball",
  },
];

let week33: Week = [
  {
    groups: {
      "National Capital": ["Copenhagen", "Paris", "Havana", "Mexico City"],
      "In Europe": ["Copenhagen", "Paris", "Barcelona", "Munich"],
      "On a Coast": ["Copenhagen", "Havana", "Barcelona", "Miami"],
    },
    hint: "Capital, Continent, Coast",
    title: "Cities",
  },
  {
    groups: {
      "Appeared in the MCU": [
        "Robert Downey Jr.",
        "Michael Douglas",
        "Paul Rudd",
        "Chris Evans",
      ],
      "Academy Award Winner": [
        "Robert Downey Jr.",
        "Michael Douglas",
        "George Clooney",
        "Meryl Streep",
      ],
      "Born in the 1960s": [
        "Robert Downey Jr.",
        "Paul Rudd",
        "George Clooney",
        "Keanu Reeves",
      ],
    },
    hint: "Marvel, Academy, Decade",
    title: "Actors",
  },
  {
    groups: {
      "Won Record of the Year Grammy": [
        "What's Love Got to Do with It",
        "Rosanna",
        "Flowers",
        "Uptown Funk",
      ],
      "Released in the 1980s": [
        "What's Love Got to Do with It",
        "Rosanna",
        "Like a Virgin",
        "Take on Me",
      ],
      "By a Solo Female Artist": [
        "What's Love Got to Do with It",
        "Like a Virgin",
        "Flowers",
        "Bad Romance",
      ],
    },
    hint: "Grammy, Decade, Artist",
    title: "Songs",
  },
  {
    groups: {
      "Can Fly": [
        "Grey-headed Flying Fox",
        "Kookaburra",
        "Little Brown Bat",
        "Bald Eagle",
      ],
      "Found in Australia": [
        "Grey-headed Flying Fox",
        "Kookaburra",
        "Kangaroo",
        "Frilled Lizard",
      ],
      "Is a Mammal": [
        "Grey-headed Flying Fox",
        "Little Brown Bat",
        "Kangaroo",
        "Elephant",
      ],
    },
    hint: "Flight, Country, Class",
    title: "Animals",
  },
  {
    groups: {
      "Premiered in the 1990s": [
        "Futurama",
        "King of the Hill",
        "Friends",
        "ER",
      ],
      Animated: [
        "Futurama",
        "King of the Hill",
        "Central Park",
        "Bob's Burgers",
      ],
      "Set in New York City": [
        "Futurama",
        "Friends",
        "Central Park",
        "Gossip Girl",
      ],
    },
    hint: "Decade, Style, City",
    title: "TV Shows",
  },
  {
    groups: {
      British: ["The Clash", "Queen", "The Smiths", "Radiohead"],
      "Formed in the 1970s": [
        "The Clash",
        "Queen",
        "The Cars",
        "Talking Heads",
      ],
      "Name Includes 'The'": [
        "The Clash",
        "The Smiths",
        "The Cars",
        "The Strokes",
      ],
    },
    hint: "Country, Decade, Name",
    title: "Bands",
  },
  {
    groups: {
      "Won NBA MVP": [
        "Steve Nash",
        "Shaquille O'Neal",
        "Dirk Nowitzki",
        "Allen Iverson",
      ],
      "Played for the Lakers": [
        "Steve Nash",
        "Shaquille O'Neal",
        "Pau Gasol",
        "Derek Fisher",
      ],
      International: [
        "Steve Nash",
        "Dirk Nowitzki",
        "Pau Gasol",
        "Manu Ginobili",
      ],
    },
    hint: "MVP, Team, Nationality",
    title: "Basketball",
  },
];

let week34: Week = [
  {
    groups: {
      "Hand Tool": ["Pruning Shears", "Pocket Knife", "Rake", "Hammer"],
      "Has Blade(s)": [
        "Pruning Shears",
        "Pocket Knife",
        "Riding Mower",
        "Paper Cutter",
      ],
      "Used in Gardening": [
        "Pruning Shears",
        "Rake",
        "Riding Mower",
        "Garden Hose",
      ],
    },
    hint: "Tool, Sharp, Garden",
    title: "Objects",
  },
  {
    groups: {
      "Appeared in Batman Film(s)": [
        "Nicole Kidman",
        "Michael Keaton",
        "Heath Ledger",
        "Christian Bale",
      ],
      "Emmy Winner": [
        "Nicole Kidman",
        "Michael Keaton",
        "Hugh Jackman",
        "Jeremy Strong",
      ],
      Australian: [
        "Nicole Kidman",
        "Heath Ledger",
        "Hugh Jackman",
        "Isla Fisher",
      ],
    },
    hint: "Gotham, TV Award, Nationality",
    title: "Actors",
  },
  {
    groups: {
      "Title Includes a Woman's Name": [
        "Mandy",
        "Jolene",
        "Delilah",
        "Rosanna",
      ],
      "Released in the 1970s": ["Mandy", "Jolene", "American Pie", "Le Freak"],
      "By a Male Solo Artist": [
        "Mandy",
        "Delilah",
        "American Pie",
        "Confessions Part II",
      ],
    },
    hint: "Title, Decade, Artist",
    title: "Songs",
  },
  {
    groups: {
      "Has Feathers": ["Puffin", "Toucan", "Penguin", "Ostrich"],
      "Can Fly": ["Puffin", "Toucan", "Big Brown Bat", "Tsetse Fly"],
      "Lives in Cold Climates": [
        "Puffin",
        "Penguin",
        "Big Brown Bat",
        "Polar Bear",
      ],
    },
    hint: "Feathers, Flight, Climate",
    title: "Animals",
  },
  {
    groups: {
      "Based on a Novel": [
        "The Martian",
        "The Rainmaker",
        "The Notebook",
        "The Godfather",
      ],
      "Features Matt Damon": [
        "The Martian",
        "The Rainmaker",
        "Air",
        "Good Will Hunting",
      ],
      "Released in the 21st Century": [
        "The Martian",
        "The Notebook",
        "Air",
        "Avatar",
      ],
    },
    hint: "Book, Actor, Century",
    title: "Movies",
  },
  {
    groups: {
      "Hosted Saturday Night Live": [
        "Taylor Swift",
        "Harry Styles",
        "Drake",
        "Dolly Parton",
      ],
      "Won Album of the Year Grammy": [
        "Taylor Swift",
        "Harry Styles",
        "Kacey Musgraves",
        "Lauryn Hill",
      ],
      "Born in the 1980s": [
        "Taylor Swift",
        "Drake",
        "Kacey Musgraves",
        "Rihanna",
      ],
    },
    hint: "SNL, Grammy, Decade",
    title: "Musicians",
  },
  {
    groups: {
      "Won NFL MVP": [
        "John Elway",
        "Aaron Rodgers",
        "Terrell Davis",
        "Adrian Peterson",
      ],
      Quarterback: [
        "John Elway",
        "Aaron Rodgers",
        "Russell Wilson",
        "Philip Rivers",
      ],
      "Played for the Broncos": [
        "John Elway",
        "Terrell Davis",
        "Russell Wilson",
        "DeMarcus Ware",
      ],
    },
    hint: "MVP, Position, Team",
    title: "Football",
  },
];

let week35: Week = [
  {
    groups: {
      "Island Nation": ["Japan", "United Kingdom", "Philippines", "Madagascar"],
      "G7 Member": ["Japan", "United Kingdom", "Canada", "Italy"],
      "Borders the Pacific Ocean": ["Japan", "Philippines", "Canada", "Chile"],
    },
    hint: "Island, G7, Ocean",
    title: "Countries",
  },
  {
    groups: {
      "Appeared in Christopher Nolan Film(s)": [
        "Emily Blunt",
        "Tom Hardy",
        "Anne Hathaway",
        "Morgan Freeman",
      ],
      British: ["Emily Blunt", "Tom Hardy", "Tom Hiddleston", "Hugh Grant"],
      "Born in the 1980s": [
        "Emily Blunt",
        "Anne Hathaway",
        "Tom Hiddleston",
        "Chris Evans",
      ],
    },
    hint: "Director, Nationality, Decade",
    title: "Actors",
  },
  {
    groups: {
      "One-Word Title": ["Photograph", "Royals", "Yellow", "Believe"],
      "Released in the 2010s": [
        "Photograph",
        "Royals",
        "Someone Like You",
        "Ocean Eyes",
      ],
      "By a British Artist": [
        "Photograph",
        "Yellow",
        "Someone Like You",
        "Man I Need",
      ],
    },
    hint: "Title, Decade, Nationality",
    title: "Songs",
  },
  {
    groups: {
      Venomous: [
        "Black Mamba",
        "Deathstalker Scorpion",
        "Rattlesnake",
        "Sydney Funnel-Web Spider",
      ],
      "Found in Africa": [
        "Black Mamba",
        "Deathstalker Scorpion",
        "Nile Crocodile",
        "Hippopotamus",
      ],
      "Has Scales": ["Black Mamba", "Rattlesnake", "Nile Crocodile", "Iguana"],
    },
    hint: "Toxic, Continent, Skin",
    title: "Animals",
  },
  {
    groups: {
      "Medical Drama": ["Grey's Anatomy", "The Good Doctor", "House", "ER"],
      "Aired on ABC": ["Grey's Anatomy", "The Good Doctor", "Lost", "Scandal"],
      "Premiered in the 2000s": [
        "Grey's Anatomy",
        "House",
        "Lost",
        "Breaking Bad",
      ],
    },
    hint: "Medicine, Network, Decade",
    title: "TV Shows",
  },
  {
    groups: {
      British: ["the xx", "Pet Shop Boys", "Arctic Monkeys", "Oasis"],
      Duo: ["the xx", "Pet Shop Boys", "MGMT", "Hall & Oates"],
      "Formed in the 2000s": [
        "the xx",
        "Arctic Monkeys",
        "MGMT",
        "Imagine Dragons",
      ],
    },
    hint: "Nationality, Size, Decade",
    title: "Bands",
  },
  {
    groups: {
      "Won MVP": [
        "Alex Rodriguez",
        "Cal Ripken, Jr.",
        "Mike Trout",
        "Aaron Judge",
      ],
      "Played Shortstop": [
        "Alex Rodriguez",
        "Cal Ripken, Jr.",
        "Derek Jeter",
        "Ozzie Smith",
      ],
      "Played for the Yankees": [
        "Alex Rodriguez",
        "Derek Jeter",
        "Aaron Judge",
        "Mariano Rivera",
      ],
    },
    hint: "MVP, Position, Team",
    title: "Baseball",
  },
];

let week36: Week = [
  {
    groups: {
      "By a British Author": [
        "Emma",
        "Great Expectations",
        "Bridget Jones's Diary",
        "1984",
      ],
      "Published in the 1800s": [
        "Emma",
        "Great Expectations",
        "Heidi",
        "Moby-Dick",
      ],
      "Features a Female Protagonist": [
        "Emma",
        "Bridget Jones's Diary",
        "Heidi",
        "Divergent",
      ],
    },
    hint: "Country, Century, Heroine",
    title: "Books",
  },
  {
    groups: {
      "Appeared in Wes Anderson Film(s)": [
        "Tilda Swinton",
        "Ben Stiller",
        "Adrien Brody",
        "Jason Schwartzman",
      ],
      "Born in the 1960s": [
        "Tilda Swinton",
        "Ben Stiller",
        "Halle Berry",
        "Meg Ryan",
      ],
      "Won Oscar(s) for Acting": [
        "Tilda Swinton",
        "Adrien Brody",
        "Halle Berry",
        "Hilary Swank",
      ],
    },
    hint: "Director, Decade, Academy",
    title: "Actors",
  },
  {
    groups: {
      "By a Female Solo Artist": [
        "Un-Break My Heart",
        "Criminal",
        "Flowers",
        "Complicated",
      ],
      "Released in the 1990s": [
        "Un-Break My Heart",
        "Criminal",
        "I Don't Want to Miss a Thing",
        "Semi-Charmed Life",
      ],
      "Billboard Hot 100 #1 Hit": [
        "Un-Break My Heart",
        "Flowers",
        "I Don't Want to Miss a Thing",
        "As It Was",
      ],
    },
    hint: "Gender, Decade, Chart",
    title: "Songs",
  },
  {
    groups: {
      "Has Stripes": [
        "Striped Dolphin",
        "Zebra",
        "Clownfish",
        "Striped Whipsnake",
      ],
      "Aquatic/Semiaquatic": [
        "Striped Dolphin",
        "Otter",
        "Clownfish",
        "Alligator",
      ],
      "Is a Mammal": ["Striped Dolphin", "Zebra", "Otter", "Gorilla"],
    },
    hint: "Pattern, Water, Class",
    title: "Animals",
  },
  {
    groups: {
      "Directed by Steven Spielberg": [
        "Saving Private Ryan",
        "Bridge of Spies",
        "Amistad",
        "Jaws",
      ],
      "Features Tom Hanks": [
        "Saving Private Ryan",
        "Bridge of Spies",
        "You've Got Mail",
        "Captain Phillips",
      ],
      "Released in the 1990s": [
        "Saving Private Ryan",
        "Amistad",
        "You've Got Mail",
        "The Sixth Sense",
      ],
    },
    hint: "Director, Actor, Decade",
    title: "Movies",
  },
  {
    groups: {
      Canadian: [
        "Gord Downie",
        "Tegan Quin",
        "Sarah McLachlan",
        "Nelly Furtado",
      ],
      "In Successful Band(s)": [
        "Gord Downie",
        "Tegan Quin",
        "Dave Grohl",
        "Hayley Williams",
      ],
      "Born in the 1960s": [
        "Gord Downie",
        "Sarah McLachlan",
        "Dave Grohl",
        "Whitney Houston",
      ],
    },
    hint: "Nationality, Group, Decade",
    title: "Musicians",
  },
  {
    groups: {
      "Won NBA Rookie of the Year": [
        "Wilt Chamberlain",
        "Chris Webber",
        "Oscar Robertson",
        "Blake Griffin",
      ],
      "Played for the Warriors": [
        "Wilt Chamberlain",
        "Chris Webber",
        "Stephen Curry",
        "Klay Thompson",
      ],
      "Named NBA MVP": [
        "Wilt Chamberlain",
        "Oscar Robertson",
        "Stephen Curry",
        "Nikola Jokic",
      ],
    },
    hint: "ROY, Team, MVP",
    title: "Basketball",
  },
];

let week37: Week = [
  {
    groups: {
      "In the Caribbean": [
        "Martinique",
        "Saint Martin",
        "Montserrat",
        "Grand Cayman",
      ],
      "Part of France": ["Martinique", "Saint Martin", "Réunion", "Corsica"],
      Volcanic: ["Martinique", "Montserrat", "Réunion", "Santorini"],
    },
    hint: "Sea, Country, Lava",
    title: "Islands",
  },
  {
    groups: {
      "Appeared in Star Wars Film(s)": [
        "Oscar Isaac",
        "Natalie Portman",
        "Max von Sydow",
        "Daisy Ridley",
      ],
      "Appeared in Marvel Film(s)": [
        "Oscar Isaac",
        "Natalie Portman",
        "Josh Brolin",
        "Simu Liu",
      ],
      "Appeared in Dune Film(s)": [
        "Oscar Isaac",
        "Max von Sydow",
        "Josh Brolin",
        "Rebecca Ferguson",
      ],
    },
    hint: "Sith, MCU, Arrakis",
    title: "Actors",
  },
  {
    groups: {
      "By a Band": [
        "Waterloo Sunset",
        "Carry On Wayward Son",
        "Rio",
        "Mr. Brightside",
      ],
      "Released Before 1980": [
        "Waterloo Sunset",
        "Carry On Wayward Son",
        "Viva Las Vegas",
        "Rocket Man",
      ],
      "Title References a Place": [
        "Waterloo Sunset",
        "Rio",
        "Viva Las Vegas",
        "Budapest",
      ],
    },
    hint: "Group, Era, Place",
    title: "Songs",
  },
  {
    groups: {
      "Climbs Trees": [
        "American Black Bear",
        "Kinkajou",
        "Bobcat",
        "Tree Pangolin",
      ],
      Omnivore: [
        "American Black Bear",
        "Kinkajou",
        "Nine-banded Armadillo",
        "Wild Boar",
      ],
      "Native to the United States": [
        "American Black Bear",
        "Bobcat",
        "Nine-banded Armadillo",
        "Pronghorn",
      ],
    },
    hint: "Climbing, Diet, Region",
    title: "Animals",
  },
  {
    groups: {
      "Set in Outer Space": [
        "Foundation",
        "The Expanse",
        "For All Mankind",
        "Battlestar Galactica",
      ],
      "Based on a Novel": [
        "Foundation",
        "The Expanse",
        "Silo",
        "Normal People",
      ],
      "Premiered on Apple TV+": [
        "Foundation",
        "For All Mankind",
        "Silo",
        "Ted Lasso",
      ],
    },
    hint: "Space, Book, Streamer",
    title: "TV Shows",
  },
  {
    groups: {
      "Formed in California": [
        "The Beach Boys",
        "Haim",
        "Metallica",
        "Incubus",
      ],
      "Includes Siblings": [
        "The Beach Boys",
        "Haim",
        "Bee Gees",
        "Jonas Brothers",
      ],
      "Rock and Roll Hall of Famers": [
        "The Beach Boys",
        "Metallica",
        "Bee Gees",
        "Nirvana",
      ],
    },
    hint: "State, Family, HOF",
    title: "Bands",
  },
  {
    groups: {
      "Played at Notre Dame": [
        "Joe Montana",
        "Tim Brown",
        "Joe Theismann",
        "Raghib Ismail",
      ],
      "Hall of Famer": [
        "Joe Montana",
        "Tim Brown",
        "Terry Bradshaw",
        "Randy Moss",
      ],
      Quarterback: [
        "Joe Montana",
        "Joe Theismann",
        "Terry Bradshaw",
        "Bernie Kosar",
      ],
    },
    hint: "School, Hall, Position",
    title: "Football",
  },
];

let week38: Week = [
  {
    groups: {
      "Flows Through National Capital(s)": [
        "Danube",
        "Seine",
        "Nile",
        "Potomac River",
      ],
      "In Europe": ["Danube", "Seine", "Volga", "Rhine"],
      "Longer Than 2,000 Kilometers": ["Danube", "Nile", "Volga", "Yangtze"],
    },
    hint: "Capital, Continent, Length",
    title: "Rivers",
  },
  {
    groups: {
      "Appeared in Harry Potter Film(s)": [
        "Jim Broadbent",
        "Natalia Tena",
        "Daniel Radcliffe",
        "Emma Watson",
      ],
      "Appeared in Game of Thrones": [
        "Jim Broadbent",
        "Natalia Tena",
        "Peter Dinklage",
        "Emilia Clarke",
      ],
      Male: [
        "Jim Broadbent",
        "Daniel Radcliffe",
        "Peter Dinklage",
        "Josh Brolin",
      ],
    },
    hint: "Hogwarts, Westeros, Gender",
    title: "Actors",
  },
  {
    groups: {
      "Has a Four-Word Title": [
        "A Whole New World",
        "I See the Light",
        "Take My Breath Away",
        "Can You Feel It",
      ],
      "From an Animated Film": [
        "A Whole New World",
        "I See the Light",
        "Let It Go",
        "We Don't Talk About Bruno",
      ],
      "Won Best Original Song Oscar": [
        "A Whole New World",
        "Take My Breath Away",
        "Let It Go",
        "Skyfall",
      ],
    },
    hint: "Title, Animation, Academy",
    title: "Songs",
  },
  {
    groups: {
      Reptile: [
        "Radiated Tortoise",
        "Desert Tortoise",
        "Hawksbill Sea Turtle",
        "Common Snapping Turtle",
      ],
      Herbivore: [
        "Radiated Tortoise",
        "Desert Tortoise",
        "Mountain Gorilla",
        "Horse",
      ],
      Endangered: [
        "Radiated Tortoise",
        "Hawksbill Sea Turtle",
        "Mountain Gorilla",
        "African Wild Dog",
      ],
    },
    hint: "Class, Diet, Population",
    title: "Animals",
  },
  {
    groups: {
      "Directed by Christopher Nolan": [
        "The Dark Knight Rises",
        "Batman Begins",
        "Dunkirk",
        "Memento",
      ],
      "Based on Comic Books": [
        "The Dark Knight Rises",
        "Batman Begins",
        "Venom",
        "Superman Returns",
      ],
      "Features Tom Hardy": [
        "The Dark Knight Rises",
        "Dunkirk",
        "Venom",
        "Mad Max: Fury Road",
      ],
    },
    hint: "Director, Source, Actor",
    title: "Movies",
  },
  {
    groups: {
      American: ["Lionel Richie", "H.E.R.", "Billy Joel", "Kelsea Ballerini"],
      "Oscar Winner": ["Lionel Richie", "H.E.R.", "Annie Lennox", "Sam Smith"],
      "Rock and Roll Hall of Famer": [
        "Lionel Richie",
        "Billy Joel",
        "Annie Lennox",
        "Peter Gabriel",
      ],
    },
    hint: "Nationality, Academy, HOF",
    title: "Musicians",
  },
  {
    groups: {
      "Won Gold Glove(s)": [
        "Thurman Munson",
        "Salvador Perez",
        "Carlos Correa",
        "Andrelton Simmons",
      ],
      Catcher: [
        "Thurman Munson",
        "Salvador Perez",
        "Mike Piazza",
        "Jason Varitek",
      ],
      "Won Rookie of the Year": [
        "Thurman Munson",
        "Carlos Correa",
        "Mike Piazza",
        "Ryan Howard",
      ],
    },
    hint: "Defense, Position, ROY",
    title: "Baseball",
  },
];

let week39: Week = [
  {
    groups: {
      Stratovolcano: [
        "Mount Fuji",
        "Kilimanjaro",
        "Mount Pinatubo",
        "Mount St. Helens",
      ],
      "Highest Point in its Country": [
        "Mount Fuji",
        "Kilimanjaro",
        "Mount Everest",
        "Denali",
      ],
      "In Asia": [
        "Mount Fuji",
        "Mount Pinatubo",
        "Mount Everest",
        "Annapurna I",
      ],
    },
    hint: "Volcano, High Point, Asia",
    title: "Peaks",
  },
  {
    groups: {
      "Appeared in Musical Film(s)": [
        "Lady Gaga",
        "Zendaya",
        "Ariana DeBose",
        "Zac Efron",
      ],
      "Appeared in Superhero Film(s)": [
        "Lady Gaga",
        "Zendaya",
        "Jamie Foxx",
        "Tom Holland",
      ],
      "Academy Award Winner": [
        "Lady Gaga",
        "Ariana DeBose",
        "Jamie Foxx",
        "Olivia Colman",
      ],
    },
    hint: "Musical, Hero, Academy",
    title: "Actors",
  },
  {
    groups: {
      "By a British Artist": [
        "Hello",
        "Levitating",
        "Every Breath You Take",
        "Wonderwall",
      ],
      "Won Song of the Year Grammy": [
        "Hello",
        "Every Breath You Take",
        "We Are Young",
        "Beautiful Day",
      ],
      "Released in the 2010s": [
        "Hello",
        "Levitating",
        "We Are Young",
        "Blinding Lights",
      ],
    },
    hint: "Nationality, Grammy, Decade",
    title: "Songs",
  },
  {
    groups: {
      "Can Fly": [
        "Lesser Nighthawk",
        "Tawny Owl",
        "Gila Woodpecker",
        "Bald Eagle",
      ],
      Nocturnal: ["Lesser Nighthawk", "Tawny Owl", "Fennec Fox", "Aye-aye"],
      "Lives in the Desert": [
        "Lesser Nighthawk",
        "Gila Woodpecker",
        "Fennec Fox",
        "Camel",
      ],
    },
    hint: "Flight, Night, Desert",
    title: "Animals",
  },
  {
    groups: {
      "Set in High School": [
        "13 Reasons Why",
        "Sex Education",
        "Pretty Little Liars",
        "Saved by the Bell",
      ],
      "Aired on Netflix": [
        "13 Reasons Why",
        "Sex Education",
        "A Series of Unfortunate Events",
        "Stranger Things",
      ],
      "Based on a Book": [
        "13 Reasons Why",
        "Pretty Little Liars",
        "A Series of Unfortunate Events",
        "Big Little Lies",
      ],
    },
    hint: "School, Netflix, Book",
    title: "TV Shows",
  },
  {
    groups: {
      "Formed in New York": [
        "The Ramones",
        "The Strokes",
        "Blondie",
        "Talking Heads",
      ],
      'Name Includes "The"': [
        "The Ramones",
        "The Strokes",
        "The Clash",
        "The Smiths",
      ],
      "Punk Band": ["The Ramones", "Blondie", "The Clash", "Bad Religion"],
    },
    hint: "New York, The, Punk",
    title: "Bands",
  },
  {
    groups: {
      "NBA MVP": [
        "Michael Jordan",
        "Bill Russell",
        "Derrick Rose",
        "Charles Barkley",
      ],
      "NBA Champion": [
        "Michael Jordan",
        "Bill Russell",
        "Scottie Pippen",
        "Joe Dumars",
      ],
      "Played for the Bulls": [
        "Michael Jordan",
        "Derrick Rose",
        "Scottie Pippen",
        "Carlos Boozer",
      ],
    },
    hint: "MVP, Ring, Team",
    title: "Basketball",
  },
];

let week40: Week = [
  {
    groups: {
      "In Africa": [
        "Kalahari Desert",
        "Sahara Desert",
        "Namib Desert",
        "Danakil Desert",
      ],
      "Area Exceeds 200,000 Square Miles": [
        "Kalahari Desert",
        "Sahara Desert",
        "Patagonian Desert",
        "Arabian Desert",
      ],
      "In the Southern Hemisphere": [
        "Kalahari Desert",
        "Namib Desert",
        "Patagonian Desert",
        "Simpson Desert",
      ],
    },
    hint: "Continent, Size, Hemisphere",
    title: "Deserts",
  },
  {
    groups: {
      "Hosted Saturday Night Live": [
        "Tom Hanks",
        "John Goodman",
        "Ben Stiller",
        "Emma Stone",
      ],
      "Appeared in a Pixar Film": [
        "Tom Hanks",
        "John Goodman",
        "Bonnie Hunt",
        "Tim Allen",
      ],
      "Directed a Feature Film": [
        "Tom Hanks",
        "Ben Stiller",
        "Bonnie Hunt",
        "Greta Gerwig",
      ],
    },
    hint: "SNL, Pixar, Director",
    title: "Actors",
  },
  {
    groups: {
      "By a Band or Duo": [
        "Get Lucky",
        "Radioactive",
        "Mrs. Robinson",
        "Dream On",
      ],
      "Released in the 2010s": [
        "Get Lucky",
        "Radioactive",
        "This is America",
        "Someone You Loved",
      ],
      "Won Record of the Year Grammy": [
        "Get Lucky",
        "Mrs. Robinson",
        "This is America",
        "Beat It",
      ],
    },
    hint: "Group, Decade, Grammy",
    title: "Songs",
  },
  {
    groups: {
      Mammal: ["Platypus", "Dolphin", "Echidna", "Elephant"],
      "Aquatic / Semi-Aquatic": ["Platypus", "Dolphin", "Duck", "Salmon"],
      "Has a Beak": ["Platypus", "Echidna", "Duck", "Toucan"],
    },
    hint: "Mammal, Water, Beak",
    title: "Animals",
  },
  {
    groups: {
      "Stars Leonardo DiCaprio": [
        "The Aviator",
        "The Departed",
        "Catch Me If You Can",
        "Inception",
      ],
      "Directed by Martin Scorsese": [
        "The Aviator",
        "The Departed",
        "Goodfellas",
        "Kundun",
      ],
      "Based on a True Story": [
        "The Aviator",
        "Catch Me If You Can",
        "Goodfellas",
        "Apollo 13",
      ],
    },
    hint: "Leo, Scorsese, True Story",
    title: "Movies",
  },
  {
    groups: {
      "Also an Actor": [
        "Cher",
        "Justin Timberlake",
        "Barbra Streisand",
        "Jennifer Lopez",
      ],
      "Won an Academy Award": [
        "Cher",
        "Barbra Streisand",
        "Trent Reznor",
        "Sam Smith",
      ],
      "Rose to Fame in a Group or Duo": [
        "Cher",
        "Justin Timberlake",
        "Trent Reznor",
        "George Michael",
      ],
    },
    hint: "Acting, Academy, Group",
    title: "Musicians",
  },
  {
    groups: {
      "Won AP Offensive Player of the Year": [
        "Cooper Kupp",
        "Michael Thomas",
        "Marshall Faulk",
        "LaDainian Tomlinson",
      ],
      "Played Wide Receiver": [
        "Cooper Kupp",
        "Michael Thomas",
        "Torry Holt",
        "Larry Fitzgerald",
      ],
      "Played for the Rams": [
        "Cooper Kupp",
        "Marshall Faulk",
        "Torry Holt",
        "Aaron Donald",
      ],
    },
    hint: "Award, Receiver, Rams",
    title: "Football",
  },
];

let week41: Week = [
  {
    groups: {
      "In California": ["Yosemite", "Redwood", "Sequoia", "Joshua Tree"],
      "World Heritage Site": [
        "Yosemite",
        "Redwood",
        "Yellowstone",
        "Grand Canyon",
      ],
      "Established Before 1900": [
        "Yosemite",
        "Sequoia",
        "Yellowstone",
        "Mount Rainier",
      ],
    },
    hint: "State, UNESCO, Year",
    title: "National Parks",
  },
  {
    groups: {
      "Appeared in The Office (US)": [
        "Steve Carell",
        "Will Ferrell",
        "Mindy Kaling",
        "Rainn Wilson",
      ],
      "Appeared in Anchorman": [
        "Steve Carell",
        "Will Ferrell",
        "Paul Rudd",
        "Christina Applegate",
      ],
      "Appeared in The 40-Year-Old Virgin": [
        "Steve Carell",
        "Mindy Kaling",
        "Paul Rudd",
        "Katherine Heigl",
      ],
    },
    hint: "Scranton, San Diego, Smart Tech",
    title: "Actors",
  },
  {
    groups: {
      "By a Canadian Artist": ["Heaven", "One Dance", "Up!", "Summer of '69"],
      "Billboard Hot 100 #1 Hit": [
        "Heaven",
        "One Dance",
        "Royals",
        "Uptown Funk",
      ],
      "One-Word Title": ["Heaven", "Up!", "Royals", "Imagine"],
    },
    hint: "Nationality, Chart, Title",
    title: "Songs",
  },
  {
    groups: {
      Carnivore: ["Spotted Hyena", "Lion", "Jaguar", "Polar Bear"],
      "Native to Africa": [
        "Spotted Hyena",
        "Lion",
        "Giraffe",
        "African Elephant",
      ],
      "Spotted Coat": ["Spotted Hyena", "Jaguar", "Giraffe", "Dalmatian"],
    },
    hint: "Diet, Continent, Pattern",
    title: "Animals",
  },
  {
    groups: {
      "Cooking Competition": [
        "Hell's Kitchen",
        "MasterChef",
        "Top Chef",
        "Nailed It!",
      ],
      "Features Gordon Ramsay": [
        "Hell's Kitchen",
        "MasterChef",
        "Kitchen Nightmares",
        "Hotel Hell",
      ],
      "Premiered in the 2000s": [
        "Hell's Kitchen",
        "Top Chef",
        "Kitchen Nightmares",
        "The Apprentice",
      ],
    },
    hint: "Contest, Chef, Decade",
    title: "TV Shows",
  },
  {
    groups: {
      "Formed in Seattle": ["Nirvana", "Pearl Jam", "Mudhoney", "Fleet Foxes"],
      "Rock and Roll Hall of Famers": [
        "Nirvana",
        "Pearl Jam",
        "Metallica",
        "The Doors",
      ],
      "One-Word Name": ["Nirvana", "Mudhoney", "Metallica", "Chumbawamba"],
    },
    hint: "City, HOF, Name",
    title: "Bands",
  },
  {
    groups: {
      "New York Yankee": [
        "CC Sabathia",
        "Roger Clemens",
        "Andy Pettitte",
        "Mariano Rivera",
      ],
      "Cy Young Award Winner": [
        "CC Sabathia",
        "Roger Clemens",
        "Clayton Kershaw",
        "Greg Maddux",
      ],
      "Left-Handed Pitcher": [
        "CC Sabathia",
        "Andy Pettitte",
        "Clayton Kershaw",
        "Dontrelle Willis",
      ],
    },
    hint: "Team, Award, Handedness",
    title: "Baseball",
  },
];

let week42: Week = [
  {
    groups: {
      "In North America": ["Canada", "United States", "Belize", "Mexico"],
      "G7 Member": ["Canada", "United States", "United Kingdom", "Japan"],
      "Commonwealth Realm": ["Canada", "Belize", "United Kingdom", "Australia"],
    },
    hint: "Continent, Summit, Crown",
    title: "Countries",
  },
  {
    groups: {
      "From Asia": [
        "Michelle Yeoh",
        "Priyanka Chopra Jonas",
        "Haing S. Ngor",
        "Jackie Chan",
      ],
      Female: [
        "Michelle Yeoh",
        "Priyanka Chopra Jonas",
        "Brie Larson",
        "Kate Bosworth",
      ],
      "Won Acting Oscar(s)": [
        "Michelle Yeoh",
        "Haing S. Ngor",
        "Brie Larson",
        "Eddie Redmayne",
      ],
    },
    hint: "Continent, Gender, Academy",
    title: "Actors",
  },
  {
    groups: {
      "By a Female Solo Artist": [
        "Black Horse and the Cherry Tree",
        "Toxic",
        "Red",
        "Jolene",
      ],
      "Released in the 2000s": [
        "Black Horse and the Cherry Tree",
        "Toxic",
        "Yellow",
        "Wake Me Up When September Ends",
      ],
      "Title Contains Color(s)": [
        "Black Horse and the Cherry Tree",
        "Red",
        "Yellow",
        "White Room",
      ],
    },
    hint: "Gender, Decade, Hue",
    title: "Songs",
  },
  {
    groups: {
      "Weighs 100+ Kilos": [
        "Cow",
        "Giant Bluefin Tuna",
        "Rhinoceros",
        "Sperm Whale",
      ],
      "Commonly Eaten": [
        "Cow",
        "Giant Bluefin Tuna",
        "Chicken",
        "Sockeye Salmon",
      ],
      "Lives on Land": ["Cow", "Chicken", "Rhinoceros", "Squirrel"],
    },
    hint: "Weight, Food, Habitat",
    title: "Animals",
  },
  {
    groups: {
      "Stars Ryan Gosling": [
        "Project Hail Mary",
        "First Man",
        "Barbie",
        "Drive",
      ],
      "Involves Outer Space": [
        "Project Hail Mary",
        "First Man",
        "Avatar: Fire and Ash",
        "Interstellar",
      ],
      "Released in the 2020s": [
        "Project Hail Mary",
        "Barbie",
        "Avatar: Fire and Ash",
        "Hamnet",
      ],
    },
    hint: "Star, Space, Decade",
    title: "Movies",
  },
  {
    groups: {
      Canadian: ["Joni Mitchell", "Alessia Cara", "Neil Young", "The Weeknd"],
      Female: ["Joni Mitchell", "Alessia Cara", "Tina Turner", "Taylor Swift"],
      "Active in the 20th Century": [
        "Joni Mitchell",
        "Neil Young",
        "Tina Turner",
        "Bob Dylan",
      ],
    },
    hint: "Nationality, Gender, Century",
    title: "Musicians",
  },
  {
    groups: {
      "Played for 76ers": [
        "Charles Barkley",
        "Moses Malone",
        "Allen Iverson",
        "Maurice Cheeks",
      ],
      "Rebounding Champion": [
        "Charles Barkley",
        "Moses Malone",
        "Hassan Whiteside",
        "Bill Laimbeer",
      ],
      "Never Won a Championship": [
        "Charles Barkley",
        "Allen Iverson",
        "Hassan Whiteside",
        "Karl Malone",
      ],
    },
    hint: "Team, Boards, No Rings",
    title: "Basketball",
  },
];

let week43: Week = [
  {
    groups: {
      "National Capital": ["Wellington", "Copenhagen", "Santiago", "Warsaw"],
      "Located on a Harbour": [
        "Wellington",
        "Copenhagen",
        "Sydney",
        "Barcelona",
      ],
      "South of the Equator": [
        "Wellington",
        "Sydney",
        "Santiago",
        "Johannesburg",
      ],
    },
    hint: "Federal, Port, Latitude",
    title: "Cities",
  },
  {
    groups: {
      "Alliterative Name": [
        "Mandy Moore",
        "Gal Gadot",
        "Doris Day",
        "Charlie Chaplin",
      ],
      "Born in the 1980s": [
        "Mandy Moore",
        "Gal Gadot",
        "Leighton Meester",
        "Jessica Biel",
      ],
      "Also a Recording Artist": [
        "Mandy Moore",
        "Doris Day",
        "Leighton Meester",
        "Bing Crosby",
      ],
    },
    hint: "Alliteration, Decade, Music",
    title: "Actors",
  },
  {
    groups: {
      "Title Includes a Place": [
        "Sweet Home Alabama",
        "Chattanooga Choo Choo",
        "L.A. Woman",
        "Last Train to Clarksville",
      ],
      "Also the Name of a Movie": [
        "Sweet Home Alabama",
        "Chattanooga Choo Choo",
        "Iron Man",
        "Stand by Me",
      ],
      "Released in the 1970s": [
        "Sweet Home Alabama",
        "L.A. Woman",
        "Iron Man",
        "Moonshadow",
      ],
    },
    hint: "Place, Film, Decade",
    title: "Songs",
  },
  {
    groups: {
      "Has Four Limbs": ["Chipmunk", "Bonobo", "American Bison", "Elephant"],
      "Strong Climber": [
        "Chipmunk",
        "Bonobo",
        "Amazon Tree Boa",
        "Paradise Tree Snake",
      ],
      "Found in the Americas": [
        "Chipmunk",
        "American Bison",
        "Amazon Tree Boa",
        "Piranha",
      ],
    },
    hint: "Limbs, Trees, Continent",
    title: "Animals",
  },
  {
    groups: {
      "Historical Drama": [
        "Downton Abbey",
        "Upstairs, Downstairs",
        "The Gilded Age",
        "Roots",
      ],
      "Set in England": [
        "Downton Abbey",
        "Upstairs, Downstairs",
        "Broadchurch",
        "Fawlty Towers",
      ],
      "Premiered in the 21st Century": [
        "Downton Abbey",
        "The Gilded Age",
        "Broadchurch",
        "The Studio",
      ],
    },
    hint: "Period, Country, Century",
    title: "TV Shows",
  },
  {
    groups: {
      "From New England": [
        "The Cars",
        "Aerosmith",
        "New Kids on the Block",
        "Dropkick Murphys",
      ],
      "Formed in the 1970s": [
        "The Cars",
        "Aerosmith",
        "The Cure",
        "Electric Light Orchestra",
      ],
      'Name Includes "the"': [
        "The Cars",
        "New Kids on the Block",
        "The Cure",
        "The Trashmen",
      ],
    },
    hint: "Region, Decade, Name",
    title: "Bands",
  },
  {
    groups: {
      "Super Bowl Champion": [
        "Aaron Donald",
        "Joe Greene",
        "Matthew Stafford",
        "Johnny Unitas",
      ],
      "Defensive Player of the Year": [
        "Aaron Donald",
        "Joe Greene",
        "J. J. Watt",
        "Alan Page",
      ],
      "Active in the 21st Century": [
        "Aaron Donald",
        "J. J. Watt",
        "Matthew Stafford",
        "LaDainian Tomlinson",
      ],
    },
    hint: "Ring, DPOY, Century",
    title: "Football",
  },
];

let week44: Week = [
  {
    groups: {
      "Doesn't Touch the Equator": [
        "Oceania",
        "Antarctica",
        "North America",
        "Europe",
      ],
      "Doesn't Contain G7": [
        "Oceania",
        "Antarctica",
        "South America",
        "Africa",
      ],
      "Touches the Pacific Ocean": [
        "Oceania",
        "North America",
        "South America",
        "Asia",
      ],
    },
    hint: "Equator, G7, Pacific",
    title: "Continents",
  },
  {
    groups: {
      Irish: [
        "Saoirse Ronan",
        "Jessie Buckley",
        "Domnhall Gleeson",
        "Barry Keoghan",
      ],
      Female: [
        "Saoirse Ronan",
        "Jessie Buckley",
        "Julie Walters",
        "Viola Davis",
      ],
      "Appeared in Brooklyn": [
        "Saoirse Ronan",
        "Domnhall Gleeson",
        "Julie Walters",
        "Jim Broadbent",
      ],
    },
    hint: "Nationality, Gender, Brooklyn",
    title: "Actors",
  },
  {
    groups: {
      "From an Animated Film": [
        "Can You Feel the Love Tonight",
        "Colors of the Wind",
        "Circle of Life",
        "When She Loved Me",
      ],
      "Won Best Original Song Oscar": [
        "Can You Feel the Love Tonight",
        "Colors of the Wind",
        "I'm Gonna Love Me Again",
        "Naatu Naatu",
      ],
      "By Elton John": [
        "Can You Feel the Love Tonight",
        "Circle of Life",
        "I'm Gonna Love Me Again",
        "Tiny Dancer",
      ],
    },
    hint: "Disney/Pixar, Academy, Elton",
    title: "Songs",
  },
  {
    groups: {
      Primate: ["Indri", "Ring-tailed Lemur", "Western Gorilla", "Mandrill"],
      "Native to Madagascar": [
        "Indri",
        "Ring-tailed Lemur",
        "Madagascar Fish Eagle",
        "Fossa",
      ],
      "Critically Endangered": [
        "Indri",
        "Western Gorilla",
        "Madagascar Fish Eagle",
        "Vaquita",
      ],
    },
    hint: "Order, Country, Status",
    title: "Animals",
  },
  {
    groups: {
      "Pixar Film": ["Up", "Inside Out", "Cars", "A Bug's Life"],
      "Won Best Animated Feature Oscar": [
        "Up",
        "Inside Out",
        "Rango",
        "The Boy and the Heron",
      ],
      "One-Word Title": ["Up", "Cars", "Rango", "Anastasia"],
    },
    hint: "Studio, Academy, Title",
    title: "Movies",
  },
  {
    groups: {
      "Born in Georgia": [
        "Ray Charles",
        "Blind Willie McTell",
        "Little Richard",
        "Luke Bryan",
      ],
      "Blind or Visually Impaired": [
        "Ray Charles",
        "Blind Willie McTell",
        "Stevie Wonder",
        "Andrea Bocelli",
      ],
      "Grammy Lifetime Achievement Award": [
        "Ray Charles",
        "Little Richard",
        "Stevie Wonder",
        "Patsy Cline",
      ],
    },
    hint: "State, Vision, Grammy",
    title: "Musicians",
  },
  {
    groups: {
      "Played for Braves": [
        "Freddie Freeman",
        "Ronald Acuña Jr.",
        "Fred McGriff",
        "Andruw Jones",
      ],
      "Most Valuable Player Winner": [
        "Freddie Freeman",
        "Ronald Acuña Jr.",
        "Justin Morneau",
        "Ken Griffey Jr.",
      ],
      "First Baseman": [
        "Freddie Freeman",
        "Fred McGriff",
        "Justin Morneau",
        "John Olerud",
      ],
    },
    hint: "Team, MVP, Position",
    title: "Baseball",
  },
];

let week45: Week = [
  {
    groups: {
      "Gas Giant": ["Saturn", "Jupiter", "Uranus", "Neptune"],
      "Classical Planet": ["Saturn", "Jupiter", "Mars", "Mercury"],
      "Name has <7 Letters": ["Saturn", "Uranus", "Mars", "Earth"],
    },
    hint: "Gas, Classical, Letters",
    title: "Planets",
  },
  {
    groups: {
      "Appeared in The Big Lebowski": [
        "Philip Seymour Hoffman",
        "Julianne Moore",
        "John Goodman",
        "Tara Reid",
      ],
      "Appeared in Boogie Nights": [
        "Philip Seymour Hoffman",
        "Julianne Moore",
        "Burt Reynolds",
        "Heather Graham",
      ],
      Male: [
        "Philip Seymour Hoffman",
        "John Goodman",
        "Burt Reynolds",
        "Robin Williams",
      ],
    },
    hint: "Coens, PTA, Gender",
    title: "Actors",
  },
  {
    groups: {
      'Title Contains "Love"': [
        "Love to Love You Baby",
        "Love You Like a Love Song",
        "Baby Love",
        "Love Story",
      ],
      'Title Contains "You"': [
        "Love to Love You Baby",
        "Love You Like a Love Song",
        "Baby It's You",
        "You Really Got Me",
      ],
      'Title Contains "Baby"': [
        "Love to Love You Baby",
        "Baby Love",
        "Baby It's You",
        "Baby Got Back",
      ],
    },
    hint: "Love, You, Baby",
    title: "Songs",
  },
  {
    groups: {
      "Name Starts With D": ["Donkey", "Deer", "Dog", "Dugong"],
      "Has Hooves": ["Donkey", "Deer", "Sheep", "Giraffe"],
      Domesticated: ["Donkey", "Dog", "Sheep", "Chicken"],
    },
    hint: "Name, Feet, Farm",
    title: "Animals",
  },
  {
    groups: {
      "Name Includes Number(s)": [
        "60 Minutes",
        "Hawaii Five-O",
        "3rd Rock from the Sun",
        "21 Jump Street",
      ],
      "Originally Aired on CBS": [
        "60 Minutes",
        "Hawaii Five-O",
        "Everybody Loves Raymond",
        "The Good Wife",
      ],
      "On the Air in 2000": [
        "60 Minutes",
        "3rd Rock from the Sun",
        "Everybody Loves Raymond",
        "King of the Hill",
      ],
    },
    hint: "Name, Network, Y2K",
    title: "TV Shows",
  },
  {
    groups: {
      'Name Includes "Boys"': [
        "Beastie Boys",
        "Backstreet Boys",
        "Pet Shop Boys",
        "Vengaboys",
      ],
      "Debuted in the 1980s": [
        "Beastie Boys",
        "Pet Shop Boys",
        "Guns N' Roses",
        "The Smiths",
      ],
      American: ["Beastie Boys", "Backstreet Boys", "Guns N' Roses", "NSYNC"],
    },
    hint: "Name, Decade, Nationality",
    title: "Bands",
  },
  {
    groups: {
      "Named Paul": [
        "Paul Pierce",
        "Paul Silas",
        "Paul Millsap",
        "Paul Arizin",
      ],
      "Played for the Celtics": [
        "Paul Pierce",
        "Paul Silas",
        "Kendrick Perkins",
        "John Havlicek",
      ],
      "Played in the 21st Century": [
        "Paul Pierce",
        "Paul Millsap",
        "Kendrick Perkins",
        "Carlos Boozer",
      ],
    },
    hint: "Name, Team, Century",
    title: "Basketball",
  },
];

let week46: Week = [
  {
    groups: {
      "In Asia": ["India", "Malaysia", "China", "Thailand"],
      "Commonwealth Member": ["India", "Malaysia", "United Kingdom", "Canada"],
      "Nuclear-Armed State": ["India", "China", "United Kingdom", "France"],
    },
    hint: "Continent, Commonwealth, Arsenal",
    title: "Countries",
  },
  {
    groups: {
      "Appeared in Star Wars": [
        "Andy Serkis",
        "Oscar Isaac",
        "Christopher Lee",
        "Daisy Ridley",
      ],
      "Appeared in MCU": [
        "Andy Serkis",
        "Oscar Isaac",
        "Martin Freeman",
        "Florence Pugh",
      ],
      "Appeared in Hobbit/LOTR": [
        "Andy Serkis",
        "Christopher Lee",
        "Martin Freeman",
        "Elijah Wood",
      ],
    },
    hint: "Lukas, Lee, Tolkien",
    title: "Actors",
  },
  {
    groups: {
      "Title Starts With S": [
        "Sweet Child o' Mine",
        "She's Always a Woman",
        "Smells Like Teen Spirit",
        "Superstition",
      ],
      "Apostrophe(s) in Title": [
        "Sweet Child o' Mine",
        "She's Always a Woman",
        "Don't Stop Believin'",
        "Can't Help Falling in Love",
      ],
      "By a Band": [
        "Sweet Child o' Mine",
        "Smells Like Teen Spirit",
        "Don't Stop Believin'",
        "Bohemian Rhapsody",
      ],
    },
    hint: "Initial, Punctuation, Group",
    title: "Songs",
  },
  {
    groups: {
      Nocturnal: ["Sugar Glider", "Red Fox", "Tawny Frogmouth", "Kiwi"],
      Mammal: ["Sugar Glider", "Red Fox", "Kangaroo", "Elephant"],
      "Native to Australia": [
        "Sugar Glider",
        "Tawny Frogmouth",
        "Kangaroo",
        "Emu",
      ],
    },
    hint: "Night, Class, Continent",
    title: "Animals",
  },
  {
    groups: {
      "Two-Word Title": [
        "Toy Story",
        "National Treasure",
        "Jurassic Park",
        "Swept Away",
      ],
      "Released by Disney": [
        "Toy Story",
        "National Treasure",
        "Fantasia",
        "The Black Cauldron",
      ],
      "National Film Registry": [
        "Toy Story",
        "Jurassic Park",
        "Fantasia",
        "Titanic",
      ],
    },
    hint: "Words, Studio, Preservation",
    title: "Movies",
  },
  {
    groups: {
      "Born in Tennessee": [
        "Dolly Parton",
        "Chet Atkins",
        "Aretha Franklin",
        "Justin Timberlake",
      ],
      "Country Music Hall of Famer": [
        "Dolly Parton",
        "Chet Atkins",
        "Willie Nelson",
        "Hank Williams",
      ],
      "Kennedy Center Honoree": [
        "Dolly Parton",
        "Aretha Franklin",
        "Willie Nelson",
        "Stevie Wonder",
      ],
    },
    hint: "State, HOF, Kennedy",
    title: "Musicians",
  },
  {
    groups: {
      "Heisman Trophy Winner": [
        "Marcus Allen",
        "Barry Sanders",
        "Bo Jackson",
        "Tim Tebow",
      ],
      "10,000 NFL Rushing Yards": [
        "Marcus Allen",
        "Barry Sanders",
        "Marshawn Lynch",
        "Curtis Martin",
      ],
      "Played for Raiders": [
        "Marcus Allen",
        "Bo Jackson",
        "Marshawn Lynch",
        "Rich Gannon",
      ],
    },
    hint: "Trophy, Yardage, Team",
    title: "Football",
  },
];

let week47: Week = [
  {
    groups: {
      "Named After a Roman Number": [
        "September",
        "December",
        "November",
        "October",
      ],
      "First Month of a Season": ["September", "December", "June", "March"],
      "Has 30 Days": ["September", "November", "June", "April"],
    },
    hint: "Numeral, Season, Days",
    title: "Months",
  },
  {
    groups: {
      "Appeared in Stranger Things": [
        "Sadie Sink",
        "Winona Ryder",
        "Finn Wolfhard",
        "David Harbour",
      ],
      Female: ["Sadie Sink", "Winona Ryder", "Jenna Ortega", "Amanda Seyfried"],
      "Born in 21st Century": [
        "Sadie Sink",
        "Finn Wolfhard",
        "Jenna Ortega",
        "Louis Partridge",
      ],
    },
    hint: "Duffers, Gender, Age",
    title: "Actors",
  },
  {
    groups: {
      "Title is a Question": [
        "What Was I Made For?",
        "Where Did Our Love Go",
        "Are You Gonna Be My Girl",
        "Who Are You",
      ],
      "Female Vocalist": [
        "What Was I Made For?",
        "Where Did Our Love Go",
        "Vampire",
        "Edge of Seventeen",
      ],
      "Released in the 21st Century": [
        "What Was I Made For?",
        "Are You Gonna Be My Girl",
        "Vampire",
        "Someone You Loved",
      ],
    },
    hint: "Title, Gender, Century",
    title: "Songs",
  },
  {
    groups: {
      "Aquatic / Semi-Aquatic": [
        "Oyster",
        "Sea Snake",
        "Sea Turtle",
        "Asian Water Monitor",
      ],
      "No Legs": ["Oyster", "Sea Snake", "Common Garden Snail", "Inchworm"],
      "Has Shell": ["Oyster", "Sea Turtle", "Common Garden Snail", "Armadillo"],
    },
    hint: "Water, Legs, Armour",
    title: "Animals",
  },
  {
    groups: {
      'Name Includes "Show"': [
        "The Andy Griffith Show",
        "The Chris Isaak Show",
        "That '70s Show",
        "The Morning Show",
      ],
      "Named After Star": [
        "The Andy Griffith Show",
        "The Chris Isaak Show",
        "Newhart",
        "Reba",
      ],
      "Debuted in the 20th Century": [
        "The Andy Griffith Show",
        "That '70s Show",
        "Newhart",
        "The Twilight Zone",
      ],
    },
    hint: "Show, Namesake, Century",
    title: "TV Shows",
  },
  {
    groups: {
      'Name Includes "Band"': [
        "The Steve Miller Band",
        "Dave Matthews Band",
        "The Band",
        "Little River Band",
      ],
      "Named After a Member": [
        "The Steve Miller Band",
        "Dave Matthews Band",
        "The Jimi Hendrix Experience",
        "Sade",
      ],
      "Formed in the 1960s": [
        "The Steve Miller Band",
        "The Band",
        "The Jimi Hendrix Experience",
        "The Byrds",
      ],
    },
    hint: "Band, Namesake, Decade",
    title: "Bands",
  },
  {
    groups: {
      "Rookie of the Year": [
        "Ryan Howard",
        "Ichiro Suzuki",
        "Dontrelle Willis",
        "Nomar Garciaparra",
      ],
      "Most Valuable Player": [
        "Ryan Howard",
        "Ichiro Suzuki",
        "Jimmy Rollins",
        "Joey Votto",
      ],
      "World Series Champion": [
        "Ryan Howard",
        "Dontrelle Willis",
        "Jimmy Rollins",
        "Chase Utley",
      ],
    },
    hint: "ROY, MVP, WS",
    title: "Baseball",
  },
];

let week48: Week = [
  {
    groups: {
      "Born in Poland": [
        "Marie Curie",
        "Kazimierz Fajans",
        "Nicolaus Copernicus",
        "Casimir Funk",
      ],
      "Studied Radioactivity": [
        "Marie Curie",
        "Kazimierz Fajans",
        "Lise Meitner",
        "Henri Becquerel",
      ],
      "Has an Element Named After Them": [
        "Marie Curie",
        "Nicolaus Copernicus",
        "Lise Meitner",
        "Dmitri Mendeleev",
      ],
    },
    hint: "Country, Radiation, Element",
    title: "Scientists",
  },
  {
    groups: {
      "Tony Award Winner": [
        "Cynthia Nixon",
        "Kristin Chenoweth",
        "Idina Menzel",
        "Denzel Washington",
      ],
      "Emmy Winner": [
        "Cynthia Nixon",
        "Kristin Chenoweth",
        "Julia Louis-Dreyfus",
        "Jon Hamm",
      ],
      "Born in New York City": [
        "Cynthia Nixon",
        "Idina Menzel",
        "Julia Louis-Dreyfus",
        "Timothée Chalamet",
      ],
    },
    hint: "Broadway, Television, City",
    title: "Actors",
  },
  {
    groups: {
      "By The Rolling Stones": [
        "Jumpin' Jack Flash",
        "Angie",
        "Gimme Shelter",
        "Paint It Black",
      ],
      "Title Includes a Person's Name": [
        "Jumpin' Jack Flash",
        "Angie",
        "Layla",
        "Roxanne",
      ],
      "Featured in a Martin Scorsese Film": [
        "Jumpin' Jack Flash",
        "Gimme Shelter",
        "Layla",
        "Rags to Riches",
      ],
    },
    hint: "Jagger, Name, Scorsese",
    title: "Songs",
  },
  {
    groups: {
      "Name Includes a Color": [
        "Blue Morpho",
        "Golden Lion Tamarin",
        "Purple Sea Urchin",
        "Red Panda",
      ],
      "Found in South America": [
        "Blue Morpho",
        "Golden Lion Tamarin",
        "Goliath Birdeater",
        "Vicuña",
      ],
      Invertebrate: [
        "Blue Morpho",
        "Purple Sea Urchin",
        "Goliath Birdeater",
        "Giant Pacific Octopus",
      ],
    },
    hint: "Color, Continent, Spine",
    title: "Animals",
  },
  {
    groups: {
      "Directed by James Cameron": [
        "Terminator 2: Judgment Day",
        "Aliens",
        "The Terminator",
        "True Lies",
      ],
      "Won Best Visual Effects Oscar": [
        "Terminator 2: Judgment Day",
        "Aliens",
        "Tenet",
        "Gravity",
      ],
      "Features Time Travel": [
        "Terminator 2: Judgment Day",
        "The Terminator",
        "Tenet",
        "Back to the Future",
      ],
    },
    hint: "Director, Effects, Time",
    title: "Movies",
  },
  {
    groups: {
      "Born in New Orleans": [
        "Louis Armstrong",
        "Wynton Marsalis",
        "Lil Wayne",
        "Fats Domino",
      ],
      Trumpeter: [
        "Louis Armstrong",
        "Wynton Marsalis",
        "Herb Alpert",
        "Chris Botti",
      ],
      "Had Billboard Hot 100 #1 Hit(s)": [
        "Louis Armstrong",
        "Lil Wayne",
        "Herb Alpert",
        "Whitney Houston",
      ],
    },
    hint: "City, Instrument, Billboard",
    title: "Musicians",
  },
  {
    groups: {
      "Played at UCLA": [
        "Russell Westbrook",
        "Zach LaVine",
        "Baron Davis",
        "Kareem Abdul-Jabbar",
      ],
      "Olympic Gold Medalist": [
        "Russell Westbrook",
        "Zach LaVine",
        "Klay Thompson",
        "LeBron James",
      ],
      "Born in California": [
        "Russell Westbrook",
        "Baron Davis",
        "Klay Thompson",
        "Paul Pierce",
      ],
    },
    hint: "Bruins, Olympics, Birthplace",
    title: "Basketball",
  },
];

let week49: Week = [
  {
    groups: {
      "In Europe": ["Berlin", "Paris", "Brussels", "Vienna"],
      "Hosted the Summer Olympics": ["Berlin", "Paris", "Beijing", "Tokyo"],
      "Name Starts With B": ["Berlin", "Brussels", "Beijing", "Bangkok"],
    },
    hint: "Continent, Olympics, Name",
    title: "Capitals",
  },
  {
    groups: {
      "Appeared in Film(s) Directed by Steven Spielberg": [
        "Ben Kingsley",
        "Richard Dreyfuss",
        "Ralph Fiennes",
        "Tom Hanks",
      ],
      "Born in the 1940s": [
        "Ben Kingsley",
        "Richard Dreyfuss",
        "Lynn Redgrave",
        "Robert De Niro",
      ],
      "Born in the UK": [
        "Ben Kingsley",
        "Ralph Fiennes",
        "Lynn Redgrave",
        "Hugh Grant",
      ],
    },
    hint: "Director, Decade, Country",
    title: "Actors",
  },
  {
    groups: {
      "Title Includes a Day of the Week": [
        "Another Saturday Night",
        "Monday, Monday",
        "Saturday Night's Alright for Fighting",
        "Sunday Bloody Sunday",
      ],
      "Released in the 1960s": [
        "Another Saturday Night",
        "Monday, Monday",
        "Respect",
        "Good Vibrations",
      ],
      "By a Solo Artist": [
        "Another Saturday Night",
        "Saturday Night's Alright for Fighting",
        "Respect",
        "Rolling in the Deep",
      ],
    },
    hint: "Name, Decade, Solo",
    title: "Songs",
  },
  {
    groups: {
      Extinct: ["Woolly Mammoth", "American Mastodon", "Bali Tiger", "Dodo"],
      "Has Tusks": [
        "Woolly Mammoth",
        "American Mastodon",
        "Babirusa",
        "Warthog",
      ],
      "Native to Asia": [
        "Woolly Mammoth",
        "Bali Tiger",
        "Babirusa",
        "Snow Leopard",
      ],
    },
    hint: "Status, Tusks, Continent",
    title: "Animals",
  },
  {
    groups: {
      "Based on a Comic Book": [
        "The Flash",
        "The Walking Dead",
        "Smallville",
        "The Sandman",
      ],
      "Premiered in the 2010s": [
        "The Flash",
        "The Walking Dead",
        "Jane the Virgin",
        "Fleabag",
      ],
      "Aired on The CW": [
        "The Flash",
        "Smallville",
        "Jane the Virgin",
        "Supernatural",
      ],
    },
    hint: "Comics, Decade, Network",
    title: "TV Shows",
  },
  {
    groups: {
      "Performed at Woodstock": [
        "Santana",
        "Blood, Sweat & Tears",
        "Grateful Dead",
        "The Who",
      ],
      "Won Album of the Year Grammy": [
        "Santana",
        "Blood, Sweat & Tears",
        "Toto",
        "Fleetwood Mac",
      ],
      "Formed in California": ["Santana", "Grateful Dead", "Toto", "Weezer"],
    },
    hint: "Woodstock, Grammy, California",
    title: "Bands",
  },
  {
    groups: {
      "Played Tight End": [
        "Travis Kelce",
        "Tony Gonzalez",
        "Kyle Rudolph",
        "Jimmy Graham",
      ],
      "Played for the Chiefs": [
        "Travis Kelce",
        "Tony Gonzalez",
        "Brady Quinn",
        "Derrick Thomas",
      ],
      "Born in Ohio": [
        "Travis Kelce",
        "Kyle Rudolph",
        "Brady Quinn",
        "Jason Kelce",
      ],
    },
    hint: "Position, Team, State",
    title: "Football",
  },
];

let week50: Week = [
  {
    groups: {
      "String Instrument": ["Erhu", "Sitar", "Bass", "Violin"],
      "Originated in Asia": ["Erhu", "Sitar", "Gong", "Bansuri"],
      "Name Has Four Letters": ["Erhu", "Bass", "Gong", "Tuba"],
    },
    hint: "Strings, Continent, Name",
    title: "Instruments",
  },
  {
    groups: {
      "Appeared in The Dark Knight Trilogy": [
        "Cillian Murphy",
        "Aidan Gillen",
        "Christian Bale",
        "Michael Caine",
      ],
      "Born in Ireland": [
        "Cillian Murphy",
        "Aidan Gillen",
        "Colin Farrell",
        "Pierce Brosnan",
      ],
      "Born in the 1970s": [
        "Cillian Murphy",
        "Christian Bale",
        "Colin Farrell",
        "Reese Witherspoon",
      ],
    },
    hint: "Batman, Country, Decade",
    title: "Actors",
  },
  {
    groups: {
      "Released in the 1980s": [
        "Faith",
        "Karma Chameleon",
        "Thriller",
        "Livin' on a Prayer",
      ],
      "By a British Artist": [
        "Faith",
        "Karma Chameleon",
        "Yesterday",
        "Common People",
      ],
      "One Word Title": ["Faith", "Yesterday", "Thriller", "Vogue"],
    },
    hint: "Decade, Nationality, Title",
    title: "Songs",
  },
  {
    groups: {
      Bird: ["Ostrich", "African Grey Parrot", "Emperor Penguin", "Bald Eagle"],
      "Native to Africa": [
        "Ostrich",
        "African Grey Parrot",
        "Meerkat",
        "Egyptian Fruit Bat",
      ],
      "Cannot Fly": ["Ostrich", "Emperor Penguin", "Meerkat", "Koala"],
    },
    hint: "Class, Continent, Flight",
    title: "Animals",
  },
  {
    groups: {
      "Set in New York City": [
        "Annie Hall",
        "West Side Story",
        "Taxi Driver",
        "Ghostbusters",
      ],
      "Won Best Picture Oscar": [
        "Annie Hall",
        "West Side Story",
        "Rocky",
        "Gladiator",
      ],
      "Released in the 1970s": ["Annie Hall", "Taxi Driver", "Rocky", "Jaws"],
    },
    hint: "City, Academy, Decade",
    title: "Movies",
  },
  {
    groups: {
      "Died at Age 27": [
        "Jimi Hendrix",
        "Janis Joplin",
        "Brian Jones",
        "Amy Winehouse",
      ],
      "Born in the United States": [
        "Jimi Hendrix",
        "Janis Joplin",
        "Chuck Berry",
        "Frank Sinatra",
      ],
      "Primarily a Guitarist": [
        "Jimi Hendrix",
        "Brian Jones",
        "Chuck Berry",
        "Eric Clapton",
      ],
    },
    hint: "27 Club, Nationality, Instrument",
    title: "Musicians",
  },
  {
    groups: {
      "Hit 500+ Career Home Runs": [
        "Manny Ramirez",
        "Eddie Murray",
        "David Ortiz",
        "Mickey Mantle",
      ],
      "Played for the Dodgers": [
        "Manny Ramirez",
        "Eddie Murray",
        "Pedro Martinez",
        "Sandy Koufax",
      ],
      "Born in the Dominican Republic": [
        "Manny Ramirez",
        "David Ortiz",
        "Pedro Martinez",
        "Vladimir Guerrero Sr.",
      ],
    },
    hint: "Power, Team, Nationality",
    title: "Baseball",
  },
];

let week51: Week = [
  {
    groups: {
      "Atomic Number Is Even": ["Oxygen", "Carbon", "Helium", "Iron"],
      "Symbol Has One Letter": ["Oxygen", "Carbon", "Hydrogen", "Phosphorus"],
      "Gas at Room Temperature": ["Oxygen", "Helium", "Hydrogen", "Chlorine"],
    },
    hint: "Atomic Number, Symbol, State",
    title: "Elements",
  },
  {
    groups: {
      "Appeared in Inglourious Basterds": [
        "Til Schweiger",
        "Diane Kruger",
        "Brad Pitt",
        "Daniel Brühl",
      ],
      "Born in Germany": [
        "Til Schweiger",
        "Diane Kruger",
        "Thomas Kretschmann",
        "Jürgen Prochnow",
      ],
      "Born in the 1960s": [
        "Til Schweiger",
        "Brad Pitt",
        "Thomas Kretschmann",
        "Nicolas Cage",
      ],
    },
    hint: "Inglourious, Nationality, Decade",
    title: "Actors",
  },
  {
    groups: {
      "By a Canadian Artist": [
        "One Week",
        "Summer of '69",
        "Ironic",
        "Heart of Gold",
      ],
      "Title Includes a Number": [
        "One Week",
        "Summer of '69",
        "1979",
        "99 Luftballons",
      ],
      "Released in the 1990s": [
        "One Week",
        "Ironic",
        "1979",
        "Losing My Religion",
      ],
    },
    hint: "Nationality, Name, Decade",
    title: "Songs",
  },
  {
    groups: {
      Reptile: [
        "Gila Monster",
        "Puff Adder",
        "Snapping Turtle",
        "Galápagos Tortoise",
      ],
      Venomous: [
        "Gila Monster",
        "Puff Adder",
        "Black Widow Spider",
        "Blue-Ringed Octopus",
      ],
      "Native to North America": [
        "Gila Monster",
        "Snapping Turtle",
        "Black Widow Spider",
        "Pronghorn",
      ],
    },
    hint: "Class, Venom, Continent",
    title: "Animals",
  },
  {
    groups: {
      "Animated Series": [
        "Spawn",
        "The Ricky Gervais Show",
        "Daria",
        "BoJack Horseman",
      ],
      "Premiered on HBO": [
        "Spawn",
        "The Ricky Gervais Show",
        "The Sopranos",
        "Game of Thrones",
      ],
      "Premiered in the 1990s": [
        "Spawn",
        "Daria",
        "The Sopranos",
        "Twin Peaks",
      ],
    },
    hint: "Cartoon, Network, Decade",
    title: "TV Shows",
  },
  {
    groups: {
      "Formed in Australia": [
        "Wolfmother",
        "The Cat Empire",
        "Empire of the Sun",
        "INXS",
      ],
      "Name Includes an Animal": [
        "Wolfmother",
        "The Cat Empire",
        "Cage the Elephant",
        "Eagles",
      ],
      "Formed in the 2000s": [
        "Wolfmother",
        "Empire of the Sun",
        "Cage the Elephant",
        "The Killers",
      ],
    },
    hint: "Nationality, Name, Decade",
    title: "Bands",
  },
  {
    groups: {
      "Played for the Lakers": [
        "Vlade Divac",
        "Luka Dončić",
        "George Mikan",
        "Michael Cooper",
      ],
      "Born in Europe": [
        "Vlade Divac",
        "Luka Dončić",
        "Arvydas Sabonis",
        "Tony Parker",
      ],
      "Played Center": [
        "Vlade Divac",
        "George Mikan",
        "Arvydas Sabonis",
        "Alonzo Mourning",
      ],
    },
    hint: "Team, Continent, Position",
    title: "Basketball",
  },
];

let week52: Week = [
  {
    groups: {
      "Odd Number": ["9", "25", "21", "7"],
      "Perfect Square": ["9", "25", "36", "16"],
      "Multiple of 3": ["9", "21", "36", "12"],
    },
    hint: "Parity, Squares, Divisibility",
    title: "Numbers",
  },
  {
    groups: {
      "Appeared in The Grand Budapest Hotel": [
        "F. Murray Abraham",
        "Jeff Goldblum",
        "Harvey Keitel",
        "Tilda Swinton",
      ],
      "Born in Pennsylvania": [
        "F. Murray Abraham",
        "Jeff Goldblum",
        "Shirley Jones",
        "Kevin Bacon",
      ],
      "Born in the 1930s": [
        "F. Murray Abraham",
        "Harvey Keitel",
        "Shirley Jones",
        "Jack Nicholson",
      ],
    },
    hint: "Budapest, State, Decade",
    title: "Actors",
  },
  {
    groups: {
      "Title Includes a Food or Drink": [
        "Candy Shop",
        "Banana Pancakes",
        "Gin and Juice",
        "American Pie",
      ],
      "Released in the 2000s": [
        "Candy Shop",
        "Banana Pancakes",
        "In Da Club",
        "Chasing Cars",
      ],
      "By a Hip-Hop Artist": [
        "Candy Shop",
        "Gin and Juice",
        "In Da Club",
        "Rapper's Delight",
      ],
    },
    hint: "Menu, Decade, Genre",
    title: "Songs",
  },
  {
    groups: {
      Amphibian: [
        "Fire Salamander",
        "Common Frog",
        "Axolotl",
        "Poison Dart Frog",
      ],
      "Native to Europe": [
        "Fire Salamander",
        "Common Frog",
        "Red Squirrel",
        "European Honey Bee",
      ],
      "Has a Tail as an Adult": [
        "Fire Salamander",
        "Axolotl",
        "Red Squirrel",
        "Ring-Tailed Lemur",
      ],
    },
    hint: "Class, Continent, Tail",
    title: "Animals",
  },
  {
    groups: {
      "Directed by Alfred Hitchcock": [
        "Strangers on a Train",
        "Rear Window",
        "Psycho",
        "The Birds",
      ],
      "Released in the 1950s": [
        "Strangers on a Train",
        "Rear Window",
        "12 Angry Men",
        "Singin' in the Rain",
      ],
      "Black-and-White": [
        "Strangers on a Train",
        "Psycho",
        "12 Angry Men",
        "The Elephant Man",
      ],
    },
    hint: "Director, Decade, Color",
    title: "Movies",
  },
  {
    groups: {
      "Drums are Primary Instrument": [
        "Ringo Starr",
        "Phil Collins",
        "Buddy Rich",
        "Travis Barker",
      ],
      "Born in England": ["Ringo Starr", "Phil Collins", "Elton John", "Adele"],
      "Born Before 1950": [
        "Ringo Starr",
        "Buddy Rich",
        "Elton John",
        "Bob Marley",
      ],
    },
    hint: "Instrument, Nationality, Age",
    title: "Musicians",
  },
  {
    groups: {
      "Played Running Back": [
        "Emmitt Smith",
        "Tony Dorsett",
        "Edgerrin James",
        "Walter Payton",
      ],
      "Played for the Cowboys": [
        "Emmitt Smith",
        "Tony Dorsett",
        "Michael Irvin",
        "Troy Aikman",
      ],
      "Born in Florida": [
        "Emmitt Smith",
        "Edgerrin James",
        "Michael Irvin",
        "Warren Sapp",
      ],
    },
    hint: "Position, Team, State",
    title: "Football",
  },
];

let week53: Week = [
  {
    groups: {
      "In Africa": ["Mali", "Ethiopia", "Senegal", "Egypt"],
      Landlocked: ["Mali", "Ethiopia", "Switzerland", "Nepal"],
      "French Is an Official Language": [
        "Mali",
        "Senegal",
        "Switzerland",
        "Canada",
      ],
    },
    hint: "Continent, Landlocked, Language",
    title: "Countries",
  },
  {
    groups: {
      "Appeared in Beetlejuice Film(s)": [
        "Michael Keaton",
        "Catherine O'Hara",
        "Winona Ryder",
        "Monica Bellucci",
      ],
      "Born in the 1950s": [
        "Michael Keaton",
        "Catherine O'Hara",
        "John Travolta",
        "Gary Oldman",
      ],
      "Born in the United States": [
        "Michael Keaton",
        "Winona Ryder",
        "John Travolta",
        "Leonardo DiCaprio",
      ],
    },
    hint: "Film, Decade, Country",
    title: "Actors",
  },
  {
    groups: {
      "By Elton John": [
        "Goodbye Yellow Brick Road",
        "Blue Eyes",
        "Rocket Man",
        "Sacrifice",
      ],
      "Title Includes a Color": [
        "Goodbye Yellow Brick Road",
        "Blue Eyes",
        "Black Dog",
        "Purple Rain",
      ],
      "Released in the 1970s": [
        "Goodbye Yellow Brick Road",
        "Rocket Man",
        "Black Dog",
        "Hotel California",
      ],
    },
    hint: "Artist, Title, Decade",
    title: "Songs",
  },
  {
    groups: {
      Fish: ["Great White Shark", "Clownfish", "Piranha", "Goldfish"],
      "Lives in Saltwater": [
        "Great White Shark",
        "Clownfish",
        "Box Jellyfish",
        "Starfish",
      ],
      "Dangerous to Humans": [
        "Great White Shark",
        "Piranha",
        "Box Jellyfish",
        "Black Mamba",
      ],
    },
    hint: "Class, Water, Danger",
    title: "Animals",
  },
  {
    groups: {
      "Aired on ABC": ["Ugly Betty", "Lost", "Spin City", "Roseanne"],
      "Premiered in the 2000s": ["Ugly Betty", "Lost", "Mad Men", "The Office"],
      "Set in New York City": [
        "Ugly Betty",
        "Spin City",
        "Mad Men",
        "Seinfeld",
      ],
    },
    hint: "Network, Decade, City",
    title: "TV Shows",
  },
  {
    groups: {
      "Formed in England": ["Queen", "Oasis", "The Police", "The Beatles"],
      "Has a One-Word Name": ["Queen", "Oasis", "Ramones", "Nirvana"],
      "Formed in the 1970s": [
        "Queen",
        "The Police",
        "Ramones",
        "Talking Heads",
      ],
    },
    hint: "Country, Name, Decade",
    title: "Bands",
  },
  {
    groups: {
      "Named World Series MVP": [
        "Bob Gibson",
        "Randy Johnson",
        "David Eckstein",
        "Reggie Jackson",
      ],
      "Primarily Played Pitcher": [
        "Bob Gibson",
        "Randy Johnson",
        "Dizzy Dean",
        "Nolan Ryan",
      ],
      "Played for the Cardinals": [
        "Bob Gibson",
        "David Eckstein",
        "Dizzy Dean",
        "Ozzie Smith",
      ],
    },
    hint: "Award, Position, Team",
    title: "Baseball",
  },
];

let week54: Week = [
  {
    groups: {
      "First Released in the 1980s": [
        "Super Mario Bros.",
        "Contra",
        "Q*bert",
        "Missile Command",
      ],
      "Developed in Japan": [
        "Super Mario Bros.",
        "Contra",
        "Sonic the Hedgehog",
        "Resident Evil",
      ],
      "Title Includes a Character's Name": [
        "Super Mario Bros.",
        "Q*bert",
        "Sonic the Hedgehog",
        "Max Payne",
      ],
    },
    hint: "Decade, Country, Name",
    title: "Video Games",
  },
  {
    groups: {
      "Appeared in No Country for Old Men": [
        "Tommy Lee Jones",
        "Woody Harrelson",
        "Josh Brolin",
        "Javier Bardem",
      ],
      "Born in Texas": [
        "Tommy Lee Jones",
        "Woody Harrelson",
        "Rip Torn",
        "Owen Wilson",
      ],
      "Appeared in Men in Black Film(s)": [
        "Tommy Lee Jones",
        "Josh Brolin",
        "Rip Torn",
        "Will Smith",
      ],
    },
    hint: "Coens, State, Aliens",
    title: "Actors",
  },
  {
    groups: {
      "Title Includes Body Part(s)": [
        "Eye of the Tiger",
        "Brown Eyed Girl",
        "Heart-Shaped Box",
        "Hips Don't Lie",
      ],
      "Released Before 1990": [
        "Eye of the Tiger",
        "Brown Eyed Girl",
        "Sweet Home Alabama",
        "Paint It Black",
      ],
      "By an American Band": [
        "Eye of the Tiger",
        "Heart-Shaped Box",
        "Sweet Home Alabama",
        "Mr. Brightside",
      ],
    },
    hint: "Name, Era, Nationality",
    title: "Songs",
  },
  {
    groups: {
      Insect: [
        "Leafcutter Ant",
        "Japanese Giant Hornet",
        "Blue Morpho Butterfly",
        "Japanese Beetle",
      ],
      "Lives in a Colony": [
        "Leafcutter Ant",
        "Japanese Giant Hornet",
        "Vampire Bat",
        "Naked Mole-Rat",
      ],
      "Native to South America": [
        "Leafcutter Ant",
        "Blue Morpho Butterfly",
        "Vampire Bat",
        "Jaguar",
      ],
    },
    hint: "Class, Society, Continent",
    title: "Animals",
  },
  {
    groups: {
      "Runs Over Three Hours": [
        "Gone with the Wind",
        "Lagaan",
        "The Green Mile",
        "Seven Samurai",
      ],
      "Set Primarily in the USA": [
        "Gone with the Wind",
        "The Green Mile",
        "Django Unchained",
        "The Shining",
      ],
      "Set in the 19th Century": [
        "Gone with the Wind",
        "Lagaan",
        "Django Unchained",
        "The Prestige",
      ],
    },
    hint: "Runtime, Country, Century",
    title: "Movies",
  },
  {
    groups: {
      "Bass is Primary Instrument": [
        "Roger Waters",
        "Mark Hoppus",
        "John Paul Jones",
        "Adam Clayton",
      ],
      "Sang Lead Vocals": [
        "Roger Waters",
        "Mark Hoppus",
        "Robert Plant",
        "Axl Rose",
      ],
      "Active in the 1960s": [
        "Roger Waters",
        "John Paul Jones",
        "Robert Plant",
        "Charlie Watts",
      ],
    },
    hint: "Instrument, Vocals, Decade",
    title: "Musicians",
  },
  {
    groups: {
      "Played at UNC": [
        "Vince Carter",
        "Danny Green",
        "Sam Perkins",
        "Rasheed Wallace",
      ],
      "Played for the Raptors": [
        "Vince Carter",
        "Danny Green",
        "Kyle Lowry",
        "Antonio Davis",
      ],
      "Olympic Gold Medallist": [
        "Vince Carter",
        "Sam Perkins",
        "Kyle Lowry",
        "David Robinson",
      ],
    },
    hint: "College, Team, Medal",
    title: "Basketball",
  },
];

let week55: Week = [
  {
    groups: {
      "Played Before 1950": ["Monopoly", "Backgammon", "Scrabble", "Go"],
      "Uses Dice": ["Monopoly", "Backgammon", "Trouble", "Settlers of Catan"],
      "Invented in the USA": [
        "Monopoly",
        "Scrabble",
        "Trouble",
        "Connect Four",
      ],
    },
    hint: "Age, Dice, Country",
    title: "Board Games",
  },
  {
    groups: {
      "Appeared in Love Actually": [
        "Alan Rickman",
        "Bill Nighy",
        "Chiwetel Ejiofor",
        "Liam Neeson",
      ],
      "Appeared in Harry Potter Film(s)": [
        "Alan Rickman",
        "Bill Nighy",
        "Helena Bonham Carter",
        "Robbie Coltrane",
      ],
      "Born in London": [
        "Alan Rickman",
        "Chiwetel Ejiofor",
        "Helena Bonham Carter",
        "Naomie Harris",
      ],
    },
    hint: "Christmas, Wizards, City",
    title: "Actors",
  },
  {
    groups: {
      "Title Includes a Day of the Week": [
        "Pleasant Valley Sunday",
        "Ruby Tuesday",
        "Manic Monday",
        "Friday I'm in Love",
      ],
      "Released in the 1960s": [
        "Pleasant Valley Sunday",
        "Ruby Tuesday",
        "Light My Fire",
        "A Whiter Shade of Pale",
      ],
      "By a Band from Los Angeles": [
        "Pleasant Valley Sunday",
        "Manic Monday",
        "Light My Fire",
        "Californication",
      ],
    },
    hint: "Day, Decade, City",
    title: "Songs",
  },
  {
    groups: {
      Domesticated: ["Yak", "Domestic Goat", "Shire Horse", "Alpaca"],
      "Has Horns": ["Yak", "Domestic Goat", "Cape Buffalo", "Bighorn Sheep"],
      "Adults Weigh Over 200 kg": [
        "Yak",
        "Shire Horse",
        "Cape Buffalo",
        "Polar Bear",
      ],
    },
    hint: "Farm, Headgear, Weight",
    title: "Animals",
  },
  {
    groups: {
      "Premiered in the 1980s": [
        "Family Matters",
        "Perfect Strangers",
        "Murder, She Wrote",
        "Miami Vice",
      ],
      "Set in Chicago": [
        "Family Matters",
        "Perfect Strangers",
        "Chicago Fire",
        "Shameless (US)",
      ],
      "Ran for More Than 200 Episodes": [
        "Family Matters",
        "Murder, She Wrote",
        "Chicago Fire",
        "Gunsmoke",
      ],
    },
    hint: "Decade, City, Longevity",
    title: "TV Shows",
  },
  {
    groups: {
      "Formed in Canada": [
        "Arcade Fire",
        "Metric",
        "Bachman-Turner Overdrive",
        "Sum 41",
      ],
      "Has Had Female Member(s)": [
        "Arcade Fire",
        "Metric",
        "The Corrs",
        "Garbage",
      ],
      "Includes Siblings": [
        "Arcade Fire",
        "Bachman-Turner Overdrive",
        "The Corrs",
        "Bee Gees",
      ],
    },
    hint: "Country, Members, Family",
    title: "Bands",
  },
  {
    groups: {
      "Played Linebacker": [
        "Clay Matthews III",
        "Ray Nitschke",
        "Junior Seau",
        "Dick Butkus",
      ],
      "Played for the Packers": [
        "Clay Matthews III",
        "Ray Nitschke",
        "Willie Wood",
        "Bart Starr",
      ],
      "Played College Football at USC": [
        "Clay Matthews III",
        "Junior Seau",
        "Willie Wood",
        "Ronnie Lott",
      ],
    },
    hint: "Position, Team, College",
    title: "Football",
  },
];

let week56: Week = [
  {
    groups: {
      "Located in a National Capital": [
        "Washington Monument",
        "Brandenburg Gate",
        "Tokyo Tower",
        "Lincoln Memorial",
      ],
      "Completed Before 1900": [
        "Washington Monument",
        "Brandenburg Gate",
        "Cologne Cathedral",
        "Leaning Tower of Pisa",
      ],
      "Taller Than 100 Meters": [
        "Washington Monument",
        "Tokyo Tower",
        "Cologne Cathedral",
        "Empire State Building",
      ],
    },
    hint: "Capital, Age, Height",
    title: "Landmarks",
  },
  {
    groups: {
      "Appeared in Ghostbusters (1984)": [
        "Dan Aykroyd",
        "Rick Moranis",
        "Bill Murray",
        "Sigourney Weaver",
      ],
      "Born in Canada": [
        "Dan Aykroyd",
        "Rick Moranis",
        "Mike Myers",
        "Michael J. Fox",
      ],
      "Former SNL Cast Member": [
        "Dan Aykroyd",
        "Bill Murray",
        "Mike Myers",
        "Eddie Murphy",
      ],
    },
    hint: "Ghosts, Nationality, Sketch",
    title: "Actors",
  },
  {
    groups: {
      "Title Includes a Weather Word": [
        "Heat Waves",
        "Snow on the Beach",
        "Riders on the Storm",
        "Ain't No Sunshine",
      ],
      "Released in the 2020s": [
        "Heat Waves",
        "Snow on the Beach",
        "I Ain't Worried",
        "As It Was",
      ],
      "By a Band": [
        "Heat Waves",
        "Riders on the Storm",
        "I Ain't Worried",
        "Africa",
      ],
    },
    hint: "Weather, Decade, Group",
    title: "Songs",
  },
  {
    groups: {
      "Native to Asia": [
        "Giant Panda",
        "Malayan Tapir",
        "Clouded Leopard",
        "Indian Rhinoceros",
      ],
      "Has Black-and-White Coloring": [
        "Giant Panda",
        "Malayan Tapir",
        "Black-and-White Colobus",
        "King Penguin",
      ],
      "Climbs Trees": [
        "Giant Panda",
        "Clouded Leopard",
        "Black-and-White Colobus",
        "Coati",
      ],
    },
    hint: "Continent, Coloring, Trees",
    title: "Animals",
  },
  {
    groups: {
      "Released in the 1980s": [
        "Children of a Lesser God",
        "Big",
        "Rain Man",
        "The Breakfast Club",
      ],
      "Directed by a Woman": [
        "Children of a Lesser God",
        "Big",
        "Monster",
        "Clueless",
      ],
      "Featured Oscar-Winning Performance(s)": [
        "Children of a Lesser God",
        "Rain Man",
        "Monster",
        "Forrest Gump",
      ],
    },
    hint: "Decade, Director, Academy",
    title: "Movies",
  },
  {
    groups: {
      "Recorded for Motown": [
        "Smokey Robinson",
        "Mary Wells",
        "Gladys Knight",
        "Marvin Gaye",
      ],
      "Born in Michigan": [
        "Smokey Robinson",
        "Mary Wells",
        "Bob Seger",
        "Madonna",
      ],
      "Namesake of Own Band": [
        "Smokey Robinson",
        "Gladys Knight",
        "Bob Seger",
        "Tom Petty",
      ],
    },
    hint: "Label, State, Band",
    title: "Musicians",
  },
  {
    groups: {
      "Played in the Negro Leagues": [
        "Larry Doby",
        "Cool Papa Bell",
        "Satchel Paige",
        "Josh Gibson",
      ],
      "Played Center Field": [
        "Larry Doby",
        "Cool Papa Bell",
        "Kenny Lofton",
        "Duke Snider",
      ],
      "Played for the Cleveland Indians": [
        "Larry Doby",
        "Satchel Paige",
        "Kenny Lofton",
        "Bob Feller",
      ],
    },
    hint: "League, Position, Team",
    title: "Baseball",
  },
];

let week57: Week = [
  {
    groups: {
      Conifer: [
        "Tamarack",
        "Dawn Redwood",
        "Eastern White Pine",
        "Norway Spruce",
      ],
      Deciduous: ["Tamarack", "Dawn Redwood", "Sugar Maple", "English Oak"],
      "Native to North America": [
        "Tamarack",
        "Eastern White Pine",
        "Sugar Maple",
        "Southern Magnolia",
      ],
    },
    hint: "Cones, Leaves, Continent",
    title: "Trees",
  },
  {
    groups: {
      "Appeared in Goodfellas": [
        "Lorraine Bracco",
        "Paul Sorvino",
        "Michael Imperioli",
        "Ray Liotta",
      ],
      "Born in Brooklyn": [
        "Lorraine Bracco",
        "Paul Sorvino",
        "Steve Buscemi",
        "Adam Sandler",
      ],
      "Appeared in The Sopranos": [
        "Lorraine Bracco",
        "Michael Imperioli",
        "Steve Buscemi",
        "James Gandolfini",
      ],
    },
    hint: "Wiseguys, Borough, Tony",
    title: "Actors",
  },
  {
    groups: {
      "Title Includes a Number": [
        "2112",
        "Revolution 9",
        "Nine Lives",
        "Seven Nation Army",
      ],
      "Runs Longer Than Five Minutes": [
        "2112",
        "Revolution 9",
        "Wish You Were Here",
        "November Rain",
      ],
      "Title Track of an Album": [
        "2112",
        "Nine Lives",
        "Wish You Were Here",
        "Back in Black",
      ],
    },
    hint: "Name, Length, Album",
    title: "Songs",
  },
  {
    groups: {
      "Has Webbed Feet": [
        "Atlantic Puffin",
        "Brown Pelican",
        "Snow Goose",
        "Mute Swan",
      ],
      "Eats Fish": [
        "Atlantic Puffin",
        "Brown Pelican",
        "Beluga Whale",
        "Common Kingfisher",
      ],
      "Lives in the Arctic": [
        "Atlantic Puffin",
        "Snow Goose",
        "Beluga Whale",
        "Musk Ox",
      ],
    },
    hint: "Feet, Food, Habitat",
    title: "Animals",
  },
  {
    groups: {
      "Set in Los Angeles": [
        "Bosch",
        "The Rockford Files",
        "Transparent",
        "The Fresh Prince of Bel-Air",
      ],
      "Main Character Is a Detective": [
        "Bosch",
        "The Rockford Files",
        "Jessica Jones",
        "Prime Suspect",
      ],
      "Premiered on a Streaming Service": [
        "Bosch",
        "Transparent",
        "Jessica Jones",
        "The Crown",
      ],
    },
    hint: "City, Sleuth, Platform",
    title: "TV Shows",
  },
  {
    groups: {
      "Formed in Scotland": [
        "Texas",
        "Wet Wet Wet",
        "Bay City Rollers",
        "Franz Ferdinand",
      ],
      "Formed in the 1980s": ["Texas", "Wet Wet Wet", "Asia", "R.E.M."],
      "Name Includes a Place Name": [
        "Texas",
        "Bay City Rollers",
        "Asia",
        "Boston",
      ],
    },
    hint: "Country, Decade, Name",
    title: "Bands",
  },
  {
    groups: {
      "Played in the ABA": [
        "George Gervin",
        "Artis Gilmore",
        "Charlie Scott",
        "Julius Erving",
      ],
      "Played for the Spurs": [
        "George Gervin",
        "Artis Gilmore",
        "Avery Johnson",
        "Sean Elliott",
      ],
      "Played Guard": [
        "George Gervin",
        "Charlie Scott",
        "Avery Johnson",
        "Reggie Miller",
      ],
    },
    hint: "League, Team, Position",
    title: "Basketball",
  },
];

let week58: Week = [
  {
    groups: {
      "Borders the Pacific Ocean": ["Alaska", "Hawaii", "California", "Oregon"],
      "Became a State After 1900": [
        "Alaska",
        "Hawaii",
        "Arizona",
        "New Mexico",
      ],
      "Name Ends with the Letter A": [
        "Alaska",
        "California",
        "Arizona",
        "Florida",
      ],
    },
    hint: "Coast, Age, Spelling",
    title: "States",
  },
  {
    groups: {
      "Appeared in Casino": [
        "Robert De Niro",
        "James Woods",
        "Frank Vincent",
        "Sharon Stone",
      ],
      "Born in the 1940s": [
        "Robert De Niro",
        "James Woods",
        "Al Pacino",
        "Harrison Ford",
      ],
      "Of Italian Descent": [
        "Robert De Niro",
        "Frank Vincent",
        "Al Pacino",
        "John Travolta",
      ],
    },
    hint: "Film, Decade, Heritage",
    title: "Actors",
  },
  {
    groups: {
      "Title Includes a Person's Name": [
        "Gloria",
        "Billie Jean",
        "Jolene",
        "Hey Jude",
      ],
      "Released in the 1980s": [
        "Gloria",
        "Billie Jean",
        "Like a Virgin",
        "Beat It",
      ],
      "Performed by a Woman": ["Gloria", "Jolene", "Like a Virgin", "Respect"],
    },
    hint: "Name, Decade, Gender",
    title: "Songs",
  },
  {
    groups: {
      "Native to Africa": [
        "African Fish Eagle",
        "Lion",
        "Egyptian Fruit Bat",
        "Giraffe",
      ],
      "Is a Carnivore": [
        "African Fish Eagle",
        "Lion",
        "Bald Eagle",
        "Grey Wolf",
      ],
      "Can Fly": [
        "African Fish Eagle",
        "Egyptian Fruit Bat",
        "Bald Eagle",
        "Monarch Butterfly",
      ],
    },
    hint: "Continent, Diet, Flight",
    title: "Animals",
  },
  {
    groups: {
      "Directed by Martin Scorsese": [
        "The Age of Innocence",
        "Taxi Driver",
        "Cape Fear",
        "The Last Temptation of Christ",
      ],
      "Set in New York City": [
        "The Age of Innocence",
        "Taxi Driver",
        "Men in Black",
        "Breakfast at Tiffany's",
      ],
      "Released in the 1990s": [
        "The Age of Innocence",
        "Cape Fear",
        "Men in Black",
        "Jurassic Park",
      ],
    },
    hint: "Director, City, Decade",
    title: "Movies",
  },
  {
    groups: {
      "Born in the United Kingdom": [
        "Marc Bolan",
        "Eric Clapton",
        "Dusty Springfield",
        "Adele",
      ],
      "Plays Guitar": [
        "Marc Bolan",
        "Eric Clapton",
        "Jimi Hendrix",
        "Bruce Springsteen",
      ],
      "Died Before 2000": [
        "Marc Bolan",
        "Dusty Springfield",
        "Jimi Hendrix",
        "Frank Sinatra",
      ],
    },
    hint: "Nationality, Instrument, Passing",
    title: "Musicians",
  },
  {
    groups: {
      "Played Quarterback": [
        "Troy Aikman",
        "Tony Romo",
        "Joe Montana",
        "Dan Marino",
      ],
      "Played for the Cowboys": [
        "Troy Aikman",
        "Tony Romo",
        "Emmitt Smith",
        "Dez Bryant",
      ],
      "NFL Champion": [
        "Troy Aikman",
        "Joe Montana",
        "Emmitt Smith",
        "Jerry Rice",
      ],
    },
    hint: "Position, Team, Rings",
    title: "Football",
  },
];

let week59: Week = [
  {
    groups: {
      "Grows on Trees": ["Avocado", "Date", "Black Cherry", "Peach"],
      "Is a Berry (Botanically)": ["Avocado", "Date", "Blueberry", "Kiwifruit"],
      "Native to the Americas": [
        "Avocado",
        "Black Cherry",
        "Blueberry",
        "Pineapple",
      ],
    },
    hint: "Tree, Botany, Origin",
    title: "Fruits",
  },
  {
    groups: {
      "Appeared in Pulp Fiction": [
        "Ving Rhames",
        "John Travolta",
        "Christopher Walken",
        "Samuel L. Jackson",
      ],
      "Born in the 1950s": [
        "Ving Rhames",
        "John Travolta",
        "John Turturro",
        "Tom Hanks",
      ],
      "Born in New York City": [
        "Ving Rhames",
        "Christopher Walken",
        "John Turturro",
        "Robert Downey Jr.",
      ],
    },
    hint: "Film, Decade, City",
    title: "Actors",
  },
  {
    groups: {
      "Title Includes a Color": [
        "Brown Sugar",
        "Black Water",
        "Yellow",
        "Purple Rain",
      ],
      "Released in the 1970s": [
        "Brown Sugar",
        "Black Water",
        "Bohemian Rhapsody",
        "Hotel California",
      ],
      "By a British Artist or Band": [
        "Brown Sugar",
        "Yellow",
        "Bohemian Rhapsody",
        "Wonderwall",
      ],
    },
    hint: "Title, Decade, Nationality",
    title: "Songs",
  },
  {
    groups: {
      "Native to Australia": [
        "Tawny Frogmouth",
        "Kookaburra",
        "Sugar Glider",
        "Frilled Lizard",
      ],
      "Is a Bird": [
        "Tawny Frogmouth",
        "Kookaburra",
        "Great Horned Owl",
        "American Robin",
      ],
      "Is Nocturnal": [
        "Tawny Frogmouth",
        "Sugar Glider",
        "Great Horned Owl",
        "Raccoon",
      ],
    },
    hint: "Continent, Feathers, Night",
    title: "Animals",
  },
  {
    groups: {
      "Premiered in the 1990s": [
        "Will & Grace",
        "Law & Order",
        "Frasier",
        "The X-Files",
      ],
      "Set in New York City": [
        "Will & Grace",
        "Law & Order",
        "30 Rock",
        "Mad Men",
      ],
      "Is a Sitcom": ["Will & Grace", "Frasier", "30 Rock", "Modern Family"],
    },
    hint: "Decade, City, Genre",
    title: "TV Shows",
  },
  {
    groups: {
      "Formed in England": ["Traffic", "The Kinks", "Queen", "Depeche Mode"],
      "Formed in the 1960s": [
        "Traffic",
        "The Kinks",
        "Steppenwolf",
        "The Beach Boys",
      ],
      "Has a One-Word Name": ["Traffic", "Queen", "Steppenwolf", "Nirvana"],
    },
    hint: "Country, Decade, Name",
    title: "Bands",
  },
  {
    groups: {
      "Played Shortstop": [
        "Nomar Garciaparra",
        "Johnny Pesky",
        "Derek Jeter",
        "Ozzie Smith",
      ],
      "Played for the Red Sox": [
        "Nomar Garciaparra",
        "Johnny Pesky",
        "David Ortiz",
        "Carl Yastrzemski",
      ],
      "Born in the 1970s": [
        "Nomar Garciaparra",
        "Derek Jeter",
        "David Ortiz",
        "Todd Helton",
      ],
    },
    hint: "Position, Team, Decade",
    title: "Baseball",
  },
];

let week60: Week = [
  {
    groups: {
      "In Africa": ["Congo", "Nile", "Orange River", "Zambezi"],
      "Longer Than 4,000 km": ["Congo", "Nile", "Amazon", "Yangtze"],
      "Empties into the Atlantic Ocean": [
        "Congo",
        "Orange River",
        "Amazon",
        "Rhine",
      ],
    },
    hint: "Continent, Length, Mouth",
    title: "Rivers",
  },
  {
    groups: {
      "Appeared in One Flew Over the Cuckoo's Nest": [
        "Jack Nicholson",
        "Danny DeVito",
        "Christopher Lloyd",
        "Brad Dourif",
      ],
      "Born in New Jersey": [
        "Jack Nicholson",
        "Danny DeVito",
        "Robert Blake",
        "Joe Pesci",
      ],
      "Born in the 1930s": [
        "Jack Nicholson",
        "Christopher Lloyd",
        "Robert Blake",
        "Clint Eastwood",
      ],
    },
    hint: "Film, State, Decade",
    title: "Actors",
  },
  {
    groups: {
      "Title Includes a Place Name": [
        "Galveston",
        "Viva Las Vegas",
        "Africa",
        "Hotel California",
      ],
      "Performed by a Solo Artist": [
        "Galveston",
        "Viva Las Vegas",
        "Thriller",
        "Bad Romance",
      ],
      "Title Is a Single Word": ["Galveston", "Africa", "Thriller", "Creep"],
    },
    hint: "Place, Solo, Length",
    title: "Songs",
  },
  {
    groups: {
      "Is a Mammal": ["Manatee", "Bottlenose Dolphin", "Elephant", "Lion"],
      "Lives in the Ocean": [
        "Manatee",
        "Bottlenose Dolphin",
        "Green Sea Turtle",
        "Great White Shark",
      ],
      "Is an Herbivore": [
        "Manatee",
        "Elephant",
        "Green Sea Turtle",
        "Galapagos Tortoise",
      ],
    },
    hint: "Class, Habitat, Diet",
    title: "Animals",
  },
  {
    groups: {
      "Directed by Steven Spielberg": [
        "Jaws",
        "Close Encounters of the Third Kind",
        "Jurassic Park",
        "E.T. the Extra-Terrestrial",
      ],
      "Released in the 1970s": [
        "Jaws",
        "Close Encounters of the Third Kind",
        "The Godfather",
        "Star Wars",
      ],
      "Based on a Novel": [
        "Jaws",
        "Jurassic Park",
        "The Godfather",
        "The Shining",
      ],
    },
    hint: "Director, Decade, Source",
    title: "Movies",
  },
  {
    groups: {
      "Plays the Piano": [
        "Harry Connick Jr.",
        "Billy Joel",
        "Sarah McLachlan",
        "Elton John",
      ],
      "Born in the United States": [
        "Harry Connick Jr.",
        "Billy Joel",
        "Kurt Cobain",
        "Jimi Hendrix",
      ],
      "Born in the 1960s": [
        "Harry Connick Jr.",
        "Sarah McLachlan",
        "Kurt Cobain",
        "Bono",
      ],
    },
    hint: "Instrument, Nationality, Decade",
    title: "Musicians",
  },
  {
    groups: {
      "Played Center": [
        "Bill Walton",
        "Kareem Abdul-Jabbar",
        "Robert Parish",
        "Patrick Ewing",
      ],
      "Played at UCLA": [
        "Bill Walton",
        "Kareem Abdul-Jabbar",
        "Sidney Wicks",
        "Reggie Miller",
      ],
      "Played for the Celtics": [
        "Bill Walton",
        "Robert Parish",
        "Sidney Wicks",
        "Larry Bird",
      ],
    },
    hint: "Position, College, Team",
    title: "Basketball",
  },
];

let week61: Week = [
  {
    groups: {
      "Is a Volcano": [
        "Mount Kenya",
        "Mount Cameroon",
        "Cotopaxi",
        "Mount St. Helens",
      ],
      "In Africa": [
        "Mount Kenya",
        "Mount Cameroon",
        "Mount Stanley",
        "Table Mountain",
      ],
      "Over 5,000 m Tall": [
        "Mount Kenya",
        "Cotopaxi",
        "Mount Stanley",
        "Everest",
      ],
    },
    hint: "Lava, Continent, Height",
    title: "Mountains",
  },
  {
    groups: {
      "Appeared in The Dark Knight": [
        "Michael Caine",
        "Cillian Murphy",
        "Gary Oldman",
        "Aaron Eckhart",
      ],
      "Appeared in Inception": [
        "Michael Caine",
        "Cillian Murphy",
        "Tom Hardy",
        "Leonardo DiCaprio",
      ],
      "Born in England": [
        "Michael Caine",
        "Gary Oldman",
        "Tom Hardy",
        "Idris Elba",
      ],
    },
    hint: "Wayne, Brain, Nationality",
    title: "Actors",
  },
  {
    groups: {
      "Released in the 1990s": [
        "I Don't Want to Miss a Thing",
        "Waterfalls",
        "My Heart Will Go On",
        "Wonderwall",
      ],
      "By an American Artist": [
        "I Don't Want to Miss a Thing",
        "Waterfalls",
        "Eye of the Tiger",
        "Respect",
      ],
      "Written for a Movie": [
        "I Don't Want to Miss a Thing",
        "My Heart Will Go On",
        "Eye of the Tiger",
        "Skyfall",
      ],
    },
    hint: "Decade, Nationality, Soundtrack",
    title: "Songs",
  },
  {
    groups: {
      "Native to Africa": [
        "Nile Crocodile",
        "Leopard Tortoise",
        "Hippopotamus",
        "Giraffe",
      ],
      "Is a Reptile": [
        "Nile Crocodile",
        "Leopard Tortoise",
        "Green Anaconda",
        "Komodo Dragon",
      ],
      "Lives in Water": [
        "Nile Crocodile",
        "Hippopotamus",
        "Green Anaconda",
        "Sea Otter",
      ],
    },
    hint: "Continent, Class, Habitat",
    title: "Animals",
  },
  {
    groups: {
      "Fantasy or Sci-Fi Series": [
        "Game of Thrones",
        "The Witcher",
        "Westworld",
        "Stranger Things",
      ],
      "Based on a Book or Book Series": [
        "Game of Thrones",
        "The Witcher",
        "Big Little Lies",
        "Bridgerton",
      ],
      "Aired on HBO": [
        "Game of Thrones",
        "Westworld",
        "Big Little Lies",
        "The Sopranos",
      ],
    },
    hint: "Genre, Source, Network",
    title: "TV Shows",
  },
  {
    groups: {
      "Formed in England": [
        "The Who",
        "Herman's Hermits",
        "Radiohead",
        "Spice Girls",
      ],
      "Formed in the 1960s": [
        "The Who",
        "Herman's Hermits",
        "The Doors",
        "The Jackson 5",
      ],
      "Rock Band": ["The Who", "Radiohead", "The Doors", "Nirvana"],
    },
    hint: "Country, Decade, Genre",
    title: "Bands",
  },
  {
    groups: {
      "Played Quarterback": [
        "Bart Starr",
        "Lynn Dickey",
        "Joe Namath",
        "Dan Marino",
      ],
      "Played for the Packers": [
        "Bart Starr",
        "Lynn Dickey",
        "Reggie White",
        "Sterling Sharpe",
      ],
      "Super Bowl Champion": [
        "Bart Starr",
        "Joe Namath",
        "Reggie White",
        "Emmitt Smith",
      ],
    },
    hint: "Position, Team, Ring",
    title: "Football",
  },
];

let week62: Week = [
  {
    groups: {
      "Silicate Mineral": ["Emerald", "Jade", "Amethyst", "Tiger's Eye"],
      "Green in Color": ["Emerald", "Jade", "Alexandrite", "Malachite"],
      "Traditional Birthstone": [
        "Emerald",
        "Amethyst",
        "Alexandrite",
        "Diamond",
      ],
    },
    hint: "Compound, Color, Month",
    title: "Gemstones",
  },
  {
    groups: {
      "Appeared in Harry Potter Film(s)": [
        "Daniel Radcliffe",
        "Rupert Grint",
        "Alan Rickman",
        "Ralph Fiennes",
      ],
      "Born in the 1980s": [
        "Daniel Radcliffe",
        "Rupert Grint",
        "Riz Ahmed",
        "Chris Hemsworth",
      ],
      "Born in London": [
        "Daniel Radcliffe",
        "Alan Rickman",
        "Riz Ahmed",
        "Daniel Day-Lewis",
      ],
    },
    hint: "Franchise, Decade, City",
    title: "Actors",
  },
  {
    groups: {
      "Released in the 1960s": [
        "My Girl",
        "The Tracks of My Tears",
        "I Want to Hold Your Hand",
        "Gimme Shelter",
      ],
      "Recorded on the Motown Label": [
        "My Girl",
        "The Tracks of My Tears",
        "I'll Be There",
        "Cruisin'",
      ],
      "Billboard Hot 100 #1 Hit": [
        "My Girl",
        "I Want to Hold Your Hand",
        "I'll Be There",
        "Rolling in the Deep",
      ],
    },
    hint: "Decade, Label, Chart",
    title: "Songs",
  },
  {
    groups: {
      "Is a Rodent": ["Capybara", "Chinchilla", "Beaver", "Red Squirrel"],
      "Native to South America": [
        "Capybara",
        "Chinchilla",
        "Giant Otter",
        "Llama",
      ],
      "Is Semi-Aquatic": ["Capybara", "Beaver", "Giant Otter", "Platypus"],
    },
    hint: "Order, Continent, Habitat",
    title: "Animals",
  },
  {
    groups: {
      "Won Best Picture Oscar": [
        "Braveheart",
        "Forrest Gump",
        "Argo",
        "One Battle After Another",
      ],
      "Released in the 20th Century": [
        "Braveheart",
        "Forrest Gump",
        "Apollo 13",
        "The Matrix",
      ],
      "Based on a True Story": [
        "Braveheart",
        "Argo",
        "Apollo 13",
        "The Social Network",
      ],
    },
    hint: "Academy, Century, Source",
    title: "Movies",
  },
  {
    groups: {
      "Primarily a Country Artist": [
        "Waylon Jennings",
        "George Strait",
        "Dolly Parton",
        "Garth Brooks",
      ],
      "Born in Texas": [
        "Waylon Jennings",
        "George Strait",
        "Janis Joplin",
        "Beyoncé",
      ],
      "Released Debut Album Before 1980": [
        "Waylon Jennings",
        "Dolly Parton",
        "Janis Joplin",
        "Stevie Wonder",
      ],
    },
    hint: "Genre, State, Debut",
    title: "Musicians",
  },
  {
    groups: {
      "Hit 500 or More Career Home Runs": [
        "Mickey Mantle",
        "Gary Sheffield",
        "Willie Mays",
        "Eddie Murray",
      ],
      "Played for the New York Yankees": [
        "Mickey Mantle",
        "Gary Sheffield",
        "Don Mattingly",
        "Bernie Williams",
      ],
      "Was Named League MVP": [
        "Mickey Mantle",
        "Willie Mays",
        "Don Mattingly",
        "Kirk Gibson",
      ],
    },
    hint: "Power, Team, MVP",
    title: "Baseball",
  },
];

let block1: Block = [
  {
    groups: {
      "In Europe": ["Vistula", "Volga", "Seine", "Po"],
      "Longer Than 1,000 km": ["Vistula", "Volga", "Nile", "Amazon"],
      "Flows Through National Capital(s)": [
        "Vistula",
        "Seine",
        "Nile",
        "Potomac",
      ],
    },
    hint: "Continent, Length, Capital",
    title: "Rivers",
  },
  {
    groups: {
      "In Africa": ["Kenya", "Uganda", "Mozambique", "Nigeria"],
      "Touches Equator": ["Kenya", "Uganda", "Indonesia", "Ecuador"],
      "Touches the Indian Ocean": [
        "Kenya",
        "Mozambique",
        "Indonesia",
        "Australia",
      ],
    },
    hint: "Continent, Latitude, Ocean",
    title: "Countries",
  },
  {
    groups: {
      Physicist: ["Max Planck", "Niels Bohr", "Heinrich Hertz", "Isaac Newton"],
      "Nobel Prize Winner": [
        "Max Planck",
        "Niels Bohr",
        "Otto Hahn",
        "Alexander Fleming",
      ],
      German: [
        "Max Planck",
        "Heinrich Hertz",
        "Otto Hahn",
        "Justus von Liebig",
      ],
    },
    hint: "Discipline, Prize, Nationality",
    title: "Scientists",
  },
  {
    groups: {
      British: ["Iron Maiden", "The Police", "Black Sabbath", "The Beatles"],
      "Formed in the 1970s": [
        "Iron Maiden",
        "The Police",
        "Van Halen",
        "The Ramones",
      ],
      "A Heavy Metal or Hard Rock Band": [
        "Iron Maiden",
        "Black Sabbath",
        "Van Halen",
        "Metallica",
      ],
    },
    hint: "Nationality, Decade, Genre",
    title: "Bands",
  },
  {
    groups: {
      "Released in the 1970s": [
        "Dire Straits",
        "The Dark Side of the Moon",
        "Ramones",
        "Hotel California",
      ],
      British: [
        "Dire Straits",
        "The Dark Side of the Moon",
        "Definitely Maybe",
        "OK Computer",
      ],
      "Debut Album": [
        "Dire Straits",
        "Ramones",
        "Definitely Maybe",
        "Appetite for Destruction",
      ],
    },
    hint: "Decade, Nationality, Debut",
    title: "Albums",
  },
  {
    groups: {
      Theropod: ["Tyrannosaurus", "Velociraptor", "Allosaurus", "Megalosaurus"],
      "Lived in the Cretaceous": [
        "Tyrannosaurus",
        "Velociraptor",
        "Triceratops",
        "Protoceratops",
      ],
      "Found in North America": [
        "Tyrannosaurus",
        "Allosaurus",
        "Triceratops",
        "Stegosaurus",
      ],
    },
    hint: "Biped, Period, Continent",
    title: "Dinosaurs",
  },
  {
    groups: {
      "Served in the 20th Century": [
        "Lyndon B. Johnson",
        "Franklin D. Roosevelt",
        "Richard Nixon",
        "Ronald Reagan",
      ],
      Democrat: [
        "Lyndon B. Johnson",
        "Franklin D. Roosevelt",
        "Martin Van Buren",
        "Andrew Jackson",
      ],
      "Former Vice President": [
        "Lyndon B. Johnson",
        "Richard Nixon",
        "Martin Van Buren",
        "John Adams",
      ],
    },
    hint: "Century, Party, VPOTUS",
    title: "US Presidents",
  },
  {
    groups: {
      "Lays Eggs": ["Kookaburra", "Platypus", "Bald Eagle", "Ostrich"],
      "Native to Australia": [
        "Kookaburra",
        "Platypus",
        "Flying Fox",
        "Kangaroo",
      ],
      "Can Fly": ["Kookaburra", "Bald Eagle", "Flying Fox", "Vampire Bat"],
    },
    hint: "Reproduction, Continent, Wings",
    title: "Animals",
  },
  {
    groups: {
      "Primarily Played Center": [
        "Marc Gasol",
        "Shaquille O'Neal",
        "Hakeem Olajuwon",
        "David Robinson",
      ],
      "Played for the Lakers": [
        "Marc Gasol",
        "Shaquille O'Neal",
        "Luka Doncic",
        "Magic Johnson",
      ],
      "Born Outside the United States": [
        "Marc Gasol",
        "Hakeem Olajuwon",
        "Luka Doncic",
        "Dirk Nowitzki",
      ],
    },
    hint: "Position, Team, Origin",
    title: "Basketball",
  },
  {
    groups: {
      "Primarily Played Pitcher": [
        "Cy Young",
        "Walter Johnson",
        "Pedro Martinez",
        "Nolan Ryan",
      ],
      "Debuted Before 1930": [
        "Cy Young",
        "Walter Johnson",
        "Tris Speaker",
        "Ty Cobb",
      ],
      "Played for the Red Sox": [
        "Cy Young",
        "Pedro Martinez",
        "Tris Speaker",
        "David Ortiz",
      ],
    },
    hint: "Position, Era, Team",
    title: "Baseball",
  },
  {
    groups: {
      "Directed by Steven Spielberg": [
        "Jurassic Park",
        "Schindler's List",
        "E.T. the Extra-Terrestrial",
        "Jaws",
      ],
      "Released in the 1990s": [
        "Jurassic Park",
        "Schindler's List",
        "The Matrix",
        "Titanic",
      ],
      "Science Fiction": [
        "Jurassic Park",
        "E.T. the Extra-Terrestrial",
        "The Matrix",
        "Blade Runner",
      ],
    },
    hint: "Director, Decade, Genre",
    title: "Movies",
  },
  {
    groups: {
      "Born in England": [
        "Warwick Davis",
        "Maggie Smith",
        "John Boyega",
        "Laurence Olivier",
      ],
      "Appeared in Harry Potter Film(s)": [
        "Warwick Davis",
        "Maggie Smith",
        "Domhnall Gleeson",
        "Robbie Coltrane",
      ],
      "Appeared in Star Wars Film(s)": [
        "Warwick Davis",
        "John Boyega",
        "Domhnall Gleeson",
        "Mark Hamill",
      ],
    },
    hint: "Nationality, Rowling, Lucas",
    title: "Actors",
  },
  {
    groups: {
      Venomous: ["Copperhead", "King Cobra", "Gila Monster", "Komodo Dragon"],
      "Is a Snake": ["Copperhead", "King Cobra", "Boa Constrictor", "Python"],
      "Native to the Americas": [
        "Copperhead",
        "Gila Monster",
        "Boa Constrictor",
        "American Alligator",
      ],
    },
    hint: "Poison, Serpent, Continent",
    title: "Reptiles",
  },
  {
    groups: {
      English: [
        "Charles Dickens",
        "Alfred Lord Tennyson",
        "George Orwell",
        "William Shakespeare",
      ],
      "Active in the 19th Century": [
        "Charles Dickens",
        "Alfred Lord Tennyson",
        "Leo Tolstoy",
        "Emily Dickinson",
      ],
      Novelist: [
        "Charles Dickens",
        "George Orwell",
        "Leo Tolstoy",
        "Ernest Hemingway",
      ],
    },
    hint: "Nationality, Century, Novels",
    title: "Authors",
  },
  {
    groups: {
      "Won French Open Singles": [
        "Roger Federer",
        "Rafael Nadal",
        "Ivan Lendl",
        "Thomas Muster",
      ],
      "Won Wimbledon Singles": [
        "Roger Federer",
        "Rafael Nadal",
        "Pete Sampras",
        "John McEnroe",
      ],
      "Right-Handed Player": [
        "Roger Federer",
        "Ivan Lendl",
        "Pete Sampras",
        "Andy Roddick",
      ],
    },
    hint: "Clay, Grass, Handedness",
    title: "Tennis",
  },
  {
    groups: {
      "Released in the 1980s": [
        "Like a Virgin",
        "Girls Just Want to Have Fun",
        "Billie Jean",
        "Don't Stop Believin'",
      ],
      "By a Solo Female Artist": [
        "Like a Virgin",
        "Girls Just Want to Have Fun",
        "Rolling in the Deep",
        "Chandelier",
      ],
      "Billboard Hot 100 #1 Hit": [
        "Like a Virgin",
        "Billie Jean",
        "Rolling in the Deep",
        "Hey Jude",
      ],
    },
    hint: "Decade, Artist, Chart",
    title: "Songs",
  },
  {
    groups: {
      "Animated Series": [
        "King of the Hill",
        "Beavis and Butt-Head",
        "The Simpsons",
        "Rick and Morty",
      ],
      "Premiered in the 1990s": [
        "King of the Hill",
        "Beavis and Butt-Head",
        "The X-Files",
        "Friends",
      ],
      "Aired on Fox": [
        "King of the Hill",
        "The Simpsons",
        "The X-Files",
        "House",
      ],
    },
    hint: "Animated, Decade, Network",
    title: "TV Shows",
  },
  {
    groups: {
      "Cannot Fly": ["African Penguin", "Ostrich", "Emperor Penguin", "Emu"],
      "Native to Africa": [
        "African Penguin",
        "Ostrich",
        "Great White Pelican",
        "African Grey Parrot",
      ],
      "Semi-Aquatic": [
        "African Penguin",
        "Emperor Penguin",
        "Great White Pelican",
        "Canada Goose",
      ],
    },
    hint: "Grounded, Continent, Water",
    title: "Birds",
  },
  {
    groups: {
      "Explored the Pacific Ocean": [
        "James Cook",
        "Francis Drake",
        "Louis Antoine de Bougainville",
        "Ferdinand Magellan",
      ],
      British: ["James Cook", "Francis Drake", "Mungo Park", "Walter Raleigh"],
      "Lived in the 18th Century": [
        "James Cook",
        "Louis Antoine de Bougainville",
        "Mungo Park",
        "Daniel Boone",
      ],
    },
    hint: "Ocean, Nationality, Century",
    title: "Explorers",
  },
  {
    groups: {
      "In Asia": [
        "Gobi Desert",
        "Taklamakan Desert",
        "Arabian Desert",
        "Thar Desert",
      ],
      "Cold Desert": [
        "Gobi Desert",
        "Taklamakan Desert",
        "Antarctic Polar Desert",
        "Patagonian Desert",
      ],
      "Over 1 Million km2": [
        "Gobi Desert",
        "Arabian Desert",
        "Antarctic Polar Desert",
        "Sahara",
      ],
    },
    hint: "Continent, Temperature, Size",
    title: "Deserts",
  },
  {
    groups: {
      "Track & Field Athlete": [
        "Jesse Owens",
        "Carl Lewis",
        "Emil Zatopek",
        "Usain Bolt",
      ],
      American: ["Jesse Owens", "Carl Lewis", "Mark Spitz", "Michael Phelps"],
      "Olympic Debut Before 1980": [
        "Jesse Owens",
        "Emil Zatopek",
        "Mark Spitz",
        "Nadia Comaneci",
      ],
    },
    hint: "Track, Nationality, Era",
    title: "Olympians",
  },
  {
    groups: {
      "Invented in the 19th Century": [
        "Morse Code",
        "Braille",
        "Barbed Wire",
        "Dynamite",
      ],
      "Used for Communication": [
        "Morse Code",
        "Braille",
        "Email",
        "World Wide Web",
      ],
      "American Inventor(s)": [
        "Morse Code",
        "Barbed Wire",
        "Email",
        "Airplane",
      ],
    },
    hint: "Century, Purpose, Nationality",
    title: "Inventions",
  },
  {
    groups: {
      "A Baroque Composer": [
        "George Frideric Handel",
        "Johann Sebastian Bach",
        "Claudio Monteverdi",
        "Arcangelo Corelli",
      ],
      "Born in Germany": [
        "George Frideric Handel",
        "Johann Sebastian Bach",
        "Richard Wagner",
        "Johannes Brahms",
      ],
      "Wrote Famous Operas": [
        "George Frideric Handel",
        "Claudio Monteverdi",
        "Richard Wagner",
        "Giuseppe Verdi",
      ],
    },
    hint: "Genre, Nationality, Opera",
    title: "Composers",
  },
  {
    groups: {
      Conifer: ["Pinyon Pine", "Coast Redwood", "Stone Pine", "Norway Spruce"],
      "Native to North America": [
        "Pinyon Pine",
        "Coast Redwood",
        "Black Walnut",
        "American Sycamore",
      ],
      "Produces Edible Nuts or Fruit": [
        "Pinyon Pine",
        "Stone Pine",
        "Black Walnut",
        "Olive",
      ],
    },
    hint: "Cones, Continent, Edible",
    title: "Trees",
  },
  {
    groups: {
      "Published by Nintendo": [
        "Super Mario Bros. 3",
        "The Legend of Zelda",
        "Super Mario Galaxy",
        "Mario Kart",
      ],
      "First Released in the 1980s": [
        "Super Mario Bros. 3",
        "The Legend of Zelda",
        "Mega Man",
        "Pac-Man",
      ],
      "A Platformer": [
        "Super Mario Bros. 3",
        "Super Mario Galaxy",
        "Mega Man",
        "Sonic the Hedgehog",
      ],
    },
    hint: "Company, Decade, Genre",
    title: "Video Games",
  },
  {
    groups: {
      "In the Mediterranean Sea": ["Cyprus", "Sicily", "Malta", "Ibiza"],
      "Larger Than 5,000 km2": ["Cyprus", "Sicily", "Sri Lanka", "Tasmania"],
      "Island Nation": ["Cyprus", "Malta", "Sri Lanka", "Barbados"],
    },
    hint: "Sea, Size, Sovereignty",
    title: "Islands",
  },
  {
    groups: {
      Dutch: [
        "Rembrandt",
        "Johannes Vermeer",
        "Vincent van Gogh",
        "Piet Mondrian",
      ],
      "Active in the 17th Century": [
        "Rembrandt",
        "Johannes Vermeer",
        "Artemisia Gentileschi",
        "Georges de La Tour",
      ],
      "Painted Famous Self-Portrait(s)": [
        "Rembrandt",
        "Vincent van Gogh",
        "Artemisia Gentileschi",
        "Frida Kahlo",
      ],
    },
    hint: "Nationality, Century, Self-portrait",
    title: "Painters",
  },
  {
    groups: {
      "Lived in Ancient Rome": [
        "Julius Caesar",
        "Scipio Africanus",
        "Tiberius Gracchus",
        "Virgil",
      ],
      "Military Commander": [
        "Julius Caesar",
        "Scipio Africanus",
        "Philip II of Macedon",
        "Napoleon",
      ],
      "Was Killed": [
        "Julius Caesar",
        "Tiberius Gracchus",
        "Philip II of Macedon",
        "Mahatma Gandhi",
      ],
    },
    hint: "Rome, Commander, Death",
    title: "Historical Figures",
  },
];

let block2: Block = [
  {
    groups: {
      Stratovolcano: [
        "Popocatépetl",
        "Mount Rainier",
        "Mount Vesuvius",
        "Mount Elbrus",
      ],
      "In the Ring of Fire": [
        "Popocatépetl",
        "Mount Rainier",
        "Parícutin",
        "Taupō",
      ],
      "Erupted in the 20th Century": [
        "Popocatépetl",
        "Mount Vesuvius",
        "Parícutin",
        "Mauna Loa",
      ],
    },
    hint: "Shape, Region, Century",
    title: "Volcanoes",
  },
  {
    groups: {
      "Born in Canada": [
        "Phil Hartman",
        "Norm Macdonald",
        "John Candy",
        "Michael J. Fox",
      ],
      "Former SNL Cast Member": [
        "Phil Hartman",
        "Norm Macdonald",
        "Chris Farley",
        "Eddie Murphy",
      ],
      "Died Before 2000": [
        "Phil Hartman",
        "John Candy",
        "Chris Farley",
        "James Dean",
      ],
    },
    hint: "Nationality, Sketch, Era",
    title: "Actors",
  },
  {
    groups: {
      "Fought in World War II": [
        "Battle of Midway",
        "Battle of the River Plate",
        "Battle of Iwo Jima",
        "Battle of Stalingrad",
      ],
      "Naval Battle": [
        "Battle of Midway",
        "Battle of the River Plate",
        "Battle of Tsushima",
        "Battle of Trafalgar",
      ],
      "Involved Japan": [
        "Battle of Midway",
        "Battle of Iwo Jima",
        "Battle of Tsushima",
        "Battle of Sekigahara",
      ],
    },
    hint: "War, Sea, Nation",
    title: "Battles",
  },
  {
    groups: {
      "Title is a Question": [
        "What Do You Mean?",
        "Do You Really Want to Hurt Me",
        "What's Going On",
        "Where Is the Love?",
      ],
      'Title Contains "You"': [
        "What Do You Mean?",
        "Do You Really Want to Hurt Me",
        "Shape of You",
        "I Will Always Love You",
      ],
      "By a Male Solo Artist": [
        "What Do You Mean?",
        "What's Going On",
        "Shape of You",
        "Johnny B. Goode",
      ],
    },
    hint: "Punctuation, Pronoun, Artist",
    title: "Songs",
  },
  {
    groups: {
      "Depicts an Animal": ["Scorpius", "Cancer", "Cygnus", "Ursa Major"],
      "Zodiac Constellation": ["Scorpius", "Cancer", "Gemini", "Libra"],
      "Contains a First-Magnitude Star": [
        "Scorpius",
        "Cygnus",
        "Gemini",
        "Orion",
      ],
    },
    hint: "Creature, Astrology, Brightness",
    title: "Constellations",
  },
  {
    groups: {
      "Played for the Bulls": [
        "Charles Oakley",
        "Joakim Noah",
        "Scottie Pippen",
        "Luol Deng",
      ],
      "Played for the Knicks": [
        "Charles Oakley",
        "Joakim Noah",
        "Mark Jackson",
        "Carmelo Anthony",
      ],
      "Born in the 1960s": [
        "Charles Oakley",
        "Scottie Pippen",
        "Mark Jackson",
        "Karl Malone",
      ],
    },
    hint: "Windy City, Big Apple, Decade",
    title: "Basketball",
  },
  {
    groups: {
      Italian: [
        "Mascarpone",
        "Parmigiano-Reggiano",
        "Buffalo Mozzarella",
        "Pecorino Romano",
      ],
      "Made from Cow's Milk": [
        "Mascarpone",
        "Parmigiano-Reggiano",
        "Brie",
        "Gruyère",
      ],
      "Soft Cheese": ["Mascarpone", "Buffalo Mozzarella", "Brie", "Feta"],
    },
    hint: "Country, Animal, Texture",
    title: "Cheeses",
  },
  {
    groups: {
      "Directed by Quentin Tarantino": [
        "Once Upon a Time in Hollywood",
        "Inglourious Basterds",
        "Jackie Brown",
        "Django Unchained",
      ],
      "Stars Brad Pitt": [
        "Once Upon a Time in Hollywood",
        "Inglourious Basterds",
        "Babylon",
        "Troy",
      ],
      "Set in Los Angeles": [
        "Once Upon a Time in Hollywood",
        "Jackie Brown",
        "Babylon",
        "La La Land",
      ],
    },
    hint: "Director, Star, City",
    title: "Movies",
  },
  {
    groups: {
      "In North America": [
        "Lake Superior",
        "Lake Michigan",
        "Lake Ontario",
        "Lake Tahoe",
      ],
      "Larger Than 20,000 km2": [
        "Lake Superior",
        "Lake Michigan",
        "Lake Victoria",
        "Lake Baikal",
      ],
      "Shared by Multiple Countries": [
        "Lake Superior",
        "Lake Ontario",
        "Lake Victoria",
        "Lake Titicaca",
      ],
    },
    hint: "Continent, Size, Borders",
    title: "Lakes",
  },
  {
    groups: {
      French: [
        "Simone de Beauvoir",
        "Michel Foucault",
        "Émilie du Châtelet",
        "Voltaire",
      ],
      "Born in the 20th Century": [
        "Simone de Beauvoir",
        "Michel Foucault",
        "Hannah Arendt",
        "Karl Popper",
      ],
      Female: [
        "Simone de Beauvoir",
        "Émilie du Châtelet",
        "Hannah Arendt",
        "Mary Wollstonecraft",
      ],
    },
    hint: "Nationality, Century, Gender",
    title: "Philosophers",
  },
  {
    groups: {
      "Released in the 1960s": [
        "Aftermath",
        "Let It Bleed",
        "Revolver",
        "Pet Sounds",
      ],
      "By The Rolling Stones": [
        "Aftermath",
        "Let It Bleed",
        "Undercover",
        "Exile on Main St.",
      ],
      "One-Word Title": ["Aftermath", "Revolver", "Undercover", "Thriller"],
    },
    hint: "Decade, Band, Name",
    title: "Albums",
  },
  {
    groups: {
      "One of the Twelve Olympians": ["Athena", "Apollo", "Hera", "Poseidon"],
      "Child of Zeus": ["Athena", "Apollo", "Persephone", "Heracles"],
      Female: ["Athena", "Hera", "Persephone", "Gaia"],
    },
    hint: "Olympus, Parentage, Gender",
    title: "Greek Mythology",
  },
  {
    groups: {
      "Played Wide Receiver": [
        "JuJu Smith-Schuster",
        "Hines Ward",
        "Keyshawn Johnson",
        "Calvin Johnson",
      ],
      "Pittsburgh Steeler": [
        "JuJu Smith-Schuster",
        "Hines Ward",
        "Troy Polamalu",
        "Joe Greene",
      ],
      "Born in California": [
        "JuJu Smith-Schuster",
        "Keyshawn Johnson",
        "Troy Polamalu",
        "Tom Brady",
      ],
    },
    hint: "Position, Team, State",
    title: "Football",
  },
  {
    groups: {
      Painting: [
        "The Persistence of Memory",
        "Guernica",
        "The Starry Night",
        "The Night Watch",
      ],
      "20th Century": [
        "The Persistence of Memory",
        "Guernica",
        "Charging Bull",
        "Christ the Redeemer",
      ],
      "Located in New York City": [
        "The Persistence of Memory",
        "The Starry Night",
        "Charging Bull",
        "Temple of Dendur",
      ],
    },
    hint: "Medium, Century, City",
    title: "Works of Art",
  },
  {
    groups: {
      Hibernates: [
        "Brown Bear",
        "American Black Bear",
        "Greater Horseshoe Bat",
        "Groundhog",
      ],
      Omnivore: [
        "Brown Bear",
        "American Black Bear",
        "Wild Boar",
        "Chimpanzee",
      ],
      "Native to Europe": [
        "Brown Bear",
        "Greater Horseshoe Bat",
        "Wild Boar",
        "Red Deer",
      ],
    },
    hint: "Winter, Diet, Continent",
    title: "Animals",
  },
  {
    groups: {
      "Former National Capital": [
        "New York City",
        "Alexandria",
        "Philadelphia",
        "Kyoto",
      ],
      "Named After a Person": [
        "New York City",
        "Alexandria",
        "Vancouver",
        "Adelaide",
      ],
      "In North America": [
        "New York City",
        "Philadelphia",
        "Vancouver",
        "Phoenix",
      ],
    },
    hint: "Capital, Namesake, Continent",
    title: "Cities",
  },
  {
    groups: {
      "Originally Aired on CBS": [
        "The Jeffersons",
        "M*A*S*H",
        "NCIS",
        "I Love Lucy",
      ],
      "Premiered in the 1970s": [
        "The Jeffersons",
        "M*A*S*H",
        "Mork & Mindy",
        "Taxi",
      ],
      Spinoff: ["The Jeffersons", "NCIS", "Mork & Mindy", "Better Call Saul"],
    },
    hint: "Network, Decade, Origin",
    title: "TV Shows",
  },
  {
    groups: {
      Crewed: ["Apollo 11", "Vostok 1", "Apollo 13", "Shenzhou 5"],
      "Launched in the 1960s": ["Apollo 11", "Vostok 1", "Mariner 4", "Luna 9"],
      "Run by NASA": ["Apollo 11", "Apollo 13", "Mariner 4", "Voyager 1"],
    },
    hint: "Crew, Decade, Agency",
    title: "Space Missions",
  },
  {
    groups: {
      Female: [
        "Elizabeth I",
        "Victoria",
        "Mary, Queen of Scots",
        "Catherine the Great",
      ],
      "Ruled England": [
        "Elizabeth I",
        "Victoria",
        "Henry VIII",
        "William the Conqueror",
      ],
      "16th Century": [
        "Elizabeth I",
        "Mary, Queen of Scots",
        "Henry VIII",
        "Ivan the Terrible",
      ],
    },
    hint: "Gender, Country, Century",
    title: "Monarchs",
  },
  {
    groups: {
      Brazilian: ["Kaká", "Roberto Carlos", "Cafu", "Zico"],
      "Played for Real Madrid": [
        "Kaká",
        "Roberto Carlos",
        "David Beckham",
        "Zinedine Zidane",
      ],
      "Played for AC Milan": [
        "Kaká",
        "Cafu",
        "David Beckham",
        "Marco van Basten",
      ],
    },
    hint: "Nationality, Los Blancos, Rossoneri",
    title: "Soccer",
  },
  {
    groups: {
      "Written by a Woman": [
        "The Testaments",
        "Gone Girl",
        "The Handmaid's Tale",
        "Pride and Prejudice",
      ],
      "Published in the 21st Century": [
        "The Testaments",
        "Gone Girl",
        "Never Let Me Go",
        "The Da Vinci Code",
      ],
      Dystopian: [
        "The Testaments",
        "The Handmaid's Tale",
        "Never Let Me Go",
        "Brave New World",
      ],
    },
    hint: "Author, Century, Genre",
    title: "Books",
  },
  {
    groups: {
      "Born in the 1940s": [
        "Roger Daltrey",
        "Freddie Mercury",
        "Cat Stevens",
        "Aretha Franklin",
      ],
      "In Successful Band(s)": [
        "Roger Daltrey",
        "Freddie Mercury",
        "Damon Albarn",
        "Dave Grohl",
      ],
      "Born in London": [
        "Roger Daltrey",
        "Damon Albarn",
        "Cat Stevens",
        "Amy Winehouse",
      ],
    },
    hint: "Decade, Group, City",
    title: "Musicians",
  },
  {
    groups: {
      "Suspension Bridge": [
        "Brooklyn Bridge",
        "Golden Gate Bridge",
        "Clifton Suspension Bridge",
        "Akashi Kaikyō Bridge",
      ],
      "In the United States": [
        "Brooklyn Bridge",
        "Golden Gate Bridge",
        "Eads Bridge",
        "Sunshine Skyway Bridge",
      ],
      "Completed Before 1900": [
        "Brooklyn Bridge",
        "Clifton Suspension Bridge",
        "Eads Bridge",
        "Ponte Vecchio",
      ],
    },
    hint: "Design, Country, Century",
    title: "Bridges",
  },
  {
    groups: {
      "Originated in Germany": [
        "Rottweiler",
        "Doberman Pinscher",
        "Weimaraner",
        "Dachshund",
      ],
      "AKC Working Group": [
        "Rottweiler",
        "Doberman Pinscher",
        "Bernese Mountain Dog",
        "Mastiff",
      ],
      "Name Includes a Place Name": [
        "Rottweiler",
        "Weimaraner",
        "Bernese Mountain Dog",
        "Chihuahua",
      ],
    },
    hint: "Country, Job, Geography",
    title: "Dog Breeds",
  },
  {
    groups: {
      Catcher: [
        "Bengie Molina",
        "Yadier Molina",
        "Buster Posey",
        "Carlton Fisk",
      ],
      "Born in Puerto Rico": [
        "Bengie Molina",
        "Yadier Molina",
        "Orlando Cepeda",
        "Roberto Clemente",
      ],
      "Played for the Giants": [
        "Bengie Molina",
        "Buster Posey",
        "Orlando Cepeda",
        "Barry Bonds",
      ],
    },
    hint: "Position, Island, Team",
    title: "Baseball",
  },
  {
    groups: {
      French: [
        "Blaise Pascal",
        "Pierre de Fermat",
        "René Descartes",
        "Évariste Galois",
      ],
      "Born in the 17th Century": [
        "Blaise Pascal",
        "Pierre de Fermat",
        "Gottfried Wilhelm Leibniz",
        "Jacob Bernoulli",
      ],
      Philosopher: [
        "Blaise Pascal",
        "René Descartes",
        "Gottfried Wilhelm Leibniz",
        "Pythagoras",
      ],
    },
    hint: "Nationality, Century, Philosophy",
    title: "Mathematicians",
  },
  {
    groups: {
      Musical: [
        "Rent",
        "West Side Story",
        "South Pacific",
        "The Phantom of the Opera",
      ],
      "Set in New York City": [
        "Rent",
        "West Side Story",
        "Angels in America",
        "The Odd Couple",
      ],
      "Pulitzer Prize Winner": [
        "Rent",
        "South Pacific",
        "Angels in America",
        "A Streetcar Named Desire",
      ],
    },
    hint: "Songs, City, Prize",
    title: "Plays",
  },
  {
    groups: {
      "Lives in Freshwater": ["Catfish", "Tilapia", "Koi", "Goldfish"],
      "Commonly Eaten": ["Catfish", "Tilapia", "Cod", "Tuna"],
      "Has Barbels": ["Catfish", "Koi", "Cod", "Nurse Shark"],
    },
    hint: "Habitat, Food, Whiskers",
    title: "Fish",
  },
];

let block3: Block = [
  {
    groups: {
      Marsupial: [
        "Common Spotted Cuscus",
        "Virginia Opossum",
        "Tree-Kangaroo",
        "Wombat",
      ],
      "Has a Prehensile Tail": [
        "Common Spotted Cuscus",
        "Virginia Opossum",
        "Green Tree Python",
        "Kinkajou",
      ],
      "Native to New Guinea": [
        "Common Spotted Cuscus",
        "Tree-Kangaroo",
        "Green Tree Python",
        "Bird-of-Paradise",
      ],
    },
    hint: "Pouch, Appendage, Island",
    title: "Animals",
  },
  {
    groups: {
      Religious: [
        "Borobudur",
        "Angkor Wat",
        "Parthenon",
        "Notre-Dame de Paris",
      ],
      "In Asia": ["Borobudur", "Angkor Wat", "Persepolis", "Petronas Towers"],
      "Completed Before 1000 AD": [
        "Borobudur",
        "Parthenon",
        "Persepolis",
        "Colosseum",
      ],
    },
    hint: "Worship, Continent, Era",
    title: "Landmarks",
  },
  {
    groups: {
      "Appeared in Thor: Ragnarok": [
        "Karl Urban",
        "Taika Waititi",
        "Benedict Cumberbatch",
        "Jeff Goldblum",
      ],
      "Born in New Zealand": [
        "Karl Urban",
        "Taika Waititi",
        "Bret McKenzie",
        "Russell Crowe",
      ],
      "Appeared in Hobbit/LOTR": [
        "Karl Urban",
        "Benedict Cumberbatch",
        "Bret McKenzie",
        "Viggo Mortensen",
      ],
    },
    hint: "Asgard, Birthplace, Middle-earth",
    title: "Actors",
  },
  {
    groups: {
      Venomous: [
        "Coral Snake",
        "Western Diamondback Rattlesnake",
        "King Cobra",
        "Puff Adder",
      ],
      "Native to the Americas": [
        "Coral Snake",
        "Western Diamondback Rattlesnake",
        "Corn Snake",
        "Boa Constrictor",
      ],
      "Lays Eggs": ["Coral Snake", "King Cobra", "Corn Snake", "Ball Python"],
    },
    hint: "Bite, Hemisphere, Birth",
    title: "Snakes",
  },
  {
    groups: {
      "Released in the 1990s": [
        "Gran Turismo",
        "Need for Speed",
        "Crash Bandicoot",
        "Doom",
      ],
      "Racing Game": [
        "Gran Turismo",
        "Need for Speed",
        "MotorStorm",
        "Mario Kart 8",
      ],
      "Published by Sony": [
        "Gran Turismo",
        "Crash Bandicoot",
        "MotorStorm",
        "The Last of Us",
      ],
    },
    hint: "Decade, Genre, Publisher",
    title: "Video Games",
  },
  {
    groups: {
      "Directed by Ridley Scott": [
        "Prometheus",
        "Alien",
        "Exodus: Gods and Kings",
        "Black Hawk Down",
      ],
      "Set in Outer Space": ["Prometheus", "Alien", "Gravity", "Aliens"],
      "Released in the 2010s": [
        "Prometheus",
        "Exodus: Gods and Kings",
        "Gravity",
        "Whiplash",
      ],
    },
    hint: "Director, Setting, Decade",
    title: "Movies",
  },
  {
    groups: {
      "Born in Venezuela": [
        "Freddy García",
        "Luis Aparicio",
        "Johan Santana",
        "Miguel Cabrera",
      ],
      "Played for the White Sox": [
        "Freddy García",
        "Luis Aparicio",
        "Mark Buehrle",
        "Frank Thomas",
      ],
      Pitcher: [
        "Freddy García",
        "Johan Santana",
        "Mark Buehrle",
        "Greg Maddux",
      ],
    },
    hint: "Country, Team, Position",
    title: "Baseball",
  },
  {
    groups: {
      Spanish: ["Joan Miró", "Juan Gris", "Salvador Dalí", "Diego Velázquez"],
      "Born in the 19th Century": [
        "Joan Miró",
        "Juan Gris",
        "René Magritte",
        "Claude Monet",
      ],
      Surrealist: [
        "Joan Miró",
        "Salvador Dalí",
        "René Magritte",
        "Leonora Carrington",
      ],
    },
    hint: "Nationality, Century, Movement",
    title: "Painters",
  },
  {
    groups: {
      "Set in London": [
        "Mrs Dalloway",
        "Oliver Twist",
        "The Hundred and One Dalmatians",
        "A Christmas Carol",
      ],
      "Title Includes a Character's Name": [
        "Mrs Dalloway",
        "Oliver Twist",
        "Rebecca",
        "Anna Karenina",
      ],
      "Published in the 20th Century": [
        "Mrs Dalloway",
        "The Hundred and One Dalmatians",
        "Rebecca",
        "To Kill a Mockingbird",
      ],
    },
    hint: "City, Name, Century",
    title: "Books",
  },
  {
    groups: {
      "Written by Prince": [
        "Nothing Compares 2 U",
        "I Would Die 4 U",
        "Manic Monday",
        "Little Red Corvette",
      ],
      'Title Uses "U" for "You"': [
        "Nothing Compares 2 U",
        "I Would Die 4 U",
        "U + Ur Hand",
        "U Can't Touch This",
      ],
      "Performed by a Woman": [
        "Nothing Compares 2 U",
        "Manic Monday",
        "U + Ur Hand",
        "Like a Prayer",
      ],
    },
    hint: "Songwriter, Spelling, Singer",
    title: "Songs",
  },
  {
    groups: {
      "Native to New Zealand": ["Kākāpō", "Kiwi", "Kea", "Tūī"],
      Nocturnal: ["Kākāpō", "Kiwi", "Night Parrot", "Great Horned Owl"],
      Parrot: ["Kākāpō", "Kea", "Night Parrot", "Scarlet Macaw"],
    },
    hint: "Country, Night, Family",
    title: "Birds",
  },
  {
    groups: {
      "Played for the Pistons": [
        "Grant Hill",
        "Christian Laettner",
        "Ben Wallace",
        "Isiah Thomas",
      ],
      "Duke University": [
        "Grant Hill",
        "Christian Laettner",
        "Elton Brand",
        "J. J. Redick",
      ],
      "Born in the 1970s": [
        "Grant Hill",
        "Ben Wallace",
        "Elton Brand",
        "Tim Duncan",
      ],
    },
    hint: "Team, College, Decade",
    title: "Basketball",
  },
  {
    groups: {
      "Has an SI Unit Named After Them": [
        "Michael Faraday",
        "James Prescott Joule",
        "André-Marie Ampère",
        "Nikola Tesla",
      ],
      British: [
        "Michael Faraday",
        "James Prescott Joule",
        "Edward Jenner",
        "Charles Darwin",
      ],
      "Born in the 18th Century": [
        "Michael Faraday",
        "André-Marie Ampère",
        "Edward Jenner",
        "Antoine Lavoisier",
      ],
    },
    hint: "Measurement, Nationality, Century",
    title: "Scientists",
  },
  {
    groups: {
      "Formed in Ireland": [
        "The Cranberries",
        "Clannad",
        "The Boomtown Rats",
        "U2",
      ],
      "Female Lead Vocalist": [
        "The Cranberries",
        "Clannad",
        "The Pretenders",
        "Blondie",
      ],
      "Name Is Plural": [
        "The Cranberries",
        "The Boomtown Rats",
        "The Pretenders",
        "The Killers",
      ],
    },
    hint: "Nationality, Gender, Quantity",
    title: "Bands",
  },
  {
    groups: {
      Japanese: ["Suzuki", "Honda", "Daihatsu", "Lexus"],
      "Named After Its Founder": ["Suzuki", "Honda", "Ford", "Ferrari"],
      "Founded Before 1925": ["Suzuki", "Daihatsu", "Ford", "Fiat"],
    },
    hint: "Country, Namesake, Era",
    title: "Automakers",
  },
  {
    groups: {
      "Played Tight End": [
        "Rob Gronkowski",
        "Ben Coates",
        "Jimmy Graham",
        "Tony Gonzalez",
      ],
      "Played for New England": [
        "Rob Gronkowski",
        "Ben Coates",
        "Julian Edelman",
        "Drew Bledsoe",
      ],
      "Born in the 1980s": [
        "Rob Gronkowski",
        "Jimmy Graham",
        "Julian Edelman",
        "Marshawn Lynch",
      ],
    },
    hint: "Position, Team, Decade",
    title: "Football",
  },
  {
    groups: {
      "Released in the 1990s": ["Java", "Haskell", "JavaScript", "Python"],
      "Statically Typed": ["Java", "Haskell", "Go", "Pascal"],
      "Created at a Company": ["Java", "JavaScript", "Go", "Smalltalk"],
    },
    hint: "Decade, Types, Origin",
    title: "Programming Languages",
  },
  {
    groups: {
      "Anthology Series": [
        "American Horror Story",
        "Monster",
        "Fargo",
        "Black Mirror",
      ],
      "Created by Ryan Murphy": [
        "American Horror Story",
        "Monster",
        "Nip/Tuck",
        "Glee",
      ],
      "Premiered on FX": [
        "American Horror Story",
        "Fargo",
        "Nip/Tuck",
        "The Shield",
      ],
    },
    hint: "Format, Creator, Network",
    title: "TV Shows",
  },
  {
    groups: {
      "Born in the United States": [
        "T. S. Eliot",
        "Walt Whitman",
        "Louise Glück",
        "Maya Angelou",
      ],
      "Born in the 19th Century": [
        "T. S. Eliot",
        "Walt Whitman",
        "W. B. Yeats",
        "Christina Rossetti",
      ],
      "Nobel Prize Winner": [
        "T. S. Eliot",
        "Louise Glück",
        "W. B. Yeats",
        "Pablo Neruda",
      ],
    },
    hint: "Birthplace, Century, Prize",
    title: "Poets",
  },
  {
    groups: {
      "Root Vegetable": ["Daikon", "Rutabaga", "Taro", "Potato"],
      Cruciferous: ["Daikon", "Rutabaga", "Bok Choy", "Broccoli"],
      "Native to Asia": ["Daikon", "Taro", "Bok Choy", "Eggplant"],
    },
    hint: "Underground, Family, Continent",
    title: "Vegetables",
  },
  {
    groups: {
      "Born in Ireland": [
        "Dolores O'Riordan",
        "Sinéad O'Connor",
        "Glen Hansard",
        "Hozier",
      ],
      "Female Vocalist": [
        "Dolores O'Riordan",
        "Sinéad O'Connor",
        "Alanis Morissette",
        "Björk",
      ],
      "Born in the 1970s": [
        "Dolores O'Riordan",
        "Glen Hansard",
        "Alanis Morissette",
        "Eminem",
      ],
    },
    hint: "Birthplace, Voice, Decade",
    title: "Musicians",
  },
  {
    groups: {
      "U.S. Fought as a Belligerent": [
        "Vietnam War",
        "World War I",
        "War in Afghanistan",
        "American Civil War",
      ],
      "Ended in the 20th Century": [
        "Vietnam War",
        "World War I",
        "Russo-Japanese War",
        "Spanish Civil War",
      ],
      "Fought Mainly in Asia": [
        "Vietnam War",
        "War in Afghanistan",
        "Russo-Japanese War",
        "First Opium War",
      ],
    },
    hint: "Combatant, Century, Continent",
    title: "Wars",
  },
  {
    groups: {
      "Directed by Christopher Nolan": [
        "The Prestige",
        "Memento",
        "The Dark Knight Rises",
        "Oppenheimer",
      ],
      "Released in the 2000s": [
        "The Prestige",
        "Memento",
        "American Psycho",
        "No Country for Old Men",
      ],
      "Stars Christian Bale": [
        "The Prestige",
        "The Dark Knight Rises",
        "American Psycho",
        "The Big Short",
      ],
    },
    hint: "Director, Decade, Star",
    title: "Movies",
  },
  {
    groups: {
      "In the Alps": ["Matterhorn", "Mont Blanc", "Eiger", "Triglav"],
      "On an International Border": [
        "Matterhorn",
        "Mont Blanc",
        "Mount Saint Elias",
        "K2",
      ],
      "First Climbed in the 19th Century": [
        "Matterhorn",
        "Eiger",
        "Mount Saint Elias",
        "Pikes Peak",
      ],
    },
    hint: "Range, Border, Century",
    title: "Mountains",
  },
  {
    groups: {
      "Born in Ohio": [
        "James A. Garfield",
        "Warren G. Harding",
        "Ulysses S. Grant",
        "William Howard Taft",
      ],
      "Died in Office": [
        "James A. Garfield",
        "Warren G. Harding",
        "Zachary Taylor",
        "John F. Kennedy",
      ],
      "Served in the 19th Century": [
        "James A. Garfield",
        "Ulysses S. Grant",
        "Zachary Taylor",
        "James K. Polk",
      ],
    },
    hint: "State, Tenure, Century",
    title: "US Presidents",
  },
  {
    groups: {
      "Pixar Film": ["Finding Nemo", "WALL-E", "A Bug's Life", "Cars"],
      "Won Best Animated Feature Oscar": [
        "Finding Nemo",
        "WALL-E",
        "Zootopia",
        "Frozen",
      ],
      "Features Talking Animals": [
        "Finding Nemo",
        "A Bug's Life",
        "Zootopia",
        "The Lion King",
      ],
    },
    hint: "Studio, Award, Animals",
    title: "Animated Movies",
  },
  {
    groups: {
      'Name Includes "Dollar"': [
        "US Dollar",
        "Australian Dollar",
        "Canadian Dollar",
        "New Taiwan Dollar",
      ],
      "Used in Multiple Countries": [
        "US Dollar",
        "Australian Dollar",
        "Euro",
        "Swiss Franc",
      ],
      "Used in the Americas": [
        "US Dollar",
        "Canadian Dollar",
        "Euro",
        "Mexican Peso",
      ],
    },
    hint: "Name, Borders, Hemisphere",
    title: "Currencies",
  },
  {
    groups: {
      "Won Australian Open Singles": [
        "Andre Agassi",
        "Serena Williams",
        "Yevgeny Kafelnikov",
        "Stefan Edberg",
      ],
      American: [
        "Andre Agassi",
        "Serena Williams",
        "Michael Chang",
        "Bill Tilden",
      ],
      "Born in the 1970s": [
        "Andre Agassi",
        "Yevgeny Kafelnikov",
        "Michael Chang",
        "Gustavo Kuerten",
      ],
    },
    hint: "Major, Nationality, Decade",
    title: "Tennis",
  },
];

let block4: Block = [
  {
    groups: {
      "In South America": ["Bogotá", "Quito", "Lima", "Caracas"],
      "Over 2,000 Meters Above Sea Level": [
        "Bogotá",
        "Quito",
        "Asmara",
        "Thimphu",
      ],
      "Name Ends with the Letter A": ["Bogotá", "Lima", "Asmara", "Ottawa"],
    },
    hint: "Continent, Elevation, Spelling",
    title: "Capitals",
  },
  {
    groups: {
      "Sung in Italian": [
        "The Barber of Seville",
        "Rigoletto",
        "Don Giovanni",
        "Turandot",
      ],
      "Premiered in the 19th Century": [
        "The Barber of Seville",
        "Rigoletto",
        "Carmen",
        "Faust",
      ],
      "Set in Spain": [
        "The Barber of Seville",
        "Don Giovanni",
        "Carmen",
        "L'heure espagnole",
      ],
    },
    hint: "Language, Century, Setting",
    title: "Operas",
  },
  {
    groups: {
      "Played for the Oilers": [
        "Wayne Gretzky",
        "Jari Kurri",
        "Jason Arnott",
        "Grant Fuhr",
      ],
      "Played for the Rangers": [
        "Wayne Gretzky",
        "Jari Kurri",
        "Eric Lindros",
        "Brian Leetch",
      ],
      "Played Center": [
        "Wayne Gretzky",
        "Jason Arnott",
        "Eric Lindros",
        "Steve Yzerman",
      ],
    },
    hint: "Oil Country, Broadway, Position",
    title: "Hockey",
  },
  {
    groups: {
      "Lived in the Jurassic": [
        "Dilophosaurus",
        "Brachiosaurus",
        "Cryolophosaurus",
        "Diplodocus",
      ],
      "Appears in Jurassic Park (1993)": [
        "Dilophosaurus",
        "Brachiosaurus",
        "Parasaurolophus",
        "Gallimimus",
      ],
      "Has a Head Crest": [
        "Dilophosaurus",
        "Cryolophosaurus",
        "Parasaurolophus",
        "Corythosaurus",
      ],
    },
    hint: "Period, Crichton, Headgear",
    title: "Dinosaurs",
  },
  {
    groups: {
      "Title Includes Parentheses": [
        "I Wanna Dance with Somebody (Who Loves Me)",
        "I'd Do Anything for Love (But I Won't Do That)",
        "Exhale (Shoop Shoop)",
        "(Sittin' On) The Dock of the Bay",
      ],
      'Title Contains "Love"': [
        "I Wanna Dance with Somebody (Who Loves Me)",
        "I'd Do Anything for Love (But I Won't Do That)",
        "Greatest Love of All",
        "Crazy in Love",
      ],
      "By Whitney Houston": [
        "I Wanna Dance with Somebody (Who Loves Me)",
        "Exhale (Shoop Shoop)",
        "Greatest Love of All",
        "How Will I Know",
      ],
    },
    hint: "Punctuation, Word, Artist",
    title: "Songs",
  },
  {
    groups: {
      "Orbits Saturn": ["Rhea", "Iapetus", "Phoebe", "Mimas"],
      "Discovered in the 17th Century": [
        "Rhea",
        "Iapetus",
        "Europa",
        "Ganymede",
      ],
      "Named After a Female Figure": ["Rhea", "Phoebe", "Europa", "Titania"],
    },
    hint: "Planet, Century, Namesake",
    title: "Moons",
  },
  {
    groups: {
      "Directed by Tim Burton": [
        "Sweeney Todd",
        "Ed Wood",
        "Big Fish",
        "Beetlejuice",
      ],
      "Stars Johnny Depp": [
        "Sweeney Todd",
        "Ed Wood",
        "The Lone Ranger",
        "Donnie Brasco",
      ],
      "Features Helena Bonham Carter": [
        "Sweeney Todd",
        "Big Fish",
        "The Lone Ranger",
        "The King's Speech",
      ],
    },
    hint: "Director, Actor, Actress",
    title: "Movies",
  },
  {
    groups: {
      "Contains Vodka": [
        "Moscow Mule",
        "Cosmopolitan",
        "White Russian",
        "Espresso Martini",
      ],
      "Contains Fruit Juice": [
        "Moscow Mule",
        "Cosmopolitan",
        "Singapore Sling",
        "Whiskey Sour",
      ],
      "Name Includes a Place or Nationality": [
        "Moscow Mule",
        "White Russian",
        "Singapore Sling",
        "Manhattan",
      ],
    },
    hint: "Spirit, Mixer, Geography",
    title: "Cocktails",
  },
  {
    groups: {
      'Known as "the Great"': [
        "Peter the Great",
        "Ivan the Great",
        "Frederick the Great",
        "Alfred the Great",
      ],
      "Ruled Russia": [
        "Peter the Great",
        "Ivan the Great",
        "Paul I",
        "Nicholas II",
      ],
      "18th Century": [
        "Peter the Great",
        "Frederick the Great",
        "Paul I",
        "Louis XVI",
      ],
    },
    hint: "Epithet, Country, Century",
    title: "Monarchs",
  },
  {
    groups: {
      "Born in California": [
        "Ritchie Valens",
        "Jenni Rivera",
        "Bradley Nowell",
        "Jerry Garcia",
      ],
      "Died in a Plane Crash": [
        "Ritchie Valens",
        "Jenni Rivera",
        "Otis Redding",
        "John Denver",
      ],
      "Died Before Age 30": [
        "Ritchie Valens",
        "Bradley Nowell",
        "Otis Redding",
        "Selena",
      ],
    },
    hint: "State, Flight, Age",
    title: "Musicians",
  },
  {
    groups: {
      "In Canada": ["Banff", "Point Pelee", "Kluane", "Bruce Peninsula"],
      "Established Before 1950": ["Banff", "Point Pelee", "Denali", "Zion"],
      "Contains Glaciers": ["Banff", "Kluane", "Denali", "North Cascades"],
    },
    hint: "Country, Era, Ice",
    title: "National Parks",
  },
  {
    groups: {
      "Marvel Comics Character": [
        "Storm",
        "Iron Man",
        "Black Widow",
        "Captain America",
      ],
      "Can Fly": ["Storm", "Iron Man", "Supergirl", "Superman"],
      Female: ["Storm", "Black Widow", "Supergirl", "Batgirl"],
    },
    hint: "Publisher, Flight, Gender",
    title: "Superheroes",
  },
  {
    groups: {
      "Appeared in Tombstone": [
        "Bill Paxton",
        "Michael Biehn",
        "Powers Boothe",
        "Kurt Russell",
      ],
      "Appeared in James Cameron Film(s)": [
        "Bill Paxton",
        "Michael Biehn",
        "Michelle Rodriguez",
        "Sigourney Weaver",
      ],
      "Born in Texas": [
        "Bill Paxton",
        "Powers Boothe",
        "Michelle Rodriguez",
        "Patrick Swayze",
      ],
    },
    hint: "O.K. Corral, Director, State",
    title: "Actors",
  },
  {
    groups: {
      Radioactive: ["Tennessine", "Polonium", "Thorium", "Radium"],
      "Named After a Place": ["Tennessine", "Polonium", "Thulium", "Germanium"],
      "Name Starts With T": ["Tennessine", "Thorium", "Thulium", "Titanium"],
    },
    hint: "Decay, Namesake, Initial",
    title: "Elements",
  },
  {
    groups: {
      "Located in the Louvre": [
        "La Grande Odalisque",
        "Winged Victory of Samothrace",
        "The Raft of the Medusa",
        "The Seated Scribe",
      ],
      "Depicts a Woman": [
        "La Grande Odalisque",
        "Winged Victory of Samothrace",
        "Whistler's Mother",
        "Girl with a Pearl Earring",
      ],
      "19th Century": [
        "La Grande Odalisque",
        "The Raft of the Medusa",
        "Whistler's Mother",
        "Wanderer above the Sea of Fog",
      ],
    },
    hint: "Museum, Subject, Century",
    title: "Works of Art",
  },
  {
    groups: {
      "Played for the Rockets": [
        "Ralph Sampson",
        "Yao Ming",
        "Moses Malone",
        "Tracy McGrady",
      ],
      "Drafted First Overall": [
        "Ralph Sampson",
        "Yao Ming",
        "James Worthy",
        "Kwame Brown",
      ],
      "Played in the 1980s": [
        "Ralph Sampson",
        "Moses Malone",
        "James Worthy",
        "Dominique Wilkins",
      ],
    },
    hint: "Team, Draft, Decade",
    title: "Basketball",
  },
  {
    groups: {
      "Also a Woman's Name": ["Hyacinth", "Lily", "Daphne", "Daisy"],
      "Grows from a Bulb": ["Hyacinth", "Lily", "Narcissus", "Snowdrop"],
      "Shares Name with Greek Mythology Figure": [
        "Hyacinth",
        "Daphne",
        "Narcissus",
        "Adonis",
      ],
    },
    hint: "Name, Underground, Myth",
    title: "Flowers",
  },
  {
    groups: {
      "By Bruce Springsteen": [
        "Nebraska",
        "Tunnel of Love",
        "Greetings from Asbury Park, N.J.",
        "The Rising",
      ],
      "Released in the 1980s": [
        "Nebraska",
        "Tunnel of Love",
        "Graceland",
        "Purple Rain",
      ],
      "Title Includes a Place Name": [
        "Nebraska",
        "Greetings from Asbury Park, N.J.",
        "Graceland",
        "Nashville Skyline",
      ],
    },
    hint: "Artist, Decade, Place",
    title: "Albums",
  },
  {
    groups: {
      "Features a Star": ["Senegal", "Brazil", "Vietnam", "Somalia"],
      "Includes Green": ["Senegal", "Brazil", "Bulgaria", "Nigeria"],
      "Includes Red": ["Senegal", "Vietnam", "Bulgaria", "Japan"],
    },
    hint: "Symbol, Emerald, Ruby",
    title: "Flags",
  },
  {
    groups: {
      Sank: ["Andrea Doria", "Lusitania", "Bismarck", "Endurance"],
      "Ocean Liner": ["Andrea Doria", "Lusitania", "Queen Mary", "Mauretania"],
      "Named After a Person": [
        "Andrea Doria",
        "Bismarck",
        "Queen Mary",
        "USS Nimitz",
      ],
    },
    hint: "Fate, Passengers, Namesake",
    title: "Ships",
  },
  {
    groups: {
      "Remake of a Foreign Series": [
        "House of Cards",
        "Homeland",
        "Money Heist: Korea",
        "Three's Company",
      ],
      "Set in Washington, D.C.": [
        "House of Cards",
        "Homeland",
        "The Residence",
        "Scandal",
      ],
      "Debuted on Netflix": [
        "House of Cards",
        "Money Heist: Korea",
        "The Residence",
        "Ozark",
      ],
    },
    hint: "Origin, City, Platform",
    title: "TV Shows",
  },
  {
    groups: {
      French: ["Roquefort", "Fourme d'Ambert", "Ossau-Iraty", "Comté"],
      "Blue Cheese": ["Roquefort", "Fourme d'Ambert", "Lanark Blue", "Stilton"],
      "Made from Sheep's Milk": [
        "Roquefort",
        "Ossau-Iraty",
        "Lanark Blue",
        "Manchego",
      ],
    },
    hint: "Country, Mold, Animal",
    title: "Cheeses",
  },
  {
    groups: {
      "Won the Masters": [
        "Seve Ballesteros",
        "Arnold Palmer",
        "Bernhard Langer",
        "Ben Crenshaw",
      ],
      "Won The Open Championship": [
        "Seve Ballesteros",
        "Arnold Palmer",
        "Ernie Els",
        "John Daly",
      ],
      "Born Outside the United States": [
        "Seve Ballesteros",
        "Bernhard Langer",
        "Ernie Els",
        "Colin Montgomerie",
      ],
    },
    hint: "Green Jacket, Claret Jug, Birthplace",
    title: "Golfers",
  },
  {
    groups: {
      "Used a Pen Name": [
        "Lewis Carroll",
        "Dr. Seuss",
        "George Eliot",
        "O. Henry",
      ],
      "Wrote Children's Books": [
        "Lewis Carroll",
        "Dr. Seuss",
        "Beatrix Potter",
        "Maurice Sendak",
      ],
      "Born in England": [
        "Lewis Carroll",
        "George Eliot",
        "Beatrix Potter",
        "E. M. Forster",
      ],
    },
    hint: "Alias, Audience, Birthplace",
    title: "Authors",
  },
  {
    groups: {
      "Has Multiple Heads": ["Hydra", "Geryon", "Cerberus", "Briareus"],
      "Killed by Heracles": ["Hydra", "Geryon", "Nemean Lion", "Nessus"],
      "Child of Echidna": ["Hydra", "Cerberus", "Nemean Lion", "Sphinx"],
    },
    hint: "Anatomy, Slayer, Parentage",
    title: "Greek Mythology",
  },
  {
    groups: {
      "Formed in Sweden": ["Roxette", "ABBA", "Axwell & Ingrosso", "The Hives"],
      "Has Had Female Member(s)": [
        "Roxette",
        "ABBA",
        "The Carpenters",
        "Fleetwood Mac",
      ],
      Duo: ["Roxette", "Axwell & Ingrosso", "The Carpenters", "Daft Punk"],
    },
    hint: "Nationality, Gender, Size",
    title: "Bands",
  },
  {
    groups: {
      "Invented by Accident": [
        "Microwave Oven",
        "Slinky",
        "Friction Match",
        "Mauve Dye",
      ],
      "Invented in the 20th Century": [
        "Microwave Oven",
        "Slinky",
        "Blender",
        "Helicopter",
      ],
      "Used in the Kitchen": [
        "Microwave Oven",
        "Friction Match",
        "Blender",
        "Can Opener",
      ],
    },
    hint: "Serendipity, Century, Room",
    title: "Inventions",
  },
  {
    groups: {
      "Name Starts With M": ["Maine", "Michigan", "Massachusetts", "Missouri"],
      "Borders Canada": ["Maine", "Michigan", "New Hampshire", "Vermont"],
      "Touches the Atlantic Ocean": [
        "Maine",
        "Massachusetts",
        "New Hampshire",
        "Delaware",
      ],
    },
    hint: "Initial, Border, Ocean",
    title: "States",
  },
];

export let puzzles = demo.concat(
  week1,
  week2,
  week3,
  week4,
  week5,
  week6,
  week7,
  week8,
  week9,
  week10,
  week11,
  week12,
  week13,
  week14,
  week15,
  week16,
  week17,
  week18,
  week19,
  week20,
  week21,
  week22,
  week23,
  week24,
  week25,
  week26,
  week27,
  week28,
  week29,
  week30,
  week31,
  week32,
  week33,
  week34,
  week35,
  week36,
  week37,
  week38,
  week39,
  week40,
  week41,
  week42,
  week43,
  week44,
  week45,
  week46,
  week47,
  week48,
  week49,
  week50,
  week51,
  week52,
  week53,
  week54,
  week55,
  week56,
  week57,
  week58,
  week59,
  week60,
  week61,
  week62,
  block1,
  block2,
  block3,
  block4,
  // Append new content here as blocks: block2, block3, ... (28 puzzles each).
);
