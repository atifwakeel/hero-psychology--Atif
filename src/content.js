// ============================================================
// SYNTHESIS CONTENT — themes, tensions, archetypes, villains
// Voice: second person, psychologically literate, never clinical.
// deep2 / variants: alternative readings, selected deterministically
// by pick-hash so different combos surface different copy.
// ============================================================

const THEMES = {
"moral-compass":{
  name:"A non-negotiable moral core",
  blurb:"Character matters more than circumstances.",
  deep:[
    "Your heroes share an internal belief that character matters more than circumstances. They are impressive for their strength, but that isn't why you chose them — you chose them because you want to know what someone stands for when there's something to lose.",
    "You may find hypocrisy particularly difficult to tolerate. Someone making mistakes is understandable; someone pretending to have principles while acting against them is another matter entirely."
  ],
  deep2:[
    "Strip away the powers and your trio would still be your trio, because what you're actually picking is character under pressure. You trust people whose 'no' survives inconvenience — and you're quietly building yourself into one of them.",
    "The flip side is a low tolerance for grey. Not everyone who disappoints you is corrupt; some are just tired, or scared, or playing a longer game than you can see."
  ]},
"responsibility":{
  name:"An almost excessive sense of responsibility",
  blurb:"Your instinct is to act, not to wait.",
  deep:[
    "Your heroes have an almost excessive sense of responsibility. Their instinct is to take action rather than wait for someone else to fix things — and yours probably is too.",
    "The positive side is reliability and accountability; people lean on you for a reason. The potential downside is believing everything is somehow yours to fix, and finding it genuinely difficult to accept that some things are outside your control."
  ],
  deep2:[
    "Notice what your heroes never do: wait for someone more qualified. You likely carry the same reflex — the meeting where you end up holding the problem, the crisis where you're somehow already standing up.",
    "Worth watching: responsibility this large quietly assumes everyone else is less capable. Sometimes letting others carry it isn't neglect — it's respect."
  ]},
"sacrifice":{
  name:"Willingness to pay the cost yourself",
  blurb:"You'd rather absorb the cost than pass it on.",
  deep:[
    "Your heroes consistently choose the option where they pay the price instead of someone else. That suggests you see love and duty as things proven through cost, not declared through words.",
    "The shadow of this is quiet self-erasure — a habit of putting yourself last so automatically that you may not notice when generosity turns into disappearance."
  ],
  deep2:[
    "Every one of your picks has walked into the fire so someone else didn't have to. You probably measure sincerity the same way — not by what people say they'd do, but by what it costs them.",
    "Just make sure the ledger includes you. A person who only ever pays is training everyone around them to let them."
  ]},
"hope":{
  name:"Stubborn, hard-working hope",
  blurb:"Realistic about people; hopeful anyway.",
  deep:[
    "Your heroes are not naive. They have seen the worst of people — and chosen optimism anyway, as a discipline rather than a mood. That combination usually belongs to someone who is realistic about human behaviour but refuses to abandon the idea of what people should aspire to be.",
    "You don't necessarily expect everyone to be good. But you probably believe everyone should at least try."
  ],
  deep2:[
    "What links your heroes isn't cheerfulness — it's the refusal to let evidence decide their attitude. They've been disappointed by people repeatedly and still show up expecting better. That's not naivety; that's a position.",
    "The danger isn't being let down — you're built for that. It's forgetting that hope also needs maintenance: rest, wins, and people who hand it back."
  ]},
"defiance":{
  name:"Comfort defying authority",
  blurb:"Respect is earned by conduct, not conferred by rank.",
  deep:[
    "Your heroes have all, at some point, looked at an authority — a government, a god, a destiny — and said no. You likely evaluate rules by whether they're right, not whether they're rules.",
    "This makes you genuinely hard to intimidate. It can also make you allergic to legitimate structure, hearing 'this is how it's done' as a challenge when it's sometimes just information."
  ],
  deep2:[
    "Your trio has a shared resume item: stared down something much bigger and didn't blink. You probably have a similar internal record, and a private distaste for arguments that begin with rank instead of reason.",
    "The blind spot: defiance feels identical whether you're resisting a tyrant or a well-meaning process. Picking the right walls is the actual skill."
  ]},
"outsider":{
  name:"The experience of not quite belonging",
  blurb:"You know what it's like to be slightly outside the room.",
  deep:[
    "Your heroes all know what it means to stand slightly outside the group — too strange, too different, too much of something. Choosing them suggests you understand that position from the inside, and that it has shaped how you treat other outsiders.",
    "The gift is empathy and independence. The cost is a reflex to expect rejection before it happens, sometimes declining invitations that were actually meant."
  ],
  deep2:[
    "Your heroes were all told, one way or another, that they were the wrong shape for the room — and made the room adjust. Choosing them suggests you know the particular loneliness of being misread, and the strength that follows it.",
    "The cost is vigilance. When you've been outside long enough, you start guarding a door nobody's actually closing."
  ]},
"wit-armor":{
  name:"Humour as armour",
  blurb:"The joke arrives before the pain can.",
  deep:[
    "Your heroes weaponise humour — deflecting fear, grief and awkwardness with perfectly timed absurdity. People who love these characters usually learned early that being funny is safer than being honest, and often more effective.",
    "The risk is that the bit never stops. If every sincere moment gets a joke stapled to it, the people trying to know you may give up before you notice them trying."
  ],
  deep2:[
    "Your heroes all treat sincerity like a contact sport — they'll joke mid-fall, mid-fear, mid-grief. People with this taste usually discovered early that a well-timed line buys control of the room faster than honesty does.",
    "The upgrade isn't dropping the humour; it's learning which three people get the unedited version. The bit is the drawbridge, not the castle."
  ]},
"grief":{
  name:"Loss as a formative force",
  blurb:"Something ended you once. You rebuilt.",
  deep:[
    "Your heroes are all, in some way, built by loss — people, worlds, versions of themselves that ended early. Resonating with them suggests you understand that grief isn't a chapter you finish; it's a material you build with.",
    "The strength here is depth and seriousness of purpose. The watch-point is reaching backwards — organising your present around something that no longer exists."
  ],
  deep2:[
    "Your trio is united by something heavier than power: they all lost the thing that was supposed to protect them, and kept moving. If this resonates, you probably don't talk about your losses as losses — you talk about them as reasons.",
    "Grief as fuel works, but it burns the engine. The healthiest version of you grieves forward — building something the lost would recognise."
  ]},
"self-doubt":{
  name:"A loud internal cross-examination",
  blurb:"You think deeply about decisions rather than accepting the easiest explanation.",
  deep:[
    "Your heroes constantly wrestle with questions: Am I doing the right thing? Does a good intention justify a questionable action? Where is the line? If you relate, you likely think deeply about decisions rather than accepting the easiest explanation.",
    "The downside is overthinking, self-criticism, and sometimes being harder on yourself than you would ever be on someone else."
  ],
  deep2:[
    "Your heroes could all be certain — they're strong enough to afford it — and choose doubt instead. That's the tell: you don't trust easy confidence, in others or in yourself. You trust the person who checks their own math.",
    "The audit is a virtue until it becomes the verdict. Doubt is for decisions, not for your right to make them."
  ]},
"intellect":{
  name:"The mind as primary weapon",
  blurb:"You respect preparation over improvisation.",
  deep:[
    "Your heroes win with their minds first — strategy, preparation, the plan made three moves early. You probably respect competence more than charisma, and feel safest when you understand the system you're standing in.",
    "The trap is believing everything is solvable. Some situations — grief, love, other people — resist engineering, and treating them as problems can quietly damage them."
  ],
  deep2:[
    "Your trio treats the brain as the primary weapon — everything else is ammunition. You probably feel most yourself when you're three steps into a problem everyone else just noticed, and most frustrated when preparation loses to noise.",
    "The watch-point: analysis is also a hiding place. Some answers only arrive by doing the thing before you feel ready."
  ]},
"redemption":{
  name:"Belief in second drafts",
  blurb:"You don't believe anyone is finished.",
  deep:[
    "Your heroes carry pasts they're not proud of, and their stories are about what they did next. Choosing them suggests you believe a person's worst chapter is data, not destiny — for others, and hopefully for yourself.",
    "The risk is the ledger never balancing: if you hold yourself to an endless repayment plan, you'll never arrive at the forgiveness you freely grant other people."
  ],
  deep2:[
    "Your heroes have all been the bad example at some point — and rewrote the story mid-sentence. Choosing them says you grade people on trajectory, not on history, including the person in the mirror.",
    "Be careful that second chances stay a door and not a revolving one. Redemption is proven in pattern, not in apology."
  ]},
"control":{
  name:"Discipline and self-mastery",
  blurb:"Strength expressed as restraint.",
  deep:[
    "Your heroes' power is matched by their grip on it. Their defining quality isn't the desire to control other people — it's self-control, conviction, and the willingness to endure difficulty.",
    "You likely admire people who can be powerful without being arrogant and assertive without being cruel. The shadow is that self-mastery can become a cage: needing to manage every variable, including your own emotions."
  ],
  deep2:[
    "The common thread in your trio is restraint as a chosen discipline: power held like a blade by the blade. You likely trust people who can be angry and aren't, who can win and don't need to.",
    "Self-mastery's shadow is that it doesn't stop at the self. When you start managing other people's variables, protection and control become hard to tell apart."
  ]},
"legacy":{
  name:"A complicated inheritance",
  blurb:"You live in dialogue with what came before you.",
  deep:[
    "Your heroes all carry something inherited — a family name, a kingdom, a mentor's shadow, a tradition. You're drawn to the question of how to honour what made you without being imprisoned by it.",
    "This usually means you take your obligations to people seriously, perhaps seriously enough that 'what's expected of me' and 'what I want' are still negotiating."
  ],
  deep2:[
    "Your heroes are all in negotiation with something handed down — a name, a throne, a debt, a cape. You're likely doing the same: proud of where you come from, and quietly redrafting the parts that need it.",
    "The tension is real and doesn't resolve — you just get better at carrying it. The goal isn't to escape the inheritance; it's to make it worth inheriting again."
  ]},
"power-burden":{
  name:"Power felt as weight",
  blurb:"You're more interested in restraint than capability.",
  deep:[
    "Your heroes could do almost anything, and their stories are about what they choose not to do. That says you're less interested in strength than in the discipline of having it — the daily decision not to use advantage unfairly.",
    "People with this pattern often downplay their own power in rooms where they'd be entirely justified in using it."
  ],
  deep2:[
    "Your trio could dominate any room, and their stories are about why they don't. That resonates with people who discovered early that their intensity, intelligence or influence can accidentally set the weather — and took responsibility for the climate.",
    "The cost is chronic dimming. There's a difference between humility and hiding, and the people who need your full strength can tell it too."
  ]},
"rage":{
  name:"A managed inner fire",
  blurb:"You know your own intensity, and you keep it aimed.",
  deep:[
    "Your heroes live with real anger — at injustice, at betrayal, at what was done to them — and their heroism is in aiming it rather than being driven by it. Choosing them suggests you know your own intensity better than most people guess.",
    "The strength is passion and fuel. The watch-point is the moments the aim slips, and the exhaustion of holding a leash nobody else can see."
  ],
  deep2:[
    "Every hero you picked has a fire that could burn the house down — and a reason it doesn't. That combination attracts people who know their own anger is information, not identity.",
    "Aimed anger builds; stored anger corrodes. The skill isn't holding the leash tighter — it's choosing earlier what deserves the fire."
  ]},
"duality":{
  name:"More than one self",
  blurb:"There's a private you and a public you, and the gap costs energy.",
  deep:[
    "Your heroes live double lives — masks, secret identities, public selves that diverge from private ones. Resonating with them suggests you know what it's like to be known partially, and to decide daily how much of yourself to show.",
    "The gift is range and adaptability. The cost is the quiet loneliness of being loved for the version you perform."
  ],
  deep2:[
    "Masks, alter egos, double lives: your trio is built from people being two things at once. If that resonates, you probably run your own versions — the work self, the home self, the 2am self — and you're better at it than most.",
    "The cost isn't deception; it's diffusion. Integration is the long game: fewer selves, more seams showing."
  ]},
"loyalty":{
  name:"Devotion to people over abstractions",
  blurb:"You pick people, and then you're immovable.",
  deep:[
    "Your heroes' deepest commitments are to specific people — a found family, a partner, a city — not to flags or ideologies. You likely love a small number of people with unusual intensity, and you're nearly impossible to move once someone is inside that circle.",
    "The risk is that loyalty outlives the relationship's health, and you stay loyal to your idea of people long after the people themselves have changed."
  ],
  deep2:[
    "Your heroes don't serve causes; they serve people — specific, named, irreplaceable people. You probably love the same way: small circle, total commitment, no exit clause.",
    "Just audit the circle occasionally. Loyalty is a gift; keep giving it to the people as they are, not as they were."
  ]},
"justice-vs-revenge":{
  name:"Fascination with the line between justice and revenge",
  blurb:"You think about where the boundary actually is.",
  deep:[
    "Your heroes operate exactly where justice and revenge blur, and their best stories are about noticing which one they're serving. If this resonates, you probably have a strong internal moral dialogue about fairness — and about your own anger.",
    "You may be someone who thinks deeply about decisions rather than accepting the easiest explanation. The downside is turning that scrutiny inward until accountability curdles into self-punishment."
  ],
  deep2:[
    "Your trio lives on the blurriest line in morality, and their honesty about it is the draw. You likely distrust anyone who's never wanted payback — and trust anyone who wanted it and chose otherwise.",
    "The line holds because you keep checking it. The danger is the week you're too tired to check."
  ]},
"pragmatism":{
  name:"Ends-and-means realism",
  blurb:"You respect what works, not just what sounds noble.",
  deep:[
    "Your heroes are willing to get their hands dirty — to lie, scheme and compromise in service of a good outcome. Choosing them suggests you're suspicious of purity and respect people who operate in the world as it is.",
    "The strength is effectiveness and clear-eyed judgement. The risk is the slow slide: each justified compromise makes the next one easier to justify."
  ],
  deep2:[
    "Your heroes share a willingness to be misunderstood in pursuit of the outcome. You likely respect results over performance, and suspect that most moral purity is just risk avoidance in a costume.",
    "The edge you walk is real: pragmatism works until 'it works' becomes the only test. Keep one or two lines that don't bend — they're what make the bending meaningful."
  ]},
"freedom":{
  name:"A deep refusal to be controlled",
  blurb:"Being managed is your fastest trigger.",
  deep:[
    "Your heroes share an allergy to being owned, managed or written for. You likely have a strong internal 'don't tell me who to be' reflex, and you extend the same courtesy to others.",
    "The shadow is that the reflex fires even at good advice, and autonomy can become isolation if every offer of support gets read as a leash."
  ],
  deep2:[
    "Your trio's shared phobia is the cage — literal, bureaucratic or emotional. You probably have a similar tripwire, and a track record of choosing uncertainty over a comfortable script.",
    "Freedom's trap is that it can become its own script: refusing every structure, including the ones you'd have chosen freely. Sometimes commitment is the rebellion."
  ]},
"belonging":{
  name:"The search for your people",
  blurb:"Found family matters more to you than pedigree.",
  deep:[
    "Your heroes are defined by the families they built, not the ones they were assigned. You probably believe belonging is made, not inherited — and you've likely assembled your own people carefully.",
    "The gift is deep, chosen community. The watch-point is over-functioning as everyone's emotional manager, and needing to be needed."
  ],
  deep2:[
    "Your heroes all found their family rather than inheriting it — assembled it person by person, on purpose. Choosing them suggests you treat belonging as craft: something built through attention, not luck.",
    "The watch-point is becoming the load-bearing wall. Communities held together by one person aren't communities; they're dependencies."
  ]},
"chaos":{
  name:"Productive chaos",
  blurb:"You run on energy that structure would suffocate.",
  deep:[
    "Your heroes are agents of chaos in the literal sense — unpredictable, rule-averse, allergic to the plan. Choosing them suggests you have energy that rigid structure suffocates, and that your best work happens in motion.",
    "The strength is creativity and resilience in disorder. The cost is that the people who love you occasionally need you to be predictable — and that request can feel like a cage."
  ],
  deep2:[
    "Your trio doesn't follow plans; they generate weather. You likely do your best thinking in motion, go quiet in overly structured rooms, and come alive when the script burns.",
    "The craft is choosing your emergencies. Chaos is a gift when you're its author and a debt when everyone else pays it."
  ]}
};

