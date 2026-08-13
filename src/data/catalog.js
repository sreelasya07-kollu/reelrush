import { posterUrl } from "../services/posterUrl";

function art(id) {
  const src = posterUrl(`/posters/${id}.svg`, id);
  return { poster: src, backdrop: src };
}

export const GENRE_FILTERS = [
  "All",
  "Action",
  "Comedy",
  "Drama",
  "Sci-Fi",
  "Thriller",
  "Horror",
  "Romance",
];

export const RATING_FILTERS = [
  { id: "all", label: "All ratings" },
  { id: "7", label: "7.0+" },
  { id: "8", label: "8.0+" },
  { id: "8.5", label: "8.5+" },
];

export const FEATURED_ID = "dune-part-two";

const CATALOG = [
  {
    id: "dune-part-two",
    title: "Dune: Part Two",
    year: 2024,
    rating: 8.5,
    genres: ["Sci-Fi", "Action", "Drama"],
    runtime: 166,
    cast: ["Timothée Chalamet", "Zendaya", "Rebecca Ferguson", "Austin Butler"],
    description:
      "Paul Atreides unites with the Fremen and walks a narrow path between prophecy and revenge as war erupts across Arrakis.",
    wikiPage: "Dune:_Part_Two",
    trailer: "U2Qp5pL3ovA",
    rails: ["trending", "fresh"],
    ...art("dune-part-two"),
  },
  {
    id: "oppenheimer",
    title: "Oppenheimer",
    year: 2023,
    rating: 8.3,
    genres: ["Drama", "Thriller"],
    runtime: 180,
    cast: ["Cillian Murphy", "Emily Blunt", "Robert Downey Jr."],
    description:
      "J. Robert Oppenheimer leads the Manhattan Project, then faces the political fallout of the weapon he helped create.",
    wikiPage: "Oppenheimer_(film)",
    trailer: "uYPbbksJxIg",
    rails: ["fresh"],
    ...art("oppenheimer"),
  },
  {
    id: "barbie",
    title: "Barbie",
    year: 2023,
    rating: 6.9,
    genres: ["Comedy", "Romance"],
    runtime: 114,
    cast: ["Margot Robbie", "Ryan Gosling", "America Ferrera"],
    description:
      "Barbie leaves Barbieland for the real world and discovers identity, patriarchy, and the messiness of being human.",
    wikiPage: "Barbie_(film)",
    trailer: "pBk4NYhWNMM",
    rails: ["trending", "fresh"],
    ...art("barbie"),
  },
  {
    id: "everything-everywhere",
    title: "Everything Everywhere All at Once",
    year: 2022,
    rating: 7.8,
    genres: ["Sci-Fi", "Comedy", "Action"],
    runtime: 139,
    cast: ["Michelle Yeoh", "Ke Huy Quan", "Stephanie Hsu"],
    description:
      "A laundromat owner is pulled across the multiverse and must save existence while reconnecting with her family.",
    wikiPage: "Everything_Everywhere_All_at_Once",
    trailer: "wxN1T1uxQ2g",
    rails: ["trending"],
    ...art("everything-everywhere"),
  },
  {
    id: "the-batman",
    title: "The Batman",
    year: 2022,
    rating: 7.7,
    genres: ["Action", "Thriller", "Drama"],
    runtime: 176,
    cast: ["Robert Pattinson", "Zoë Kravitz", "Paul Dano"],
    description:
      "Year two of Batman’s war on crime collides with the Riddler’s campaign against Gotham’s corrupt elite.",
    wikiPage: "The_Batman_(film)",
    trailer: "mqqft2x_Aa4",
    rails: ["trending"],
    ...art("the-batman"),
  },
  {
    id: "parasite",
    title: "Parasite",
    year: 2019,
    rating: 8.5,
    genres: ["Thriller", "Drama"],
    runtime: 132,
    cast: ["Song Kang-ho", "Choi Woo-shik", "Park So-dam"],
    description:
      "A struggling family infiltrates a wealthy household, and a carefully built scheme unravels into something far darker.",
    wikiPage: "Parasite_(2019_film)",
    trailer: "5xH0HfJHsaY",
    rails: [],
    ...art("parasite"),
  },
  {
    id: "spider-verse",
    title: "Spider-Man: Across the Spider-Verse",
    year: 2023,
    rating: 8.6,
    genres: ["Animation", "Action", "Sci-Fi"],
    runtime: 140,
    cast: ["Shameik Moore", "Hailee Steinfeld", "Oscar Isaac"],
    description:
      "Miles Morales meets a team of Spider-People and must decide whether destiny is something he is willing to break.",
    wikiPage: "Spider-Man:_Across_the_Spider-Verse",
    trailer: "cqGjhVJWtEg",
    rails: ["trending", "fresh"],
    ...art("spider-verse"),
  },
  {
    id: "poor-things",
    title: "Poor Things",
    year: 2023,
    rating: 7.8,
    genres: ["Romance", "Comedy", "Sci-Fi"],
    runtime: 141,
    cast: ["Emma Stone", "Mark Ruffalo", "Willem Dafoe"],
    description:
      "Bella Baxter awakens in a reanimated body and sets out across a stylized world to claim her own life.",
    wikiPage: "Poor_Things_(film)",
    trailer: "RlbR5N6veqw",
    rails: ["fresh"],
    ...art("poor-things"),
  },
  {
    id: "get-out",
    title: "Get Out",
    year: 2017,
    rating: 7.8,
    genres: ["Horror", "Thriller"],
    runtime: 104,
    cast: ["Daniel Kaluuya", "Allison Williams", "Catherine Keener"],
    description:
      "A weekend visit to a girlfriend’s family estate turns into a nightmare of surveillance, ritual, and control.",
    wikiPage: "Get_Out_(film)",
    trailer: "DzfpyUB60YY",
    rails: [],
    ...art("get-out"),
  },
  {
    id: "interstellar",
    title: "Interstellar",
    year: 2014,
    rating: 8.7,
    genres: ["Sci-Fi", "Drama"],
    runtime: 169,
    cast: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain"],
    description:
      "A former pilot joins a desperate mission through a wormhole, racing time itself to keep humanity alive.",
    wikiPage: "Interstellar_(film)",
    trailer: "zSWdZVtXT7E",
    rails: ["trending"],
    ...art("interstellar"),
  },
  {
    id: "whiplash",
    title: "Whiplash",
    year: 2014,
    rating: 8.5,
    genres: ["Drama"],
    runtime: 107,
    cast: ["Miles Teller", "J.K. Simmons"],
    description:
      "An ambitious drummer falls under a ruthless instructor whose idea of greatness leaves no room for mercy.",
    wikiPage: "Whiplash_(2014_film)",
    trailer: "7d_jQycdQGo",
    rails: [],
    ...art("whiplash"),
  },
  {
    id: "superbad",
    title: "Superbad",
    year: 2007,
    rating: 7.6,
    genres: ["Comedy"],
    runtime: 113,
    cast: ["Jonah Hill", "Michael Cera", "Christopher Mintz-Plasse"],
    description:
      "Two best friends attempt one legendary night before graduation and discover how awkward growing up actually is.",
    wikiPage: "Superbad",
    trailer: "4eaZ_48ZYog",
    rails: [],
    ...art("superbad"),
  },
  {
    id: "la-la-land",
    title: "La La Land",
    year: 2016,
    rating: 8.0,
    genres: ["Romance", "Drama", "Comedy"],
    runtime: 128,
    cast: ["Ryan Gosling", "Emma Stone"],
    description:
      "An actress and a jazz pianist fall in love in Los Angeles while chasing careers that may not leave room for both.",
    wikiPage: "La_La_Land",
    trailer: "0pdqf4P9MB8",
    rails: [],
    ...art("la-la-land"),
  },
  {
    id: "mad-max-fury-road",
    title: "Mad Max: Fury Road",
    year: 2015,
    rating: 8.1,
    genres: ["Action", "Thriller"],
    runtime: 120,
    cast: ["Tom Hardy", "Charlize Theron", "Nicholas Hoult"],
    description:
      "Max is swept into Furiosa’s escape across the wasteland in a nonstop chase for freedom and water.",
    wikiPage: "Mad_Max:_Fury_Road",
    trailer: "hEJnMQG9ev8",
    rails: ["trending"],
    ...art("mad-max-fury-road"),
  },
  {
    id: "arrival",
    title: "Arrival",
    year: 2016,
    rating: 7.9,
    genres: ["Sci-Fi", "Drama", "Thriller"],
    runtime: 116,
    cast: ["Amy Adams", "Jeremy Renner", "Forest Whitaker"],
    description:
      "A linguist is recruited to decode an alien language, and the message she finds rewires her sense of time.",
    wikiPage: "Arrival_(film)",
    trailer: "tFMo3UJ4B4g",
    rails: [],
    ...art("arrival"),
  },
  {
    id: "grand-budapest",
    title: "The Grand Budapest Hotel",
    year: 2014,
    rating: 8.1,
    genres: ["Comedy", "Drama"],
    runtime: 99,
    cast: ["Ralph Fiennes", "Tony Revolori", "Saoirse Ronan"],
    description:
      "A legendary concierge and his lobby boy are pulled into a stolen-painting scandal between the wars.",
    wikiPage: "The_Grand_Budapest_Hotel",
    trailer: "1Fg5iWmQjwk",
    rails: [],
    ...art("grand-budapest"),
  },
  {
    id: "hereditary",
    title: "Hereditary",
    year: 2018,
    rating: 7.3,
    genres: ["Horror", "Drama", "Thriller"],
    runtime: 127,
    cast: ["Toni Collette", "Alex Wolff", "Milly Shapiro"],
    description:
      "After a family death, grief curdles into something ancestral, ritualistic, and impossible to outrun.",
    wikiPage: "Hereditary_(film)",
    trailer: "V6wWKNij_1M",
    rails: [],
    ...art("hereditary"),
  },
  {
    id: "past-lives",
    title: "Past Lives",
    year: 2023,
    rating: 7.8,
    genres: ["Romance", "Drama"],
    runtime: 105,
    cast: ["Greta Lee", "Teo Yoo", "John Magaro"],
    description:
      "Two childhood friends reunite in New York and measure the distance between the lives they chose and the ones they imagined.",
    wikiPage: "Past_Lives_(film)",
    trailer: "kA244xewjcI",
    rails: ["fresh"],
    ...art("past-lives"),
  },
  {
    id: "top-gun-maverick",
    title: "Top Gun: Maverick",
    year: 2022,
    rating: 8.2,
    genres: ["Action", "Drama"],
    runtime: 131,
    cast: ["Tom Cruise", "Miles Teller", "Jennifer Connelly"],
    description:
      "Pete Mitchell returns to train a new class of pilots for a mission that will test skill, loyalty, and ego.",
    wikiPage: "Top_Gun:_Maverick",
    trailer: "qSqVVswa420",
    rails: ["trending"],
    ...art("top-gun-maverick"),
  },
  {
    id: "the-menu",
    title: "The Menu",
    year: 2022,
    rating: 7.2,
    genres: ["Thriller", "Horror", "Comedy"],
    runtime: 107,
    cast: ["Anya Taylor-Joy", "Ralph Fiennes", "Nicholas Hoult"],
    description:
      "A couple visits an exclusive island restaurant, where the tasting menu is designed to punish its diners.",
    wikiPage: "The_Menu_(2022_film)",
    trailer: "C_uTkUGcHv4",
    rails: ["fresh"],
    ...art("the-menu"),
  },
];

