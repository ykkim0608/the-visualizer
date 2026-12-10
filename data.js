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
      topics: ["Mental Fatigue Research", "Brain Activation and fMRI Analysis", "Research Questions and Findings", "Scientific Data Visualization", "Colors of the Fatigued Mind", "Artistic Interpretations of Neuroscience", "Research Posters and Publications"],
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
      topics: ["Art Donation Projects", "Community Service", "Mental Health Awareness", "School Club Activities", "Community Art Projects", "Fundraising Exhibitions", "Future Initiatives"],
      empty: "Project updates will appear here when they are ready to share."
    },
    exhibitions: {
      title: "Exhibitions & Awards",
      description: "An archive for exhibitions, gallery participation, awards, and artistic recognition.",
      topics: ["Art Exhibitions", "Scholastic Art & Writing Awards", "ArtEffect", "Gallery Participation", "Artistic Recognition"],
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
  researchProjects: [],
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
  communityProjects: [],
  exhibitionsAndAwards: []
};
