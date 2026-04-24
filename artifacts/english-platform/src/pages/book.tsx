import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useState } from "react";
import { ChevronLeft, ChevronRight, BookOpen, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";

type Page = { act: string; scene: string; lines: string[] };

const PAGES: Page[] = [
  {
    act: "ACT I", scene: "Prologue",
    lines: [
      "Two households, both alike in dignity,",
      "In fair Verona, where we lay our scene,",
      "From ancient grudge break to new mutiny,",
      "Where civil blood makes civil hands unclean.",
      "From forth the fatal loins of these two foes",
      "A pair of star-cross'd lovers take their life;",
      "Whose misadventured piteous overthrows",
      "Do with their death bury their parents' strife.",
      "The fearful passage of their death-mark'd love,",
      "And the continuance of their parents' rage,",
      "Which, but their children's end, nought could remove,",
      "Is now the two hours' traffic of our stage;",
      "The which if you with patient ears attend,",
      "What here shall miss, our toil shall strive to mend.",
    ],
  },
  {
    act: "ACT I", scene: "Scene 1 — Verona. A public place.",
    lines: [
      "SAMPSON: Gregory, o' my word, we'll not carry coals.",
      "GREGORY: No, for then we should be colliers.",
      "SAMPSON: I mean, if we be in choler, we'll draw.",
      "GREGORY: Ay, while you live, draw your neck out o' the collar.",
      "SAMPSON: I strike quickly, being moved.",
      "GREGORY: But thou art not quickly moved to strike.",
      "SAMPSON: A dog of the house of Montague moves me.",
      "GREGORY: To move is to stir; and to be valiant is to stand.",
      "  Therefore, if thou art moved, thou runn'st away.",
      "SAMPSON: A dog of that house shall move me to stand:",
      "  I will take the wall of any man or maid of Montague's.",
      "GREGORY: That shows thee a weak slave; for the weakest goes",
      "  to the wall.",
      "SAMPSON: 'Tis true; and therefore women, being the weaker vessels,",
      "  are ever thrust to the wall: therefore I will push Montague's men",
      "  from the wall, and thrust his maids to the wall.",
    ],
  },
  {
    act: "ACT I", scene: "Scene 1 — Romeo speaks of love",
    lines: [
      "ROMEO: Alas, that love, so gentle in his view,",
      "  Should be so tyrannous and rough in proof!",
      "BENVOLIO: Alas, that love, whose view is muffled still,",
      "  Should, without eyes, see pathways to his will!",
      "  Where shall we dine? O me! What fray was here?",
      "  Yet tell me not, for I have heard it all.",
      "  Here's much to do with hate, but more with love.",
      "  Why, then, O brawling love! O loving hate!",
      "  O any thing, of nothing first create!",
      "  O heavy lightness! Serious vanity!",
      "  Mis-shapen chaos of well-seeming forms!",
      "  Feather of lead, bright smoke, cold fire, sick health!",
      "  Still-waking sleep, that is not what it is!",
      "  This love feel I, that feel no love in this.",
      "  Dost thou not laugh?",
      "BENVOLIO: No, coz, I rather weep.",
    ],
  },
  {
    act: "ACT I", scene: "Scene 5 — The Capulets' feast",
    lines: [
      "ROMEO: [To a Servingman] What lady is that, which doth",
      "  enrich the hand of yonder knight?",
      "SERVINGMAN: I know not, sir.",
      "ROMEO: O, she doth teach the torches to burn bright!",
      "  It seems she hangs upon the cheek of night",
      "  Like a rich jewel in an Ethiope's ear;",
      "  Beauty too rich for use, for earth too dear!",
      "  So shows a snowy dove trooping with crows,",
      "  As yonder lady o'er her fellows shows.",
      "  The measure done, I'll watch her place of stand,",
      "  And, touching hers, make blessed my rude hand.",
      "  Did my heart love till now? forswear it, sight!",
      "  For I ne'er saw true beauty till this night.",
      "TYBALT: This, by his voice, should be a Montague.",
      "  Fetch me my rapier, boy.",
    ],
  },
  {
    act: "ACT II", scene: "Scene 2 — The Balcony Scene",
    lines: [
      "ROMEO: But, soft! What light through yonder window breaks?",
      "  It is the east, and Juliet is the sun.",
      "  Arise, fair sun, and kill the envious moon,",
      "  Who is already sick and pale with grief,",
      "  That thou her maid art far more fair than she.",
      "  Be not her maid, since she is envious;",
      "  Her vestal livery is but sick and green,",
      "  And none but fools do wear it; cast it off.",
      "  It is my lady, O, it is my love!",
      "  O, that she knew she were!",
      "  She speaks yet she says nothing: what of that?",
      "  Her eye discourses; I will answer it.",
      "  I am too bold, 'tis not to me she speaks:",
      "  Two of the fairest stars in all the heaven,",
      "  Having some business, do entreat her eyes",
      "  To twinkle in their spheres till they return.",
    ],
  },
  {
    act: "ACT II", scene: "Scene 2 — The Balcony Scene (continued)",
    lines: [
      "JULIET: O Romeo, Romeo! wherefore art thou Romeo?",
      "  Deny thy father and refuse thy name;",
      "  Or, if thou wilt not, be but sworn my love,",
      "  And I'll no longer be a Capulet.",
      "ROMEO: [Aside] Shall I hear more, or shall I speak at this?",
      "JULIET: 'Tis but thy name that is my enemy;",
      "  Thou art thyself, though not a Montague.",
      "  What's Montague? it is nor hand, nor foot,",
      "  Nor arm, nor face, nor any other part",
      "  Belonging to a man. O, be some other name!",
      "  What's in a name? that which we call a rose",
      "  By any other name would smell as sweet;",
      "  So Romeo would, were he not Romeo call'd,",
      "  Retain that dear perfection which he owes",
      "  Without that title. Romeo, doff thy name,",
      "  And for that name which is no part of thee",
      "  Take all myself.",
      "ROMEO: I take thee at thy word:",
      "  Call me but love, and I'll be new baptized;",
      "  Henceforth I never will be Romeo.",
    ],
  },
  {
    act: "ACT II", scene: "Scene 2 — The Vow",
    lines: [
      "JULIET: My ears have yet not drunk a hundred words",
      "  Of that tongue's utterance, yet I know the sound:",
      "  Art thou not Romeo, and a Montague?",
      "ROMEO: Neither, fair maid, if either thee dislike.",
      "JULIET: How camest thou hither, tell me, and wherefore?",
      "  The orchard walls are high and hard to climb,",
      "  And the place death, considering who thou art,",
      "  If any of my kinsmen find thee here.",
      "ROMEO: With love's light wings did I o'er-perch these walls;",
      "  For stony limits cannot hold love out,",
      "  And what love can do that dares love attempt;",
      "  Therefore thy kinsmen are no stop to me.",
      "JULIET: If they do see thee, they will murder thee.",
      "ROMEO: Alack, there lies more peril in thine eye",
      "  Than twenty of their swords.",
      "JULIET: I would not for the world they saw thee here.",
    ],
  },
  {
    act: "ACT II", scene: "Scene 6 — The Marriage",
    lines: [
      "FRIAR LAURENCE: These violent delights have violent ends",
      "  And in their triumph die, like fire and powder,",
      "  Which as they kiss consume: the sweetest honey",
      "  Is loathsome in his own deliciousness",
      "  And in the taste confounds the appetite:",
      "  Therefore love moderately; long love doth so;",
      "  Too swift arrives as tardy as too slow.",
      "  Here comes the lady: O, so light a foot",
      "  Will ne'er wear out the everlasting flint:",
      "  A lover may bestride the gossomers",
      "  That idles in the wanton summer air,",
      "  And yet not fall; so light is vanity.",
      "JULIET: Good even to my ghostly confessor.",
      "FRIAR LAURENCE: Romeo shall thank thee, daughter, for us both.",
      "JULIET: As much to him, else is his thanks too much.",
    ],
  },
  {
    act: "ACT III", scene: "Scene 1 — The Death of Mercutio",
    lines: [
      "MERCUTIO: A plague on both your houses!",
      "  They have made worms' meat of me: I have it,",
      "  And soundly too: your houses!",
      "ROMEO: This gentleman, the prince's near ally,",
      "  My very friend, hath got his mortal hurt",
      "  In my behalf; my reputation stain'd",
      "  With Tybalt's slander,—Tybalt, that an hour",
      "  Hath been my kinsman! O sweet Juliet,",
      "  Thy beauty hath made me effeminate",
      "  And in my temper soften'd valour's steel!",
      "BENVOLIO: O Romeo, Romeo, brave Mercutio's dead!",
      "  That gallant spirit hath aspired the clouds,",
      "  Which too untimely here did scorn the earth.",
      "ROMEO: This day's black fate on more days doth depend;",
      "  This but begins the woe, others must end.",
    ],
  },
  {
    act: "ACT III", scene: "Scene 2 — Juliet learns of Romeo's banishment",
    lines: [
      "JULIET: Gallop apace, you fiery-footed steeds,",
      "  Towards Phoebus' lodging: such a wagoner",
      "  As Phaethon would whip you to the west,",
      "  And bring in cloudy night immediately.",
      "  Spread thy close curtain, love-performing night,",
      "  That runaway's eyes may wink, and Romeo",
      "  Leap to these arms, untalk'd of and unseen.",
      "  Lovers can see to do their amorous rites",
      "  By their own beauties; or, if love be blind,",
      "  It best agrees with night. Come, civil night,",
      "  Thou sober-suited matron, all in black,",
      "  And learn me how to lose a winning match,",
      "  Play'd for a pair of stainless maidenhoods:",
      "  Hood my unmann'd blood, bating in my cheeks,",
      "  With thy black mantle; till strange love, grown bold,",
      "  Think true love acted simple modesty.",
    ],
  },
  {
    act: "ACT IV", scene: "Scene 1 — Friar Laurence's Plan",
    lines: [
      "FRIAR LAURENCE: Hold, daughter: I do spy a kind of hope,",
      "  Which craves as desperate an execution",
      "  As that is desperate which we would prevent.",
      "  If, rather than to marry County Paris,",
      "  Thou hast the strength of will to slay thyself,",
      "  Then is it likely thou wilt undertake",
      "  A thing like death to chide away this shame,",
      "  That copest with death himself to scape from it:",
      "  And, if thou darest, I'll give thee remedy.",
      "JULIET: O, bid me leap, rather than marry Paris,",
      "  From off the battlements of yonder tower;",
      "  Or walk in thievish ways; or bid me lurk",
      "  Where serpents are; chain me with roaring bears;",
      "  Or shut me nightly in a charnel-house,",
      "  O'er-cover'd quite with dead men's rattling bones,",
      "  With reeky shanks and yellow chapless skulls;",
      "  Or bid me go into a new-made grave",
      "  And hide me with a dead man in his shroud;",
      "  Things that, to hear them told, have made me tremble;",
      "  And I will do it without fear or doubt,",
      "  To live an unstain'd wife to my sweet love.",
    ],
  },
  {
    act: "ACT V", scene: "Scene 3 — The Tomb of the Capulets",
    lines: [
      "ROMEO: How oft when men are at the point of death",
      "  Have they been merry! which their keepers call",
      "  A lightning before death: O, how may I",
      "  Call this a lightning? O my love! my wife!",
      "  Death, that hath suck'd the honey of thy breath,",
      "  Hath had no power yet upon thy beauty:",
      "  Thou art not conquer'd; beauty's ensign yet",
      "  Is crimson in thy lips and in thy cheeks,",
      "  And death's pale flag is not advanced there.",
      "  Tybalt, liest thou there in thy bloody sheet?",
      "  O, what more favour can I do to thee,",
      "  Than with that hand that cut thy youth in twain",
      "  To sunder his that was thine enemy?",
      "  Forgive me, cousin! Ah, dear Juliet,",
      "  Why art thou yet so fair?",
    ],
  },
  {
    act: "ACT V", scene: "Scene 3 — Romeo's Last Words",
    lines: [
      "ROMEO: Arms, take your last embrace! and, lips, O you",
      "  The doors of breath, seal with a righteous kiss",
      "  A dateless bargain to engrossing death!",
      "  Come, bitter conduct, come, unsavoury guide!",
      "  Thou desperate pilot, now at once run on",
      "  The dashing rocks thy sea-sick weary bark!",
      "  Here's to my love! [Drinks] O true apothecary!",
      "  Thy drugs are quick. Thus with a kiss I die. [Dies]",
      "",
      "JULIET: [Awaking] O comfortable friar! where is my lord?",
      "  I do remember well where I should be,",
      "  And there I am. Where is my Romeo?",
      "FRIAR LAURENCE: I hear some noise. Lady, come from that nest",
      "  Of death, contagion, and unnatural sleep:",
      "  A greater power than we can contradict",
      "  Hath thwarted our intents.",
    ],
  },
  {
    act: "ACT V", scene: "Scene 3 — Juliet's Last Words & Epilogue",
    lines: [
      "JULIET: What's here? a cup, closed in my true love's hand?",
      "  Poison, I see, hath been his timeless end:",
      "  O churl! drunk all, and left no friendly drop",
      "  To help me after? I will kiss thy lips;",
      "  Haply some poison yet doth hang on them,",
      "  To make die with a restorative. [Kisses him]",
      "  Thy lips are warm.",
      "  Yea, noise? then I'll be brief. O happy dagger! [Snatching Romeo's dagger]",
      "  This is thy sheath; [Stabs herself] there rust, and let me die. [Falls on Romeo's body and dies]",
      "",
      "PRINCE: A glooming peace this morning with it brings;",
      "  The sun, for sorrow, will not show his head:",
      "  Go hence, to have more talk of these sad things;",
      "  Some shall be pardon'd, and some punished:",
      "  For never was a story of more woe",
      "  Than this of Juliet and her Romeo.",
    ],
  },
];

const WORDS: Record<string, string> = {
  "dignity": "high rank or quality",
  "mutiny": "open rebellion",
  "star-cross'd": "doomed by the stars / fate",
  "misadventured": "unlucky",
  "colliers": "coal dealers",
  "choler": "anger",
  "rapier": "a type of sharp sword",
  "doff": "to remove / take off",
  "gossomers": "very fine, light threads",
  "chapless": "without a lower jaw",
  "ensign": "flag / sign",
  "dateless": "eternal / endless",
  "engrossing": "all-consuming",
  "churl": "rude or miserly person",
  "timeless": "untimely / too early",
  "apothecary": "a pharmacist / medicine seller",
  "loathsome": "causing hatred or disgust",
  "effeminate": "having feminine qualities",
  "valour": "great courage",
  "whip": "to strike or drive quickly",
};

export default function BookPage() {
  const [pageIdx, setPageIdx] = useState(0);
  const [glossaryOpen, setGlossaryOpen] = useState(false);

  const current = PAGES[pageIdx];
  const progress = Math.round(((pageIdx + 1) / PAGES.length) * 100);

  function speak(text: string) {
    const lines = text.replace(/^\w+:\s*/gm, "").replace(/\[.*?\]/g, "");
    const utt = new SpeechSynthesisUtterance(lines);
    utt.lang = "en-GB";
    utt.rate = 0.88;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utt);
  }

  return (
    <div className="min-h-screen flex flex-col bg-amber-50">
      <Navbar />

      <div className="flex-1 max-w-3xl mx-auto w-full px-4 py-10">

        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 text-amber-800 mb-2">
            <BookOpen size={28} />
            <h1 className="text-3xl font-extrabold tracking-tight">Romeo &amp; Juliet</h1>
          </div>
          <p className="text-amber-700 text-sm">William Shakespeare · Read &amp; Listen in English</p>
        </div>

        <div className="w-full bg-amber-200 rounded-full h-2 mb-2">
          <div
            className="bg-amber-600 h-2 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-xs text-amber-700 text-right mb-6">Page {pageIdx + 1} of {PAGES.length}</p>

        <div className="bg-white border-2 border-amber-200 rounded-2xl shadow-lg p-8 mb-6 min-h-[420px]">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-amber-600">{current.act}</span>
              <h2 className="text-lg font-bold text-gray-800 mt-0.5">{current.scene}</h2>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="flex items-center gap-1.5 text-amber-700 border-amber-300 hover:bg-amber-50"
              onClick={() => speak(current.lines.join("\n"))}
            >
              <Volume2 size={15} /> Listen
            </Button>
          </div>

          <div className="space-y-1.5 font-serif text-[17px] leading-8 text-gray-800">
            {current.lines.map((line, i) => (
              <p key={i} className={line === "" ? "h-3" : ""}>
                {line}
              </p>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 mb-8">
          <Button
            variant="outline"
            className="flex items-center gap-2 border-amber-300 text-amber-800 hover:bg-amber-100"
            onClick={() => { setPageIdx(p => Math.max(0, p - 1)); window.scrollTo(0, 0); }}
            disabled={pageIdx === 0}
          >
            <ChevronLeft size={18} /> Previous
          </Button>

          <div className="flex gap-1.5 flex-wrap justify-center">
            {PAGES.map((_, i) => (
              <button
                key={i}
                onClick={() => { setPageIdx(i); window.scrollTo(0, 0); }}
                className={`w-7 h-7 rounded-full text-xs font-bold transition-all ${i === pageIdx ? "bg-amber-600 text-white" : "bg-amber-200 text-amber-800 hover:bg-amber-400"}`}
              >
                {i + 1}
              </button>
            ))}
          </div>

          <Button
            className="flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white"
            onClick={() => { setPageIdx(p => Math.min(PAGES.length - 1, p + 1)); window.scrollTo(0, 0); }}
            disabled={pageIdx === PAGES.length - 1}
          >
            Next <ChevronRight size={18} />
          </Button>
        </div>

        <div className="border-2 border-amber-200 rounded-2xl overflow-hidden">
          <button
            className="w-full flex items-center justify-between px-6 py-4 bg-amber-100 hover:bg-amber-200 text-amber-900 font-semibold"
            onClick={() => setGlossaryOpen(g => !g)}
          >
            <span>📖 Vocabulary Glossary</span>
            <span>{glossaryOpen ? "▲" : "▼"}</span>
          </button>
          {glossaryOpen && (
            <div className="bg-white p-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {Object.entries(WORDS).map(([word, def]) => (
                <div key={word} className="flex gap-2">
                  <span className="font-bold text-amber-800 min-w-[110px]">{word}</span>
                  <span className="text-gray-600 text-sm">{def}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