export function getCatalog() {
  return CATALOG;
}

export function getFeaturedTitle(list = CATALOG) {
  return list.find((title) => title.id === FEATURED_ID) ?? list[0];
}

export function getTrending(list = CATALOG) {
  return list.filter((title) => title.rails.includes("trending"));
}

export function getTopRated(list = CATALOG) {
  return [...list].sort((a, b) => b.rating - a.rating).slice(0, 8);
}

export function getFreshReleases(list = CATALOG) {
  return list.filter((title) => title.rails.includes("fresh"));
}

export function matchQuery(title, query) {
  const needle = query.trim().toLowerCase();
  if (!needle) return true;

  const haystack = [
    title.title,
    title.description,
    title.year.toString(),
    ...title.genres,
    ...title.cast,
  ]
    .join(" ")
    .toLowerCase();

  return haystack.includes(needle);
}

export function byGenre(title, genre) {
  if (!genre || genre === "All") return true;
  return title.genres.includes(genre);
}

export function byRating(title, minRating) {
  if (!minRating || minRating === "all") return true;
  return title.rating >= Number(minRating);
}

export const SORT_OPTIONS = [
  { id: "default", label: "Featured", hint: "Original" },
  { id: "rating-desc", label: "Highest rated", hint: "Rating" },
  { id: "rating-asc", label: "Lowest rated", hint: "Rating" },
  { id: "year-desc", label: "Newest", hint: "Year" },
  { id: "title-asc", label: "A–Z", hint: "Title" },
];

export function sortTitles(titles, sortId) {
  if (!sortId || sortId === "default") {
    return titles;
  }

  const copy = [...titles];

  if (sortId === "rating-asc") {
    return copy.sort((a, b) => a.rating - b.rating || a.title.localeCompare(b.title));
  }

  if (sortId === "rating-desc") {
    return copy.sort((a, b) => b.rating - a.rating || a.title.localeCompare(b.title));
  }

  if (sortId === "year-desc") {
    return copy.sort((a, b) => b.year - a.year || b.rating - a.rating);
  }

  if (sortId === "title-asc") {
    return copy.sort((a, b) => a.title.localeCompare(b.title));
  }

  return titles;
}