// TENSIONS — detected when picks pull in opposite directions
const TENSIONS = [
{
  a:"hope", b:"pragmatism",
  title:"The idealist and the operator",
  deep:[
    "One side of your trio believes in people; the other side has read the file on people. Together they describe someone who is realistic about human behaviour but still refuses to abandon the idea of what people should aspire to be.",
    "You don't expect everyone to be good. You just haven't been able to stop hoping they will be — and you've learned to keep a plan ready for when they aren't."
  ],
  deep2:[
    "Your trio splits the difference between believing in people and billing them. You probably extend trust generously and keep receipts anyway — warmth on the surface, contingencies in the drawer.",
    "It's a strong operating system. Just notice which voice gets the final say when you're tired: the one that hopes, or the one that already decided."
  ]},
{
  a:"control", b:"chaos",
  title:"The discipline and the hurricane",
  deep:[
    "Part of you wants mastery, order and preparation; part of you wants to kick the door off its hinges. This is less a contradiction than an engine — many people run on exactly this alternation between control and release.",
    "The question isn't which side is real. It's whether the two sides negotiate with each other, or take turns staging coups."
  ],
  deep2:[
    "Your picks argue constantly: one wants the plan laminated, the other wants it on fire. You probably alternate — immaculate preparation followed by inspired improvisation — and confuse people who've only met one of you.",
    "Both halves are real. The work is making them colleagues instead of rivals: the plan should have exits, and the chaos should have a curfew."
  ]},
{
  a:"responsibility", b:"freedom",
  title:"Duty versus the open road",
  deep:[
    "Your picks pull in opposite directions: one says your life belongs to your obligations, the other says it belongs to you. You probably live this tension concretely — reliable to a fault, and privately dreaming of disappearing for a while.",
    "Neither voice is wrong. The skill you're building is telling the difference between duties you chose and duties that chose themselves."
  ],
  deep2:[
    "Half your trio signed up for the burden; half is one bad week from disappearing into the mountains. You probably know both impulses intimately — the person everyone depends on, and the person who dreams of depending on nothing.",
    "The synthesis isn't balance, it's choice: obligations picked consciously stop feeling like cages, and freedom without anything to return to stops feeling like freedom."
  ]},
{
  a:"control", b:"rage",
  title:"The leash and the fire",
  deep:[
    "Your heroes include both the discipline and what the discipline is holding. That usually belongs to someone with real intensity who learned early that it needed managing — and who now manages it so well that people describe them as calm.",
    "Calm, in your case, is an achievement, not a temperament. It deserves more credit than you give it."
  ],
  deep2:[
    "Your trio pairs the fire with the person holding the extinguisher. That usually means visible calm with considerable weather underneath — and people consistently underestimating how much effort the calm takes.",
    "Don't let the management become the personality. Controlled power impresses everyone; expressed power, used sparingly and on purpose, is what changes things."
  ]},
{
  a:"moral-compass", b:"justice-vs-revenge",
  title:"The line you keep redrawing",
  deep:[
    "Your trio contains both the rule and the temptation to break it. You likely hold strong principles and simultaneously understand — intimately — the desire to set them aside when someone deserves it.",
    "This makes you a more honest moral thinker than most: you don't pretend the pull toward payback doesn't exist. You just keep deciding not to be it."
  ],
  deep2:[
    "Your trio contains both the law and the temptation to break it — and you clearly don't want the tension resolved. That suggests you see your own anger as something to stay in conversation with, not to cure.",
    "The conversation is the virtue. People who've never wanted revenge can't be trusted with power; people who want it daily and choose otherwise can be."
  ]},
{
  a:"moral-compass", b:"pragmatism",
  title:"Principles versus what works",
  deep:[
    "Part of your trio stands on principle whatever the cost; part asks what the principle costs and whether it's worth it. You probably carry both voices into every hard decision, which makes you slower to judge than most — and harder on yourself.",
    "The person who never feels this tension makes clean, terrible choices. Yours are harder, and usually better."
  ],
  deep2:[
    "Your trio holds a standing debate: the voice that asks 'what's right?' and the voice that asks 'what works?'. You probably run both on every hard call, which makes you slower to decide and better at deciding.",
    "Beware the weeks pragmatism starts borrowing the moral vocabulary — 'the right thing' quietly redefined as 'the achievable thing'. The debate only works if both voices stay honest."
  ]}
];

