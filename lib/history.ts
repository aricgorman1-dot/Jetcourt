/** One dated part of the sport's history. The words match the game's world notes. */
export const eras = [
  {
    id: "broom", name: "The broom", years: "1947 to 1950",
    paragraphs: [
      "Meridian is an old port on a wide estuary, and in 1947 its harbor cranes had a problem. Somebody had to check every boom for cracks, and the only way to reach one was to climb it.",
      "A foreman at the harbor engine works thought there was a better way. The works made small starter turbines for cargo jets, so the foreman fixed one to a steel tube, added a saddle, and sent a crane inspector up on it. Dockers watching from the quay said the thing looked like a broom. Its first job was sweeping cranes for cracks, so the name stuck.",
      "Those early brooms ran hot and burned their riders, and nobody had yet fitted one with a belt. Even so, a machine that could carry one person anywhere in the harbor was too useful to leave to the crane inspectors. Meridian had a second problem, and this one was two miles wide.",
    ],
  },
  {
    id: "couriers", name: "The couriers", years: "1951 to 1953",
    paragraphs: [
      "The harbor was two miles across and had no bridge. No ship could unload until its papers reached the customs house. By 1951 the shipping agents were hiring couriers on brooms to carry them.",
      "The couriers flew in crews of seven, because seven was the number the harbor lift held. They were quick, and they set down wherever the delivery was going. In 1952 the harbor board banned landings on working quays and hung drop hoops on the cranes: two wide ones down low for parcels, and one small one up high for document pouches. From then on a courier had to make the drop through a hoop without stopping.",
      "A small hoop is not easy to hit from a moving broom, and soon the crews were betting lunch on clean drops. A wide hoop paid two sandwiches. The small high one paid three, and those are still the points for each. Before long the crews wanted to know who was best, and a working quay was no place to find out.",
    ],
  },
  {
    id: "court", name: "The jet court", years: "1954 to 1959",
    paragraphs: [
      "From 1954 the crews played each other on summer evenings above the air freight apron, where the cargo jets parked. It had room, and loading lamps to play under. They scored through hoops like the ones on the cranes and called them gates. The ball was a scrap turbine core housing wrapped in tape, which they called the Core.",
      "In 1955 the harbor board made the brooms safer, with a belt, a speed governor and a grip that settled the broom to the ground when the rider let go. The play took longer to tame. One match in 1956 had no rider left flying by halftime. The firms, short of couriers on Monday, forced a ban on hitting from behind.",
      "A parachute flare used to call the crews back from the break. In 1958 Pilar Sorrel caught one in courier gauntlets and argued for three points until the referee gave in. After that a lit ball, the Comet, replaced the flare. In 1959 Bram Tolliver flew through a gate still holding the Core and took the gate along. Since then the Core must be thrown. Even so, the game belonged to one harbor. Few other towns could afford a broom.",
    ],
  },
  {
    id: "fan-broom", name: "The fan broom", years: "1961 to 1965",
    paragraphs: [
      "In 1961 a new kind of broom arrived. The fan broom had cool exhaust and half the fuel bill, so towns that had never been able to afford a broom began buying them for work.",
      "Each town had a different job in mind. At Port Azure the harbor pilots flew out to meet ships. In Volt City the tram crews used them to reach overhead wires. Glacier City's last ice cutters bought them, and so did the market porters of Orchid Drift, who had flowers to rush to the early train. Crews who flew together all day soon had teams, and each summer those teams traveled to Meridian to play the couriers on the apron.",
      "Then the couriers ran out of work. The harbor bridge opened in 1964, and the telex now carried a ship's papers. The courier firms closed. The visiting teams kept coming each summer anyway, though now they had only each other to play.",
    ],
  },
  {
    id: "league", name: "The league", years: "1966 to 1969",
    paragraphs: [
      "By 1966 the apron stood empty. Air freight had moved inland and taken the cargo jets with it. What it left behind was the only lit ground in the sport, and four teams who still wanted somewhere to play.",
      "So that year the pilots, the tram crews, the ice cutters and the flower porters formed the Aerial League and agreed to share the gate money. The harbor board put up timber stands, the apron was renamed Meridian Skypark, and every match was played there.",
      "One thing still got in the way. The league played in summer, which was when most riders were busiest at their trades. In 1968 the season moved to run from autumn through spring. Ember Coast, whose villages fish hardest in summer, joined that same year, and Eclipse United came down from the moors in 1969. That made six clubs. By then fan brooms were selling a long way beyond the estuary.",
    ],
  },
  {
    id: "championship", name: "The World Championship", years: "1972 to 1986",
    paragraphs: [
      "Fan brooms sold abroad as work machines, and every region that bought them worked out a game of its own. There was the league code, the northern works code, the water code and the open desert code.",
      "League clubs learned how different those were when they began touring for gate money in 1972. A club could arrive knowing its own game well and find that the home side played by other rules.",
      "In 1983 a broadcaster paid for the best clubs to meet at Skypark. Nobody would give up a code, so each match used the code of the club drawn first. Referee Odile Marsh-Baker carried four rulebooks and had to know which one was in force that day. It took until 1986 for the sport to agree on one shared code.",
    ],
  },
];

