// ============================================================
// HERO DATABASE — EXPANSION 2 (DC + The Boys' Seven + indie)
// ============================================================
HEROES.push(

// ---------------- DC ----------------
{
  id:"drfate", name:"Doctor Fate", alias:"Kent Nelson", universe:"DC",
  colors:["#d4a017","#1d4ed8"], motif:"ankh",
  line:"The helmet has opinions. We negotiate.",
  essence:"Kent Nelson is a man sharing his body with an ancient lord of order — power that comes at the price of your own voice. He represents living in service to something older and larger, and wondering how much of you is still driving.",
  resonance:"reconcile",
  admire:[
    "Wisdom that feels older than you are.",
    "Duty carried at the cost of your own choices.",
    "Order and calm in a chaotic world.",
    "Mystique — being known by your presence, not your details.",
    "Negotiating between who you are and what you serve."
  ],
  shadow:"Fate's shadow is possession by purpose: the helmet's will and the man's will are not the same, and years of service blur which desires were ever his. People who love this character often know what it's like to lose yourself inside a role you're honoured to hold.",
  tags:["power-burden","duality","responsibility","control","legacy","sacrifice"],
  strengths:["Preternatural calm","Perspective that spans lifetimes","Commitment to order and balance","Power wielded ceremonially, not casually"],
  blindspots:["Losing your voice inside your role","Duty that predates your consent","Distance from ordinary life and people","Difficulty knowing what you actually want"]
},
{
  id:"oracle", name:"Oracle", alias:"Barbara Gordon", universe:"DC",
  colors:["#7c3aed","#d4a017"], motif:"circuit",
  line:"They put me in a chair. I became the most dangerous person in Gotham.",
  essence:"Barbara Gordon lost the use of her legs to violence and responded by becoming the information backbone of every hero in the city. She represents the refusal to be diminished: when one version of your life ends, building a more powerful one from the wreckage.",
  resonance:"aspire",
  admire:[
    "Rebuilding power after the worst kind of loss.",
    "Being the smartest node in every network.",
    "Refusing to be defined by what was taken.",
    "Leading from behind the scenes without needing the cape.",
    "Turning 'never again' into systems that protect everyone."
  ],
  shadow:"Barbara's shadow is control as recovery: surveillance, planning, knowing everything — because the one night she couldn't control anything rewrote her life. She struggles to be a person rather than an operator, and to accept help as gracefully as she gives it.",
  tags:["intellect","control","grief","defiance","responsibility","hope"],
  strengths:["Brilliance that turned loss into infrastructure","Resilience that redefines the word","Leadership without spotlight","Precision under pressure"],
  blindspots:["Control as trauma response","Being the operator and never the person","Accepting help badly","A body of grief logged but not filed"]
},
{
  id:"zatanna", name:"Zatanna", alias:"Zatanna Zatara", universe:"DC",
  colors:["#1f2937","#d4a017"], motif:"hatmagic",
  line:"I say the impossible backwards. It's called commitment.",
  essence:"Zatanna is showmanship with real stakes — a stage magician doing actual magic, carrying her father's legacy and a power that runs on pure intention. She represents performance and sincerity living in the same person.",
  resonance:"reconcile",
  admire:[
    "Showmanship that's genuine, not a mask.",
    "Honouring a parent's legacy in your own style.",
    "Power that depends entirely on your focus and word.",
    "Charm that holds entire rooms.",
    "Loyalty to friends across the strangest circumstances."
  ],
  shadow:"Zatanna's shadow is that her magic answers to her will — and her will has made mistakes with terrible reach. She lives with the guilt of having once 'fixed' people for their own good, and the permanent question of whether her confidence is competence or performance.",
  tags:["legacy","wit-armor","power-burden","redemption","duality","belonging"],
  strengths:["Commanding, warm presence","Focus that reshapes outcomes","Loyalty across the weird and dangerous","Style as a form of honesty"],
  blindspots:["Guilt over choices made 'for someone's own good'","Confidence that occasionally outruns wisdom","Wondering which self the audience loves","Grief for a father whose act you inherited"]
},
{
  id:"blackcanary", name:"Black Canary", alias:"Dinah Lance", universe:"DC",
  colors:["#1f2937","#d4a017"], motif:"waves",
  line:"My voice levels buildings. My right hook's worse.",
  essence:"Dinah Lance is second-generation heroism done better than the first — a fighter's fighter whose power is literally her voice. She represents directness: saying the thing, hitting the thing, and being undisguised about both.",
  resonance:"aspire",
  admire:[
    "Directness — no games, no subtext, just truth at volume.",
    "Earning your place in rooms of legends through sheer skill.",
    "Toughness that never went cold.",
    "Loving fiercely and fighting alongside the people you love.",
    "A voice, literally and otherwise, that changes outcomes."
  ],
  shadow:"Dinah's shadow is that directness can become collision: she leads with force because force has always worked, and softer situations — grief, ambiguity, negotiation — can find her impatient. Under the certainty is a legacy she still measures herself against.",
  tags:["defiance","loyalty","rage","legacy","freedom","justice-vs-revenge"],
  strengths:["Skill that earns its own reputation","Directness people can trust","Fierce, ride-or-die loyalty","Courage that volunteers first"],
  blindspots:["Hitting problems that needed hearing","Impatience with ambiguity","Measuring yourself against the previous generation","Volume as a substitute for being heard"]
},
{
  id:"hawkgirl", name:"Hawkgirl", alias:"Shayera Hol / Kendra Saunders", universe:"DC",
  colors:["#b45309","#b91c1c"], motif:"wing",
  line:"I've lived many lives. This one's mine.",
  essence:"Hawkgirl is the reincarnated warrior fighting for the right to her own current life — across versions, a woman caught between destiny, past loves written for her, and what she actually chooses now. She represents the refusal to live according to a previous draft.",
  resonance:"recognize",
  admire:[
    "Refusing to be bound by who you were in a past life.",
    "Warrior directness: problems met mid-air, mace first.",
    "Loyalty to your chosen people over your written destiny.",
    "Fierceness that protects a surprising tenderness.",
    "Starting over as an act of will."
  ],
  shadow:"Her shadow is the gravity of the old story: a love and a life 'meant' for her keep trying to reclaim the plot, and her fierceness is partly the effort of not being recaptured by fate. She keeps people at wing's length because closeness has historically come with a prophecy attached.",
  tags:["defiance","freedom","loyalty","grief","rage","outsider"],
  strengths:["Independence fought for, not given","Warrior courage and directness","Devotion to chosen over destined","Resilience across entire reinventions"],
  blindspots:["Fighting your own history","Keeping people at wing's length","Suspicion of anything that feels like fate","Fierceness that sometimes answers tenderness"]
},
{
  id:"raven", name:"Raven", alias:"Rachel Roth", universe:"Teen Titans",
  colors:["#4c1d95","#1f2937"], motif:"gemwings",
  line:"My father is a demon lord. I meditate a lot.",
  essence:"Raven is the daughter of evil choosing goodness through sheer daily discipline — every emotion carefully regulated because in her case, losing control has apocalyptic consequences. She represents the work of managing an inheritance you never chose.",
  resonance:"recognize",
  admire:[
    "Daily discipline against your own nature.",
    "Calm that is hard-won, not natural.",
    "Choosing good when evil is literally your bloodline.",
    "Deadpan humour from the darkest circumstances.",
    "Caring deeply from behind a wall of restraint."
  ],
  shadow:"Raven's shadow is that her restraint is a dam: feeling fully is, for her, genuinely dangerous, so love and joy arrive rationed. She believes at some level that she is the bad thing waiting to happen, and everyone she loves is a person she might one day endanger.",
  tags:["control","duality","self-doubt","power-burden","grief","redemption"],
  strengths:["Legendary emotional discipline","Empathy she'll never admit to","Loyalty proven against her own blood","Depth that rewards patient people"],
  blindspots:["Rationing your own joy","Believing you're the danger in every room","Walls so practiced they look like personality","Never asking to be comforted"]
},
{
  id:"starfire", name:"Starfire", alias:"Koriand'r", universe:"Teen Titans",
  colors:["#ea580c","#7c3aed"], motif:"starburst",
  line:"On my planet, we feel everything at full volume. I recommend it.",
  essence:"Koriand'r is an alien princess powered by unfiltered emotion — joy, fury, love, all at maximum. She represents emotional honesty as strength: the radical choice to feel everything openly in a world that asks you to tone it down.",
  resonance:"aspire",
  admire:[
    "Feeling everything at full volume, unapologetically.",
    "Openness that survives betrayal — including by family.",
    "Joy chosen as deliberately as fury.",
    "Loving your friends with total, undiluted loyalty.",
    "Being 'too much' and declining to be less."
  ],
  shadow:"Kori's shadow is that full-volume feeling includes the dark ones: her rage is stellar-scale, and her capacity for joy is shadowed by betrayal from her own sister and the loss of her home. She loves without armour, which means every wound lands at full power too.",
  tags:["freedom","loyalty","rage","grief","hope","outsider"],
  strengths:["Emotional courage most people never attempt","Radiant, undiluted warmth","Loyalty at full intensity","Power honestly connected to feeling"],
  blindspots:["Wounds that land at full volume","Betrayal you never fully file away","Being 'too much' for guarded people","No dimmer switch — for better and worse"]
},
{
  id:"beastboy", name:"Beast Boy", alias:"Garfield Logan", universe:"Teen Titans",
  colors:["#3f9142","#d4a017"], motif:"paw",
  line:"I can be any animal. Mostly I'm a golden retriever with jokes.",
  essence:"Garfield Logan is the class clown whose file reads like a tragedy — orphaned, transformed, bounced between teams — and who decided, consciously, that he would be the funny one instead. He represents humour as a deliberate act of hope.",
  resonance:"recognize",
  admire:[
    "Choosing to be the funny one after everything.",
    "Adaptability — literally becoming whatever's needed.",
    "Loyalty to found family above everything.",
    "Lightness that lifts people who are drowning.",
    "Being underestimated and honestly not minding."
  ],
  shadow:"Gar's shadow is that the jokes are load-bearing: he lost everyone early, and being 'the funny one' is how he stays necessary and how he stays numb. Serious moments find him first to deflect and last to be comforted — a pattern so practiced it looks like personality.",
  tags:["wit-armor","grief","belonging","loyalty","chaos","hope"],
  strengths:["Adaptive, creative problem-solving","Morale as a genuine contribution","Resilience wrapped in silliness","Total devotion to your people"],
  blindspots:["Deflection as a first language","Needing to be needed","Never letting the room get serious","Grief on a delay you keep extending"]
},
{
  id:"greenarrow", name:"Green Arrow", alias:"Oliver Queen", universe:"DC",
  colors:["#15803d","#1f2937"], motif:"arrow",
  line:"No powers. Strong opinions. Excellent aim.",
  essence:"Oliver Queen is the loudest conscience in the Justice League — a powerless rich kid turned street-level crusader who will absolutely tell Superman he's wrong. He represents conviction with a mouth on it: politics, principle, and punchlines in one quiver.",
  resonance:"reconcile",
  admire:[
    "Saying the uncomfortable thing to the most powerful person in the room.",
    "Conviction that survived losing everything, including the money.",
    "Fighting for ordinary people with ordinary skills.",
    "Loving loudly, messing up honestly, apologising eventually.",
    "Humour as a delivery system for principle."
  ],
  shadow:"Ollie's shadow is that his certainty outruns his follow-through at home: he fights beautifully for strangers and inconsistently for his own people. His moral confidence can become self-righteousness, and his personal failures — real ones — keep being filed under 'fighting the good fight.'",
  tags:["defiance","moral-compass","wit-armor","justice-vs-revenge","loyalty","redemption"],
  strengths:["Moral courage against any power","Skill earned with zero shortcuts","Voice for people without one","Self-aware, self-deprecating honesty"],
  blindspots:["Better at saving strangers than showing up at home","Self-righteousness","Apologising later than you should","Your mouth writing checks your relationships cash"]
},
{
  id:"shazam", name:"Shazam", alias:"Billy Batson", universe:"DC",
  colors:["#c0283a","#d4a017"], motif:"bolt",
  line:"I'm a kid with the body of a god. Both parts mean well.",
  essence:"Billy Batson is a foster kid who was chosen for pureness of heart and given the power of gods — a child doing heroism with an adult's body and a kid's hope. He represents innocence as a qualification, and goodness that hasn't been disappointed yet.",
  resonance:"aspire",
  admire:[
    "Goodness that predates cynicism.",
    "A chosen family worth more than any power.",
    "Wonder — genuinely not being over the magic of it all.",
    "Doing the adult job with a kid's moral clarity.",
    "Believing people are good because you decided to."
  ],
  shadow:"Billy's shadow is the foster kid under the champion: his optimism is real, but so is the fear of being sent back, left, or found insufficient. He performs worthiness because his whole life has suggested that love is conditional on it.",
  tags:["hope","belonging","power-burden","moral-compass","outsider","responsibility"],
  strengths:["Uncorrupted moral instinct","Gratitude that never wears off","Courage with a pure engine","Faith in people's goodness"],
  blindspots:["Fear of being sent back","Believing love must be continually earned","Naivety the world keeps billing you for","Hiding how scared the kid inside the god gets"]
},
{
  id:"martianmanhunter", name:"Martian Manhunter", alias:"J'onn J'onzz", universe:"DC",
  colors:["#15803d","#b91c1c"], motif:"orbit",
  line:"I am the last of my kind. I chose to become one of yours.",
  essence:"J'onn J'onzz lost his entire species and world, and responded by becoming the gentlest, most dependable member of someone else's. He represents grief at civilisational scale carried with total grace — the ultimate outsider choosing to belong.",
  resonance:"recognize",
  admire:[
    "Grace after total loss.",
    "Gentleness from the most powerful person in the room.",
    "Choosing to belong to a world that isn't yours.",
    "Wisdom that listens more than it speaks.",
    "Loyalty to a found family of a whole different species."
  ],
  shadow:"J'onn's shadow is loneliness that has no cure: he will never stop being the last of his kind, and every bond — however real — carries the weight of that. His serenity is genuine, but it is also distance; the middle of the team is still a long way from home.",
  tags:["grief","outsider","hope","power-burden","loyalty","control"],
  strengths:["Serenity under any fire","Empathy honed by telepathy and loss","Reliability across decades","Wisdom without condescension"],
  blindspots:["A loneliness nothing fully reaches","Distance disguised as serenity","Carrying a dead world quietly","Belonging you perform more than feel"]
},
{
  id:"redhood", name:"Red Hood", alias:"Jason Todd", universe:"DC",
  colors:["#b91c1c","#1f2937"], motif:"helmet",
  line:"I died because he wouldn't cross the line. So I crossed it.",
  essence:"Jason Todd is the Robin who came back wrong — murdered, resurrected, and furious that his killer still breathes. He is the family argument made flesh: what do you do when the people who taught you mercy extend it to the unforgivable?",
  resonance:"recognize",
  admire:[
    "Coming back from the literal grave, angrier and clearer.",
    "Loving a family you're also genuinely at war with.",
    "Asking the question nobody at the table wants asked.",
    "Refusing forgiveness that hasn't been earned.",
    "Protecting the worst neighbourhoods with the methods they understand."
  ],
  shadow:"Jason's shadow is the wound that defines him: he cannot separate his father's mercy from indifference to his death, and every choice since has been an argument with that night. His rage is righteous and bottomless, and the tragedy is that he knows exactly what it costs and pays it anyway.",
  tags:["rage","justice-vs-revenge","grief","loyalty","redemption","pragmatism"],
  strengths:["Conviction that survived death","Fierce, wounded loyalty","Clarity about the cost of mercy","Effectiveness in places ideals don't reach"],
  blindspots:["One wound running the whole operating system","Mistaking being loved for being replaced","Rage you're loyal to","Family you fight instead of talk to"]
},

// ---------------- THE BOYS / THE SEVEN ----------------
{
  id:"queenmaeve", name:"Queen Maeve", alias:"Maggie Shaw", universe:"The Boys",
  colors:["#b45309","#94a3b8"], motif:"crown",
  line:"I used to be brave. I remember it clearly.",
  essence:"Maeve is what the machine does to a true believer: she started as genuine hero material and was worn, compromise by compromise, into a cynical executive in armour. She represents the memory of your better self — and whether it's too late to be her again.",
  resonance:"recognize",
  admire:[
    "The memory of being braver than you currently are.",
    "Cynicism that's clearly just grief in armour.",
    "Protecting the few people you still can, quietly.",
    "Survival inside a system you despise.",
    "The possibility — never closed — of one last brave act."
  ],
  shadow:"Maeve's shadow is complicity by exhaustion: every year, the cost of resistance rose and she paid a little less, until she couldn't tell pragmatism from surrender. Her drinking, her detachment, her cruelty-to-be-kind — all of it is the bill for staying.",
  tags:["grief","pragmatism","redemption","duality","loyalty","rage"],
  strengths:["Strength that survives its own cynicism","Clarity about the machine you're inside","Protection of the vulnerable at real cost","The capacity to come back from moral numbness"],
  blindspots:["Mistaking survival for living","Numbness as a management strategy","Believing it's too late for you specifically","Loving people at a protective distance"]
},
{
  id:"atrain", name:"A-Train", alias:"Reggie Franklin", universe:"The Boys",
  colors:["#1d4ed8","#94a3b8"], motif:"speed",
  line:"I ran through a person once. The brand said keep running.",
  essence:"A-Train is speed without direction — the fastest man alive, whose whole life became maintaining the brand of fastest, whatever it cost his body, his brother, or the stranger he ran through at mach one. He represents success as a treadmill.",
  resonance:"recognize",
  admire:[
    "The fear of slowing down in a career built on speed.",
    "Ambition that started as a way out and became a cage.",
    "Loving your family inside a life that eats families.",
    "The slow, ugly work of actually facing what you did.",
    "Talent so bright it excused everything — until it didn't."
  ],
  shadow:"Reggie's shadow is that he was never allowed to stop: the machine monetised his gift, his body broke under it, and his guilt over what he ran through — literal and otherwise — only catches him when the speed finally fails. His redemption is real, and late, and knows it.",
  tags:["grief","redemption","self-doubt","pragmatism","loyalty","duality"],
  strengths:["Drive that nothing can outpace","The courage to eventually look back","Loyalty to family under all the damage","Survival instinct in a machine that discards"],
  blindspots:["Success as a treadmill you can't step off","Guilt you keep outrunning","Letting the brand make your moral choices","Believing stopping equals dying"]
},
{
  id:"thedeep", name:"The Deep", alias:"Kevin Moskowitz", universe:"The Boys",
  colors:["#0d9488","#1d4ed8"], motif:"wave",
  line:"I talk to fish. It is the least embarrassing thing about me.",
  essence:"The Deep is insecurity with gills — a genuinely gifted man whose need to be admired keeps handing his dignity to whoever offers validation. He's funny until he's not: a study in how low self-worth makes people genuinely harmful.",
  resonance:"recognize",
  admire:[
    "A gift the world laughs at, carried anyway.",
    "The desperate, very human need to matter.",
    "Wanting to be good and repeatedly failing the audition.",
    "Loving the creatures nobody respects.",
    "The hope — mostly unfulfilled — of finally becoming decent."
  ],
  shadow:"Kevin's shadow is that his insecurity has victims: his neediness made him cruel, his apologies are performances, and his self-improvement arcs reliably collapse back into self-pity. He's the warning that wanting to be seen as good isn't the same as doing the work.",
  tags:["self-doubt","outsider","redemption","wit-armor","duality","grief"],
  strengths:["Genuine connection to the overlooked","Self-awareness that occasionally lands","Persistence through public humiliation","The sincerity buried under the neediness"],
  blindspots:["Confusing validation with love","Apologies as performance art","Self-pity that eats self-improvement","Dignity handed to whoever applauds"]
},
{
  id:"blacknoir", name:"Black Noir", alias:"Earving", universe:"The Boys",
  colors:["#1f2937","#4b5563"], motif:"eyes",
  line:"…",
  essence:"Black Noir is the silent professional — a man erased by his own employer, communicating in stillness, lethal on command, and underneath it all a quiet, strange tenderness for cartoon animals and small kindnesses. He represents being unheard in your own life.",
  resonance:"recognize",
  admire:[
    "Professionalism that never needs credit.",
    "Surviving being erased and staying a person.",
    "Gentleness in the most unexpected package.",
    "Loyalty past the point of reason.",
    "Saying everything without words."
  ],
  shadow:"Noir's shadow is total voicelessness: his damage took his ability to tell his own story, so others wrote it for him — and he obeyed the drafts. He is what happens when obedience replaces identity, and his small tender moments are the person still knocking from inside.",
  tags:["loyalty","grief","duality","control","outsider","rage"],
  strengths:["Absolute, wordless reliability","Competence without ego","Tenderness that survives erasure","Patience beyond normal scale"],
  blindspots:["Letting others write your story","Identity dissolved into obedience","Unprocessed damage with no vocabulary","Loyalty that should have limits"]
},
{
  id:"soldierboy", name:"Soldier Boy", alias:"Ben", universe:"The Boys",
  colors:["#3f6212","#b45309"], motif:"star",
  line:"I was America's hero. They gift-wrapped me for the Russians.",
  essence:"Soldier Boy is the original model: manufactured patriotism from an earlier, crueler era — betrayed by his own team, shelved for decades, and thawed into a world that moved on without him. He represents the toxicity of a 'greatness' that was always a costume.",
  resonance:"reconcile",
  admire:[
    "The strange pathos of being your country's discarded mascot.",
    "Surviving betrayal by literally everyone.",
    "A code from another era, kept long past its usefulness.",
    "Raw, world-ending power in a man nobody taught to feel.",
    "The cautionary tale of masculinity as performance."
  ],
  shadow:"Choosing Soldier Boy is studying what happens when strength is the only language someone was ever taught: his tenderness was beaten out of him by his father, and he paid it forward to everyone, including his own son. He is the proof that an era's idea of a man can be its worst invention.",
  tags:["grief","rage","duality","legacy","pragmatism","power-burden"],
  strengths:["Survival against absolute betrayal","Presence that dominates any room","The clarity of a man with nothing left to brand","Power that reshapes history"],
  blindspots:["Strength as the only vocabulary","Paying your damage forward","Unable to distinguish respect from fear","An era you refuse to admit has ended"]
},

// ---------------- INDIE ----------------
{
  id:"atomeve", name:"Atom Eve", alias:"Samantha Eve Wilkins", universe:"Invincible",
  colors:["#ec4899","#b91c1c"], motif:"atom",
  line:"I can rebuild the world atom by atom. I mostly use it to help.",
  essence:"Eve Wilkins has near-godlike power over matter and the most grounded moral compass in her universe — raised by people who didn't understand her, she chose to actually fix things: droughts, housing, the unglamorous crises. She represents power aimed at what matters instead of what glitters.",
  resonance:"aspire",
  admire:[
    "Using your gifts on the boring, important stuff.",
    "Independence built without anyone's permission.",
    "Seeing through the glamour of heroism to the actual work.",
    "Loving someone across very different lives.",
    "Kindness with atomic-scale capability behind it."
  ],
  shadow:"Eve's shadow is that her clarity can curdle into judgement: she sees so plainly what everyone should do that other people's confusion — especially her boyfriend's — frustrates her past patience. And beneath it, she was created in a lab; 'am I a person or a product' never fully leaves.",
  tags:["moral-compass","power-burden","hope","defiance","self-doubt","loyalty"],
  strengths:["Priorities that put most heroes to shame","Independence and self-authorship","Power applied with actual wisdom","Honesty in love and friendship"],
  blindspots:["Impatience with other people's confusion","Judgement dressed as clarity","The lab-grown question at the bottom of it all","Doing everything alone because you can"]
},
{
  id:"witchblade", name:"Witchblade", alias:"Sara Pezzini", universe:"Image",
  colors:["#b45309","#7c3aed"], motif:"blade",
  line:"The gauntlet chose me. We're still arguing about custody.",
  essence:"Sara Pezzini is a homicide detective bonded to an ancient, semi-sentient weapon with its own agenda — power that enhances and complicates her in equal measure. She represents partnership with something inside you that you didn't fully choose.",
  resonance:"reconcile",
  admire:[
    "Doing the job while bonded to something ancient and opinionated.",
    "Detective's patience inside a warrior's life.",
    "Staying yourself while hosting something that isn't.",
    "Grit and glamour in the same person.",
    "Facing the darkness of your city with one of your own."
  ],
  shadow:"Sara's shadow is custody: the Witchblade's instincts are older and bloodier than hers, and every fight is partly a negotiation about who decides. People who love her often know what it's like to manage a powerful, not-entirely-tame part of themselves — anger, ambition, appetite.",
  tags:["duality","control","justice-vs-revenge","power-burden","pragmatism","grief"],
  strengths:["Tenacity of a born investigator","Power managed through negotiation","Comfort in moral twilight","Fierce protection of your city"],
  blindspots:["The internal custody battle","Danger you're half in love with","Letting the weapon set the terms","Solitary habits the badge taught you"]
},
{
  id:"themask", name:"The Mask", alias:"Stanley Ipkiss", universe:"Dark Horse",
  colors:["#15803d","#d4a017"], motif:"mask",
  line:"Put on the mask, become the id. Somebody stop me. Please?",
  essence:"Stanley Ipkiss is the meekest man alive until he puts on the Mask — at which point every suppressed impulse becomes cartoon reality. He is the purest study of the gap between who we behave as and who we'd be with consequences removed.",
  resonance:"recognize",
  admire:[
    "A hidden self that is significantly more interesting.",
    "The fantasy of zero inhibition, zero consequences.",
    "Ordinary decency in an ordinary life.",
    "Knowing exactly how much chaos lives under your manners.",
    "The honesty of admitting the mask tempts you."
  ],
  shadow:"Stanley's shadow is the question the Mask asks everyone: if your suppressed self is that much louder, which one is real? Choosing him suggests a healthy awareness of your own inner chaos — and maybe a suspicion that your well-behaved self is the one wearing a mask.",
  tags:["duality","chaos","wit-armor","self-doubt","freedom","rage"],
  strengths:["Self-awareness about your own id","Imagination at cartoon scale","Decency that holds without a mask","Comic timing as a world-view"],
  blindspots:["A suppressed self banging on the glass","Envy of your own bolder version","Wondering which self is the act","Chaos that flatters itself as honesty"]
}
);