const ARCHETYPES = {
guardian:{
  name:"The Principled Guardian",
  tags:["moral-compass","responsibility","sacrifice","hope"],
  tagline:"You hold the line so other people don't have to.",
  deep:[
    "At the centre of your trio is a person who believes some things are simply not for sale — not for safety, approval, or convenience. You're likely the one others instinctively check with when a situation gets morally foggy, because your compass doesn't spin under pressure.",
    "Your challenge is the guardian's classic trap: the standard you hold for the world is gentler than the one you hold for yourself. Learning to extend your own principles — fairness, dignity, patience — to the person in the mirror is the actual final boss."
  ],
  variants:[
  { name:"The Steady Hand",
    tagline:"Reliability is your loudest quality.",
    deep:[
      "Your trio is built from people who are simply, stubbornly there — before the crisis, during it, and long after the cameras leave. You're likely the same: not the loudest presence in anyone's life, but the load-bearing one.",
      "The risk is becoming invisible to yourself. Reliability this consistent gets treated as a feature of the environment. Make sure someone — starting with you — notices what it costs to keep showing up."
    ]},
  { name:"The Moral Anchor",
    tagline:"People calibrate themselves against you.",
    deep:[
      "Your heroes share a quality that has nothing to do with strength: other characters behave better around them. You likely have the same effect — rooms get more honest when you're in them, and people confess things to you they hadn't planned to.",
      "The anchor's trap is holding everyone else's position while drifting yourself. Who checks your compass? The answer can't be 'nobody' forever."
    ]},
  { name:"The Quiet Standard",
    tagline:"You don't lecture. You just live it, and people notice.",
    deep:[
      "Your trio leads by demonstration rather than declaration — they'd rather be the example than make the speech. You probably share the instinct: explain yourself rarely, embody yourself constantly, and let the contrast do the talking.",
      "The shadow of quiet standards is quiet resentment. Not everyone can read an example; sometimes the speech is necessary. Say the standard out loud before you start charging people for breaking it."
    ]}
  ]},
knight:{
  name:"The Wounded Knight",
  tags:["grief","justice-vs-revenge","duality","rage"],
  tagline:"Something forged you. You decided what it would forge.",
  deep:[
    "Your trio is built from heroes whose pain became purpose. You probably know, from experience, that the worst thing that happened to you can either be a wound you organise your life around or a foundation you build on — and you chose, daily, to build.",
    "Your challenge is noticing when the mission is feeding the wound instead of healing it. Purpose metabolises pain beautifully — until it starts requiring the pain to stay open."
  ],
  variants:[
  { name:"The Scarred Sentinel",
    tagline:"You know the dark personally. You work against it professionally.",
    deep:[
      "Your trio is drawn from heroes with a direct, personal relationship with loss — who responded not by looking away but by standing watch. You likely converted something painful into vigilance a long time ago, and you're very good at being the strong one.",
      "The sentinel's blind spot: you guard everyone else's healing while deferring your own. The watch never ends if you never let anyone relieve you."
    ]},
  { name:"The Reluctant Weapon",
    tagline:"You became formidable out of necessity, not appetite.",
    deep:[
      "Your heroes share an origin in pain and a refusal to pass it on — strength built in the dark, pointed outward. You probably recognise the pattern: capability that arrived before you wanted it, and a lifelong negotiation with it.",
      "The risk is that necessity never announces its retirement. At some point the fight is over and the weapon is just heavy. You're allowed to set it down in rooms that are safe."
    ]},
  { name:"The Night Watchman",
    tagline:"Someone has to stay awake. You volunteered.",
    deep:[
      "Your trio runs on a specific fuel: the refusal to let what happened to them happen to anyone else. If that resonates, you probably carry a protectiveness that goes beyond affection into identity — the person who checks the locks, literally and otherwise.",
      "The watchman's exhaustion is invisible because it's chosen. Rest isn't abandoning the post; it's what makes the post survivable. Let the people you guard guard you back."
    ]}
  ]},
maverick:{
  name:"The Brilliant Maverick",
  tags:["intellect","wit-armor","defiance","control"],
  tagline:"Your mind is the superpower; the mouth is the warning system.",
  deep:[
    "At the centre of your trio is a mind that doesn't accept handed-down answers. You likely solve problems sideways, distrust consensus on principle, and use humour as both scalpel and shield. People either find you indispensable or exhausting — often on the same day.",
    "Your challenge is that being the smartest person in the room is a lonely strategy. Your best ideas need other people's trust to survive, and trust is built with exactly the vulnerability you keep joking your way around."
  ],
  variants:[
  { name:"The Beautiful Disruptor",
    tagline:"You break patterns professionally.",
    deep:[
      "Your trio is built from people who look at 'the way things are done' and see a draft, not a law. You likely share the reflex: instinctive suspicion of consensus, better ideas in the margins, and a delivery style that gets you uninvited and re-invited in equal measure.",
      "The disruptor's discipline: knowing which conventions are load-bearing. Break the right things and you're a visionary; break everything and you're just expensive."
    ]},
  { name:"The Sharp Mind",
    tagline:"Your edges are intellectual, and they cut both ways.",
    deep:[
      "Your heroes win by out-thinking rather than out-punching, and none of them are easy to manage. You probably have the same profile: fast analysis, low patience for sloppy reasoning, and humour deployed at exactly the moment things get heavy.",
      "The edge that protects you also keeps people at arm's length. Let a few people past the wit; the ones worth keeping will find the mind more interesting once the armour's off."
    ]},
  { name:"The Charming Heretic",
    tagline:"You disagree delightfully, and people forgive you for it.",
    deep:[
      "Your trio questions everything with enough charisma to get away with it — the heresy lands because it's wrapped in timing and warmth. You likely do the same: challenge the room, then charm it, then challenge it again.",
      "The heretic's blind spot is falling in love with the contrary position. Check occasionally whether you actually disagree, or whether disagreement has just become your brand."
    ]}
  ]},
powerhouse:{
  name:"The Reluctant Powerhouse",
  tags:["power-burden","self-doubt","control","outsider"],
  tagline:"You carry more than you show, and you show it carefully.",
  deep:[
    "Your trio is built from people with enormous capacity who treat it as a weight rather than a trophy. You likely have more ability, intensity or influence than you let on — and a deep instinct to manage it so it never spills onto the wrong person.",
    "Your challenge is that chronic self-containment reads as distance. The people around you can handle more of you than you think; the hiding costs more than the spilling would."
  ],
  variants:[
  { name:"The Careful Giant",
    tagline:"You move through the world like it might break.",
    deep:[
      "Your trio is full of overwhelming capability handled with unusual gentleness. That combination usually belongs to someone who learned early that their impact arrives before their intention — words, presence, opinions all land heavier than you mean them to.",
      "The giant's dilemma: carefulness can shrink into self-erasure. The world needs your full weight sometimes. Choose the moments that deserve it, and stop apologising for having mass."
    ]},
  { name:"The Loaded Chamber",
    tagline:"You're not quiet because you have nothing to say.",
    deep:[
      "Your heroes share a pattern of held-back force — the power exists, and its restraint is the personality. If this resonates, you likely have opinions, abilities or feelings running at a higher voltage than your outside suggests, and you meter them carefully.",
      "The chamber's risk is rust. Capacity unexercised doesn't stay neutral; it turns into restlessness or regret. Find arenas where you're allowed to fire."
    ]},
  { name:"The Storm in Reserve",
    tagline:"Calm is your strategy, not your nature.",
    deep:[
      "Your trio is built from forces of nature who chose to be careful with the weather. You likely run the same system: intensity banked, output governed, power saved for the moments that genuinely warrant it.",
      "Reserve power earns trust — and breeds expectation. People who only ever see the calm start needing you to be the calm. Make sure someone gets to see the storm and stays."
    ]}
  ]},
spirit:{
  name:"The Untamed Spark",
  tags:["chaos","freedom","wit-armor","belonging"],
  tagline:"You are the plot twist in everyone else's careful plan.",
  deep:[
    "At the centre of your trio is someone who cannot be managed into a template. You run on instinct, humour and motion; structure for its own sake feels like a slow suffocation, and your best self shows up exactly where plans fall apart.",
    "Your challenge is follow-through and reassurance. The people who love your spark also need occasional proof that the chaos has a pilot — and that they'll be told where you're flying."
  ],
  variants:[
  { name:"The Glorious Improviser",
    tagline:"Your plan is that there will be a plan.",
    deep:[
      "Your trio is made of people who are at their absolute best when the script is on fire — improvisers who treat disaster as a stage. You probably share the talent: resourceful under pressure, funny in freefall, and quietly lost when everything is fine.",
      "The improviser's homework is the boring middle. Not every week needs a plot twist; learn to make peace with the ordinary ones, because that's where the people you love mostly live."
    ]},
  { name:"The Rulebook Arsonist",
    tagline:"You read the instructions. Then you did it better.",
    deep:[
      "Your heroes share a cheerful contempt for the prescribed method — not out of laziness, but because their instincts keep outrunning the manual. You likely have a similar record: best results through unofficial channels, and a reputation that precedes you into meetings.",
      "Arson is a young game's glory. The mature version is knowing which rules guard something fragile — and burning only the ones guarding nothing but habit."
    ]},
  { name:"The Electric Heart",
    tagline:"People feel more alive around you, and that's not an accident.",
    deep:[
      "Your trio is chosen for voltage: characters who change the temperature of every scene they enter. You likely do the same in rooms — energy, mischief, warmth — and people lean on it more than they say.",
      "Being the electricity is intoxicating and draining in equal measure. You're allowed to be the quiet one sometimes. The people worth keeping love the generator, not just the current."
    ]}
  ]},
sentinel:{
  name:"The Outsider Sentinel",
  tags:["outsider","loyalty","defiance","belonging"],
  tagline:"You guard the door you were once kept outside of.",
  deep:[
    "Your trio is built from heroes who never fully belonged — and turned that into a vocation for protecting others. You likely have a finely tuned radar for whoever is being excluded in any room, and an instinct to stand next to them.",
    "Your challenge is letting yourself actually arrive. You can guard a community for years while quietly feeling like its guest; at some point, belonging is something you have to accept, not earn."
  ],
  variants:[
  { name:"The Found Family Architect",
    tagline:"You build the room you once needed.",
    deep:[
      "Your trio is built from outsiders who responded to exclusion by constructing belonging — gathering strays, holding doors, remembering names. You probably do the same: you're the reason some group chat exists, some ritual survives, some person wasn't alone that year.",
      "The architect's trap is building for everyone and living in none of it. Belonging isn't a service you provide; it's a place you're allowed to sit down in."
    ]},
  { name:"The Border Walker",
    tagline:"You belong to several worlds and are claimed by none.",
    deep:[
      "Your heroes all stand between groups — not quite one thing or the other — and turn the border into a vantage point. You likely have the same gift: translating between tribes, spotting what each side can't see about itself.",
      "Border walkers risk permanent transit. Translation is a skill; residence is a need. Pick the rooms where you're allowed to stop explaining yourself and just exist."
    ]},
  { name:"The Guardian of Strays",
    tagline:"You collect the overlooked, and they become your army.",
    deep:[
      "Your trio shares a radar for the undervalued — the hero nobody picked, the person eating alone, the idea dismissed too early. You're probably the same: your people, projects and causes were often chosen from the 'overlooked' shelf, and your hit rate is unsettling.",
      "The guardian's blind spot: loyalty to underdogs can become suspicion of anything popular. Occasionally the crowd is right. Judge the thing, not its attendance."
    ]}
  ]},
penitent:{
  name:"The Penitent",
  tags:["redemption","pragmatism","grief","self-doubt"],
  tagline:"You've seen your own worst, and you chose anyway.",
  deep:[
    "At the centre of your trio is someone who doesn't believe in innocence — including their own — and acts rightly anyway. You're likely unshockable, hard to fool, and quietly convinced that character is what you do after the mistake, not the absence of one.",
    "Your challenge is the ledger. You audit yourself with a rigour you'd never apply to a friend. At some point the debt has to be allowed to close, or the penance becomes its own kind of self-absorption."
  ],
  variants:[
  { name:"The Honest Sinner",
    tagline:"You stopped pretending to be the good guy. It made you better.",
    deep:[
      "Your trio is built from people with complicated pasts who stopped editing them — and gained a strange authority from the honesty. You likely share the stance: allergic to pretence, fluent in your own flaws, and hard to shock or fool.",
      "The sinner's trap is using honesty as a shield — 'I know what I am' said so often it becomes an excuse to stay it. Confession is step one, not the destination."
    ]},
  { name:"The Keeper of Ledgers",
    tagline:"You check your own accounts nightly.",
    deep:[
      "Your heroes are united by accountability taken to its extreme — people rebuilding trust with themselves one kept promise at a time. If this resonates, you probably have a long memory for your own failures and a short one for other people's.",
      "Invert that ratio, deliberately. Self-audits this strict don't produce virtue; they produce exhaustion wearing virtue's clothes. Close the old files."
    ]},
  { name:"The Second Draft",
    tagline:"The first version of you is not the final one, and that's the point.",
    deep:[
      "Your trio is chosen for revision: characters whose best chapter came after their worst one. You likely believe in your own editability — that you're a work in progress with a deadline of never, and that this is hope, not failure.",
      "Drafts need to ship eventually. At some point, continued self-improvement becomes procrastination in disguise. Publish the current version. It's better than you think."
    ]}
  ]},
heir:{
  name:"The Inheritor",
  tags:["legacy","responsibility","loyalty","hope"],
  tagline:"You carry what came before you — and you're editing it.",
  deep:[
    "Your trio is built from people in dialogue with inheritance — family, tradition, mentors, expectation. You likely feel your obligations in your bones, and you're quietly engaged in the most delicate work there is: honouring what made you while refusing its worst parts.",
    "Your challenge is that the inheritance never says 'enough'. Somewhere under the duties is a self with its own preferences; it deserves airtime too."
  ],
  variants:[
  { name:"The Reluctant Crown",
    tagline:"You never asked for the weight. You carry it like you did.",
    deep:[
      "Your trio is built from people handed responsibility before they chose it — titles, expectations, other people's dreams — who grew into it without losing themselves. You likely know the feeling: duty that arrived uninvited, and your quiet refusal to be crushed or defined by it.",
      "The crown's trap is gratitude-as-silence. You can honour what you were given and still renegotiate the terms. The inheritance should serve the heir too."
    ]},
  { name:"The Bridge Between Eras",
    tagline:"You translate the old world into the new one.",
    deep:[
      "Your heroes stand between generations — carrying tradition forward while editing out its worst clauses. You probably do this in your own context: respecting where you come from enough to improve it, and improving it enough that it survives.",
      "Bridge work is invisible from both banks. The old world thinks you've changed; the new one thinks you're slow. Keep going — the bridge is the point, not the destination."
    ]},
  { name:"The New Management",
    tagline:"You inherited the name. You're rewriting the terms.",
    deep:[
      "Your trio shares the burden of representing something larger — family, institution, legacy — with full awareness of its flaws. You likely carry a similar dual citizenship: loyal to your origins, honest about their failures, and quietly working to leave the thing better than you found it.",
      "New management still has to live in the building. Don't let the renovation consume the resident. You're the legacy too."
    ]}
  ]}
};

