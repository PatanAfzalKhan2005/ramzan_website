export const recipes = [
  {
    id: "r1",
    title: "Date and Nut Energy Balls",
    type: "Vegetarian",
    category: "Healthy",
    image:
      "https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?q=80&w=800",
    ingredients: [
      "1 cup dates",
      "1/2 cup walnuts",
      "1/4 cup cocoa powder",
      "1 tbsp honey",
    ],
    steps: [
      "Pit the dates",
      "Pulse nuts in blender",
      "Add dates and blend until sticky",
      "Roll into balls",
    ],
  },
  {
    id: "r2",
    title: "Chicken Biryani",
    type: "Non-Vegetarian",
    category: "Traditional",
    image:
      "https://images.unsplash.com/photo-1563379091339-03b21bc4a4f8?q=80&w=800",
    ingredients: [
      "500g Chicken",
      "2 cups Basmati Rice",
      "Yogurt",
      "Biryani Spices",
      "Onions",
    ],
    steps: [
      "Marinate chicken",
      "Parboil rice",
      "Layer chicken and rice",
      "Cook on low heat (Dum)",
    ],
  },
  {
    id: "r3",
    title: "Lentil Soup (Shorba)",
    type: "Vegetarian",
    category: "Healthy",
    image:
      "https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=800",
    ingredients: ["1 cup Red Lentils", "1 Onion", "1 Carrot", "Cumin", "Lemon"],
    steps: [
      "Sauté vegetables",
      "Add lentils and water",
      "Simmer until soft",
      "Blend until smooth",
      "Serve with lemon",
    ],
  },
];

export const surahs = [
  {
    id: 1,
    name: "Al-Fatiha",
    arabic: "الفاتحة",
    pages: [
      {
        number: 1,
        bismillah: true,
        verses: [
          {
            id: 1,
            text: "ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَٰلَمِينَ",
            translation: "All praise is due to Allah, Lord of the worlds.",
          },
          {
            id: 2,
            text: "ٱلرَّحْمَٰنِ ٱلرَّحِيمِ",
            translation: "The Entirely Merciful, the Especially Merciful.",
          },
          {
            id: 3,
            text: "مَٰلِكِ يَوْمِ ٱلدِّينِ",
            translation: "Sovereign of the Day of Recompense.",
          },
          {
            id: 4,
            text: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
            translation: "It is You we worship and You we ask for help.",
          },
          {
            id: 5,
            text: "ٱهْدِنَا ٱلصِّرَٰطَ ٱلْمُسْتَقِيمَ",
            translation: "Guide us to the straight path.",
          },
          {
            id: 6,
            text: "صِرَٰطَ ٱلَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ ٱلْمَغْضُوبِ عَلَيْهِمْ وَلَا ٱلضَّآلِّينَ",
            translation:
              "The path of those upon whom You have bestowed favor, not of those who have evoked [Your] anger or of those who are astray.",
          },
        ],
      },
    ],
  },
  {
    id: 36,
    name: "Yaseen",
    arabic: "يس",
    pages: [
      {
        number: 1,
        bismillah: true,
        verses: [
          { id: 1, text: "يسٓ", translation: "Ya, Seen." },
          {
            id: 2,
            text: "وَٱلْقُرْءَانِ ٱلْحَكِيمِ",
            translation: "By the wise Qur'an.",
          },
          {
            id: 3,
            text: "إِنَّكَ لَمِنَ ٱلْمُرْسَلِينَ",
            translation:
              "Indeed you, [O Muhammad], are from among the messengers,",
          },
        ],
      },
    ],
  },
];
