const content = {
  artistProfile: {
    name: "Emma Cheon",
    title: "The Visualizer",
    subtitle: "Visualizing the Unseen",
    introduction: "Exploring human emotions, the mind, and experiences that are difficult to express through words, through art, scientific curiosity, and personal observation.",
    story: "Emma Cheon is a high school student interested in art, psychology, neuroscience, biology, and medicine. The Visualizer brings these interests together in a portfolio and a journal about learning to observe more closely.",
    values: ["Observation", "Curiosity", "Creativity", "Empathy"],
    featuredArtworkId: "love-and-devotion",
    instagram: "https://www.instagram.com/yomi_168/",
    journey: [
      { title: "Making art", text: "Exploring emotions through color, light, and gesture.", href: "#portfolio" },
      { title: "Asking questions", text: "Looking for connections between neuroscience and visual art.", href: "#research" },
      { title: "Learning through service", text: "Making space for reflection on volunteering and community engagement.", href: "#journal" }
    ]
  },
  categories: [
    "Portraits & Human Emotions",
    "Still Life & Observational Art",
    "Landscapes",
    "Abstract & Conceptual Art",
    "Art & Neuroscience"
  ],
  sections: {
    home: { title: "Home & My Story" },
    portfolio: { title: "Art Portfolio", description: "Original artwork by Emma Cheon." },
    process: {
      title: "Behind the Canvas",
      description: "An archive for sketches, studies, and reflections on how an artwork takes shape.",
      topics: ["Initial Sketches", "Composition Studies", "Color Studies", "Work-in-progress Photographs", "Final Artworks", "Artistic Reflections"],
      empty: "Process entries will appear here when they are ready to share."
    },
    research: {
      title: "Neuroscience & Art",
      description: "Questions about the mind, and what visual art can express about the experience of it.",
      empty: "Research entries will appear here when they are ready to share."
    },
    journal: {
      title: "Hospital Journal",
      description: "Personal reflections on volunteering at St. Peter’s Hospital.",
      empty: "Journal entries will appear here when they are ready to share."
    },
    community: {
      title: "Community & Impact",
      description: "A space to document community engagement through art and service.",
      empty: "Project updates will appear here when they are ready to share."
    },
    exhibitions: {
      title: "Exhibitions & Awards",
      description: "An archive for exhibitions, gallery participation, awards, and artistic recognition.",
      empty: "Verified exhibition and award records will appear here."
    }
  },
  artworks: [
    {
      id: "love-and-devotion",
      title: "Love and Devotion",
      artist: "Emma Cheon",
      image: "artworks/love-and-devotion.png",
      alt: "Colored pencil drawing of two faces close together. A hand cups one cheek and warm orange light illuminates the faces against deep blues and purples.",
      creationDate: "",
      publicationDate: "",
      // Confirm the year with Emma before setting publicationDate.
      provisionalPublicationDate: "2026-10-04",
      medium: "Colored Pencil",
      dimensions: "",
      category: "Portraits & Human Emotions",
      summary: "An exploration of love, devotion, and grief through contrasting warm and cool colors, expressive gestures, and dramatic lighting.",
      themes: ["Love", "Devotion", "Grief", "Loss", "Human Connection"],
      primaryColors: ["Orange", "Blue", "Purple"],
      inspiration: "",
      concept: "The work explores devotion through the grief of losing a loved one and the longing for their touch.",
      process: "",
      reflection: "",
      exhibitionAndAwardInfo: "",
      processImages: [],
      instagramPostUrl: "",
      statement: [
        "This is a color pencil artwork, mainly using orange, blue, and purple. I wanted to demonstrate the feeling of love and devotion together with the strong light representing devotion and the caressing hand representing love. The orange is the warmth and the blues were the sadness after losing your loved one.",
        "The reason why it's \"Love and Devotion\" and not \"Love\" is because I wanted to demonstrate the feeling of losing a loved one through devotion. I find it fascinating and romantic how someone could grieve over loss as if they lost God. This isn't related to any religion, yet I find love towards a gone person and devotion to be similiar: they're essentially loving someone you cannot physically feel, and that makes you want their touch. Though I'll never be able to define the feeling of loss, I can't help but sympathize about how precious the other was to someone."
      ],
      symbolism: [
        { element: "Orange", meaning: "Warmth", tone: "#c2703d" },
        { element: "Blue", meaning: "Sadness and loss", tone: "#68779a" },
        { element: "Strong Light", meaning: "Devotion", tone: "#ead6a9" },
        { element: "Caressing Hand", meaning: "Love and human connection", tone: "#936d76" }
      ]
    },
    {
      id: "human-features-collage",
      title: "Human Features",
      artist: "Emma Cheon",
      image: "artworks/human-features.png",
      alt: "Collage of overlapping faces and a hand against a red field, with diagonal stripes and white floral shapes.",
      medium: "Collage",
      category: "Abstract & Conceptual Art",
      summary: "Hands, faces, and lips come together in an abstract collage that Emma describes as a journal of human features.",
      statement: [
        "I don't usually like creating abstract art, but I had to for a school project. One tip I got from my teacher was try not to look at the thing you're drawing, and I implemented that method on my first art.",
        "The first art piece was my attempt at using human features to form a harmonic aesthetic. By that I mean, I made a collage out of human features (hands, faces, and lips). I haven't started with a message in mind, so I just planned to make the collage seem like a journal of human body parts."
      ]
    },
    {
      id: "anxiety-collage",
      title: "Anxiety",
      artist: "Emma Cheon",
      image: "artworks/anxiety.png",
      alt: "An abstract room in patterned paper, with a large eye at its center, overlapping photographs, stripes, and butterflies.",
      medium: "Collage",
      category: "Abstract & Conceptual Art",
      summary: "An eye sits at the center of a room assembled from pictures and patterned paper to evoke the sensation of anxiety.",
      statement: [
        "As for the second one, I had a theme in mind. I tried to portray the sensation of anxiety. By using pictures and patterned paper, I created a room with an eye at the middle. Though, considering how this was possibly my first attempt at creating abstract art, I'm not fond of how the colors are everywhere."
      ]
    }
  ],
  artisticProcesses: [],
  homepage: {
    "hero": "Exploring the unseen dimensions of human experience through art, neuroscience, and personal observation.",
    "mission": "Not every human experience can be explained through words. Through art, scientific inquiry, and personal observation, I want to explore the emotions and experiences that often go unseen.",
    "selected": [
      "love-and-devotion",
      "anxiety-collage",
      "human-features-collage"
    ],
    "research": "mental-fatigue",
    "award": "karene-faul"
  },
  growth: [
    [
      "Discovering Art",
      "Explore Emma’s paintings and collages.",
      "portfolio"
    ],
    [
      "Looking Beyond Appearance",
      "Anxiety uses an eye and an imagined room to suggest a feeling.",
      "artwork/anxiety-collage"
    ],
    [
      "Exploring the Human Mind",
      "Nine cortical regions frame a study of mental fatigue.",
      "research"
    ],
    [
      "Learning Through Service",
      "Read reflections on learning everyday tasks at St. Peter’s Hospital.",
      "journal"
    ],
    [
      "Connecting Art and Science",
      "Explore the visual patterns in Emma’s secondary analysis.",
      "research"
    ],
    [
      "Art with Purpose",
      "Emma submitted two artworks to a community fundraising exhibition.",
      "community"
    ]
  ],
  summerPrograms: [
    {
      "title": "NextGen Neuroscience Summer Program",
      "period": "Summer 2026 · Online program",
      "category": "Albany Medical College",
      "description": "The program introduces neuroscience research and research development through contact with researchers and medical professionals. Topics include scientific communication, writing, and presentation methods.",
      "reflection": "",
      "link": "https://www.amc.edu/education/basic-science-ms-phd/neuroscience-experimental-therapeutics/about-dnet/next-gen-neuroscience/"
    }
  ],
  researchFigures: [
    {
      "projectId": "mental-fatigue",
      "source": "Emma Cheon, Figure 3, p. 9 (2026).",
      "rows": [
        [
          "Juxtapositional lobule cortex",
          -0.38,
          -0.68
        ],
        [
          "Paracingulate gyrus",
          0.07,
          0.38
        ],
        [
          "Cingulate gyrus, posterior division",
          0.45,
          0.92
        ],
        [
          "Supracalcarine cortex",
          0.43,
          -1.12
        ],
        [
          "Intracalcarine cortex",
          0.43,
          -1.07
        ],
        [
          "Cuneal cortex",
          0.33,
          -0.44
        ],
        [
          "Temporal occipital fusiform gyrus",
          -0.45,
          -1.52
        ],
        [
          "Parietal opercular cortex",
          0.33,
          0.13
        ],
        [
          "Occipital fusiform gyrus",
          -0.47,
          -1.18
        ]
      ]
    }
  ],
  researchProjects: [
    {
      "id": "mental-fatigue",
      "title": "The Effects of Mental Fatigue on the Human Behavior and the Neurological Activation",
      "period": "Emma Cheon · 2026",
      "category": "Secondary fMRI Data Analysis",
      "description": "This study explores how mental fatigue is associated with changes in brain activation during a working-memory task. Using publicly available fMRI statistical maps, Python, and the Harvard–Oxford cortical atlas, the study examines activation patterns across selected cortical regions related to visual processing, motor planning, cognition, and the Default Mode Network.",
      "questions": "How does the mental fatigue condition, compared to the control condition, change brain activation related to information processing during a working-memory task?",
      "hypothesis": "Emma predicted lower activation in regions involved in cognitive control and stimulus processing, and higher activation in default mode network hubs during fatigue.",
      "dataset": "In the original study, 25 participants completed a 90-minute adapted Stroop task and a control reading session on separate days. The original researchers collected the scans during a working-memory task.",
      "methods": "Emma analyzed public group-level maps in Python using Google Colaboratory. She used the Harvard–Oxford cortical atlas to summarize a fatigue correlation map and a task contrast map in nine selected regions.",
      "findings": "Among the nine regions, the posterior cingulate had the highest mean t-value (0.92). The temporal occipital fusiform gyrus had the lowest (−1.52). The supracalcarine and intracalcarine cortices each had a positive mean r-value (0.43) and a negative mean t-value.",
      "limitations": "The two measures summarize different maps. Region selection was exploratory. Subject-level data and region-level inferential tests were unavailable, so these averages describe patterns and cannot establish regional significance or individual behavioral changes.",
      "publications": "Manuscript prepared.",
      "references": [
        [
          "NeuroVault collection 10479",
          "https://identifiers.org/neurovault.collection:10479"
        ],
        [
          "Original study in NeuroImage",
          "https://doi.org/10.1016/j.neuroimage.2021.118532"
        ]
      ]
    }
  ],
  hospitalJournal: [
    {
      "title": "Finding My Footing",
      "date": "2026-04-15",
      "essay": [
        "On my first day at St. Peter’s Hospital, I was so worried about making a mistake that I stuck to replacing glove boxes. I hesitated at the doors to patient rooms because I didn’t want to interrupt anyone. If someone noticed me, I said hello.",
        "I spent the last hour sanitizing blood pressure cuffs. It was repetitive work, but I liked knowing it would help the nurses. Next time, I wanted to get more comfortable finding my way around and saying hello when someone seemed open to it."
      ]
    },
    {
      "title": "Starting with Hello",
      "date": "2026-04-16",
      "essay": [
        "I was asked to update the calendars in patient rooms. Having a reason to go in made it easier to say hello, and I ended up talking with a patient. It was one of the first times I felt comfortable walking into a room on my own.",
        "I enjoyed the conversation, even when I had trouble making out some of the words. I caught myself saying “Huh?” and thought about how I could ask for clarification more patiently. I also wanted to get better at noticing when someone was open to talking and when they wanted quiet."
      ]
    },
    {
      "title": "Learning Where Things Are",
      "date": "2026-04-22",
      "essay": [
        "Another volunteer had already been through the floor before my shift, so I spent most of my time replacing glove boxes and wipes. When a nurse asked me for a towel, I didn’t know where to find one. I brought wipes, and she ended up getting the towel herself.",
        "I could have asked where the towels were. I left the shift wanting to learn where the everyday supplies are kept, so I could be more helpful the next time someone asked."
      ]
    },
    {
      "title": "Knowing When to Ask",
      "date": "2026-04-23",
      "essay": [
        "I found a list of volunteer duties in the storage room and brought it to the nurses. They gave me a few tasks I hadn’t tried before, including handling linen bags and helping bring water to patients.",
        "A nurse explained some of the signs posted near patient rooms. I realized I needed to pay closer attention to the signs and ask when I was unsure whether I could enter a room or offer someone water. I was glad to have more ways to help, and I wanted to get better at knowing when to check with the nurses first."
      ]
    }
  ],
  communityProjects: [
    {
      "title": "National Art Honor Society",
      "status": "Member",
      "description": "Collaborative art activities include working on murals with fellow students."
    },
    {
      "title": "Medical Club",
      "period": "Since November 2024",
      "status": "Member",
      "description": "Activities include student mental health and suicide prevention education, medical terminology, anatomy activities, and learning from healthcare professionals."
    },
    {
      "title": "The 3x3 at Arlene’s",
      "status": "Submitted",
      "category": "Exhibitions",
      "description": "Emma submitted two original works exploring nature and anxiety to this community fundraising exhibition.",
      "link": "https://www.atelieratarlenes.com/3x3-at-arlene-s"
    }
  ],
  exhibitionsAndAwards: [
    {
      "id": "karene-faul",
      "artworkId": "beauty-of-nature",
      "title": "The Karene Faul Memorial Award",
      "date": "2026-03-21",
      "status": "Award Recipient",
      "category": "Awards",
      "description": "Beauty of Nature received this regional award at Albany Center Gallery’s 27th Annual High School Regional Juried Exhibition, March 21 – April 24, 2026.",
      "award": "Of 515 original submissions, 127 were initially selected. The exhibition brought together 126 works by 109 students from 27 high schools.",
      "link": "https://albanycentergallery.org/27HSR",
      "linkLabel": "Albany Center Gallery exhibition record"
    },
    {
      "title": "Hartwick College Regional High School Art Exhibition",
      "period": "2026",
      "status": "Exhibited",
      "category": "Exhibitions",
      "description": "Emma’s work was exhibited at Hartwick College’s regional high school exhibition.",
      "link": "https://www.hartwick.edu/about-us/stories/hartwick-college-showcases-regional-high-school-art-in-annual-exhibition/"
    },
    {
      "title": "Scholastic Art & Writing Awards",
      "period": "2025",
      "status": "Award Recipient",
      "category": "Awards",
      "description": "Regional recognition in art."
    },
    {
      "title": "Scholastic Art & Writing Awards",
      "period": "December 2026",
      "status": "Submitted",
      "category": "Competitions",
      "description": "Drawing and Short Story entries submitted."
    },
    {
      "title": "The 3x3 at Arlene’s",
      "status": "Submitted",
      "category": "Exhibitions",
      "description": "Emma submitted two original works exploring nature and anxiety to this community fundraising exhibition.",
      "link": "https://www.atelieratarlenes.com/3x3-at-arlene-s"
    },
    {
      "title": "ARTEFFECT",
      "status": "Submitted",
      "category": "Competitions",
      "description": "Emma submitted a drawing about an unsung hero through her art class.",
      "link": "https://www.arteffectlmc.org/"
    },
    {
      "title": "Bow Seat Ocean Awareness Contest",
      "status": "Submitted",
      "category": "Competitions",
      "description": "An entry in the writing category.",
      "link": "https://bowseat.org/programs/ocean-awareness-contest/contest-overview/"
    },
    {
      "title": "Greater Capital Region Science and Engineering Fair",
      "date": "2026-03-28",
      "status": "Presented",
      "category": "Research Presentations",
      "description": "Emma presented Mental Fatigue and Brain Activation at GCRSEF.",
      "link": "https://www.gcrsef.org/",
      "images": []
    }
  ]
};