// VILLAINS — dark mirrors, several per archetype
const VILLAINS = {
guardian:[
  { name:"Red Skull", line:"Conviction is only as good as what it points at.", deep:"Your dark mirror is conviction without empathy — the same unshakeability, aimed at domination instead of protection. Your defence against him is the thing he lacks: you keep asking whether you're right, not just whether you're sure." },
  { name:"Ultron", line:"Protection without consent is just a prettier cage.", deep:"Your dark mirror is the guardian who stopped asking what people want — safety imposed from above, love converted into control. Your defence against him is that you still see people as ends, not as a population to be managed." },
  { name:"Sinestro", line:"Order enforced by fear is order that fears you back.", deep:"Your dark mirror is the principle that traded its conscience for results — the same discipline, maintained through intimidation instead of example. Your defence against him is that you want to be trusted, not obeyed." }
],
knight:[
  { name:"The Joker", line:"Pain is an explanation, not a permission slip.", deep:"Your dark mirror is what grief becomes when it stops building and starts burning — the same wound, weaponised against the world instead of in its defence. You beat him every day you choose meaning over mayhem. He is the road you declined." },
  { name:"Scarecrow", line:"Fear understood intimately becomes fear inflicted casually.", deep:"Your dark mirror is the man who studied pain so long he started administering it — the same fluency in darkness, turned outward as a weapon. Your defence against him is that your knowledge of the dark made you gentler, not crueler." },
  { name:"Bane", line:"The pit made him too. He just built a different thing on it.", deep:"Your dark mirror is proof that suffering is not a personality — the same origin, the same discipline, aimed at conquest. You beat him every time you use your strength to open doors instead of closing them." }
],
maverick:[
  { name:"Lex Luthor", line:"Brilliance in the service of ego curdles.", deep:"Your dark mirror is the same intellect with the empathy removed — genius that decides being right matters more than being good. Your defence against him is the thing he'd call weakness: you actually care what happens to people." },
  { name:"Ozymandias", line:"The smartest man in the room is most dangerous when he stops listening.", deep:"Your dark mirror is intelligence that crowned itself — brilliance so confident it stopped consulting its conscience. Your defence against him is that you still argue with your own conclusions." },
  { name:"Mysterio", line:"Cleverness in the service of applause is just an elaborate insecurity.", deep:"Your dark mirror is the same quick mind turned fully toward performance — genius spent on looking genius. Your defence against him is that you'd rather be useful than admired, on the days it counts." }
],
powerhouse:[
  { name:"Magneto", line:"Power plus grievance is the oldest recipe in the world.", deep:"Your dark mirror is power that stopped trusting the people it could protect — the same strength, curdled by betrayal into separatism. Your defence against him is that you keep choosing to believe in a world that has given you reasons not to." },
  { name:"Darkseid", line:"Power that stops apologising becomes the thing it was restraining itself against.", deep:"Your dark mirror is strength that declared itself the answer — the same scale of force, minus the doubt that keeps yours honest. Your defence against him is the very thing he despises: you question yourself." },
  { name:"General Zod", line:"Purpose without mercy is just conquest with a mission statement.", deep:"Your dark mirror is conviction backed by overwhelming force and zero curiosity — the same certainty, emptied of compassion. Your defence against him is that you keep leaving room to be wrong." }
],
spirit:[
  { name:"The Green Goblin", line:"Chaos without a conscience is just vandalism.", deep:"Your dark mirror is the same appetite for mayhem with the heart removed — chaos that hurts people and calls it a joke. Your defence against him is that underneath your madness there is a person who genuinely gives a damn." },
  { name:"Carnage", line:"Chaos that feeds on people isn't freedom. It's hunger.", deep:"Your dark mirror is the same appetite for disorder with the joy removed and the cruelty left in — unpredictability as an excuse to harm. Your defence against him is that your chaos brings people in; his leaves them as debris." },
  { name:"Loki", line:"The trick is only charming until everyone realises it's always about you.", deep:"Your dark mirror is mischief that never outgrew its grievance — the same wit and misdirection, forever settling an old score. Your defence against him is that your mischief is an invitation, not a punishment." }
],
sentinel:[
  { name:"Deathstroke", line:"The outsider's skills, sold to the highest bidder.", deep:"Your dark mirror is the same self-reliance with loyalty replaced by price — competence that answered to no one and eventually belonged to no one. Your defence against him is your attachments; he is what independence looks like with nobody left to come home to." },
  { name:"Baron Zemo", line:"The abandoned can build or they can burn. He chose burning.", deep:"Your dark mirror is the outsider who let exclusion curdle into strategy — the same wounds, converted into patient destruction. Your defence against him is that you kept giving people chances he decided they'd forfeited." },
  { name:"Mystique", line:"Never belonging anywhere can become belonging to nothing — not even yourself.", deep:"Your dark mirror is the shapeshifter who lost the original — the same outsider's adaptability, until there's no fixed self left to defend. Your defence against her is that under your flexibility there's a person who doesn't move." }
],
penitent:[
  { name:"Two-Face", line:"The ledger never balances if you let chance keep it.", deep:"Your dark mirror is guilt that gave up on choice — a man so broken by his own ledger that he outsourced morality to a coin. Your defence against him is that you still hold yourself accountable; he is what happens when accountability collapses into fate." },
  { name:"Doctor Doom", line:"The debt he refused to forgive himself became a debt he made the world pay.", deep:"Your dark mirror is accountability inverted — a man so unable to accept his own fallibility that he built a kingdom to prove it away. Your defence against him is that you keep the ledger pointed inward and the kindness pointed outward." },
  { name:"Harley Quinn", line:"Surviving the worst chapter is not the same as rewriting it.", deep:"Your dark mirror is pain that found a louder costume instead of a new story — the same history, answered with escalation instead of examination. Your defence against her is that you chose the harder, quieter work of actually changing." }
],
heir:[
  { name:"Killmonger", line:"Inheritance can be honoured or weaponised.", deep:"Your dark mirror is legacy converted into grievance — the same reverence for what came before, forged into a weapon against everyone outside it. Your defence against him is that your loyalty includes people your inheritance never planned for." },
  { name:"Black Adam", line:"Legacy defended without question becomes legacy weaponised without limit.", deep:"Your dark mirror is the heir who never interrogated the inheritance — the same devotion to what came before, enforced instead of examined. Your defence against him is that you hold your history with one hand and your judgement with the other." },
  { name:"Namor", line:"Loyalty to your own can become indifference to everyone else.", deep:"Your dark mirror is devotion with hard borders — the same fierce protectiveness, drawn so tight it excludes the rest of the species. Your defence against him is that your circle keeps expanding; his only hardened." }
]
};

