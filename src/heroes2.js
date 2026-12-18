// ============================================================
// HERO DATABASE — EXPANSION (Marvel: X-Men, Fantastic Four, more)
// ============================================================
HEROES.push(

// ---------------- X-MEN ----------------
{
  id:"cyclops", name:"Cyclops", alias:"Scott Summers", universe:"X-Men",
  colors:["#b91c1c","#1d4ed8"], motif:"visor",
  line:"If I relax my eyes for one second, everything I love is rubble.",
  essence:"Scott Summers is leadership as a full-time act of containment. His power is literally held back by discipline every waking second — he represents people who lead because someone has to, and who pay for competence with spontaneity.",
  resonance:"reconcile",
  admire:[
    "Holding everything together when you're the one nobody worries about.",
    "Making the unpopular call and absorbing the resentment.",
    "Discipline so complete it looks like coldness.",
    "Loving deeply from behind a visor of control.",
    "Believing in a dream enough to be its bad cop."
  ],
  shadow:"Scott's shadow is that the visor never comes off. The same containment that makes him reliable makes him unreachable — partners leave over it, teammates resent it, and he keeps choosing the mission's needs over his own until the person under the commander gets hard to find.",
  tags:["control","responsibility","self-doubt","legacy","loyalty","pragmatism"],
  strengths:["Composure in genuine chaos","Strategic clarity","Loyalty to a cause beyond yourself","Reliability people build plans on"],
  blindspots:["Emotional unavailability disguised as professionalism","Absorbing blame as a leadership style","Never letting anyone see you struggle","Choosing the mission over the person, including you"]
},
{
  id:"jeangrey", name:"Jean Grey", alias:"Marvel Girl / Phoenix", universe:"X-Men",
  colors:["#b91c1c","#d4a017"], motif:"phoenix",
  line:"I contain something infinite. Some days it contains me.",
  essence:"Jean Grey is empathy at cosmically dangerous volume. She feels everything — everyone's pain, her own enormous power — and her story is about the terrifying question of whether your sensitivity is your gift or your undoing.",
  resonance:"recognize",
  admire:[
    "Feeling everything and still choosing to care.",
    "Power that frightens even you, carried with grace.",
    "Dying and returning as someone wiser — repeatedly.",
    "Loving people enough to hold yourself back.",
    "Being the strongest person around and the gentlest."
  ],
  shadow:"Jean's shadow is the Phoenix itself: the fear that the deepest, most powerful part of you is something others should be protected from. People who love her often know the exhaustion of regulating themselves for everyone else's comfort.",
  tags:["power-burden","self-doubt","control","sacrifice","rage","duality"],
  strengths:["Empathy deep enough to change minds","Strength held in careful check","Reinvention after every fall","Fierce, sacrificial love"],
  blindspots:["Fearing your own depth","Absorbing everyone's emotions as your job","Believing you're too much","Self-restraint that becomes self-erasure"]
},
{
  id:"storm", name:"Storm", alias:"Ororo Munroe", universe:"X-Men",
  colors:["#94a3b8","#1d4ed8"], motif:"stormcloud",
  line:"I was worshipped as a goddess. I prefer being trusted as a woman.",
  essence:"Ororo Munroe went from street thief to goddess to queen to teacher, and stayed regal through all of it. She represents self-possession — dignity that comes from within and survives every change of circumstance.",
  resonance:"aspire",
  admire:[
    "Dignity that doesn't depend on status.",
    "Calm authority — leadership without shouting.",
    "Reinventing yourself across entire lifetimes of change.",
    "Strength fused with genuine tenderness.",
    "Freedom loved more than comfort."
  ],
  shadow:"Storm's shadow is the cost of composure: she is so practiced at being the calm centre that her own fear and anger have nowhere to go. And under the goddess lives a claustrophobic street kid who still panics in small spaces — strength and old fear in the same body.",
  tags:["control","freedom","power-burden","loyalty","legacy","hope"],
  strengths:["Unshakeable presence","Grace under any pressure","Adaptation across massive change","Protective, nurturing strength"],
  blindspots:["Never letting the composure drop","Old fears kept off the record","Carrying the role of 'the strong one' permanently","Restlessness inside stability"]
},
{
  id:"rogue", name:"Rogue", alias:"Anna Marie", universe:"X-Men",
  colors:["#15803d","#d4a017"], motif:"streaks",
  line:"My skin hurts people. You learn to love carefully.",
  essence:"Rogue's power is that she can't touch anyone — intimacy itself is dangerous. She represents people who experience closeness as risk: who want connection desperately and have learned, through hurt, to hold it at arm's length.",
  resonance:"recognize",
  admire:[
    "Wanting closeness in a life that makes it dangerous.",
    "Toughness that protects a genuinely tender core.",
    "Carrying other people's voices in your head and staying yourself.",
    "Charm and swagger over deep caution.",
    "Choosing to love anyway, carefully, on hard terms."
  ],
  shadow:"Rogue's shadow is isolation as self-protection: she keeps people at glove's length because connection has literally always cost her. Under the sass is someone quietly grieving all the ordinary touch — a held hand, a hug — that everyone else takes for granted.",
  tags:["outsider","duality","self-doubt","loyalty","grief","rage"],
  strengths:["Resilience born of enforced distance","Fierce loyalty once you're in","Strength borrowed from everyone she's survived","Humour as armour and invitation"],
  blindspots:["Expecting intimacy to hurt","Keeping people at a careful distance","Absorbing others until you lose your own edges","Believing you're hard to love"]
},
{
  id:"beast", name:"Beast", alias:"Hank McCoy", universe:"X-Men",
  colors:["#1d4ed8","#374151"], motif:"paw",
  line:"I quote poetry and lift cars. Both are load-bearing.",
  essence:"Hank McCoy is the mind trapped in the monster's body — a brilliant, gentle intellectual who looks like the thing people fear. He represents anyone whose outsides and insides have ever been in negotiations.",
  resonance:"recognize",
  admire:[
    "Refusing to let appearance dictate character.",
    "Eloquence and warmth from someone the world misjudges on sight.",
    "Intellect worn lightly, with jokes.",
    "Cheerfulness chosen over bitterness, daily.",
    "Being both the muscle and the scholar."
  ],
  shadow:"Hank's shadow is self-experimentation: his worst chapters come from trying to fix himself, each 'cure' making him more of what he feared. It's the trap of believing your natural state is a problem requiring a solution.",
  tags:["intellect","duality","wit-armor","outsider","self-doubt","hope"],
  strengths:["Brilliant, playful intellect","Warmth that disarms prejudice","Physical and mental courage","Loyalty to friends over appearances"],
  blindspots:["Treating yourself as a problem to fix","Overthinking your own nature","Performing cheerfulness through real pain","Meds-and-metrics approach to feelings"]
},
{
  id:"gambit", name:"Gambit", alias:"Remy LeBeau", universe:"X-Men",
  colors:["#7c3aed","#b91c1c"], motif:"cards",
  line:"Charm is just honesty with better timing, chère.",
  essence:"Remy LeBeau is the charming rogue with a debt to pay — a thief raised on the wrong side, loyal now to the right one, never fully trusted by either. He represents charisma covering a past you're not done making up for.",
  resonance:"recognize",
  admire:[
    "Charm as a survival skill turned art form.",
    "A past you're not proud of, worn without shame or denial.",
    "Loyalty proven after trust was already broken.",
    "Flirting with danger because sincerity is scarier.",
    "Being underestimated and liking it that way."
  ],
  shadow:"Remy's shadow is that the charm is load-bearing: if the performance stops, he has to be known — and being known means being judged for the things he did before he was good. He keeps secrets from the people he loves, always for noble reasons, always at a price.",
  tags:["wit-armor","redemption","duality","freedom","loyalty","chaos"],
  strengths:["Irresistible social instinct","Adaptability in any company","Courage wrapped in nonchalance","Devotion that survives distrust"],
  blindspots:["Charm as a moat","Keeping secrets 'to protect' people","Never fully believing you've been forgiven","Sincerity feels like exposure"]
},
{
  id:"professorx", name:"Professor X", alias:"Charles Xavier", universe:"X-Men",
  colors:["#1d4ed8","#94a3b8"], motif:"mindwaves",
  line:"I can hear every mind in the world. Trust is a choice I make daily.",
  essence:"Charles Xavier is the dreamer with the power to cheat — he could make anyone agree with him and spends his life refusing to. He represents the burden of knowing better, and the discipline of persuading instead of forcing.",
  resonance:"reconcile",
  admire:[
    "A dream big enough to build an institution around.",
    "Restraint: could control everyone, chooses to convince them.",
    "Seeing potential in people everyone else discarded.",
    "Mentorship as a life's work.",
    "Idealism with a realistic, sometimes ruthless, plan."
  ],
  shadow:"Charles's shadow is manipulation in the service of good: he has rewritten memories, kept dangerous secrets, and sacrificed pawns for the dream — always for the best reasons. His question, never closed: does a noble end launder the means?",
  tags:["hope","intellect","power-burden","control","pragmatism","legacy"],
  strengths:["Vision that organises generations","Faith in people's unrealised potential","Strategic patience","Restraint with near-absolute power"],
  blindspots:["Deciding what others should know","Loving the dream more than some of the people","Secrets kept 'for the greater good'","Blindness to your own blind spots"]
},
{
  id:"magneto", name:"Magneto", alias:"Erik Lehnsherr", universe:"X-Men",
  colors:["#b91c1c","#7c3aed"], motif:"magnet",
  line:"I learned what the world does to the different. I refuse to wait for it again.",
  essence:"Erik Lehnsherr is the survivor who swore 'never again' and means it at any cost. He is what trauma becomes when it organises itself into ideology — not a villain in his own story, but the protagonist of a darker one.",
  resonance:"reconcile",
  admire:[
    "Refusing to ever be helpless again.",
    "Conviction forged in genuine atrocity.",
    "Loving your people fiercely enough to be feared for them.",
    "The capacity for friendship across total disagreement.",
    "Understanding protection so deep it becomes aggression."
  ],
  shadow:"Choosing Magneto is usually recognising the part of you that believes the world breaks the gentle, and that safety is something you seize, not request. His shadow — and the warning — is that protection becomes the very cruelty it was preventing, and the line moved so gradually he never saw it.",
  tags:["grief","rage","power-burden","pragmatism","loyalty","justice-vs-revenge"],
  strengths:["Willpower that bends the world","Devotion to your own people","Clarity about how the world actually works","Courage that never once asks permission"],
  blindspots:["Pre-emptive aggression as self-defence","Grief that calcified into doctrine","Difficulty distinguishing protection from control","The friend you keep becoming enemies with"]
},

// ---------------- FANTASTIC FOUR ----------------
{
  id:"mrfantastic", name:"Mr. Fantastic", alias:"Reed Richards", universe:"Fantastic Four",
  colors:["#1d4ed8","#94a3b8"], motif:"elastic",
  line:"I can solve almost anything. 'Almost' keeps me up at night.",
  essence:"Reed Richards is the smartest man alive, and his great tragedy is that it isn't enough — the family he loves keeps paying for the problems his brilliance creates. He represents the belief that everything is solvable, and the cost of being wrong.",
  resonance:"reconcile",
  admire:[
    "Curiosity as a way of life.",
    "Responsibility for your own unintended consequences.",
    "Devotion to family, expressed awkwardly through work.",
    "Thinking at a scale nobody else can follow.",
    "Building the future while apologising for the present."
  ],
  shadow:"Reed's shadow is emotional latency: he processes feelings so slowly and logically that the people he loves experience him as absent. His guilt over past failures drives him to control variables — sometimes including people — and his family keeps paying for the lab's mistakes.",
  tags:["intellect","responsibility","control","self-doubt","legacy","pragmatism"],
  strengths:["World-scale problem solving","Persistence past any failure","Genuine, if clumsy, devotion","Courage of intellectual honesty"],
  blindspots:["Feelings processed at lab speed","Absent presence — there, but elsewhere","Guilt that drives overwork","Explaining when you should be listening"]
},
{
  id:"invisiblewoman", name:"Invisible Woman", alias:"Sue Storm", universe:"Fantastic Four",
  colors:["#93c5fd","#e2e8f0"], motif:"fade",
  line:"Everyone underestimates the invisible one. Once.",
  essence:"Sue Storm is quietly the most powerful person on her team and the least credited — the one holding the family, the force fields, and the moral centre simultaneously. She represents undervalued strength: being the load-bearing wall nobody looks at.",
  resonance:"recognize",
  admire:[
    "Being quietly essential while others take the spotlight.",
    "Holding everyone together without a medal for it.",
    "Gentleness that turns out to be the strongest thing in the room.",
    "Patience with people who underestimate you — until it runs out.",
    "Protectiveness with actual force behind it."
  ],
  shadow:"Sue's shadow is invisibility itself: years of being overlooked taught her to make herself smaller, and her anger, when it finally arrives, surprises everyone — including her. She constantly negotiates between the caretaker role and the person she might be without it.",
  tags:["responsibility","loyalty","power-burden","sacrifice","rage","hope"],
  strengths:["Underestimated, decisive power","Emotional centre of gravity","Protective instinct with teeth","Patience that is strength, not passivity"],
  blindspots:["Making yourself smaller by habit","Resentment stored until it surprises you","Being everyone's support and no one's priority","Waiting to be valued instead of insisting"]
},
{
  id:"humantorch", name:"Human Torch", alias:"Johnny Storm", universe:"Fantastic Four",
  colors:["#ea580c","#d4a017"], motif:"flame",
  line:"Flame on. Consequences off. That's the whole system.",
  essence:"Johnny Storm is pure appetite for life — the youngest, the fastest, the one who treats near-death as a hobby. He represents joy as a philosophy, and the question of whether the party is who you are or who you're avoiding being.",
  resonance:"recognize",
  admire:[
    "Enthusiasm that genuinely lights up rooms.",
    "Courage that looks like recklessness to slower people.",
    "Loyalty underneath all the showing off.",
    "Living loudly because life is short and on fire.",
    "Being underestimated — and then the moment matters and you deliver."
  ],
  shadow:"Johnny's shadow is that the flamboyance is partly anesthetic: being the fun one means never having to be the serious one, and seriousness — grief, fear, commitment — is exactly what he keeps outrunning. The flame never turns off because the quiet underneath is unexamined.",
  tags:["chaos","wit-armor","freedom","loyalty","self-doubt","belonging"],
  strengths:["Infectious energy and optimism","Bravery at genuinely stupid odds","Devotion under the showmanship","Living fully in the moment"],
  blindspots:["Outrunning seriousness","Commitment issues in everything","Needing attention like oxygen","Treating vulnerability as a fire hazard"]
},
{
  id:"thething", name:"The Thing", alias:"Ben Grimm", universe:"Fantastic Four",
  colors:["#b45309","#1f2937"], motif:"rock",
  line:"I got turned into a monster and stayed a mensch. That's the whole trick.",
  essence:"Ben Grimm got the worst deal in superhero history: permanently transformed into something people scream at. His response — humour, loyalty, and stubborn decency — makes him the genre's greatest study in not letting your body decide your worth.",
  resonance:"recognize",
  admire:[
    "Staying warm-hearted in a body the world flinches at.",
    "Humour mined straight from self-consciousness.",
    "Loyalty to the friend whose mistake changed you forever.",
    "Working-class directness: what you see is exactly what you get.",
    "Clobberin' what needs clobberin', no philosophy required."
  ],
  shadow:"Ben's shadow is the mirror: he has never fully stopped grieving the face he lost, and his anger at Reed — at fate, at himself — surfaces in every era. He performs 'ever-lovin'' cheerfulness while quietly wondering if people love him or the novelty of him.",
  tags:["grief","wit-armor","loyalty","outsider","rage","responsibility"],
  strengths:["Decency that survived disfigurement","Loyalty past reasonable limits","Emotional directness","The strongest kind of stubbornness"],
  blindspots:["Grieving your old face in private","Wondering if you're loved or tolerated","Anger that arrives before you do","Deflecting every compliment with a joke"]
},
{
  id:"msmarvel", name:"Ms. Marvel", alias:"Kamala Khan", universe:"Marvel",
  colors:["#b91c1c","#d4a017"], motif:"bolt",
  line:"I wrote fanfiction about these people. Now I am these people?",
  essence:"Kamala Khan is the fan who became the hero — a regular teenager whose love of heroes turned out to be the qualification itself. She represents earnestness: caring openly in a world that considers caring uncool.",
  resonance:"aspire",
  admire:[
    "Loving things openly, without irony.",
    "Balancing family, faith, friends and saving the neighbourhood.",
    "Enthusiasm as a genuine superpower.",
    "Figuring out who you are in real time, in public.",
    "Being the new kid and refusing to act small."
  ],
  shadow:"Kamala's shadow is the imposter syndrome of the fan-made-good: she constantly measures herself against legends and finds herself short. Her eagerness to please everyone — parents, idols, community, team — can stretch her to embiggening past her own limits.",
  tags:["hope","belonging","self-doubt","responsibility","legacy","loyalty"],
  strengths:["Earnestness that disarms cynics","Creative, improvisational courage","Community roots that actually anchor","Optimism with homework done"],
  blindspots:["Imposter syndrome despite the résumé","Pleasing everyone at your own expense","Comparing your chapter one to their chapter twenty","Overstretching — literally and otherwise"]
},
{
  id:"scarletwitch", name:"Scarlet Witch", alias:"Wanda Maximoff", universe:"Marvel",
  colors:["#b91c1c","#7c2d12"], motif:"hex",
  line:"I lost everyone. Once, I remade the world to get them back.",
  essence:"Wanda Maximoff is grief with reality-bending power — the woman who loved so hard that losing broke more than her heart. She represents the question of what your love becomes when loss is more than you can hold.",
  resonance:"recognize",
  admire:[
    "Loving with your whole self, knowing the risk.",
    "Surviving losses that would end most people.",
    "Power you're still learning to forgive yourself for.",
    "Rebuilding after your worst moment became everyone's business.",
    "Wanting, more than anything, an ordinary life."
  ],
  shadow:"Wanda's shadow is that her love and her danger are the same thing: she has remade reality rather than feel her grief, and some part of her will always believe she could fix everything if she just held on tighter. Forgiveness — of herself, by herself — is her unfinished story.",
  tags:["grief","power-burden","rage","redemption","duality","self-doubt"],
  strengths:["Love of extraordinary depth","Resilience through serial loss","Power that reshapes situations","Hard-won self-knowledge"],
  blindspots:["Holding on past the point of harm","Grief that rewrites reality","Believing you are your worst day","Isolation to protect others from yourself"]
},
{
  id:"captainmarvel", name:"Captain Marvel", alias:"Carol Danvers", universe:"Marvel",
  colors:["#b91c1c","#1d4ed8"], motif:"starburst",
  line:"I've been knocked down by gods. I get up faster now.",
  essence:"Carol Danvers is persistence as identity — knocked down by air force glass ceilings, memory theft, and actual gods, and airborne again every time. She represents stubborn self-belief in institutions and galaxies that keep saying no.",
  resonance:"aspire",
  admire:[
    "Getting up faster every time you're knocked down.",
    "Confidence earned through male-dominated everything.",
    "Power you seized rather than waited to be given.",
    "Directness: no games, no pretence, just forward.",
    "Being someone's proof that the ceiling breaks."
  ],
  shadow:"Carol's shadow is that her engine runs on proving: the chip on her shoulder is load-bearing, and rest reads as defeat. She struggles with the parts of life that can't be punched — nuance, diplomacy, her own history — and sometimes mistakes movement for progress.",
  tags:["defiance","power-burden","responsibility","rage","freedom","hope"],
  strengths:["Relentless, proven resilience","Confidence under any fire","Momentum as a life strategy","Directness people can navigate by"],
  blindspots:["Inability to stand down or stand still","Proving yourself to ghosts","Punching problems that need listening","Rest feels like surrender"]
},
{
  id:"shehulk", name:"She-Hulk", alias:"Jennifer Walters", universe:"Marvel",
  colors:["#3f9142","#1f2937"], motif:"fist",
  line:"Six foot seven and green. Subtlety was never on the table.",
  essence:"Jennifer Walters got powers and, unlike her cousin, mostly kept her life — lawyer by day, giant by also day. She represents integration: refusing to split yourself into acceptable pieces, and making the world deal with all of you at once.",
  resonance:"aspire",
  admire:[
    "Refusing to shrink — literally and professionally.",
    "Competence in two worlds that both doubt you.",
    "Humour about yourself before anyone else gets there.",
    "Handling being looked at, commented on, and underestimated.",
    "Anger channelled into closing arguments."
  ],
  shadow:"Jen's shadow is the negotiation underneath the confidence: the world rewards the giant and second-guesses the woman, and she is always calculating which version of herself a room will accept. The rage is managed, but the reasons for it keep renewing.",
  tags:["duality","wit-armor","rage","defiance","intellect","control"],
  strengths:["Integration of power and professionalism","Self-aware humour","Advocacy that wins rooms","Composure under constant commentary"],
  blindspots:["Calculating which self is acceptable","Rage that keeps finding fresh fuel","Overperforming confidence","Never fully off duty from being judged"]
},
{
  id:"elektra", name:"Elektra", alias:"Elektra Natchios", universe:"Marvel",
  colors:["#b91c1c","#1f2937"], motif:"sais",
  line:"I was trained to kill. Choosing not to is my daily workout.",
  essence:"Elektra is discipline aimed at redemption — raised by violence, in love with a man who stands for everything she wasn't taught, and choosing daily which training to obey. She represents the appeal of the dangerous path you deliberately stopped taking.",
  resonance:"reconcile",
  admire:[
    "Precision and discipline at near-superhuman level.",
    "Choosing restraint when you're built for the opposite.",
    "Loving someone whose goodness you don't feel you deserve.",
    "A past of violence you neither deny nor wallow in.",
    "Dangerous competence worn elegantly."
  ],
  shadow:"Elektra's shadow is that killing remains her first language: every problem has a fast, permanent solution she has to keep declining. She is drawn to darkness she no longer serves, and unsure whether her goodness is transformation or just supervision.",
  tags:["redemption","control","duality","justice-vs-revenge","grief","pragmatism"],
  strengths:["Near-perfect self-discipline","Decisiveness under pressure","Loyalty expressed in action","Comfort operating in moral grey"],
  blindspots:["Violence as a first instinct you supervise","Believing goodness is rented, not owned","Drawn to what you've sworn off","Letting few people past the blade"]
},
{
  id:"jessicajones", name:"Jessica Jones", alias:"Jessica Jones", universe:"Marvel",
  colors:["#4c1d95","#1f2937"], motif:"magnify",
  line:"I don't do the costume thing. I do the truth thing.",
  essence:"Jessica Jones is the superhero who quit — too traumatised, too angry, too honest for the cape — and became a detective who saves people anyway, one ugly case at a time. She represents functioning while broken, and refusing to perform wellness.",
  resonance:"recognize",
  admire:[
    "Refusing to perform being fine.",
    "Surviving what was done to you on your own terms.",
    "Helping people while openly being a disaster.",
    "Sarcasm as both weapon and warning label.",
    "Seeing through everyone, because you've been everyone's victim."
  ],
  shadow:"Jessica's shadow is the aftermath she won't process: control was taken from her once, and she now treats vulnerability as a threat vector. She drinks, deflects, and pushes away precisely the people patient enough to stay — then files it under 'protecting them.'",
  tags:["grief","wit-armor","pragmatism","rage","self-doubt","justice-vs-revenge"],
  strengths:["Pattern-reading honed by survival","Functioning through what would flatten most","Refusal of all pretence","Persistence for clients nobody else would take"],
  blindspots:["Treating openness as a security risk","Self-medication as a management strategy","Pushing away the people who stay","Believing you're poison in someone's story"]
},
{
  id:"punisher", name:"The Punisher", alias:"Frank Castle", universe:"Marvel",
  colors:["#1f2937","#6b7280"], motif:"crosshair",
  line:"The world took my family. I made it a profession.",
  essence:"Frank Castle is the line every other hero refuses to cross, crossed permanently. He isn't a hero so much as a consequence — the embodiment of the question 'what if someone simply never forgave?'",
  resonance:"reconcile",
  admire:[
    "Total, unbreakable commitment to a mission.",
    "Competence without a single wasted motion.",
    "Honesty about what you are — no costume, no excuse.",
    "Protecting the innocent with the methods of the guilty.",
    "The dark fascination of absolute refusal to move on."
  ],
  shadow:"Choosing Frank is recognising the part of you that keeps accounts. His warning: the war never ends because ending it would mean feeling the grief underneath — so the mission expands to fill the hole, and the hole never closes. There is no version of Frank that gets to rest.",
  tags:["grief","rage","justice-vs-revenge","pragmatism","control","sacrifice"],
  strengths:["Absolute commitment and follow-through","Elite discipline and competence","Incorruptible — nothing to buy, nothing to threaten","Protection of the innocent at any cost to yourself"],
  blindspots:["Grief converted permanently into ammunition","Justice and revenge fused past separation","Unable to imagine an after","Everyone in your life is either a mission or a civilian"]
},
{
  id:"spidergwen", name:"Spider-Gwen", alias:"Gwen Stacy", universe:"Marvel",
  colors:["#f8fafc","#ec4899"], motif:"web",
  line:"In my universe, I'm the one who lived. It isn't simpler.",
  essence:"Gwen Stacy got the powers and her world's Peter Parker paid the price — she is the survivor of her own tragedy, drumming through it in a punk band. She represents survivor's guilt transmuted into motion and music.",
  resonance:"recognize",
  admire:[
    "Carrying survivor's guilt without letting it drive.",
    "Turning pain into rhythm, art, motion.",
    "Being the hero in a story where you were supposed to be the loss.",
    "Balancing a band, a father, and a double life.",
    "Style that is genuinely armour."
  ],
  shadow:"Gwen's shadow is the universe where things went differently: she keeps meeting versions of her story across realities, and each one asks whether she deserved the outcome she got. She hides the question in tempo and wisecracks, but it keeps time under everything.",
  tags:["grief","wit-armor","responsibility","outsider","self-doubt","duality"],
  strengths:["Guilt transmuted into action","Creativity as emotional processing","Courage that rewrites the role you were cast in","Resilience with a beat"],
  blindspots:["Survivor's arithmetic","Wondering if you got the wrong ending","Hiding in tempo","Pushing away people who might become the next loss"]
}
);
