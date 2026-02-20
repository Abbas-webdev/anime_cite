// Trending Now Datası
const trendingData = [
    {
        id: 1,
        title: "The Seven Deadly Sins: Wrath of the Gods",
        image: "https://themewagon.github.io/anime/img/trending/trend-1.jpg",
        episodes: "18 / 18",
        comments: 11,
        views: 9141,
        tags: ["Active", "Movie"]
    },
    {
        id: 2,
        title: "Gintama Movie 2: Kanketsu-hen - Yorozuya yo Eien",
        image: "https://themewagon.github.io/anime/img/trending/trend-2.jpg",
        episodes: "18 / 18",
        comments: 11,
        views: 9141,
        tags: ["Active", "Movie"]
    },
    {
        id: 3,
        title: "Shingeki no Kyojin Season 3 Part 2",
        image: "https://themewagon.github.io/anime/img/trending/trend-3.jpg",
        episodes: "18 / 18",
        comments: 11,
        views: 9141,
        tags: ["Active", "Movie"]
    },
    {
        id: 4,
        title: "Fullmetal Alchemist: Brotherhood",
        image: "https://themewagon.github.io/anime/img/trending/trend-4.jpg",
        episodes: "18 / 18",
        comments: 15,
        views: 7500,
        tags: ["Active", "TV Series"]
    },
    {
        id: 5,
        title: "Naruto Shippuden: Road to Ninja",
        image: "https://themewagon.github.io/anime/img/trending/trend-5.jpg",
        episodes: "18 / 18",
        comments: 20,
        views: 8200,
        tags: ["Active", "Movie"]
    },
    {
        id: 6,
        title: "Sword Art Online: Alicization",
        image: "https://themewagon.github.io/anime/img/trending/trend-6.jpg",
        episodes: "18 / 18",
        comments: 12,
        views: 9141,
        tags: ["Active", "TV Series"]
    }
];

// Top Views Datası (Sağ tərəf üçün)
const topViewsData = [
    {
        id: 1,
        title: "Boruto: Naruto next generations",
        image: "https://themewagon.github.io/anime/img/trending/trend-1.jpg",
        episodes: "18 / ?",
        views: 9141
    },
    {
        id: 2,
        title: "The Seven Deadly Sins: Wrath of the Gods",
        image: "https://themewagon.github.io/anime/img/sidebar/tv-2.jpg",
        episodes: "18 / ?",
        views: 9141
    },
    {
        id: 3,
        title: "Sword art online alicization war of underworld",
        image: "https://themewagon.github.io/anime/img/sidebar/tv-3.jpg",
        episodes: "18 / ?",
        views: 9141
    },
    {
        id: 3,
        title: "Sword art online alicization war of underworld",
        image: "https://themewagon.github.io/anime/img/sidebar/tv-4.jpg",
        episodes: "18 / ?",
        views: 9141
    },
];

const popularData = [
    {
        id: 1,
        title: "Sen to Chihiro no Kamikakushi",
        image: "https://themewagon.github.io/anime/img/popular/popular-1.jpg",
        episodes: "18 / 18",
        comments: 11,
        views: 9141,
        tags: ["Active", "Movie"]
    },
    {
        id: 2,
        title: "Kizumonogatari III: Reiketsu-hen",
        image: "https://themewagon.github.io/anime/img/popular/popular-2.jpg",
        episodes: "18 / 18",
        comments: 11,
        views: 9141,
        tags: ["Active", "Movie"]
    },
    {
        id: 3,
        title: "Shirobako",
        image: "https://themewagon.github.io/anime/img/popular/popular-3.jpg",
        episodes: "18 / 18",
        comments: 11,
        views: 9141,
        tags: ["Active", "Movie"]
    },
    {
        id: 4,
        title: "Fullmetal Alchemist: Brotherhood",
        image: "https://themewagon.github.io/anime/img/popular/popular-4.jpg",
        episodes: "18 / 18",
        comments: 11,
        views: 9141,
        tags: ["Active", "Movie"]
    },
    {
        id: 5,
        title: "Monogatari Series: Second Season",
        image: "https://themewagon.github.io/anime/img/popular/popular-5.jpg",
        episodes: "18 / 18",
        comments: 11,
        views: 9141,
        tags: ["Active", "Movie"]
    },
    {
        id: 6,
        title: "Gintama°",
        image: "https://themewagon.github.io/anime/img/popular/popular-6.jpg",
        episodes: "18 / 18",
        comments: 11,
        views: 9141,
        tags: ["Active", "Movie"]
    }
];