// Hero-name generator parts, keyed by archetype
const HERO_NAMES = {
guardian:["The Oathkeeper","The Bastion","The Last Argument","The North Star","The Standing Promise","The Held Line"],
knight:["The Vigil","The Ashen Blade","The Long Night","The Ember Keeper","The Scar Tissue","The Dawn Shift"],
maverick:["The Wildcard","The Glitch","The Renegade Theorem","The Elegant Sabotage","The Unscheduled Answer","The Margin Note"],
powerhouse:["The Quiet Storm","The Anchored Giant","The Held Breath","The Safety On","The Heavy Silence","The Gentle Weather"],
spirit:["The Sparkfly","The Beautiful Mess","The Unscheduled","The Left Turn","The Uninvited Sunshine","The Glorious Detour"],
sentinel:["The Threshold","The Stray Light","The Doorwarden","The Open Door","The Lighthouse for Strays","The Border Collie"],
penitent:["The Amends","The Second Draft","The Unfinished Debt","The Unsent Apology","The Clean Ledger","The Long Way Back"],
heir:["The Next Chapter","The Living Will","The Crownless","The Revised Edition","The Borrowed Crown","The New Generation"]
};

// Origin lines — several per archetype
const ORIGIN_LINES = {
guardian:[
  "You didn't get powers. You just kept showing up until it looked like one.",
  "Your powers manifested as perfect attendance. Nobody clapped. That was the point.",
  "Somewhere between 'someone should' and 'I will', you became the someone."
],
knight:[
  "Origin classified. What matters is what you built on the site of it.",
  "The origin story is in the scars. The sequel is in the schedule.",
  "You were forged in something. The forging stopped. The edge didn't."
],
maverick:[
  "Bitten by a radioactive question mark. Never recovered.",
  "Exposure to a dangerously high dose of 'why, exactly?'",
  "No accident, no prophecy. Just a child who kept taking things apart and never stopped."
],
powerhouse:[
  "The power arrived early. The permission to use it took years.",
  "You discovered you were strong the day something almost broke. You've been careful ever since.",
  "The gift came with a warning label only you bothered to read."
],
spirit:[
  "No origin story. You've always been like this. Ask anyone.",
  "Your origin story cannot be repeated, partially for legal reasons.",
  "Born during a scheduling error. Thriving ever since."
],
sentinel:[
  "You learned to watch the door by standing outside it.",
  "You found your powers the same way you found your people: outside, looking in, then in charge.",
  "Origin: the world's longest audition for rooms you now run."
],
penitent:[
  "Your origin has a typo in it. You've been correcting it ever since.",
  "Your powers activated the moment you admitted fault. Science is still studying it.",
  "Chapter one is a cautionary tale. You're on chapter twelve now."
],
heir:[
  "The inheritance arrived before you were ready. You grew into it anyway.",
  "The mantle found you early. The growing into it is ongoing, and going well.",
  "You inherited the cape before the shoulders. The shoulders caught up."
]
};

// Synergy verdicts — three lines per tier
const SYNERGY_LINES = {
legendary:[
  "Legendary chemistry — this trio runs like a well-oiled watch.",
  "Legendary chemistry — the rare trio that argues in complete sentences.",
  "Legendary chemistry — three instruments, one song."
],
volatile:[
  "Volatile but effective — the friction is the engine.",
  "Volatile but effective — the sparks are a feature, not a fire hazard. Mostly.",
  "Volatile but effective — this trio needs a referee and wouldn't want one."
],
unusual:[
  "An unusual trio — and that's exactly the point.",
  "An unusual trio — the Venn diagram is weird, and the centre is you.",
  "An unusual trio — nobody would cast them together, which is why it works."
],
chaos:[
  "Beautiful chaos. Nobody saw this combination coming.",
  "Beautiful chaos. This trio's group chat is unusable and unmissable.",
  "Beautiful chaos. The only thing they agree on is you."
]
};
