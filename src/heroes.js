// ============================================================
// HERO DATABASE — deep psychological profiles
// resonance: "aspire" (who you want to be) | "recognize" (who you see in yourself) | "reconcile" (the part of you that argues with itself)
// ============================================================
const HEROES = [

// ---------------- MARVEL ----------------
{
  id:"spiderman", name:"Spider-Man", alias:"Peter Parker", universe:"Marvel",
  colors:["#c0283a","#1d4ed8"], motif:"web",
  line:"I joke so nobody can hear how scared I am.",
  essence:"Peter Parker is the superhero of ordinary people — gifted beyond measure, and still late on rent. He represents the belief that power doesn't exempt you from everyday life; it just adds weight to it.",
  resonance:"recognize",
  admire:[
    "Carrying enormous responsibility without ever being rewarded for it.",
    "Using humour to survive situations that would break most people.",
    "Staying kind in a life that keeps punishing kindness.",
    "Doing the right thing anonymously, at personal cost, repeatedly.",
    "Refusing to let bitterness win, even when it would be justified."
  ],
  shadow:"Chronic self-neglect. Peter's goodness runs on guilt as much as principle, and he routinely sacrifices his own happiness, relationships and ambitions — then jokes about it so no one asks questions.",
  tags:["responsibility","wit-armor","grief","self-doubt","outsider","sacrifice"],
  strengths:["Resilience that borders on the unreasonable","Empathy for people others overlook","Thinking clearly in a crisis","Loyalty that survives disappointment"],
  blindspots:["Believing everything is somehow your fault","Hiding pain behind jokes until it leaks out sideways","Never asking for help","Apologising for taking up space"]
},
{
  id:"ironman", name:"Iron Man", alias:"Tony Stark", universe:"Marvel",
  colors:["#b91c1c","#d4a017"], motif:"reactor",
  line:"I built a suit around the hole in my chest. Metaphorically too.",
  essence:"Tony Stark is brilliance as both gift and defence mechanism. He represents the person who has been hurt by their own mistakes and responds by trying to engineer a world where mistakes can't happen — including their own.",
  resonance:"reconcile",
  admire:[
    "Refusing to be defined by your worst chapter.",
    "Turning guilt into fuel for building something better.",
    "Confidence that is genuinely earned through competence.",
    "The courage to change your mind publicly, at great cost.",
    "Protecting people while pretending you don't care."
  ],
  shadow:"Tony's deepest pattern is control. He armours everything — his chest, his company, his emotions — because the one time he wasn't in control, it nearly killed everyone. Vulnerability feels more dangerous to him than any villain.",
  tags:["intellect","redemption","control","wit-armor","legacy","defiance"],
  strengths:["Audacious, fast-moving intelligence","Reinvention after failure","Generosity that hides behind swagger","Willingness to act while others deliberate"],
  blindspots:["Treating feelings as engineering problems","Needing to be the smartest person in the room","Pre-emptively pushing people away","Mistaking control for safety"]
},
{
  id:"cap", name:"Captain America", alias:"Steve Rogers", universe:"Marvel",
  colors:["#1d4ed8","#c0283a"], motif:"star",
  line:"I know what I believe in, and I will stand by it.",
  essence:"Steve Rogers represents an internal belief that character matters more than circumstances. He doesn't need to be the strongest person in the room to believe he should stand up for what's right — he was doing that long before the serum.",
  resonance:"aspire",
  admire:[
    "Having principles that aren't negotiable.",
    "Being respected for who you are, not what you possess.",
    "Standing up for people who cannot stand up for themselves.",
    "Remaining decent even when the world rewards selfishness.",
    "Having the courage to disagree with authority — including your own side."
  ],
  shadow:"Steve's flaw is rigidity born of loneliness. He belongs to a moment that no longer exists, and his moral certainty — however admirable — can leave him unable to compromise, and quietly unable to live for anything except the mission.",
  tags:["moral-compass","responsibility","sacrifice","hope","defiance","outsider"],
  strengths:["Integrity under pressure","Moral clarity when everyone else is hedging","Loyalty to individuals over institutions","Calm, grounding leadership"],
  blindspots:["Judging yourself by an impossible standard","Difficulty admitting you're lost without a cause","Seeing compromise as betrayal","Carrying the past like furniture"]
},
{
  id:"daredevil", name:"Daredevil", alias:"Matt Murdock", universe:"Marvel",
  colors:["#8f1d1d","#2a0f0f"], motif:"horns",
  line:"I know what I believe in, but I struggle with what it costs.",
  essence:"Matt Murdock is a psychologically complicated hero: a man who understands that having principles doesn't make life easier — sometimes it makes life considerably harder. He isn't interesting because he never falls. He's interesting because he repeatedly has to decide who he wants to be after falling.",
  resonance:"recognize",
  admire:[
    "Fighting internal battles that others don't necessarily see.",
    "Having a strong sense of responsibility — to the point of exhaustion.",
    "Questioning yourself even when you believe you're doing the right thing.",
    "Being comfortable operating independently, without applause.",
    "A complicated relationship with failure, guilt and forgiveness."
  ],
  shadow:"Matt lives with a permanent internal trial — his faith, his law, his violence and his guilt cross-examining each other nightly. He is drawn to suffering almost as much as he is drawn to justice, and he doesn't always know which one he's serving.",
  tags:["moral-compass","self-doubt","grief","justice-vs-revenge","duality","responsibility"],
  strengths:["Endurance — emotional, physical, moral","Independent judgement","Deep empathy for the broken","Refusal to stay down"],
  blindspots:["Self-punishment disguised as virtue","Believing you must suffer to deserve good things","Keeping people at a distance 'for their own good'","A temper you're always negotiating with"]
},
{
  id:"thor", name:"Thor", alias:"Odinson", universe:"Marvel",
  colors:["#3b82f6","#94a3b8"], motif:"bolt",
  line:"I spent fifteen hundred years becoming worthy. I am still becoming.",
  essence:"Thor is the story of inherited greatness learning humility. He represents anyone who was handed power, talent or expectation — and had to discover, usually through loss, that worthiness is a practice, not a title.",
  resonance:"reconcile",
  admire:[
    "Growing wiser without growing colder.",
    "Loving your family even when they're impossible.",
    "Recovering from failure with humour instead of shame.",
    "Strength that doesn't need to dominate to be felt.",
    "Carrying grief and still showing up to fight."
  ],
  shadow:"Thor's arc runs through arrogance, devastating loss, and a long stretch of hiding inside jokes and appetite. His shadow is the avoidance of pain through performance — being the loudest, strongest person in the room so no one asks how he is.",
  tags:["legacy","power-burden","grief","wit-armor","hope","loyalty"],
  strengths:["Resilience built over real failure","Warmth and magnanimity","Courage that inspires rooms","Forgiving people who don't deserve it"],
  blindspots:["Measuring yourself against a parent's shadow","Numbing pain instead of naming it","Acting first, reflecting later","Feeling responsible for everyone's survival"]
},
{
  id:"hulk", name:"The Hulk", alias:"Bruce Banner", universe:"Marvel",
  colors:["#3f9142","#5b21b6"], motif:"fist",
  line:"Don't make me angry. I am always angry.",
  essence:"Bruce Banner represents the part of every person they were taught to be ashamed of — the anger, the intensity, the too-much-ness — and the lifelong project of making peace with it rather than destroying it.",
  resonance:"recognize",
  admire:[
    "Managing an intensity most people never have to feel.",
    "A gentle nature that coexists with enormous power.",
    "The discipline of holding yourself together daily.",
    "Turning what others called a flaw into a form of strength.",
    "Choosing, eventually, to accept all of yourself."
  ],
  shadow:"Banner's shadow is shame. Years of treating a part of himself as a monster taught him dissociation as survival — being absent from his own life, afraid of his own emotions, convinced that people only love the calm version of him.",
  tags:["rage","duality","self-doubt","control","outsider","power-burden"],
  strengths:["Extraordinary self-regulation, hard-won","Empathy born of being feared","Gentleness as a deliberate choice","Brilliant, quiet intellect"],
  blindspots:["Fearing your own emotions","Believing people would leave if they saw all of you","Suppressing until you explode","Apologising for existing loudly"]
},
{
  id:"widow", name:"Black Widow", alias:"Natasha Romanoff", universe:"Marvel",
  colors:["#1f2937","#b91c1c"], motif:"hourglass",
  line:"I have red in my ledger. I intend to pay it off.",
  essence:"Natasha Romanoff is the hero of second drafts. She represents the belief that your origin doesn't get the final word — that a person can be made into a weapon and still choose, deliberately, to become a protector.",
  resonance:"reconcile",
  admire:[
    "Refusing to be what you were trained to be.",
    "Competence so complete it looks effortless.",
    "Loyalty given rarely, but then absolutely.",
    "Reading people accurately — their motives, their lies.",
    "Doing the unglamorous work nobody thanks you for."
  ],
  shadow:"Natasha's shadow is emotional quarantine. A childhood spent as an asset taught her that attachment is a liability, so she keeps even the people she loves slightly outside the blast radius — and audits her own worth like a debt that never clears.",
  tags:["redemption","duality","loyalty","pragmatism","grief","control"],
  strengths:["Ice-cold judgement under pressure","Loyalty proven in action, not words","Emotional intelligence used precisely","Self-reinvention"],
  blindspots:["Believing love must be earned through usefulness","Deflecting intimacy with competence","Keeping score of your own past","Never feeling finished, forgiven, or enough"]
},
{
  id:"wolverine", name:"Wolverine", alias:"Logan", universe:"Marvel",
  colors:["#b8860b","#1f2937"], motif:"claws",
  line:"Everyone I love gets hurt. I'm still here.",
  essence:"Logan is the oldest kind of hero story: a person who has been brutalised by a long life and remains, underneath it all, stubbornly decent. He represents the fear that you are your damage — and the refusal to act like it.",
  resonance:"recognize",
  admire:[
    "Protecting others fiercely while claiming not to care.",
    "Surviving things that should have ended you.",
    "Being rough-edged but fundamentally honourable.",
    "Fierce, private loyalty to the few you let in.",
    "A code that exists independent of anyone's approval."
  ],
  shadow:"Logan's shadow is anticipatory grief: he outlives everyone, so he pre-grieves everyone. He keeps people at claw's length not from coldness but from arithmetic — everyone he loves is a future loss, and he knows it.",
  tags:["rage","grief","loyalty","outsider","redemption","control"],
  strengths:["Unbreakable endurance","Protective instinct without sentimentality","Honesty that cuts through pretence","Courage that doesn't announce itself"],
  blindspots:["Leaving before you can be left","Mistaking solitude for strength","Rage that answers before you do","Believing tenderness is a weakness you'll be punished for"]
},
{
  id:"deadpool", name:"Deadpool", alias:"Wade Wilson", universe:"Marvel",
  colors:["#b91c1c","#111827"], motif:"eyes",
  line:"If I stop joking, I have to feel it. So. Anyway.",
  essence:"Wade Wilson is chaos with a conscience underneath. He represents the person who has been disfigured by life — visibly or invisibly — and responded by becoming unserious on purpose, because comedy is the last armour that can't be taken away.",
  resonance:"recognize",
  admire:[
    "Refusing to let suffering make you solemn.",
    "Honesty about being a mess, which is its own courage.",
    "Loyalty and kindness hidden inside absurdity.",
    "Getting up endlessly — literally unkillable optimism.",
    "Not waiting to be fixed before letting yourself live."
  ],
  shadow:"Wade's shadow is that the bit never stops. Constant performance means constant loneliness: if everything is a joke, nothing — including affection — has to be risked sincerely. He fears, correctly, that without the humour people would leave; he's never fully tested it.",
  tags:["wit-armor","chaos","grief","self-doubt","redemption","freedom"],
  strengths:["Emotional honesty, smuggled in sideways","Resilience that is genuinely absurd","Disarming presence — nobody stays guarded around you","Loyalty to other broken people"],
  blindspots:["Never letting a sincere moment stand","Assuming you're unlovable underneath the act","Self-sabotage when things get good","Exhausting the people trying to stay"]
},
{
  id:"panther", name:"Black Panther", alias:"T'Challa", universe:"Marvel",
  colors:["#1f2937","#7c3aed"], motif:"clawmarks",
  line:"I carry my ancestors. They do not always agree with me.",
  essence:"T'Challa is the weight of inheritance made noble. He represents anyone balancing who they're expected to be — by family, culture, history — with who they actually believe they should become, and trying to honour both.",
  resonance:"aspire",
  admire:[
    "Grace under expectations most people never face.",
    "Honouring tradition without being imprisoned by it.",
    "Listening to counsel, then owning the decision alone.",
    "Strength expressed as calm rather than force.",
    "Correcting your father's mistakes without dishonouring him."
  ],
  shadow:"T'Challa's shadow is the loneliness of the throne: every choice is weighed against the dead and the unborn, leaving almost no room for a self that exists outside duty. His composure is real, but it is also a wall.",
  tags:["legacy","responsibility","control","moral-compass","duality","sacrifice"],
  strengths:["Dignified, unshakeable composure","Long-view strategic thinking","Respect for heritage paired with reform","Fierce protection of home and people"],
  blindspots:["Believing you must always appear unbothered","Carrying duty until there's no self left over","Slow to trust outsiders","Perfectionism inherited like a crown"]
},
{
  id:"strange", name:"Doctor Strange", alias:"Stephen Strange", universe:"Marvel",
  colors:["#b91c1c","#0ea5e9"], motif:"eye",
  line:"I have seen fourteen million outcomes. Humility was not in most of them.",
  essence:"Stephen Strange is ego transformed into discipline. He represents the person whose gift made them arrogant, whose fall made them humble, and who now carries knowledge that isolates them — seeing consequences others can't.",
  resonance:"reconcile",
  admire:[
    "Mastery earned through obsession and failure.",
    "Being willing to be a beginner after being the best.",
    "Carrying burdens of knowledge quietly.",
    "Making the hard call when no one else will.",
    "Arrogance slowly, painfully converted into purpose."
  ],
  shadow:"Strange's shadow is that he still believes he alone should hold the knife. His willingness to make unbearable decisions is genuine courage — and also a refusal to trust anyone else with the weight. He saves the world and loses the people.",
  tags:["intellect","control","power-burden","sacrifice","legacy","self-doubt"],
  strengths:["Ruthless clarity in impossible situations","Discipline and continuous learning","Willingness to bear what others can't","Creativity under constraint"],
  blindspots:["Deciding for others 'for their own good'","Needing to be indispensable","Relationships sacrificed to the mission","A humility that never quite sticks"]
},
{
  id:"moonknight", name:"Moon Knight", alias:"Marc Spector", universe:"Marvel",
  colors:["#e2e8f0","#334155"], motif:"crescent",
  line:"I contain multitudes. We argue constantly.",
  essence:"Marc Spector is the hero of inner multiplicity — a mind that fractured to survive, and turned the fractures into a kind of strength. He represents everyone who feels like several different people depending on the day, and wonders which one is real.",
  resonance:"recognize",
  admire:[
    "Functioning while carrying an interior no one can see.",
    "Turning fragmentation into adaptability.",
    "Surviving a mind that doesn't always cooperate.",
    "Serving something larger when your own ground is unstable.",
    "Dark humour about your own darkness."
  ],
  shadow:"Marc's shadow is unreliability of self: not knowing which version of you will wake up, who holds your memories, or whether your purpose is devotion or delusion. Trusting himself is his lifelong fight — which makes trusting others nearly impossible.",
  tags:["duality","self-doubt","rage","justice-vs-revenge","outsider","redemption"],
  strengths:["Rare adaptability across situations","Comfort with your own darkness","Resilience through mental struggle","Fearlessness, partly by exhaustion"],
  blindspots:["Feeling like a stranger to yourself","Pushing people away to protect them from the chaos","Never knowing which feeling to trust","Isolation as a default setting"]
},

// ---------------- DC ----------------
{
  id:"superman", name:"Superman", alias:"Clark Kent / Kal-El", universe:"DC",
  colors:["#1d4ed8","#c0283a"], motif:"diamond",
  line:"I could rule this world. I'd rather carry its groceries.",
  essence:"Superman is not interesting because he's strong — he's interesting because absolute power lives in a man raised to be gentle. He represents the choice, renewed daily, to use advantage in service of people who will never be able to repay it.",
  resonance:"aspire",
  admire:[
    "Strength that expresses itself as restraint.",
    "Kindness as a deliberate, unfashionable choice.",
    "Belonging everywhere and nowhere, and choosing to love anyway.",
    "Believing in people past the evidence.",
    "Power that kneels rather than looms."
  ],
  shadow:"Clark's shadow is the loneliness of the saviour role: he can never stop, never be fully known, and quietly struggles with the question of whether people love him or the symbol. His goodness is genuine — and it is also a way of belonging to a world that isn't his.",
  tags:["hope","power-burden","moral-compass","outsider","sacrifice","responsibility"],
  strengths:["Moral steadiness that calms entire rooms","Empathy without condescension","Optimism that survives disappointment","Restraint — the rarest form of strength"],
  blindspots:["Feeling responsible for literally everyone","Hiding your struggles to protect others' hope","Loneliness inside universal love","Harsh judgement of your own smallest failures"]
},
{
  id:"batman", name:"Batman", alias:"Bruce Wayne", universe:"DC",
  colors:["#1f2937","#b8860b"], motif:"wing",
  line:"I turned the worst night of my life into a promise.",
  essence:"Batman is grief converted into discipline. He represents the refusal to let trauma be meaningless — the decision to build something out of the worst thing that ever happened to you, even if the building never quite finishes.",
  resonance:"reconcile",
  admire:[
    "Self-mastery as a life's work — body, mind, will.",
    "Preparation so thorough it looks like foresight.",
    "Loving a city that never says thank you.",
    "Refusing to kill your pain; making it work for you instead.",
    "Standards that apply to yourself first and hardest."
  ],
  shadow:"Bruce's shadow is that the vow never ends, by design. He doesn't really want to heal, because healing feels like betraying the boy in the alley — so he keeps the wound open and calls it purpose. The people who love him keep trying to tell him the difference.",
  tags:["grief","control","justice-vs-revenge","duality","intellect","sacrifice"],
  strengths:["Willpower that bends reality","Strategic brilliance under pressure","Fierce, if awkward, devotion to family","Reliability in the darkest situations"],
  blindspots:["Mistrusting happiness when it arrives","Controlling people 'for their safety'","Inability to let anyone all the way in","Confusing self-punishment with purpose"]
},
{
  id:"wonderwoman", name:"Wonder Woman", alias:"Diana Prince", universe:"DC",
  colors:["#b91c1c","#d4a017"], motif:"tiara",
  line:"I believe in truth. I have a rope for it.",
  essence:"Diana is conviction without cynicism — a warrior who genuinely believes in love and truth, and has never found the two contradictory. She represents principled strength: the kind that fights hard and forgives honestly.",
  resonance:"aspire",
  admire:[
    "Compassion that doesn't cancel strength — it aims it.",
    "Honesty as a practised discipline, not a mood.",
    "Believing the best of people while preparing for the worst.",
    "Leaving a sheltered life to serve a flawed world.",
    "Dignity that doesn't depend on anyone's approval."
  ],
  shadow:"Diana's shadow is the ache of the idealist in an un-ideal world: she left paradise for humanity, and humanity keeps disappointing her. Her clarity can harden into judgement, and her standards — for herself most of all — admit almost no failure.",
  tags:["hope","moral-compass","legacy","power-burden","loyalty","justice-vs-revenge"],
  strengths:["Courage with compassion intact","Honesty that builds trust","Inspiring, dignified presence","Loyalty to truth over comfort"],
  blindspots:["Disappointment when people fall short of your hopes","Black-and-white moments in a gray world","Shouldering ideals alone","Difficulty forgiving yourself"]
},
{
  id:"flash", name:"The Flash", alias:"Barry Allen", universe:"DC",
  colors:["#c0283a","#d4a017"], motif:"bolt",
  line:"I overthink at the speed of light.",
  essence:"Barry Allen is the fastest man alive who is always running from one thing: the past. He represents the good-hearted overthinker — someone whose optimism is real, and whose guilt is faster.",
  resonance:"recognize",
  admire:[
    "Genuine lightness that lifts every room you're in.",
    "A scientist's patience with a hero's heart.",
    "Caring about the small rescues as much as the big ones.",
    "Hope that works hard — optimism as effort, not naivety.",
    "Being someone's reason to believe today will be okay."
  ],
  shadow:"Barry's shadow is his relationship with time: he cannot stop replaying what he could have done differently, and his greatest catastrophes come from trying to outrun grief instead of feeling it. His mind moves so fast he sometimes misses the moment he's in.",
  tags:["hope","grief","responsibility","wit-armor","self-doubt","intellect"],
  strengths:["Contagious optimism","Quick, creative problem-solving","Kindness to strangers as a reflex","Persistence past reason"],
  blindspots:["Replaying the past on a loop","Trying to fix everything at unsafe speed","Guilt that outruns the facts","Missing the present while saving the future"]
},
{
  id:"aquaman", name:"Aquaman", alias:"Arthur Curry", universe:"DC",
  colors:["#0d9488","#d4a017"], motif:"trident",
  line:"Two worlds. Both think I belong to the other one.",
  essence:"Arthur Curry is the hero of the in-between — too human for the sea, too Atlantean for the land. He represents everyone who has ever been 'not enough' for two communities at once, and built an identity anyway.",
  resonance:"recognize",
  admire:[
    "Belonging to yourself when no group fully claims you.",
    "Strength that doesn't need the room's validation.",
    "Taking up a responsibility you never asked for.",
    "Bluntness that is actually a form of respect.",
    "Protecting people who underestimate you anyway."
  ],
  shadow:"Arthur's shadow is the chip on his shoulder: years of being dismissed made him defensively gruff, quick to expect rejection and slow to accept reverence. He leads a kingdom while suspecting, deep down, that he's a punchline.",
  tags:["outsider","legacy","responsibility","rage","loyalty","duality"],
  strengths:["Grounded, unpretentious strength","Loyalty that doesn't perform","Comfort in your own company","Doing the duty others mock"],
  blindspots:["Expecting rejection before it happens","Defensiveness that reads as arrogance","Downplaying your own significance","Letting old mockery set your self-image"]
},
{
  id:"greenlantern", name:"Green Lantern", alias:"Hal Jordan", universe:"DC",
  colors:["#15803d","#111827"], motif:"lantern",
  line:"Willpower isn't the absence of fear. It's ignoring mine specifically.",
  essence:"Hal Jordan was chosen for one trait: the ability to overcome great fear. He represents courage not as fearlessness but as a daily act of will — the person who is scared and goes anyway, every single time.",
  resonance:"reconcile",
  admire:[
    "Acting bravely while fully aware of your fear.",
    "Confidence that borders on recklessness — and sometimes crosses.",
    "Imagination as your main tool: if you can conceive it, you can build it.",
    "Loyalty to a cause bigger than any one life.",
    "Getting knocked down cosmically and clocking back in."
  ],
  shadow:"Hal's shadow is that his bravado is structural: he outruns doubt with speed and swagger, and has historically broken — badly — when grief finally caught him. His greatest enemy has always been the moment after the adrenaline ends.",
  tags:["defiance","freedom","grief","wit-armor","responsibility","moral-compass"],
  strengths:["Nerve that holds when others' breaks","Creative, improvisational thinking","Commitment to duty over comfort","Infectious confidence"],
  blindspots:["Outrunning grief instead of feeling it","Overconfidence as avoidance","Struggling to be still or ordinary","Needing the ring — the role — to feel like yourself"]
},
{
  id:"nightwing", name:"Nightwing", alias:"Dick Grayson", universe:"DC",
  colors:["#1d4ed8","#111827"], motif:"wingvee",
  line:"I grew up in Batman's shadow. I installed windows.",
  essence:"Dick Grayson is the miracle of the Batman mythos: a child of the same tragedy who chose light anyway. He represents outgrowing your mentors — loving them, honouring them, and refusing to become them.",
  resonance:"aspire",
  admire:[
    "Choosing joy as an act of defiance against your past.",
    "Stepping out of a towering shadow to become yourself.",
    "Leading with warmth where your teacher led with fear.",
    "Being the emotionally healthy one in a damaged family.",
    "Loyalty that survived genuine betrayal."
  ],
  shadow:"Dick's shadow is the pull of the shadow: in his darkest stretches he becomes controlling, secretive, cold — everything he swore not to inherit. His lifelong work is noticing when grief starts sounding like his father.",
  tags:["hope","legacy","loyalty","freedom","grief","belonging"],
  strengths:["Emotional intelligence rare among the driven","Leadership people actually enjoy","Resilience without bitterness","Adaptability — acrobat's instincts in life"],
  blindspots:["Over-functioning as the family's emotional manager","Slipping into your mentor's worst habits under stress","Needing to be needed","Performing 'fine' with unusual skill"]
},
{
  id:"harley", name:"Harley Quinn", alias:"Harleen Quinzel", universe:"DC",
  colors:["#b91c1c","#1d4ed8"], motif:"diamonds",
  line:"I was someone's punchline. Now I write my own jokes.",
  essence:"Harley Quinn is a survival story wearing clown paint: a brilliant mind that loved the wrong person catastrophically, broke, and rebuilt itself louder. She represents reclaiming yourself from a relationship, a role, or a story that was consuming you.",
  resonance:"recognize",
  admire:[
    "Walking away from what was destroying you — eventually, for real.",
    "Rebuilding an identity from rubble, with style.",
    "Finding genuine friendship after genuine betrayal.",
    "Chaos that is, underneath, a fierce will to live.",
    "Laughing from scars, not wounds."
  ],
  shadow:"Harley's shadow is the pull back: the old pattern whispers that chaos is love and pain is proof of feeling. Her growth is real but non-linear, and she knows better than anyone that 'I've changed' has to be re-decided every morning.",
  tags:["chaos","redemption","freedom","wit-armor","grief","belonging"],
  strengths:["Fearless authenticity after years of masks","Psychological insight — professionally and personally","Joy as rebellion","Devotion to your chosen people"],
  blindspots:["Romanticising chaos","Swinging between self-worth and self-destruction","Trusting too fast after being burned too deep","Using 'crazy' as both shield and excuse"]
},
{
  id:"supergirl", name:"Supergirl", alias:"Kara Zor-El", universe:"DC",
  colors:["#1d4ed8","#c0283a"], motif:"diamond",
  line:"I lost my whole world. I still chose to love this one.",
  essence:"Kara Zor-El actually remembers Krypton — unlike her cousin, she lost a home she knew. She represents grieving a place or life you can't return to, while building a new one with your heart still intact.",
  resonance:"recognize",
  admire:[
    "Staying open-hearted after total loss.",
    "Power that chose gentleness deliberately.",
    "Finding your own identity next to a famous relative.",
    "Anger at injustice that you keep aimed, not sprayed.",
    "Being young and underestimated, and unfazed."
  ],
  shadow:"Kara's shadow is a temper born of grief: she lost more than anyone around her, and sometimes the difference between her losses and her cousin's fame stings. Her anger at injustice is righteous — and occasionally faster than her judgement.",
  tags:["grief","hope","power-burden","rage","legacy","belonging"],
  strengths:["Openness after devastation","Fierce protection of the vulnerable","Identity built on your own terms","Courage that improves with age"],
  blindspots:["Grief that arrives as anger","Comparing your path to a shinier relative's","Feeling like a guest in your own home","Impatience with a world that heals slowly"]
},
{
  id:"constantine", name:"John Constantine", alias:"The Hellblazer", universe:"DC",
  colors:["#d4a017","#3f2d0c"], motif:"flame",
  line:"I'm not a good man. I'm the man good people call at 3 a.m.",
  essence:"John Constantine is the anti-hero of consequences: a working-class magician who survives on wit, nerve and morally flexible choices — and carries a private graveyard of people his choices cost. He represents cunning as survival, and guilt as rent.",
  resonance:"recognize",
  admire:[
    "Talking your way out of rooms no one escapes.",
    "Surviving on nerve when you have no power to fall back on.",
    "Knowing the darkness personally and still choosing the side of the light.",
    "Honesty about your own awfulness — a twisted integrity.",
    "Protecting people who would cross the street to avoid you."
  ],
  shadow:"John's shadow is the ledger: everyone who stands close to him gets hurt, and he knows it, so he pre-betrays intimacy with charm and smoke. His self-loathing is not an act, and his worst habit is believing he deserves his own loneliness.",
  tags:["pragmatism","wit-armor","redemption","grief","duality","defiance"],
  strengths:["Unmatched cunning under impossible odds","Nerve in the presence of genuine evil","Dark, deflecting, brilliant humour","Usefulness in the exact moment everyone else fails"],
  blindspots:["Believing you poison everything you touch","Choosing the con over the confession","Self-destruction dressed as self-reliance","Letting no one close enough to be endangered by you"]
},
{
  id:"cyborg", name:"Cyborg", alias:"Victor Stone", universe:"DC",
  colors:["#475569","#0ea5e9"], motif:"circuit",
  line:"Half machine. The human half is the strong one.",
  essence:"Victor Stone woke up rebuilt — saved by technology he never asked for. He represents adapting to a life-changing transformation: becoming something new overnight and having to decide, daily, that you are still you.",
  resonance:"recognize",
  admire:[
    "Rebuilding identity after your life changes permanently.",
    "Refusing to be defined by what was done to you.",
    "Turning what isolates you into what makes you essential.",
    "Loyalty and warmth from someone with every reason to be bitter.",
    "Being the reliable backbone of every team you join."
  ],
  shadow:"Vic's shadow is the mirror question: how much can change before you're not yourself anymore? Under the confidence runs a grief for the body and future he lost, and a suspicion that people see the machine first and the man second.",
  tags:["duality","grief","intellect","loyalty","outsider","responsibility"],
  strengths:["Adaptability after profound change","Technical brilliance with human warmth","Dependability — the one who always shows up","Perspective on what actually makes a person"],
  blindspots:["Wondering if people see you or your difference first","Grief for the life you were supposed to have","Over-proving your worth","Keeping the deepest fears off the network"]
},

// ---------------- INDIE ----------------
{
  id:"invincible", name:"Invincible", alias:"Mark Grayson", universe:"Invincible",
  colors:["#d4a017","#1d4ed8"], motif:"chevron",
  line:"My dad lied about everything. I'm still deciding who I am.",
  essence:"Mark Grayson is idealism stress-tested to destruction. He represents the moment your heroes — especially your parents — turn out to be complicated or worse, and you have to decide which of their lessons to keep and which to refuse.",
  resonance:"recognize",
  admire:[
    "Holding your ideals after the world gives you every excuse to drop them.",
    "Forging an identity independent of your family name.",
    "Choosing compassion when power says you don't have to.",
    "Getting literally broken and coming back kinder, not colder.",
    "Loving people across enormous difference."
  ],
  shadow:"Mark's shadow is inherited doubt: he is his father's son, and on his worst days he wonders what that means. His empathy makes him hesitate in moments that punish hesitation, and his self-worth swings with every failure to save everyone.",
  tags:["legacy","hope","power-burden","self-doubt","moral-compass","grief"],
  strengths:["Idealism that survives contact with reality","Empathy strong enough to redirect enemies","Resilience past what should be possible","Honesty with the people you love"],
  blindspots:["Hesitating when decisiveness matters","Inheriting anxieties that aren't yours","Measuring yourself against a fallen idol","Trying to save literally everyone"]
},
{
  id:"omniman", name:"Omni-Man", alias:"Nolan Grayson", universe:"Invincible",
  colors:["#b91c1c","#e2e8f0"], motif:"chevron",
  line:"Five hundred years of duty. One son undid it.",
  essence:"Nolan Grayson is the villain of one story and the tragedy of another: a man whose entire identity was doctrine, cracked open by love he didn't plan for. He represents the war between what you were made for and what you actually feel.",
  resonance:"reconcile",
  admire:[
    "The capacity for change, even centuries late.",
    "Devotion to duty tested against devotion to people.",
    "Strength confronting its own emptiness.",
    "Admitting — eventually, at ruinous cost — that you were wrong.",
    "A love that survived its own betrayal."
  ],
  shadow:"Nolan's shadow is the doctrine itself: he was taught that love is weakness and duty is all, and he enforced that teaching on his own family before he could see it. His redemption is real but paid for in other people's blood — a weight no apology lifts.",
  tags:["legacy","redemption","power-burden","control","pragmatism","duality"],
  strengths:["Conviction, once re-aimed, that moves worlds","Perspective built over lifetimes","The courage of the truly penitent","Protectiveness fierce enough to break doctrine"],
  blindspots:["Black-and-white conditioning you still fight","Arrogance older than some civilisations","Believing you don't deserve forgiveness — sometimes correctly","Loving imperfectly after a lifetime of not loving at all"]
},
{
  id:"homelander", name:"Homelander", alias:"John", universe:"The Boys",
  colors:["#1d4ed8","#c0283a"], motif:"eagle",
  line:"I am the most loved man alive. Why isn't it enough?",
  essence:"Homelander is the cautionary mirror of the whole genre: unlimited power raised without unconditional love. He represents the danger of performing for approval instead of being known — what happens when the applause never reaches the person inside.",
  resonance:"reconcile",
  admire:[
    "Understanding — from a safe distance — what happens when worth depends on applause.",
    "Recognising the loneliness underneath grandiosity, in others and maybe yourself.",
    "The cautionary value of a warning: this is what unexamined need becomes.",
    "A fascinating study of image versus self.",
    "Proof that power without love curdles."
  ],
  shadow:"Choosing Homelander is usually choosing the mirror, not the man: an awareness of your own hunger to be admired, your own performance, your own fear of being ordinary. He's the shadow everyone has in miniature — kept small by exactly the self-awareness it takes to pick him.",
  tags:["duality","power-burden","outsider","rage","control","self-doubt"],
  strengths:["Ruthless self-awareness (the reason you picked him)","Immunity to being fooled by public images","Understanding of how approval economies work","Honesty about your own shadow"],
  blindspots:["Hunger for recognition you're not proud of","Fear of being ordinary","Cynicism about everyone's motives, including yours","Performing confidence you don't always feel"]
},
{
  id:"starlight", name:"Starlight", alias:"Annie January", universe:"The Boys",
  colors:["#fbbf24","#f8fafc"], motif:"starburst",
  line:"I believed in all of it. Then I saw behind the curtain. I stayed anyway.",
  essence:"Annie January is the true believer who walked into a corrupt machine and refused to let it have her. She represents keeping your integrity inside a system designed to monetise it — disillusioned, but not defeated.",
  resonance:"aspire",
  admire:[
    "Staying sincere in an environment that punishes sincerity.",
    "Speaking truth to institutions vastly bigger than you.",
    "Rebuilding your faith after discovering the machine behind it.",
    "Refusing to let cynicism win as a personality.",
    "Anger that stays principled."
  ],
  shadow:"Annie's shadow is the cost of being the honest one: constant vigilance, compromised allies, and the exhausting knowledge that the system outlasts any single victory. Her optimism is real but increasingly expensive, and the bill comes due in private.",
  tags:["hope","moral-compass","defiance","duality","rage","redemption"],
  strengths:["Integrity inside corrupt systems","Courage to speak when silence pays better","Resilient, hard-won hope","Empathy that survived betrayal"],
  blindspots:["Exhaustion from being the conscience of the room","Naivety you can't fully retire","Rage that surprises even you","Carrying the movement's hope like a second job"]
},
{
  id:"hellboy", name:"Hellboy", alias:"Anung Un Rama", universe:"Hellboy",
  colors:["#b91c1c","#d4a017"], motif:"hoof",
  line:"I'm supposed to end the world. I filed the paperwork to decline.",
  essence:"Hellboy is destiny refused. Born to be the beast of the apocalypse, raised to be a guy who likes pancakes and cats, he represents the rejection of fatalism: you are not your origin, your nature, or anyone's prophecy.",
  resonance:"recognize",
  admire:[
    "Telling fate to get lost — daily, cheerfully.",
    "Gruffness covering one of the biggest hearts in fiction.",
    "Loyalty to the family that chose you over the destiny that made you.",
    "Facing the genuinely cosmic with a shrug and a right hook.",
    "Being judged by your choices, not your origins."
  ],
  shadow:"Hellboy's shadow is the prophecy itself: the knowledge that his nature has a destination he didn't choose, and the low-grade fear that everyone who loves him is loving a countdown. He hides existential dread behind cigars and sarcasm with professional skill.",
  tags:["defiance","freedom","loyalty","outsider","wit-armor","grief"],
  strengths:["Stubbornness in the face of destiny itself","Heart vastly bigger than your reputation","Groundedness amid the supernatural","Found-family loyalty without limit"],
  blindspots:["Dread disguised as nonchalance","Expecting rejection from 'normal' people","Keeping your deepest fear off the table","Solving with fists what needs feeling"]
},
{
  id:"spawn", name:"Spawn", alias:"Al Simmons", universe:"Spawn",
  colors:["#15803d","#1f2937"], motif:"chains",
  line:"I made a deal to see her again. Deals with hell have clauses.",
  essence:"Al Simmons sold everything for one more look at what he loved, and came back wrong. Spawn is the hero of consequences — a story about bargains, betrayal, and clawing your way back to a self you can stand.",
  resonance:"recognize",
  admire:[
    "Surviving betrayal by the very powers you served.",
    "Refusing to be a pawn even of hell itself.",
    "Love that outlasts death — and gets complicated after it.",
    "Protecting the forgotten: alleys, outcasts, the invisible.",
    "Facing what you've become without flinching."
  ],
  shadow:"Spawn's shadow is fixation: he lost everything reaching backwards for a life that had already moved on. His power is finite, his time borrowed, and his central question — was the price worth it — never fully closes.",
  tags:["grief","rage","redemption","justice-vs-revenge","duality","pragmatism"],
  strengths:["Will that hell itself couldn't own","Protection of society's most forgotten","Hard-won clarity about what matters","Power used reluctantly and precisely"],
  blindspots:["Reaching for a past that no longer exists","Rage that predates your current life","Isolation by design — yours","Never quite forgiving yourself"]
},
{
  id:"kickass", name:"Kick-Ass", alias:"Dave Lizewski", universe:"Kick-Ass",
  colors:["#15803d","#d4a017"], motif:"mask",
  line:"No powers. No training. I just got tired of walking past.",
  essence:"Dave Lizewski is the most realistic superhero ever written: no origin, no gift, just a person who decided that not acting had become unbearable. He represents the ordinary person's refusal to be a bystander — and everything that genuinely costs.",
  resonance:"recognize",
  admire:[
    "Acting without any guarantee you'd win, survive, or matter.",
    "Being an ordinary person who refused to stay one.",
    "Getting hurt, realistically, and going back out anyway.",
    "Inspiring people precisely because you have no excuse to try.",
    "Proving courage is a decision, not a power."
  ],
  shadow:"Dave's shadow is the gap between the fantasy and the hospital bill. His bravery is real but his motives are tangled — meaning, recognition, escape from invisibility — and the line between heroism and self-destruction gets genuinely blurry.",
  tags:["defiance","outsider","self-doubt","responsibility","wit-armor","sacrifice"],
  strengths:["Courage with zero safety net","Initiative while everyone else films it on their phones","Inspiring ordinariness","Persistence past every sensible limit"],
  blindspots:["Confusing being seen with being brave","Underestimating costs to yourself and others","Chasing meaning through danger","Invisibility as your oldest wound"]
}
];