const commentData = [
    {
        id: 1,
        title: "The Seven Deadly Sins: Wrath of the Gods",
        image: "https://themewagon.github.io/anime/img/sidebar/comment-1.jpg",
        author: "Danny Wood",
        comment: "I can't wait to see the next episode!",
        views: "19.141 Viewes"
    },
    {
        id: 2,
        title: "Fate/stay night: Heaven's Feel I. presage flower",
        image: "https://themewagon.github.io/anime/img/sidebar/comment-2.jpg",
        author: "James Brown",
        comment: "The animation is just incredible.",
        views: "19.141 Viewes"
    },
    {
        id: 3,
        title: "Fate/stay night: Heaven's Feel I. presage flower",
        image: "https://themewagon.github.io/anime/img/sidebar/comment-3.jpg",
        author: "James Brown",
        comment: "The animation is just incredible.",
        views: "19.141 Viewes"
    },
    {
        id: 4,
        title: "Fate/stay night: Heaven's Feel I. presage flower",
        image: "https://themewagon.github.io/anime/img/sidebar/comment-4.jpg",
        author: "James Brown",
        comment: "The animation is just incredible.",
        views: "19.141 Viewes"
    },
    {
        id: 5,
        title: "Fate/stay night: Heaven's Feel I. presage flower",
        image: "https://themewagon.github.io/anime/img/popular/popular-2.jpg",
        author: "James Brown",
        comment: "The animation is just incredible.",
        views: "19.141 Viewes"
    },
];

const recentlyAddedData = [
    {
        id: 1,
        title: "Great Teacher Onizuka",
        image: "https://themewagon.github.io/anime/img/recent/recent-1.jpg",
        episodes: "18 / 18",
        comments: 11,
        views: 9141,
        tags: ["Active", "Movie"]
    },
    {
        id: 2,
        title: "Fate/stay night Movie: Heaven's Feel - II. Lost",
        image: "https://themewagon.github.io/anime/img/recent/recent-2.jpg",
        episodes: "18 / 18",
        comments: 11,
        views: 9141,
        tags: ["Active", "Movie"]
    },
    {
        id: 3,
        title: "Mushishi Zoku Shou: Suzu no Shizuku",
        image: "https://themewagon.github.io/anime/img/recent/recent-3.jpg",
        episodes: "18 / 18",
        comments: 11,
        views: 9141,
        tags: ["Active", "Movie"]
    },
    {
        id: 4,
        title: "Fate/Zero 2nd Season",
        image: "https://themewagon.github.io/anime/img/recent/recent-4.jpg",
        episodes: "18 / 18",
        comments: 11,
        views: 9141,
        tags: ["Active", "Movie"]
    },
    {
        id: 5,
        title: "Kizumonogatari II: Nekketsu-hen",
        image: "https://themewagon.github.io/anime/img/recent/recent-5.jpg",
        episodes: "18 / 18",
        comments: 11,
        views: 9141,
        tags: ["Active", "Movie"]
    },
    {
        id: 6,
        title: "The Seven Deadly Sins: Wrath of the Gods",
        image: "https://themewagon.github.io/anime/img/recent/recent-6.jpg",
        episodes: "18 / 18",
        comments: 11,
        views: 9141,
        tags: ["Active", "Movie"]
    }
];

const liveActionData = [
    {
        id: 1,
        title: "Shouwa Genroku Rakugo Shinjuu",
        image: "https://themewagon.github.io/anime/img/live/live-1.jpg",
        episodes: "18 / 18",
        comments: 11,
        views: 9141,
        tags: ["Active", "Movie"]
    },
    {
        id: 2,
        title: "Mushishi Zoku Shou 2nd Season",
        image: "https://themewagon.github.io/anime/img/live/live-2.jpg",
        episodes: "18 / 18",
        comments: 11,
        views: 9141,
        tags: ["Active", "Movie"]
    },
    {
        id: 3,
        title: "Mushishi Zoku Shou: Suzu no Shizuku",
        image: "https://themewagon.github.io/anime/img/live/live-3.jpg",
        episodes: "18 / 18",
        comments: 11,
        views: 9141,
        tags: ["Active", "Movie"]
    },
    {
        id: 4,
        title: "The Seven Deadly Sins: Wrath of the Gods",
        image: "https://themewagon.github.io/anime/img/live/live-4.jpg",
        episodes: "18 / 18",
        comments: 11,
        views: 9141,
        tags: ["Active", "Movie"]
    },
    {
        id: 5,
        title: "Fate/stay night Movie: Heaven's Feel - II. Lost",
        image: "https://themewagon.github.io/anime/img/live/live-5.jpg",
        episodes: "18 / 18",
        comments: 11,
        views: 9141,
        tags: ["Active", "Movie"]
    },
    {
        id: 6,
        title: "Kizumonogatari II: Nekketsu-hen",
        image: "https://themewagon.github.io/anime/img/live/live-6.jpg",
        episodes: "18 / 18",
        comments: 11,
        views: 9141,
        tags: ["Active", "Movie"]
    }
]; 