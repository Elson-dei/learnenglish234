import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronDown, ChevronRight, BookOpen, Search } from "lucide-react";
import { Input } from "@/components/ui/input";

type Example = { sentence: string; translation?: string };
type GrammarTopic = {
  id: string;
  title: string;
  level: string;
  rule: string;
  structure: string;
  explanation: string;
  examples: Example[];
  tip: string;
};

type Category = {
  id: string;
  label: string;
  emoji: string;
  color: string;
  topics: GrammarTopic[];
};

const grammarData: Category[] = [
  {
    id: "tenses",
    label: "Verb Tenses",
    emoji: "⏰",
    color: "from-blue-500 to-indigo-600",
    topics: [
      {
        id: "pres-simple",
        title: "Present Simple",
        level: "A1",
        rule: "Subject + verb (+ s/es for he/she/it)",
        structure: "I play / She plays / Do you play? / She doesn't play",
        explanation: "Used for habits, routines, facts and general truths that are always true.",
        examples: [
          { sentence: "I drink coffee every morning." },
          { sentence: "The sun rises in the east." },
          { sentence: "She doesn't like spicy food." },
          { sentence: "Do they live in London?" },
        ],
        tip: "Add -s/-es for he/she/it: He plays, She watches, It goes.",
      },
      {
        id: "pres-cont",
        title: "Present Continuous",
        level: "A1",
        rule: "Subject + am/is/are + verb-ing",
        structure: "I am studying / She is working / Are you coming?",
        explanation: "Used for actions happening right now, or temporary situations around the present time.",
        examples: [
          { sentence: "I am reading a book right now." },
          { sentence: "She is staying with her parents this week." },
          { sentence: "They are building a new school nearby." },
          { sentence: "Is he sleeping?" },
        ],
        tip: "NOT used with stative verbs: ❌ 'I am knowing' → ✅ 'I know'.",
      },
      {
        id: "past-simple",
        title: "Past Simple",
        level: "A2",
        rule: "Subject + verb-ed (regular) or irregular past form",
        structure: "I worked / She went / Did he come? / They didn't see",
        explanation: "Used for completed actions at a specific time in the past.",
        examples: [
          { sentence: "I visited Rome last summer." },
          { sentence: "She didn't finish her homework." },
          { sentence: "Did you see that movie?" },
          { sentence: "He went to bed early last night." },
        ],
        tip: "Use 'did/didn't' for questions and negatives — the main verb returns to base form.",
      },
      {
        id: "past-cont",
        title: "Past Continuous",
        level: "A2",
        rule: "Subject + was/were + verb-ing",
        structure: "I was sleeping / They were talking / Was she working?",
        explanation: "Used for an action in progress at a specific moment in the past, often interrupted by another action.",
        examples: [
          { sentence: "I was cooking dinner when he called." },
          { sentence: "They were watching TV at 8 pm." },
          { sentence: "She wasn't listening during the meeting." },
          { sentence: "What were you doing at midnight?" },
        ],
        tip: "Pair it with Past Simple: 'I was reading (continuous) when she arrived (simple).'",
      },
      {
        id: "pres-perf",
        title: "Present Perfect",
        level: "B1",
        rule: "Subject + have/has + past participle",
        structure: "I have seen / She has eaten / Have you ever been to Paris?",
        explanation: "Used for experiences, recent events with present relevance, or actions that started in the past and continue now.",
        examples: [
          { sentence: "I have never eaten sushi." },
          { sentence: "She has just finished the report." },
          { sentence: "They have lived here since 2010." },
          { sentence: "Have you ever climbed a mountain?" },
        ],
        tip: "Trigger words: ever, never, just, already, yet, since, for.",
      },
      {
        id: "pres-perf-cont",
        title: "Present Perfect Continuous",
        level: "B1",
        rule: "Subject + have/has been + verb-ing",
        structure: "I have been working / She has been crying / How long have you been waiting?",
        explanation: "Emphasises the duration of an ongoing action that started in the past and continues now.",
        examples: [
          { sentence: "I have been studying for three hours." },
          { sentence: "She has been crying — her eyes are red." },
          { sentence: "They have been building this bridge for two years." },
          { sentence: "How long have you been learning English?" },
        ],
        tip: "Focus is on the DURATION, not the result. Use 'for' and 'since' with this tense.",
      },
      {
        id: "past-perf",
        title: "Past Perfect",
        level: "B1",
        rule: "Subject + had + past participle",
        structure: "I had already eaten / She hadn't seen him / Had they finished?",
        explanation: "Used for an action completed BEFORE another past action. The 'earlier' past.",
        examples: [
          { sentence: "By the time I arrived, they had already left." },
          { sentence: "She hadn't met him before the party." },
          { sentence: "He failed the exam because he hadn't studied." },
          { sentence: "Had you ever visited Italy before last year?" },
        ],
        tip: "Think of it as 'the past of the past'. Useful with 'by the time', 'when', 'before', 'after'.",
      },
      {
        id: "future-will",
        title: "Future Simple (will)",
        level: "A2",
        rule: "Subject + will + base verb",
        structure: "I will help / She won't come / Will you call me?",
        explanation: "Used for predictions, decisions made at the moment of speaking, promises, and offers.",
        examples: [
          { sentence: "I think it will rain tomorrow." },
          { sentence: "I'll help you with that! (spontaneous decision)" },
          { sentence: "She won't be happy about this news." },
          { sentence: "Will you marry me?" },
        ],
        tip: "For planned future, use 'going to'. For spontaneous decisions, use 'will'.",
      },
      {
        id: "future-going",
        title: "Future with 'going to'",
        level: "A2",
        rule: "Subject + am/is/are + going to + base verb",
        structure: "I am going to study / She isn't going to come / Are they going to move?",
        explanation: "Used for planned intentions and predictions based on present evidence.",
        examples: [
          { sentence: "I'm going to start the gym next Monday. (plan)" },
          { sentence: "Look at those clouds — it's going to rain. (evidence)" },
          { sentence: "They are going to get married in June." },
          { sentence: "She isn't going to accept that offer." },
        ],
        tip: "'Will' = spontaneous. 'Going to' = already decided or based on evidence.",
      },
      {
        id: "future-perf",
        title: "Future Perfect",
        level: "C1",
        rule: "Subject + will have + past participle",
        structure: "I will have finished / She won't have left / Will you have arrived?",
        explanation: "Used for an action that will be completed before a specific point in the future.",
        examples: [
          { sentence: "By Friday, I will have written all five reports." },
          { sentence: "She will have graduated by the time you return." },
          { sentence: "They won't have finished the project by then." },
          { sentence: "Will you have eaten by 7 pm?" },
        ],
        tip: "Key phrase: 'by the time / by [date], I will have...'",
      },
    ],
  },
  {
    id: "modals",
    label: "Modal Verbs",
    emoji: "🎯",
    color: "from-violet-500 to-purple-600",
    topics: [
      {
        id: "can-could",
        title: "Can / Could",
        level: "A1",
        rule: "Subject + can/could + base verb (no 's', no 'to')",
        structure: "I can swim / She could read at age 4 / Can you help me?",
        explanation: "'Can' expresses present ability, permission, or possibility. 'Could' is the past form, or is used for polite requests and remote possibility.",
        examples: [
          { sentence: "I can speak three languages." },
          { sentence: "Could you pass the salt, please? (polite)" },
          { sentence: "He couldn't attend the meeting yesterday." },
          { sentence: "It could rain later — take an umbrella." },
        ],
        tip: "'Could' is more polite than 'can' in requests. 'Could you...?' vs 'Can you...?'",
      },
      {
        id: "must-have-to",
        title: "Must / Have to",
        level: "B1",
        rule: "Subject + must/have to + base verb",
        structure: "You must stop / I have to go / She doesn't have to come",
        explanation: "'Must' expresses a strong obligation from the speaker. 'Have to' is an external obligation. In negatives: 'mustn't' = prohibition; 'don't have to' = not necessary.",
        examples: [
          { sentence: "You must not enter without permission. (prohibition)" },
          { sentence: "You don't have to wear a tie. (not obligatory)" },
          { sentence: "I have to submit the report by 5 pm. (external rule)" },
          { sentence: "She must be exhausted after that journey. (deduction)" },
        ],
        tip: "Critical difference: 'mustn't' = FORBIDDEN. 'don't have to' = NOT REQUIRED.",
      },
      {
        id: "should-ought",
        title: "Should / Ought to",
        level: "B1",
        rule: "Subject + should/ought to + base verb",
        structure: "You should rest / He ought to apologise / Should I call?",
        explanation: "Used for advice, recommendations, and moral obligations. 'Should have + past participle' expresses regret about the past.",
        examples: [
          { sentence: "You should see a doctor about that cough." },
          { sentence: "She should have told him the truth." },
          { sentence: "We ought to respect our elders." },
          { sentence: "Should I bring anything to the party?" },
        ],
        tip: "'Should have done' = it didn't happen, but it was the right thing to do.",
      },
      {
        id: "would",
        title: "Would",
        level: "B1",
        rule: "Subject + would + base verb",
        structure: "I would love to / She wouldn't agree / Would you like some tea?",
        explanation: "Used in conditionals, polite requests, past habits, and reported speech.",
        examples: [
          { sentence: "I would travel more if I had more money. (conditional)" },
          { sentence: "Would you like a cup of tea? (polite offer)" },
          { sentence: "As a child, she would sing every morning. (past habit)" },
          { sentence: "He said he would call later. (reported speech)" },
        ],
        tip: "'Used to' refers to past habits too, but 'would' can only replace it for ACTIONS, not states.",
      },
      {
        id: "may-might",
        title: "May / Might",
        level: "B2",
        rule: "Subject + may/might + base verb",
        structure: "It may rain / She might come / You may leave now",
        explanation: "'May' = possibility (~50%) or formal permission. 'Might' = weaker possibility (~30%). 'Might have' = past possibility.",
        examples: [
          { sentence: "It may rain this afternoon." },
          { sentence: "She might not come to the party." },
          { sentence: "You may leave when you've finished." },
          { sentence: "He might have taken the wrong train." },
        ],
        tip: "'May' is more formal than 'might'. In casual speech, 'might' is more common for possibility.",
      },
    ],
  },
  {
    id: "conditionals",
    label: "Conditionals",
    emoji: "🔀",
    color: "from-green-500 to-teal-600",
    topics: [
      {
        id: "zero-cond",
        title: "Zero Conditional",
        level: "A2",
        rule: "If + Present Simple, Present Simple",
        structure: "If you heat water to 100°C, it boils.",
        explanation: "Used for scientific facts, general truths, and things that are always true.",
        examples: [
          { sentence: "If you mix blue and yellow, you get green." },
          { sentence: "Water boils if you heat it to 100°C." },
          { sentence: "If it rains, the ground gets wet." },
          { sentence: "Plants die if they don't get water." },
        ],
        tip: "Both clauses use Present Simple. The result is ALWAYS true.",
      },
      {
        id: "first-cond",
        title: "First Conditional",
        level: "B1",
        rule: "If + Present Simple, will + base verb",
        structure: "If it rains, I will stay home.",
        explanation: "Used for real and likely future situations and their probable results.",
        examples: [
          { sentence: "If you study hard, you will pass the exam." },
          { sentence: "She'll be late if she misses the train." },
          { sentence: "If they don't hurry, they won't catch the bus." },
          { sentence: "Will you come if I invite you?" },
        ],
        tip: "NEVER use 'will' in the 'if' clause: ❌ 'If it will rain...' → ✅ 'If it rains...'",
      },
      {
        id: "second-cond",
        title: "Second Conditional",
        level: "B1",
        rule: "If + Past Simple, would + base verb",
        structure: "If I won the lottery, I would travel the world.",
        explanation: "Used for imaginary, unlikely or hypothetical situations in the present or future.",
        examples: [
          { sentence: "If I were you, I would apologise immediately." },
          { sentence: "She would buy a yacht if she had enough money." },
          { sentence: "If they lived closer, we would see them more often." },
          { sentence: "What would you do if you lost your job?" },
        ],
        tip: "Use 'were' for ALL subjects (I/he/she/it) in formal English: 'If I WERE...'",
      },
      {
        id: "third-cond",
        title: "Third Conditional",
        level: "B2",
        rule: "If + Past Perfect, would have + past participle",
        structure: "If I had studied harder, I would have passed.",
        explanation: "Used for imaginary situations in the PAST — things that didn't happen. Often expresses regret.",
        examples: [
          { sentence: "If she had left earlier, she wouldn't have missed the flight." },
          { sentence: "He would have got the job if he had prepared better." },
          { sentence: "If they had known about the problem, they would have fixed it." },
          { sentence: "Would you have come if I had invited you?" },
        ],
        tip: "This is about the PAST. Nothing can change now. Use for regrets and hypothetical past.",
      },
      {
        id: "mixed-cond",
        title: "Mixed Conditional",
        level: "C1",
        rule: "If + Past Perfect, would + base verb (or vice versa)",
        structure: "If I had studied medicine, I would be a doctor now.",
        explanation: "Mixes time frames — a past condition with a present result, or a present condition with a past result.",
        examples: [
          { sentence: "If I had taken that job, I would be rich now." },
          { sentence: "She wouldn't be so tired if she had slept properly last night." },
          { sentence: "If he were more confident, he would have applied for the position." },
          { sentence: "We would have arrived on time if we weren't so disorganised." },
        ],
        tip: "The if-clause and the main clause refer to DIFFERENT time frames.",
      },
    ],
  },
  {
    id: "passive",
    label: "Passive Voice",
    emoji: "🔄",
    color: "from-amber-500 to-orange-600",
    topics: [
      {
        id: "passive-basic",
        title: "Passive Voice — All Tenses",
        level: "B1",
        rule: "Subject + to be (in correct tense) + past participle",
        structure: "The letter is written / was written / has been written / will be written",
        explanation: "Used when the action is more important than who performs it, when the agent is unknown, or to be formal/impersonal.",
        examples: [
          { sentence: "The Mona Lisa was painted by Leonardo da Vinci." },
          { sentence: "English is spoken all over the world." },
          { sentence: "The report will be submitted tomorrow." },
          { sentence: "A new hospital is being built near the city centre." },
        ],
        tip: "Add 'by + agent' only when the agent is important and unknown to the reader.",
      },
      {
        id: "passive-reporting",
        title: "Passive Reporting Verbs",
        level: "C1",
        rule: "It is said/believed/reported + that... OR Subject + is said/believed + to + infinitive",
        structure: "It is believed that he is innocent. / He is believed to be innocent.",
        explanation: "Used in formal and journalistic writing to report information without citing a specific source.",
        examples: [
          { sentence: "It is said that the building is haunted." },
          { sentence: "He is thought to be one of the best surgeons in the country." },
          { sentence: "It was reported that hundreds of people had been affected." },
          { sentence: "The suspect is alleged to have stolen the documents." },
        ],
        tip: "Common verbs: said, believed, thought, reported, alleged, claimed, considered, supposed.",
      },
    ],
  },
  {
    id: "reported",
    label: "Reported Speech",
    emoji: "💬",
    color: "from-rose-500 to-pink-600",
    topics: [
      {
        id: "rep-statements",
        title: "Reported Statements",
        level: "B1",
        rule: "She said (that) + backshifted tense",
        structure: "Direct: 'I am tired.' → Reported: She said she was tired.",
        explanation: "When reporting what someone said, tenses shift back one step into the past.",
        examples: [
          { sentence: "'I live in Rome.' → She said she lived in Rome." },
          { sentence: "'I am studying.' → He said he was studying." },
          { sentence: "'I have finished.' → She said she had finished." },
          { sentence: "'I will help you.' → He said he would help me." },
        ],
        tip: "Tense backshift: present→past, past→past perfect, will→would, can→could.",
      },
      {
        id: "rep-questions",
        title: "Reported Questions",
        level: "B2",
        rule: "She asked + question word/if + subject + verb (no inversion, no auxiliary)",
        structure: "'Where do you live?' → She asked where I lived.",
        explanation: "In reported questions, word order changes to normal statement order and no auxiliary is used.",
        examples: [
          { sentence: "'What time is it?' → He asked what time it was." },
          { sentence: "'Do you like coffee?' → She asked if I liked coffee." },
          { sentence: "'Have you been here before?' → He asked if I had been there before." },
          { sentence: "'Where did she go?' → They asked where she had gone." },
        ],
        tip: "No inversion! ❌ 'He asked where was she.' → ✅ 'He asked where she was.'",
      },
    ],
  },
  {
    id: "relative",
    label: "Relative Clauses",
    emoji: "🔗",
    color: "from-cyan-500 to-blue-600",
    topics: [
      {
        id: "defining-rel",
        title: "Defining Relative Clauses",
        level: "B1",
        rule: "who (people) / which (things) / that (both) / whose (possession) / where (places)",
        structure: "The man who called you is my brother.",
        explanation: "Identifies WHICH person or thing we mean. Essential to the meaning — cannot be removed. No commas.",
        examples: [
          { sentence: "The woman who/that lives next door is a doctor." },
          { sentence: "The book which/that I bought yesterday was expensive." },
          { sentence: "That's the school where I studied for ten years." },
          { sentence: "The artist whose paintings we saw is very talented." },
        ],
        tip: "No commas. 'That' can replace 'who' or 'which'. You can omit the pronoun when it's the object.",
      },
      {
        id: "non-defining-rel",
        title: "Non-Defining Relative Clauses",
        level: "B2",
        rule: "Comma + who/which/whose/where + comma",
        structure: "My sister, who lives in Paris, is visiting us.",
        explanation: "Adds extra information about something already identified. The clause CAN be removed without losing the main meaning.",
        examples: [
          { sentence: "Shakespeare, who was born in 1564, wrote 37 plays." },
          { sentence: "The Eiffel Tower, which was built in 1889, is 330 metres tall." },
          { sentence: "My mother, whose cooking is exceptional, runs a restaurant." },
          { sentence: "He apologised, which surprised everyone." },
        ],
        tip: "NEVER use 'that' in non-defining clauses. Always use commas. Cannot be omitted.",
      },
    ],
  },
  {
    id: "articles",
    label: "Articles",
    emoji: "📝",
    color: "from-emerald-500 to-green-600",
    topics: [
      {
        id: "articles-use",
        title: "A / An / The / — (zero article)",
        level: "A1",
        rule: "a/an = first mention; the = known/specific; — = general plural/uncountable",
        structure: "I saw a dog. The dog was barking. Dogs are friendly.",
        explanation: "Use 'a/an' when introducing something for the first time. Use 'the' when both speaker and listener know which one. Use no article for general statements.",
        examples: [
          { sentence: "I need a pen. (any pen, first mention)" },
          { sentence: "Please pass me the salt. (specific, known)" },
          { sentence: "I love music. (general, zero article)" },
          { sentence: "She is a doctor. (profession, not a specific one)" },
        ],
        tip: "Use 'a' before consonant sounds, 'an' before vowel sounds: a university (yoo-), an hour (silent h).",
      },
    ],
  },
  {
    id: "gerunds-inf",
    label: "Gerunds & Infinitives",
    emoji: "⚡",
    color: "from-fuchsia-500 to-violet-600",
    topics: [
      {
        id: "gerund-inf",
        title: "Gerunds vs Infinitives",
        level: "B1",
        rule: "Gerund (verb-ing) or Infinitive (to + verb) after certain verbs",
        structure: "I enjoy swimming. / I want to swim.",
        explanation: "Some verbs are followed by gerunds, others by infinitives, and some by both (with different meanings).",
        examples: [
          { sentence: "enjoy, avoid, mind, finish, deny, suggest → + gerund" },
          { sentence: "want, need, decide, hope, plan, refuse → + infinitive" },
          { sentence: "I stopped smoking. (I no longer smoke)" },
          { sentence: "I stopped to smoke. (I paused in order to smoke)" },
        ],
        tip: "'Remember/forget/stop/try + gerund' vs '+ infinitive' = different meanings!",
      },
    ],
  },
  {
    id: "inversion",
    label: "Inversion & Advanced",
    emoji: "🏛️",
    color: "from-slate-600 to-gray-700",
    topics: [
      {
        id: "inversion",
        title: "Inversion (Negative Adverbials)",
        level: "C1",
        rule: "Negative adverb + auxiliary + subject + main verb",
        structure: "Never have I seen such beauty. / Not only did he lie, but he also cheated.",
        explanation: "Used for emphasis and a formal/literary tone. Place a negative or limiting adverb at the front, then invert subject and auxiliary.",
        examples: [
          { sentence: "Never have I seen such an extraordinary performance." },
          { sentence: "Not only did she pass, but she came first." },
          { sentence: "Hardly had I arrived when the alarm went off." },
          { sentence: "Under no circumstances should you leave the premises." },
        ],
        tip: "Common triggers: never, not only, hardly, scarcely, rarely, no sooner, under no circumstances.",
      },
      {
        id: "subjunctive",
        title: "Subjunctive Mood",
        level: "C1",
        rule: "It is + adjective + that + subject + base verb (no 's')",
        structure: "It is essential that she be present. / The committee demands that he resign.",
        explanation: "Used after verbs/adjectives of necessity, recommendation or importance. The verb stays in base form for all subjects.",
        examples: [
          { sentence: "It is imperative that every student be on time." },
          { sentence: "I suggest that he apply for the position." },
          { sentence: "The board recommended that the plan be implemented." },
          { sentence: "If I were you, I would apologise. (were = subjunctive)" },
        ],
        tip: "Common patterns: insist/suggest/recommend/demand/require that + subject + BASE verb.",
      },
      {
        id: "cleft",
        title: "Cleft Sentences",
        level: "C1",
        rule: "It is/was + emphasis + that/who...",
        structure: "It was John who called. / What I need is a holiday.",
        explanation: "Used to highlight or emphasise a particular part of a sentence.",
        examples: [
          { sentence: "It was the CEO who made the final decision." },
          { sentence: "It is your attitude that needs to change, not your skills." },
          { sentence: "What surprised everyone was her composure under pressure." },
          { sentence: "What I love about this city is its architecture." },
        ],
        tip: "Two types: 'It is...that/who' and 'What...is/was'.",
      },
    ],
  },
  {
    id: "prepositions",
    label: "Prepositions",
    emoji: "📍",
    color: "from-orange-500 to-red-600",
    topics: [
      {
        id: "prep-time",
        title: "Prepositions of Time",
        level: "A2",
        rule: "at (times/holidays) / on (days/dates) / in (months/years/periods)",
        structure: "at 3pm / on Monday / in January / in 2024",
        explanation: "Use the correct preposition to talk about when something happens.",
        examples: [
          { sentence: "at midnight, at noon, at Christmas, at the weekend" },
          { sentence: "on Monday, on 5 June, on New Year's Day" },
          { sentence: "in the morning, in March, in 2024, in the 19th century" },
          { sentence: "I'll see you at 5. She was born in 1990. He called on Tuesday." },
        ],
        tip: "Trick: at = POINT, on = DAY/DATE, in = LONGER PERIOD.",
      },
      {
        id: "prep-adj",
        title: "Adjective + Preposition",
        level: "B2",
        rule: "Fixed combinations: adjective + specific preposition",
        structure: "interested IN / good AT / responsible FOR / afraid OF",
        explanation: "Many adjectives are followed by a fixed preposition. These must be memorised.",
        examples: [
          { sentence: "She is interested in history." },
          { sentence: "He is very good at mathematics." },
          { sentence: "I am afraid of spiders." },
          { sentence: "She is responsible for managing the budget." },
        ],
        tip: "More combos: keen on, fond of, aware of, capable of, similar to, different from, proud of.",
      },
    ],
  },
];