/** `color` is the club's text color in the game. Badges are in public/clubs. */
export type ClubStory = { id: string; name: string; mascot: string; color: string; text: string };

export const leagueClubs: ClubStory[] = [
  { id: "azure", name: "Port Azure", mascot: "The Ray", color: "#a9caff", text: "Sixty miles downriver from Meridian, where the estuary meets the sea, stands Port Azure. It is a bright, breezy town of pale limestone that lives on deep-water docks, ferries and ship repair. Harbor pilots board ships here and steer them upriver, and the pilot crews had always raced each other out to the next ship. In 1961 they gave up sailing cutters for fan brooms, took to racing the channel markers home, and founded the club. The ray is a real one, which followed the pilot boats every summer." },
  { id: "ember", name: "Ember Coast", mascot: "The Kite", color: "#ff9c91", text: "Ember Coast began with a quarrel between two kite-making families. They settled it with a broom match at the 1963 kite festival, and the club grew from that game. Its home is a line of fishing villages under red sandstone cliffs, ninety miles down the coast from Port Azure, hot and dry with a steady sea wind. The villages live on sardines caught at night by lamp boats, and spotters flew brooms off the cliffs to find the shoals. The club joined the league in 1968, once the season no longer clashed with the summer run." },
  { id: "volt", name: "Volt Union", mascot: "The Jackrabbit", color: "#dafa43", text: "The first Volt Union kit was cut from yellow safety jackets. They came from the overhead line crews of Union Tramways and Power, the one company that runs both the trams and the power station in Volt City. It is a flat industrial city on canals, 180 miles inland to the north of Meridian, with hard winters. The crews got brooms in 1961 to reach tram wires and pylons, and a year later they founded the club at the main depot. A jackrabbit lived in the depot yard. The club belongs to its members, who still vote for the captain." },
  { id: "glacier", name: "Glacier City", mascot: "The Polar Bear", color: "#e0f9ff", text: "Ice built Glacier City. It stands on a mountain lake, 3,500 feet up and 220 miles inland from Meridian by rail, and it grew on block ice cut from the lake and sent to the coast by train. The polar bear was the ice company's brand. Hydro power and winter visitors have replaced that trade, but in 1964 the last ice cutters joined the mountain rescue fliers to found the club. Winters are long there, and the lake freezes from December to March. The frozen lake was the only flat ground they had." },
  { id: "orchid", name: "Orchid Drift", mascot: "The Hummingbird", color: "#d796ff", text: "At dawn in Orchid Drift the growers are already selling at the flower market. The town lies in a warm, wet valley ninety miles upriver from Meridian, and it raises cut flowers and orchids under glass. In 1962 the market porters got brooms so they could rush boxes to the early train without bruising a petal. Their delivery crew became the club in 1965. The flowers once traveled packed in Glacier City ice, which is why the two clubs still swap ice and flowers." },
  { id: "eclipse", name: "Eclipse United", mascot: "The Wolf", color: "#ffac51", text: "Neither Eastmoor nor Westmoor could pay the league fee alone. They are wool and slate towns three miles apart on high moorland, forty miles beyond Volt City, where it is cold, wet and often in cloud. Each had a broom club of shepherds and quarry workers, and the league wanted only one moor club. So the two committees met at the hill observatory and signed a merger during the solar eclipse of 1968. At the party that night the power line from Volt City failed. Each side still blames the other." },
];

