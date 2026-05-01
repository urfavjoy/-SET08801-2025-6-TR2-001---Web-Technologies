const CATEGORIES = [
  { id: "classic",   name: "Classic Hollywood",    icon: "🎩", desc: "Golden Age cinema through the 1960s." },
  { id: "scifi",     name: "Sci-Fi & Fantasy",     icon: "🚀", desc: "Worlds beyond — space, time, and magic." },
  { id: "action",    name: "Action & Adventure",   icon: "💥", desc: "Explosions, chases, and heroes." },
  { id: "horror",    name: "Horror & Thriller",    icon: "👻", desc: "Scares, slashers, and suspense." },
  { id: "animation", name: "Animation",            icon: "🎨", desc: "Hand-drawn, CGI, and stop-motion." },
  { id: "directors", name: "Directors & Auteurs",  icon: "🎬", desc: "The visionaries behind the camera." },
  { id: "oscars",    name: "Oscars & Awards",      icon: "🏆", desc: "Gold statues and prestige moments." },
  { id: "modern",    name: "Modern Blockbusters",  icon: "🎞️", desc: "21st-century hits and phenomena." }
];

const QUESTIONS = [

  {
    id: 1, category: "classic", difficulty: 1,
    question: "In Casablanca (1942), Humphrey Bogart famously says \"Here's looking at you, kid\" to which character?",
    options: ["Ilsa Lund", "Mrs. Robinson", "Norma Desmond", "Scarlett O'Hara"],
    correctIndex: 0,
    trivia: "Bogart ad-libbed the line — it wasn't in the script. Ingrid Bergman later said she had no idea the film would become iconic while filming it."
  },
  {
    id: 2, category: "classic", difficulty: 1,
    question: "Who plays Dorothy Gale in The Wizard of Oz (1939)?",
    options: ["Shirley Temple", "Judy Garland", "Audrey Hepburn", "Joan Crawford"],
    correctIndex: 1,
    trivia: "Judy Garland was 16 during filming. MGM originally wanted Shirley Temple, but 20th Century Fox wouldn't loan her out."
  },
  {
    id: 3, category: "classic", difficulty: 1,
    question: "\"Frankly, my dear, I don't give a damn\" is the closing line of which film?",
    options: ["Casablanca", "Gone with the Wind", "It Happened One Night", "A Streetcar Named Desire"],
    correctIndex: 1,
    trivia: "The line nearly broke the Hays Code — producer David O. Selznick was fined $5,000 for keeping \"damn\" in the final cut of Gone with the Wind (1939)."
  },
  {
    id: 4, category: "classic", difficulty: 2,
    question: "At what age did Orson Welles co-write, direct, produce, and star in Citizen Kane (1941)?",
    options: ["22", "25", "29", "34"],
    correctIndex: 1,
    trivia: "Welles was 25 when Citizen Kane was released. William Randolph Hearst, the film's real-life inspiration, tried unsuccessfully to suppress it."
  },
  {
    id: 5, category: "classic", difficulty: 2,
    question: "Gene Kelly's iconic dance in the rain appears in which 1952 musical?",
    options: ["An American in Paris", "Singin' in the Rain", "On the Town", "The Band Wagon"],
    correctIndex: 1,
    trivia: "Kelly had a 103°F fever when filming the title number. The \"rain\" was mixed with milk so it would read better on camera."
  },
  {
    id: 6, category: "classic", difficulty: 2,
    question: "Who directed Vertigo (1958), often cited as one of the greatest films ever made?",
    options: ["Billy Wilder", "Alfred Hitchcock", "John Ford", "Howard Hawks"],
    correctIndex: 1,
    trivia: "In 2012, Sight & Sound's decennial poll named Vertigo the greatest film of all time, dethroning Citizen Kane after 50 years at #1."
  },
  {
    id: 7, category: "classic", difficulty: 2,
    question: "What is \"Rosebud\" revealed to be at the end of Citizen Kane?",
    options: ["A racehorse", "A childhood sled", "A lost love letter", "A code word"],
    correctIndex: 1,
    trivia: "Screenwriter Herman Mankiewicz later claimed \"Rosebud\" was a rumored nickname Hearst used for his mistress Marion Davies — part of why Hearst loathed the film."
  },
  {
    id: 8, category: "classic", difficulty: 3,
    question: "Which 1934 film was the first to sweep the \"Big Five\" Oscars (Picture, Director, Actor, Actress, Screenplay)?",
    options: ["Mutiny on the Bounty", "It Happened One Night", "The Thin Man", "You Can't Take It With You"],
    correctIndex: 1,
    trivia: "Only two other films have matched the feat: One Flew Over the Cuckoo's Nest (1975) and The Silence of the Lambs (1991)."
  },
  {
    id: 9, category: "classic", difficulty: 3,
    question: "Sunset Boulevard (1950) opens with its narrator speaking from where?",
    options: ["A jail cell", "A swimming pool, face down, dead", "A psychiatric ward", "A graveyard"],
    correctIndex: 1,
    trivia: "Billy Wilder's original opening set the scene in a morgue, with corpses discussing how they died. Test audiences laughed, so he rewrote it."
  },
  {
    id: 10, category: "classic", difficulty: 3,
    question: "Who directed Marilyn Monroe in Some Like It Hot (1959)?",
    options: ["George Cukor", "Billy Wilder", "John Huston", "Howard Hawks"],
    correctIndex: 1,
    trivia: "The film was shot in black-and-white specifically because the heavy drag makeup on Tony Curtis and Jack Lemmon looked green in color tests."
  },

  /* ---------- SCI-FI & FANTASY ---------- */
  {
    id: 11, category: "scifi", difficulty: 1,
    question: "Who directed the original Star Wars (1977)?",
    options: ["Steven Spielberg", "Ridley Scott", "George Lucas", "James Cameron"],
    correctIndex: 2,
    trivia: "Lucas famously retained the merchandising rights in lieu of a bigger directing fee — a deal worth billions today."
  },
  {
    id: 12, category: "scifi", difficulty: 1,
    question: "What make and model is the time-machine car in Back to the Future (1985)?",
    options: ["Ford Mustang", "DeLorean DMC-12", "Pontiac Firebird", "Chevrolet Camaro"],
    correctIndex: 1,
    trivia: "The original script used a refrigerator as the time machine. It was changed partly over fears kids would climb inside real fridges."
  },
  {
    id: 13, category: "scifi", difficulty: 1,
    question: "Who directed E.T. the Extra-Terrestrial (1982)?",
    options: ["George Lucas", "Richard Donner", "Steven Spielberg", "Robert Zemeckis"],
    correctIndex: 2,
    trivia: "Spielberg based E.T. on an imaginary friend he invented after his parents' divorce."
  },
  {
    id: 14, category: "scifi", difficulty: 2,
    question: "In which Star Wars film does the line \"No, I am your father\" actually appear?",
    options: ["A New Hope", "The Empire Strikes Back", "Return of the Jedi", "Revenge of the Sith"],
    correctIndex: 1,
    trivia: "The commonly misquoted \"Luke, I am your father\" never appears in any film. The real line is from Empire (1980)."
  },
  {
    id: 15, category: "scifi", difficulty: 2,
    question: "What is the name of the sentient computer that turns on the crew in 2001: A Space Odyssey?",
    options: ["HAL 9000", "Skynet", "Mother", "WOPR"],
    correctIndex: 0,
    trivia: "HAL's letters are each one step before IBM — though Kubrick and Clarke always denied this was intentional."
  },
  {
    id: 16, category: "scifi", difficulty: 2,
    question: "Inception (2010) features a spinning top used as what?",
    options: ["A weapon", "A totem to test reality", "A child's toy flashback", "A clue to the vault code"],
    correctIndex: 1,
    trivia: "Nolan has confirmed the totem's true purpose is to ground its owner in their own mind — a rule the film's ending deliberately muddies."
  },
  {
    id: 17, category: "scifi", difficulty: 2,
    question: "Which siblings wrote and directed The Matrix (1999)?",
    options: ["The Coen Brothers", "The Wachowskis", "The Russo Brothers", "The Duffer Brothers"],
    correctIndex: 1,
    trivia: "Keanu Reeves, Carrie-Anne Moss, and Laurence Fishburne underwent four months of martial-arts training with Yuen Woo-ping before shooting began."
  },
  {
    id: 18, category: "scifi", difficulty: 3,
    question: "Blade Runner (1982) is adapted from which Philip K. Dick novel?",
    options: ["Ubik", "The Man in the High Castle", "Do Androids Dream of Electric Sheep?", "A Scanner Darkly"],
    correctIndex: 2,
    trivia: "Dick died four months before the film premiered, but screened about 20 minutes of footage and declared it \"exactly as I had imagined it.\""
  },
  {
    id: 19, category: "scifi", difficulty: 3,
    question: "Who directed the 1972 Soviet sci-fi film Solaris?",
    options: ["Sergei Eisenstein", "Andrei Tarkovsky", "Stanley Kubrick", "Alejandro Jodorowsky"],
    correctIndex: 1,
    trivia: "Tarkovsky conceived Solaris partly as a rebuke to 2001, which he dismissed as \"sterile\" and too focused on technology over humanity."
  },
  {
    id: 20, category: "scifi", difficulty: 3,
    question: "How many Oscars did The Lord of the Rings: The Return of the King (2003) win?",
    options: ["7", "9", "11", "13"],
    correctIndex: 2,
    trivia: "It went 11-for-11 on its nominations — tying Ben-Hur and Titanic for most Oscars ever, and the only film to sweep every category it was nominated in."
  },

  {
    id: 21, category: "action", difficulty: 1,
    question: "In Die Hard (1988), what is the name of Bruce Willis's cop character?",
    options: ["John Matrix", "Martin Riggs", "John McClane", "Jack Traven"],
    correctIndex: 2,
    trivia: "The role was offered to Arnold Schwarzenegger, Sylvester Stallone, Clint Eastwood, and several others before Willis — then a TV actor — got the part."
  },
  {
    id: 22, category: "action", difficulty: 1,
    question: "Who plays Indiana Jones in the original trilogy?",
    options: ["Harrison Ford", "Tom Selleck", "Kurt Russell", "Sam Neill"],
    correctIndex: 0,
    trivia: "Tom Selleck was Spielberg's first choice but couldn't be released from his Magnum, P.I. contract — leaving the door open for Ford."
  },
  {
    id: 23, category: "action", difficulty: 1,
    question: "Who played James Bond first on the big screen, in Dr. No (1962)?",
    options: ["Roger Moore", "Sean Connery", "George Lazenby", "Timothy Dalton"],
    correctIndex: 1,
    trivia: "Ian Fleming initially disliked Connery's casting — he wanted a more \"refined\" actor — but changed his mind after the film's release."
  },
  {
    id: 24, category: "action", difficulty: 1,
    question: "What four-word catchphrase does Arnold Schwarzenegger deliver in The Terminator (1984)?",
    options: ["\"Hasta la vista, baby\"", "\"I'll be back.\"", "\"Come with me.\"", "\"Get to the chopper!\""],
    correctIndex: 1,
    trivia: "Arnold struggled to say it naturally on set — his accent kept making \"I'll\" sound like \"Aisle.\" Director James Cameron nearly cut the line."
  },
  {
    id: 25, category: "action", difficulty: 2,
    question: "Who directed Mad Max: Fury Road (2015)?",
    options: ["Zack Snyder", "George Miller", "Michael Bay", "Denis Villeneuve"],
    correctIndex: 1,
    trivia: "Miller was 70 when the film was released. The story was developed via 3,500 storyboards before a word of the screenplay was written."
  },
  {
    id: 26, category: "action", difficulty: 2,
    question: "Which actor won a posthumous Oscar for playing the Joker in The Dark Knight (2008)?",
    options: ["Jack Nicholson", "Heath Ledger", "Joaquin Phoenix", "Jared Leto"],
    correctIndex: 1,
    trivia: "Ledger locked himself in a hotel for a month keeping a diary in character. He died in January 2008, six months before the film's release."
  },
  {
    id: 27, category: "action", difficulty: 2,
    question: "In Speed (1994), the bus must stay above what speed or the bomb detonates?",
    options: ["45 mph", "50 mph", "55 mph", "60 mph"],
    correctIndex: 1,
    trivia: "Keanu Reeves shaved his head before shooting began, forcing the character to be rewritten as a military-style cop instead of a traditional detective."
  },
  {
    id: 28, category: "action", difficulty: 2,
    question: "Heat (1995) featured the first on-screen scene together between which two actors?",
    options: ["Pacino & De Niro", "Brando & Pacino", "Hoffman & De Niro", "Nicholson & Pacino"],
    correctIndex: 0,
    trivia: "Pacino and De Niro had both appeared in The Godfather Part II, but their characters never shared a scene. Heat's diner scene was their first on-screen together."
  },
  {
    id: 29, category: "action", difficulty: 3,
    question: "Who co-directed John Wick (2014) alongside Chad Stahelski?",
    options: ["David Leitch", "Sam Hargrave", "J.J. Perry", "Darren Aronofsky"],
    correctIndex: 0,
    trivia: "Both Stahelski and Leitch are former stunt performers; Stahelski doubled Keanu Reeves on The Matrix. Leitch went uncredited on the first film."
  },
  {
    id: 30, category: "action", difficulty: 3,
    question: "The Raid: Redemption (2011) was filmed in which country?",
    options: ["South Korea", "Thailand", "Indonesia", "Hong Kong"],
    correctIndex: 2,
    trivia: "Director Gareth Evans is Welsh but moved to Indonesia and built the film around the indigenous martial art of pencak silat."
  },


  {
    id: 31, category: "horror", difficulty: 1,
    question: "The famous shower scene appears in which Alfred Hitchcock film?",
    options: ["The Birds", "Rear Window", "Psycho", "Vertigo"],
    correctIndex: 2,
    trivia: "The shower scene contains 78 camera setups and 52 cuts in under 3 minutes. Chocolate syrup was used for blood because it filmed better in black-and-white."
  },
  {
    id: 32, category: "horror", difficulty: 1,
    question: "\"Here's Johnny!\" is ad-libbed by which actor in which film?",
    options: ["Anthony Perkins in Psycho", "Jack Nicholson in The Shining", "Robert De Niro in Cape Fear", "Anthony Hopkins in Silence of the Lambs"],
    correctIndex: 1,
    trivia: "Nicholson improvised the line as a reference to Ed McMahon's nightly Tonight Show intro. Kubrick nearly cut it — he didn't get the reference."
  },
  {
    id: 33, category: "horror", difficulty: 1,
    question: "John Williams's two-note theme announces the shark in which Spielberg film?",
    options: ["Close Encounters", "Jurassic Park", "Jaws", "Duel"],
    correctIndex: 2,
    trivia: "Spielberg initially thought the theme was a joke when Williams played it for him on piano. It won the 1975 Oscar for Best Original Score."
  },
  {
    id: 34, category: "horror", difficulty: 2,
    question: "Jordan Peele won an Oscar for Get Out (2017) in which category?",
    options: ["Best Director", "Best Original Screenplay", "Best Picture", "Best Actor"],
    correctIndex: 1,
    trivia: "Peele was the first Black screenwriter to win Best Original Screenplay. He originally wrote the ending as a tragedy before reshooting it."
  },
  {
    id: 35, category: "horror", difficulty: 2,
    question: "Who plays Hannibal Lecter in The Silence of the Lambs (1991)?",
    options: ["Anthony Hopkins", "Gene Hackman", "Al Pacino", "Michael Caine"],
    correctIndex: 0,
    trivia: "Hopkins is on screen for only about 16 minutes — one of the shortest performances ever to win Best Actor."
  },
  {
    id: 36, category: "horror", difficulty: 2,
    question: "John Carpenter's Halloween (1978) introduced which iconic slasher villain?",
    options: ["Freddy Krueger", "Michael Myers", "Jason Voorhees", "Ghostface"],
    correctIndex: 1,
    trivia: "Myers's mask is a modified William Shatner Captain Kirk mask, spray-painted white. The production reportedly bought it for under $2."
  },
  {
    id: 37, category: "horror", difficulty: 2,
    question: "Who directs and slashes through Scream (1996)?",
    options: ["John Carpenter", "Wes Craven", "Sam Raimi", "Tobe Hooper"],
    correctIndex: 1,
    trivia: "Drew Barrymore was originally cast as Sidney — she asked to play Casey instead so her early death would shock audiences who'd expect her to survive."
  },
  {
    id: 38, category: "horror", difficulty: 3,
    question: "F.W. Murnau's unauthorized Dracula adaptation Nosferatu was released in what year?",
    options: ["1920", "1922", "1931", "1939"],
    correctIndex: 1,
    trivia: "Bram Stoker's widow sued the production for copyright infringement and a court ordered all prints destroyed. A handful survived, saving the film for history."
  },
  {
    id: 39, category: "horror", difficulty: 3,
    question: "Which 1973 British folk-horror film climaxes in a pagan sacrifice on a Scottish island?",
    options: ["Don't Look Now", "The Wicker Man", "The Omen", "Witchfinder General"],
    correctIndex: 1,
    trivia: "Christopher Lee considered his role as Lord Summerisle his finest performance and worked for free to get the film made."
  },
  {
    id: 40, category: "horror", difficulty: 3,
    question: "The Exorcist (1973) was directed by whom?",
    options: ["Roman Polanski", "William Friedkin", "Dario Argento", "Brian De Palma"],
    correctIndex: 1,
    trivia: "The film was the first horror movie ever nominated for Best Picture. Linda Blair was 12 during filming and used a body double for the most graphic shots."
  },

  {
    id: 41, category: "animation", difficulty: 1,
    question: "Which 1937 film was the first full-length cel-animated feature in history?",
    options: ["Pinocchio", "Fantasia", "Snow White and the Seven Dwarfs", "Bambi"],
    correctIndex: 2,
    trivia: "The press mockingly called it \"Disney's Folly\" during production. It became the highest-grossing sound film of its time."
  },
  {
    id: 42, category: "animation", difficulty: 1,
    question: "Toy Story (1995) holds what distinction in animation history?",
    options: ["First stop-motion feature", "First fully computer-animated feature film", "First Pixar short", "First film to win Best Animated Feature Oscar"],
    correctIndex: 1,
    trivia: "The Best Animated Feature Oscar didn't exist until 2001. Toy Story received a special achievement Academy Award instead."
  },
  {
    id: 43, category: "animation", difficulty: 1,
    question: "Who voices Mufasa in The Lion King (1994)?",
    options: ["Morgan Freeman", "James Earl Jones", "Samuel L. Jackson", "Danny Glover"],
    correctIndex: 1,
    trivia: "Jones reprised the role in the 2019 photorealistic remake — the only major cast member to return from the original."
  },
  {
    id: 44, category: "animation", difficulty: 2,
    question: "Hayao Miyazaki's Spirited Away (2001) won Best Animated Feature at the Oscars that year — it remains the only winner of which kind?",
    options: ["The only hand-drawn winner", "The only non-English-language winner", "The only Japanese winner", "The only silent winner"],
    correctIndex: 1,
    trivia: "It's also the only winner of that category released before the category itself existed in its home country's award season for the year in question."
  },
  {
    id: 45, category: "animation", difficulty: 2,
    question: "Wall-E (2008) falls in love with another robot named what?",
    options: ["EVE", "MO", "AUTO", "GO-4"],
    correctIndex: 0,
    trivia: "Director Andrew Stanton deliberately made the first 40 minutes nearly dialogue-free — a bold choice for a major studio animated film."
  },
  {
    id: 46, category: "animation", difficulty: 2,
    question: "Which song from Frozen (2013) won the Oscar for Best Original Song?",
    options: ["\"Do You Want to Build a Snowman?\"", "\"Let It Go\"", "\"For the First Time in Forever\"", "\"Love Is an Open Door\""],
    correctIndex: 1,
    trivia: "Songwriters Kristen Anderson-Lopez and Robert Lopez wrote \"Let It Go\" so compellingly that Elsa was rewritten from villain to heroine to match the song."
  },
  {
    id: 47, category: "animation", difficulty: 2,
    question: "Spider-Man: Into the Spider-Verse (2018) did what?",
    options: [
      "Was the first Marvel film to win Best Picture",
      "Won the Oscar for Best Animated Feature",
      "Was directed by Bong Joon-ho",
      "Became the highest-grossing animated film ever"
    ],
    correctIndex: 1,
    trivia: "Its hybrid 2D/3D style took so long to develop that each animator averaged about one second of footage per week."
  },
  {
    id: 48, category: "animation", difficulty: 3,
    question: "Who directed the landmark 1988 anime Akira?",
    options: ["Hayao Miyazaki", "Satoshi Kon", "Katsuhiro Otomo", "Mamoru Hosoda"],
    correctIndex: 2,
    trivia: "Otomo adapted Akira from his own manga, which he was still writing when the film released — forcing him to invent a new ending for the movie."
  },
  {
    id: 49, category: "animation", difficulty: 3,
    question: "Persepolis (2007) is a hand-drawn animated memoir by which filmmaker?",
    options: ["Sylvain Chomet", "Marjane Satrapi", "Isao Takahata", "Nick Park"],
    correctIndex: 1,
    trivia: "Satrapi adapted her own graphic novels about growing up in Iran during the Islamic Revolution. The film was nominated for Best Animated Feature."
  },
  {
    id: 50, category: "animation", difficulty: 3,
    question: "Which studio produced the stop-motion film Coraline (2009)?",
    options: ["Aardman", "Pixar", "Laika", "Studio Ghibli"],
    correctIndex: 2,
    trivia: "Coraline was Laika's first feature. The Other Mother puppet alone had 28 interchangeable faces to create its full range of expressions."
  },

  
  {
    id: 51, category: "directors", difficulty: 1,
    question: "Who directed Jurassic Park (1993)?",
    options: ["James Cameron", "Steven Spielberg", "Ridley Scott", "Robert Zemeckis"],
    correctIndex: 1,
    trivia: "Spielberg finished editing Jurassic Park from Poland — over satellite link with Stan Winston — while shooting Schindler's List."
  },
  {
    id: 52, category: "directors", difficulty: 1,
    question: "Pulp Fiction (1994) was directed by whom?",
    options: ["Robert Rodriguez", "Oliver Stone", "Quentin Tarantino", "Paul Thomas Anderson"],
    correctIndex: 2,
    trivia: "The film's Oscar for Best Original Screenplay was shared between Tarantino and Roger Avary, who also contributed to Reservoir Dogs."
  },
  {
    id: 53, category: "directors", difficulty: 1,
    question: "Lady Bird, Little Women, and Barbie were all directed by whom?",
    options: ["Sofia Coppola", "Greta Gerwig", "Kathryn Bigelow", "Chloé Zhao"],
    correctIndex: 1,
    trivia: "Barbie (2023) made Gerwig the first solo female director of a billion-dollar-grossing live-action film."
  },
  {
    id: 54, category: "directors", difficulty: 2,
    question: "Which pair of siblings directed Fargo (1996) and No Country for Old Men (2007)?",
    options: ["The Russos", "The Wachowskis", "The Coens", "The Dardennes"],
    correctIndex: 2,
    trivia: "The brothers shared directing credit for decades, but only Joel was officially credited until 2004 — a DGA quirk they eventually got around."
  },
  {
    id: 55, category: "directors", difficulty: 2,
    question: "Taxi Driver (1976), Goodfellas (1990), and The Departed (2006) were all directed by whom?",
    options: ["Francis Ford Coppola", "Martin Scorsese", "Sidney Lumet", "Brian De Palma"],
    correctIndex: 1,
    trivia: "Scorsese was nominated for Best Director six times before finally winning for The Departed (2006)."
  },
  {
    id: 56, category: "directors", difficulty: 2,
    question: "Stanley Kubrick's final completed film was which 1999 release?",
    options: ["Full Metal Jacket", "Eyes Wide Shut", "Dr. Strangelove", "A.I. Artificial Intelligence"],
    correctIndex: 1,
    trivia: "Kubrick died just days after delivering the final cut to Warner Bros. He had been developing the project for nearly 30 years."
  },
  {
    id: 57, category: "directors", difficulty: 2,
    question: "Bong Joon-ho also directed which murder-mystery released in 2003?",
    options: ["Oldboy", "Memories of Murder", "The Chaser", "I Saw the Devil"],
    correctIndex: 1,
    trivia: "Memories of Murder dramatizes the real-life Hwaseong serial killings, which remained unsolved until 2019 — over 30 years after the first murder."
  },
  {
    id: 58, category: "directors", difficulty: 3,
    question: "Akira Kurosawa's Seven Samurai was released in what year?",
    options: ["1950", "1954", "1961", "1965"],
    correctIndex: 1,
    trivia: "Kurosawa's film was remade in Hollywood as The Magnificent Seven (1960). John Sturges bought the remake rights directly from Toho Studios."
  },
  {
    id: 59, category: "directors", difficulty: 3,
    question: "Federico Fellini's autobiographical masterpiece 8½ (1963) earned how many Oscars?",
    options: ["1", "2", "3", "5"],
    correctIndex: 1,
    trivia: "It won Best Foreign Language Film and Best Costume Design. The title refers to Fellini's own count of his directed features at the time."
  },
  {
    id: 60, category: "directors", difficulty: 3,
    question: "Which director's \"Dollars Trilogy\" launched Clint Eastwood's film career?",
    options: ["Francis Ford Coppola", "Sergio Leone", "Sam Peckinpah", "Don Siegel"],
    correctIndex: 1,
    trivia: "The trilogy — A Fistful of Dollars, For a Few Dollars More, and The Good, the Bad and the Ugly — was shot primarily in Spain with Italian financing."
  },


  {
    id: 61, category: "oscars", difficulty: 1,
    question: "Parasite (2019) made history as the first film in what category to win Best Picture?",
    options: ["The first horror film", "The first non-English-language film", "The first South Korean film", "Both the second and the third"],
    correctIndex: 3,
    trivia: "Director Bong Joon-ho had previously joked that the Oscars were a \"local\" American awards show. A year later he was holding four of them."
  },
  {
    id: 62, category: "oscars", difficulty: 1,
    question: "Leonardo DiCaprio won his first Best Actor Oscar for which 2015 film?",
    options: ["The Wolf of Wall Street", "The Revenant", "Once Upon a Time in Hollywood", "J. Edgar"],
    correctIndex: 1,
    trivia: "DiCaprio was nominated five times before finally winning. He famously ate real bison liver on camera for the role."
  },
  {
    id: 63, category: "oscars", difficulty: 1,
    question: "Everything Everywhere All at Once won Best Picture at the 95th Academy Awards — what year's ceremony?",
    options: ["2021", "2022", "2023", "2024"],
    correctIndex: 2,
    trivia: "The film swept seven Oscars including three acting awards — Michelle Yeoh, Ke Huy Quan, and Jamie Lee Curtis — a sweep not seen since 1976."
  },
  {
    id: 64, category: "oscars", difficulty: 2,
    question: "Which actress holds the record for the most Best Actress Oscar wins, with four?",
    options: ["Meryl Streep", "Bette Davis", "Katharine Hepburn", "Frances McDormand"],
    correctIndex: 2,
    trivia: "Hepburn won for Morning Glory (1933), Guess Who's Coming to Dinner (1967), The Lion in Winter (1968), and On Golden Pond (1981). She never attended a ceremony to collect one."
  },
  {
    id: 65, category: "oscars", difficulty: 2,
    question: "Who was the first woman to win the Best Director Oscar?",
    options: ["Sofia Coppola", "Jane Campion", "Kathryn Bigelow", "Chloé Zhao"],
    correctIndex: 2,
    trivia: "Bigelow won in 2010 for The Hurt Locker, beating her ex-husband James Cameron (Avatar). Only two other women have won since — Zhao and Campion."
  },
  {
    id: 66, category: "oscars", difficulty: 2,
    question: "Which actor holds the record for most acting Oscar nominations?",
    options: ["Jack Nicholson", "Meryl Streep", "Katharine Hepburn", "Daniel Day-Lewis"],
    correctIndex: 1,
    trivia: "Streep has 21 nominations — 17 for Best Actress and 4 for Best Supporting Actress — with three wins."
  },
  {
    id: 67, category: "oscars", difficulty: 2,
    question: "Slumdog Millionaire (2008) — Best Picture winner — was directed by whom?",
    options: ["Ang Lee", "Danny Boyle", "Stephen Frears", "Sam Mendes"],
    correctIndex: 1,
    trivia: "A.R. Rahman won two Oscars for the film — Best Original Score and Best Original Song (\"Jai Ho\") — in the same evening."
  },
  {
    id: 68, category: "oscars", difficulty: 3,
    question: "Halle Berry became the first Black actress to win Best Actress for which 2001 film?",
    options: ["Monster's Ball", "Training Day", "In the Bedroom", "Ali"],
    correctIndex: 0,
    trivia: "As of today, Berry remains the only Black woman to have won Best Actress, over two decades after her historic win."
  },
  {
    id: 69, category: "oscars", difficulty: 3,
    question: "Mad Max: Fury Road won how many Academy Awards?",
    options: ["2", "4", "6", "8"],
    correctIndex: 2,
    trivia: "All six wins were in technical categories — the most of any film at the 2016 ceremony, though Spotlight took Best Picture."
  },
  {
    id: 70, category: "oscars", difficulty: 3,
    question: "Only three films share the record for most Oscars won, with 11 each. Which is NOT one of them?",
    options: ["Ben-Hur (1959)", "Titanic (1997)", "The Lord of the Rings: The Return of the King (2003)", "Schindler's List (1993)"],
    correctIndex: 3,
    trivia: "Schindler's List won 7 Oscars — a lot, but not enough. All three record-holders also won Best Picture."
  },

  /* ---------- MODERN BLOCKBUSTERS ---------- */
  {
    id: 71, category: "modern", difficulty: 1,
    question: "Which 2009 James Cameron film remains the highest-grossing movie of all time?",
    options: ["Titanic", "Avatar", "Avengers: Endgame", "Star Wars: The Force Awakens"],
    correctIndex: 1,
    trivia: "Avatar has been #1 at the worldwide box office twice — it lost the title to Endgame in 2019 and reclaimed it via a 2021 Chinese re-release."
  },
  {
    id: 72, category: "modern", difficulty: 1,
    question: "Forrest Gump (1994) — \"Life is like a box of chocolates\" — stars which actor in the title role?",
    options: ["Robin Williams", "Tom Hanks", "Kevin Costner", "Dennis Quaid"],
    correctIndex: 1,
    trivia: "Hanks won back-to-back Best Actor Oscars for Philadelphia (1993) and Forrest Gump — a feat previously only achieved by Spencer Tracy."
  },
  {
    id: 73, category: "modern", difficulty: 1,
    question: "The first Harry Potter film hit theaters in what year?",
    options: ["1999", "2001", "2003", "2005"],
    correctIndex: 1,
    trivia: "The film was titled Harry Potter and the Philosopher's Stone internationally but Sorcerer's Stone in the US — including alternate shots for a few key scenes."
  },
  {
    id: 74, category: "modern", difficulty: 2,
    question: "Joaquin Phoenix won his Best Actor Oscar for which role?",
    options: ["Freddie Quell in The Master", "Johnny Cash in Walk the Line", "Arthur Fleck in Joker", "Commodus in Gladiator"],
    correctIndex: 2,
    trivia: "Phoenix lost 52 pounds for the role, which he said warped his psychology so much that the character started dictating his decisions on set."
  },
  {
    id: 75, category: "modern", difficulty: 2,
    question: "David Fincher's The Social Network (2010) was written by which screenwriter?",
    options: ["Charlie Kaufman", "Aaron Sorkin", "Diablo Cody", "Tony Gilroy"],
    correctIndex: 1,
    trivia: "Sorkin won the Oscar for Best Adapted Screenplay. He famously wrote the opening scene's breakup dialogue in a single weekend."
  },
  {
    id: 76, category: "modern", difficulty: 2,
    question: "Oppenheimer (2023) — Best Picture winner — was directed by whom?",
    options: ["Denis Villeneuve", "Christopher Nolan", "Paul Thomas Anderson", "David Fincher"],
    correctIndex: 1,
    trivia: "It was Nolan's first Best Director and Best Picture win after a 20-year career. The film was shot on a mix of IMAX 65mm color and custom black-and-white IMAX stock."
  },
  {
    id: 77, category: "modern", difficulty: 2,
    question: "Barbie (2023) crossed the $1 billion worldwide mark — making Greta Gerwig the first solo female director to do what?",
    options: [
      "Win Best Director twice",
      "Direct a billion-dollar live-action film",
      "Direct a superhero film",
      "Win the Palme d'Or"
    ],
    correctIndex: 1,
    trivia: "Barbie outgrossed every Christopher Nolan film to date — including Oppenheimer, with which it was counter-programmed on the same July weekend."
  },
  {
    id: 78, category: "modern", difficulty: 3,
    question: "Christopher Nolan's Dunkirk (2017) weaves together how many simultaneous timelines?",
    options: ["Two", "Three", "Four", "Five"],
    correctIndex: 1,
    trivia: "The three strands — a week on land, a day at sea, and an hour in the air — converge by the climax in Nolan's tightest running time of any wide-release feature."
  },
  {
    id: 79, category: "modern", difficulty: 3,
    question: "Which 2003 South Korean revenge thriller won the Grand Prix at Cannes?",
    options: ["Memories of Murder", "Oldboy", "The Handmaiden", "A Bittersweet Life"],
    correctIndex: 1,
    trivia: "Park Chan-wook's jury head Quentin Tarantino campaigned hard for Oldboy to win the Palme d'Or that year — it finished runner-up to Fahrenheit 9/11."
  },
  {
    id: 80, category: "modern", difficulty: 3,
    question: "Which Marvel Cinematic Universe film briefly dethroned Avatar as the highest-grossing film ever in 2019?",
    options: ["Avengers: Infinity War", "Black Panther", "Avengers: Endgame", "Spider-Man: No Way Home"],
    correctIndex: 2,
    trivia: "Endgame held the crown for about two years. A 2021 re-release of Avatar in China — where Marvel films faced delays — was enough to flip the record back."
  }
];

if (typeof window !== "undefined") {
  window.CATEGORIES = CATEGORIES;
  window.QUESTIONS  = QUESTIONS;
}