function LevelBadge({ level }: { level: string }) {
  const colors: Record<string, string> = {
    A1: "bg-green-100 text-green-700",
    A2: "bg-teal-100 text-teal-700",
    B1: "bg-blue-100 text-blue-700",
    B2: "bg-violet-100 text-violet-700",
    C1: "bg-rose-100 text-rose-700",
    C2: "bg-amber-100 text-amber-700",
  };
  return (
    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${colors[level] ?? "bg-gray-100 text-gray-600"}`}>
      {level}
    </span>
  );
}

function TopicCard({ topic }: { topic: GrammarTopic }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border rounded-xl overflow-hidden bg-white shadow-sm">
      <button
        className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-gray-50 transition-colors"
        onClick={() => setOpen((o) => !o)}
      >
        <div className="flex items-center gap-3">
          {open ? <ChevronDown size={18} className="text-primary" /> : <ChevronRight size={18} className="text-muted-foreground" />}
          <span className="font-bold text-gray-800">{topic.title}</span>
          <LevelBadge level={topic.level} />
        </div>
      </button>

      {open && (
        <div className="px-5 pb-5 border-t bg-gradient-to-b from-gray-50 to-white">
          {/* Rule */}
          <div className="mt-4 mb-3">
            <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground mb-1">Rule</p>
            <p className="font-mono text-sm bg-primary/5 border border-primary/20 rounded-lg px-4 py-2 text-primary font-semibold">
              {topic.rule}
            </p>
          </div>

          {/* Structure */}
          <div className="mb-3">
            <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground mb-1">Structure</p>
            <p className="font-mono text-sm bg-slate-50 border rounded-lg px-4 py-2 text-slate-700">
              {topic.structure}
            </p>
          </div>

          {/* Explanation */}
          <div className="mb-4">
            <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground mb-1">Explanation</p>
            <p className="text-gray-700 leading-relaxed">{topic.explanation}</p>
          </div>

          {/* Examples */}
          <div className="mb-4">
            <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground mb-2">Examples</p>
            <ul className="space-y-2">
              {topic.examples.map((ex, i) => (
                <li key={i} className="flex gap-2 items-start">
                  <span className="text-primary font-bold mt-0.5">→</span>
                  <span className="text-gray-800 italic">{ex.sentence}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tip */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 flex gap-2 items-start">
            <span className="text-amber-500 font-bold text-lg leading-tight">💡</span>
            <p className="text-amber-800 text-sm font-medium">{topic.tip}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Grammar() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  const filtered = grammarData.map((cat) => ({
    ...cat,
    topics: cat.topics.filter(
      (t) =>
        !search ||
        t.title.toLowerCase().includes(search.toLowerCase()) ||
        t.explanation.toLowerCase().includes(search.toLowerCase()) ||
        t.level.toLowerCase().includes(search.toLowerCase())
    ),
  })).filter((cat) => cat.topics.length > 0);

  const display = activeCategory
    ? filtered.filter((c) => c.id === activeCategory)
    : filtered;

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-slate-50 to-white">
      <Navbar />

      {/* Header */}
      <div
        className="py-16 px-4 text-center text-white relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #1e1b4b 100%)" }}
      >
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
          backgroundSize: "30px 30px"
        }} />
        <BookOpen size={48} className="mx-auto mb-4 opacity-80" />
        <h1 className="text-4xl md:text-5xl font-extrabold mb-3">Grammar Guide</h1>
        <p className="text-indigo-200 text-lg max-w-xl mx-auto">
          All English grammar topics explained clearly — with rules, structures, examples and tips.
        </p>
      </div>

      <main className="flex-1 container mx-auto px-4 py-10 max-w-5xl">

        {/* Search */}
        <div className="relative max-w-lg mx-auto mb-8">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search grammar topics, e.g. 'conditional', 'C1', 'passive'..."
            className="pl-10 py-5 text-base"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          <button
            onClick={() => setActiveCategory(null)}
            className={`px-4 py-2 rounded-full text-sm font-semibold border-2 transition-all ${
              activeCategory === null ? "bg-primary text-white border-primary" : "bg-white text-gray-600 border-gray-200 hover:border-primary/40"
            }`}
          >
            All Topics
          </button>
          {grammarData.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(activeCategory === cat.id ? null : cat.id)}
              className={`px-4 py-2 rounded-full text-sm font-semibold border-2 transition-all ${
                activeCategory === cat.id ? "bg-primary text-white border-primary" : "bg-white text-gray-600 border-gray-200 hover:border-primary/40"
              }`}
            >
              {cat.emoji} {cat.label}
            </button>
          ))}
        </div>

        {/* Categories */}
        {display.map((cat) => (
          <div key={cat.id} className="mb-10">
            <div className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-bold text-lg mb-4 bg-gradient-to-r ${cat.color} shadow-md`}>
              <span>{cat.emoji}</span> {cat.label}
            </div>
            <div className="space-y-3">
              {cat.topics.map((topic) => (
                <TopicCard key={topic.id} topic={topic} />
              ))}
            </div>
          </div>
        ))}

        {display.length === 0 && (
          <div className="text-center py-20 text-muted-foreground">
            <BookOpen size={48} className="mx-auto mb-4 opacity-30" />
            <p className="text-xl">No topics found for "{search}"</p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