export const worldClubs: ClubStory[] = [
  { id: "saffron", name: "Saffron Ridge", mascot: "The Tiger", color: "#ffb070", text: "Visiting teams eat before they play at Saffron Ridge. The custom goes back to when the town was three days by truck from the railhead, and it has outlasted the long drive. Saffron Ridge is a market town on a high desert plateau, about 900 miles southeast of Meridian, with hot days and cold nights. It grows saffron on irrigated terraces and trades spice. Traders and goat herders, who mustered by broom, founded the club in 1971, and the tiger was a trading house's bale mark. In 1988 the club took the world title, the first from outside the league." },
  { id: "verdant", name: "Verdant Reach", mascot: "The Gorilla", color: "#86e6a5", text: "It rains most afternoons in Verdant Reach, a timber and river town in hot equatorial forest about 2,500 miles south of Meridian. The last stretch of the trip is by riverboat. Logging crews used brooms there to survey the tall trees and top them, and in 1974 they formed a club. They played between the trunks with no boundary, and the last rider flying was the winner. Most logging ended in the 1990s. Since then the club has planted a tree on the cut ground for every goal. Gorillas live in the hills upriver." },
  { id: "halcyon", name: "Halcyon Bay", mascot: "The Kingfisher", color: "#b5e6ff", text: "Most of Halcyon Bay is tidal shallows, too thin for boats and too soft to walk on. So the oyster crews and lighthouse staff of this cold, gray fishing bay, about 600 miles north of Meridian, crossed the flats by broom. They founded the club in 1970 and played over the water, where a dropped ball means a cold swim. The bay lost three world finals before it won one in 1997. Whenever the team is away, an old harbor light is lit." },
  { id: "coral", name: "Coral Strand", mascot: "The Octopus", color: "#ffb9bd", text: "Seven low coral islands ring one lagoon in warm tropical sea, about 3,000 miles from Meridian. Together they are Coral Strand, and they live on fishing, pearl shell, a reef research station and visitors. Brooms came in the 1960s for mail and medical runs between the islands, and for years the games were island against island. One club formed at last in 1976. Its first team took one rider from each island, so that nobody could complain. The team still gathers by boat for home matches, with a band on the cabin roof." },
  { id: "cinder", name: "Cinder Mesa", mascot: "The Rattlesnake", color: "#ffa98c", text: "Fans at Cinder Mesa rattle jars of cinder stones, a habit that began as a way to clear snakes out of the stands. The town is a dry upland place on old lava fields, a mile high and about 800 miles west of Meridian. The volcano standing over it has not erupted for two hundred years. Cinder Mesa quarries basalt and cinder, blows glass from its own sand and runs hot spring baths. Quarry crews and survey fliers from the volcano observatory founded the club in 1973." },
  { id: "ironvale", name: "Ironvale", mascot: "The Rhino", color: "#d3dee8", text: "An overnight train from Meridian crosses the northern border and comes down into Ironvale, a narrow coal and iron valley. It is cold, wet and smoky, and built of blackened brick and steel. One foundry employs most of the town. Its steeplejacks and crane crews got brooms to inspect chimneys and roofs, and in 1969 they began playing inside the casting shop after shifts, with gates welded from scrap. The rhino was the works' name for its biggest forging hammer. When the club wins, the foundry whistle sounds." },
  { id: "velvet", name: "Velvet Lagoon", mascot: "The Flamingo", color: "#ff93d2", text: "In 1978 the opera house at Velvet Lagoon shut for a summer of repairs, and its company had a season to fill. The riggers already flew brooms to hang lights over the lake stage, so the company put on matches and sold tickets. The town around them is a spa and salt town on shallow lagoons in the warm south, about 700 miles from Meridian. The salt works' numbered lakes turn pink in summer and draw flamingos, and the baths and the opera draw visitors. The club kept the pink kit, the orchestra and the bow." },
  { id: "sunfern", name: "Sunfern Isle", mascot: "The Chameleon", color: "#d8ff7a", text: "Sunfern Isle has no real roads, so islanders ride brooms from childhood. That is how a place of some 300 people fields a strong seven. The island is small, steep and green, mild and windy, out in the outer isles about 1,500 miles from Meridian and a day by boat from the nearest town. Its seven villages live on fishing, goats, weaving and a weekly plane. The club began in 1981. Its shirts are dyed with local fern, so no two batches match." },
];
