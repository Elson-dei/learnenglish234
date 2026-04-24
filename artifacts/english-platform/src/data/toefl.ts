export const toeflData = {
  listening: [
    {
      id: "l1",
      title: "Lecture: Marine Biology",
      passage: "Today we will discuss the migratory patterns of the blue whale. These magnificent creatures travel thousands of miles each year, moving between feeding and breeding grounds. The primary factor driving this migration is the availability of krill, their main food source. In the summer, they inhabit polar waters where krill is abundant. As winter approaches and ice forms, they migrate to warmer equatorial waters to breed and give birth.",
      questions: [
        { id: "l1-q1", text: "What is the main topic of the lecture?", options: ["Whale communication", "Blue whale migration", "Ocean temperatures", "Krill population"], correctAnswer: "Blue whale migration" },
        { id: "l1-q2", text: "Why do blue whales migrate to polar waters in summer?", options: ["To breed", "To avoid predators", "To find krill", "To socialize"], correctAnswer: "To find krill" },
        { id: "l1-q3", text: "Where do blue whales go in the winter?", options: ["Polar waters", "Equatorial waters", "Deep sea trenches", "Coastal bays"], correctAnswer: "Equatorial waters" },
        { id: "l1-q4", text: "What is the blue whale's primary food source?", options: ["Small fish", "Plankton", "Krill", "Squid"], correctAnswer: "Krill" },
        { id: "l1-q5", text: "What environmental change prompts their winter migration?", options: ["Ice formation", "Storms", "Algae blooms", "Ocean currents"], correctAnswer: "Ice formation" },
      ]
    },
    {
      id: "l2",
      title: "Conversation: Campus Library",
      passage: "Student: Hi, I need help finding a book for my history paper. Librarian: Sure, what's the topic? Student: It's about the Industrial Revolution in Europe. Librarian: Okay, let's check the catalog. Most of those books are on the third floor in section H. Do you need any primary sources? Student: Yes, my professor said we must include at least two primary sources. Librarian: I'll show you how to access our digital archives, which have great primary documents from that era.",
      questions: [
        { id: "l2-q1", text: "What does the student need help with?", options: ["Writing a paper", "Finding a book", "Using a computer", "Finding a classroom"], correctAnswer: "Finding a book" },
        { id: "l2-q2", text: "What is the topic of the student's paper?", options: ["European geography", "The Industrial Revolution", "Library science", "Modern history"], correctAnswer: "The Industrial Revolution" },
        { id: "l2-q3", text: "Where are the books located?", options: ["First floor", "Second floor", "Third floor", "Basement"], correctAnswer: "Third floor" },
        { id: "l2-q4", text: "What requirement did the professor give?", options: ["Include primary sources", "Write 10 pages", "Use the digital archive", "Interview a historian"], correctAnswer: "Include primary sources" },
        { id: "l2-q5", text: "How will the librarian help with primary sources?", options: ["By showing the digital archives", "By recommending a different topic", "By finding a physical document", "By contacting the professor"], correctAnswer: "By showing the digital archives" },
      ]
    }
  ],
  reading: [
    {
      id: "r1",
      title: "The Renaissance",
      passage: "The Renaissance was a fervent period of European cultural, artistic, political and economic 'rebirth' following the Middle Ages. Generally described as taking place from the 14th century to the 17th century, the Renaissance promoted the rediscovery of classical philosophy, literature and art. Some of the greatest thinkers, authors, statesmen, scientists and artists in human history thrived during this era, while global exploration opened up new lands and cultures to European commerce. The Renaissance is credited with bridging the gap between the Middle Ages and modern-day civilization.",
      questions: [
        { id: "r1-q1", text: "What period did the Renaissance follow?", options: ["Antiquity", "The Middle Ages", "The Enlightenment", "The Industrial Revolution"], correctAnswer: "The Middle Ages" },
        { id: "r1-q2", text: "What centuries does the Renaissance span?", options: ["10th to 13th", "12th to 15th", "14th to 17th", "16th to 19th"], correctAnswer: "14th to 17th" },
        { id: "r1-q3", text: "What was rediscovered during the Renaissance?", options: ["Modern technology", "Classical philosophy", "Feudalism", "New continents"], correctAnswer: "Classical philosophy" },
        { id: "r1-q4", text: "What did global exploration open up?", options: ["New trade routes", "New lands and cultures", "New philosophical ideas", "New artistic techniques"], correctAnswer: "New lands and cultures" },
        { id: "r1-q5", text: "What gap did the Renaissance bridge?", options: ["Europe and Asia", "Art and science", "Middle Ages and modern civilization", "Rich and poor"], correctAnswer: "Middle Ages and modern civilization" },
      ]
    }
  ],
  writing: [
    {
      id: "w1",
      type: "independent",
      title: "Task 1: Opinion",
      prompt: "Do you agree or disagree with the following statement? 'It is more important to have a job that you enjoy than a job that pays well.' Use specific reasons and examples to support your answer.",
      timeLimitSeconds: 1800 // 30 mins
    }
  ],
  speaking: [
    {
      id: "s1",
      title: "Task 1: Personal Preference",
      prompt: "Some students prefer to study alone. Others prefer to study with a group of students. Which do you prefer and why?",
      prepTimeSeconds: 15,
      recordTimeSeconds: 45
    }
  ]
};
