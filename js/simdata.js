// Simulation content. In path and monitor stages the first option listed is always the safe one; the screen shuffles them.
(()=>{
const S=[];const add=(id,title,cat,lesson,e,intro,d)=>S.push({id,title,cat,lesson,e,intro,...d});
const P='Patient care',E='Emergencies',D='Decontamination',K='Equipment',L='Leadership and inspection';
const st=t=>t.trim().split('\n\n').map(b=>{const L=b.split('\n'),o=L.slice(1).map(x=>{const i=x.lastIndexOf(' = ');return[x.slice(0,i),x.slice(i+3)]});let say=L[0],v=null;const m=say.match(/^\[(.*?)\] /);if(m){v=m[1].split(',').map(x=>isNaN(x)?x:+x);say=say.slice(m[0].length)}return{say,v,o}});
const fl=t=>t.trim().split('\n').map(x=>{const p=x.split('|');return[p[0],p[1],p[2]||'']});
const so=t=>t.trim().split('\n').map(x=>{const p=x.split('|');return[p[0],+p[1],p[2]]});
const li=t=>t.trim().split('\n');
const pick=(a,n)=>[...a].sort(()=>Math.random()-.5).slice(0,n);

add('s-tour','Walk the department',P,'1.1','tour','Visit all eleven rooms. In each one, answer the safety question.',{});
add('s-anatomy','Find the anatomy',P,'1.2','spot','Click the place named. Practise first, then try it against the clock.',{});

add('s-admission','Admission record check',P,'1.4','flag','This made-up admission record has six problems that must be sorted before the patient goes through. Mark each one.',{rows:fl(`
Identity|Name and date of birth confirmed. Address on wristband differs from referral|An identity mismatch stops everything until it is resolved.
Procedure|Colonoscopy, matches list and referral
Allergies|"None known" on the form. The patient tells you latex makes their hands swell|The record is wrong. A latex allergy changes equipment and the room.
Medicines|Apixaban, last dose this morning|Anticoagulant plans need a documented decision by the procedure team before a therapeutic procedure.
Diabetes|Type 2, diet controlled. Glucose 6.4 mmol/L
Fasting|Clear fluids until two hours before, as instructed
Bowel preparation|Finished as directed. Last motion clear yellow
Implant|Box left blank. The patient mentions a "heart box"|A pacemaker or defibrillator must be identified before any diathermy.
Observations|Pulse 78, blood pressure 132/80, saturation 97% on air, rate 14
Escort|"I will drive myself home after sedation"|Driving after sedation is unsafe. The plan must change before sedation is given.
Pregnancy|Not applicable, reason recorded
Consent|Signed last week for gastroscopy. Today's list says colonoscopy|Consent must match today's procedure.
Communication|Prefers English. Wears a hearing aid, which is in and working`)});

add('s-meds','Which medicines need a decision?',P,'1.4','sort','Sort each made-up patient\'s medicine. You are not deciding the dose. You are deciding whether the team must hear about it before the procedure.',{buckets:['Tell the procedure team now','Record as usual'],items:()=>pick(so(`
Warfarin, INR not checked, polypectomy planned|0|A recent INR and a plan are needed before therapy.
Clopidogrel, coronary stent three months ago|0|Stopping could block the stent. This needs cardiology and endoscopist advice.
Insulin, fasted since midnight, feels shaky|0|Possible low blood sugar. Check glucose now and tell the team.
Rivaroxaban taken this morning, polyp removal planned|0|Timing of the last dose affects bleeding risk.
Semaglutide weekly injection, feels full and sick|0|Delayed stomach emptying may raise aspiration risk. Follow local advice.
Methadone daily|0|Opioid tolerance and extra sedation risk. The sedationist must know.
Monoamine oxidase inhibitor for depression|0|Pethidine can cause a dangerous reaction with this group.
Iron tablets, not stopped, colonoscopy today|0|Iron can darken the bowel content and spoil the view.
Paracetamol yesterday for a headache|1|Record it. It does not usually change the plan.
Levothyroxine this morning with a sip of water|1|Record it as taken.
Amlodipine this morning, blood pressure 128/76|1|Record it along with the baseline blood pressure.
Emollient cream for eczema|1|Record it. Check skin where the return electrode may go.`),9)});

add('s-consent','The patient who says stop',P,'1.5','path','A patient is having an unsedated flexible sigmoidoscopy.',{stages:st(`
Before starting, the patient says, "I signed it, but nobody told me what they will do." What now?
Pause and ask the endoscopist to talk it through again = Consent means understanding. A signature is not enough.
Explain that the form is signed so it is fine = A form cannot replace understanding.
Tell the patient it will be over quickly = That is reassurance, not information.

The endoscopist explains. The patient looks at their partner, who says, "Just get on with it." What now?
Offer the patient a private moment and speak to them directly = The choice belongs to the patient, free from pressure.
Accept the partner's view because they know the patient = A partner cannot consent for an adult with capacity.
Ask the partner to sign as well = That adds nothing in law.

The patient agrees freely. During the procedure they cry, "Stop, please stop!"
Say "Stop" aloud so that the endoscopist pauses = Anyone in the room can call stop.
Hold the patient's hand and say nearly there = Carrying on after stop is not acceptable.
Turn up the music to distract them = This ignores the patient.

The scope is held still. The endoscopist looks annoyed. What do you do?
Ask the patient what they feel and what they want = Find out whether it is pain, fear or withdrawal of consent.
Suggest giving a sedative now to settle them = Sedation cannot be used to get past a refusal.
Apologise to the endoscopist = The patient comes first.

The patient says, "I want it out." They have capacity.
The scope is withdrawn safely and care continues = Consent has been withdrawn. Recording and an alternative plan follow.
Finish the last few centimetres first = There is no consent to continue.
Ask the manager for permission to stop = No permission is needed.`)});

add('s-safeguard','Something is not right',P,'1.5','path','In admission you notice finger-shaped bruises on a made-up patient\'s arms. Their relative answers every question.',{stages:st(`
What is your first step?
Find an ordinary reason to speak with the patient alone = Privacy lets the person talk safely.
Ask the relative directly about the bruises = This could raise the risk to the patient.
Write "bruising noted" and carry on = Recording alone does not protect anyone.

Alone, the patient says, "Please do not tell anyone, he gets angry."
Listen, and explain that you may need to share this to keep them safe = Never promise secrecy you cannot keep.
Promise that it stays between the two of you = You may have to break that promise.
Press for every detail before you do anything = Your role is to listen, not investigate.

What do you ask next?
Whether they feel safe to go home today = Immediate danger decides how fast you act.
Whether they would like to take photographs = Follow local policy. Safety comes first.
Why they have not left = This can sound like blame.

Who needs to know now?
The nurse in charge and the safeguarding lead = Share the minimum needed with the right people, today.
All the staff on the list, so they can watch out = Share only with those who need to know.
Nobody until the procedure is over = Delay could mean the patient leaves with the risk unchanged.

How do you record it?
The patient's own words, what you saw, who you told and when = Facts, times and exact words.
Your opinion of what happened = Record facts, not theories.
A note on paper in your pocket = It must go in the correct secure record.`)});

add('s-reversal','After the reversal agent',E,'1.6','mon','Midazolam and fentanyl were given for a gastroscopy. The patient became too drowsy.',{stages:st(`
[62,96,58,91,7,7.6,Responds to pain] The patient only responds to pain. The procedure has been stopped and help called. What comes first?
Open the airway, stimulate and give oxygen = Support the airway and breathing while medicine is prepared.
Fetch the reversal agent and leave the patient = Never leave an airway at risk.
Take a full blood pressure history = This delays care.

[66,100,60,94,8,7,Responds to pain] The prescriber asks for a reversal agent. What do you do?
Read the name, dose and route back, and check with a second person = Closed-loop checking prevents a second emergency.
Draw up both antidotes to save time = Give only what is prescribed. Each reverses a different drug.
Give the amount used last time = Doses are prescribed for this patient now.

[84,118,70,97,13,5.4,Responds to voice] The patient wakes and answers. The next patient is waiting.
Keep one-to-one observation going = The antidote may wear off before the sedative.
Move them to the discharge lounge = It is far too early.
Stop the monitoring as they are awake = Sleepiness can return.

[70,106,62,93,9,6.6,Drowsy again] Thirty minutes later they are drowsy again.
Call the clinician back, support the airway and restart the pathway = This is re-sedation.
Let them sleep it off = It is a warning sign.
Give a hot drink to wake them = Unsafe with reduced alertness.

[78,120,72,97,14,5.2,Alert] They recover fully. What must follow?
Record it, report it as an incident and extend recovery per policy = Use of reversal is reviewed so that practice can improve.
Say nothing, as no harm was done = Reversal use is a safety signal.
Discharge without an escort = An escort is still needed.`)});

add('s-controlled','Controlled drugs register check',P,'1.6','flag','Check this made-up page of the fentanyl register. Mark five entries that need action.',{rows:fl(`
08:05 opening check|Expected 20, counted 20. Two signatures
08:40 patient 1|Two issued. Balance 18. Given 75 micrograms, 125 wasted. Two signatures
09:15 patient 2|One issued. Balance 17. Given 100 micrograms. One signature|A second signature is missing.
10:02 patient 3|One issued. Balance 15|The balance does not add up. It should be 16.
10:50 patient 4|One issued. Balance 14. Given 50 micrograms. Wastage column empty|50 micrograms have not been accounted for.
11:30 patient 5|One issued. Balance 13. Given 100 micrograms. Two signatures
11:55|Entry covered with correction fluid|Register entries must never be hidden. Correct by a dated, signed note.
13:00 handover|Keys passed to the nurse in charge, name and time recorded
17:30 closing check|Left for the morning team|The count must be done and signed on the day, under local policy.`)});

add('s-oversedation','Over-sedation: patient not responding',E,'1.7','mon','A patient has had a second dose of midazolam during a gastroscopy. You are watching the patient.',{stages:st(`
[88,128,76,97,13,5.1,Responds to voice] The patient answers but more slowly than two minutes ago. Oxygen is running at 2 litres.
Say aloud: "Slower to respond. Please hold further sedation" = The early change is the best time to speak.
Wait for the saturation alarm = Oxygen can hide failing breathing.
Record it at the end of the case = The team needs to know now.

[84,118,70,97,8,6.6,Responds to touch] The capnography boxes get small. Saturation is still 97%.
Look at the chest and airway and say "Breathing is slow, stop please" = Look at the patient first and stop the procedure.
Change the sampling line and wait = Check the patient before the kit.
Turn up the oxygen and carry on = This hides the problem.

[72,104,62,90,5,0,Responds to pain] The waveform goes flat. The patient snores, then goes silent.
Remove the scope, open the airway and call the emergency number = This is an airway emergency.
Shake the patient and repeat their name for a minute = Stimulate, but do not lose time.
Give more midazolam for the retching = This could kill the patient.

[64,92,54,84,4,0,No response] They are taking an occasional gasp. No chest rise.
Give bag-mask breaths with oxygen, with a trained helper = They are not breathing effectively. Check for a pulse as you are trained to.
Put on a simple face mask and wait for the team = Oxygen will not help if no air is moving.
Lay them prone = This blocks the airway.

[92,110,66,96,12,5.6,Responds to voice] After ventilation and prescribed reversal, they respond. What now?
Stay one to one, hand over with SBAR and watch for re-sedation = The risk has not passed.
Restart the procedure = The team must reassess first.
Move them to general recovery without a nurse = Close observation is needed.`)});

add('s-vasovagal','Colonoscopy: pale and sweating',E,'1.7','mon','The scope is at the splenic flexure. The patient goes pale and quiet.',{stages:st(`
[44,84,48,97,16,4.9,Drowsy] "I feel faint," says the patient.
Say "Pulse 44, pressure 84. Please stop and let the gas out" = Remove the stimulus and give clear numbers.
Raise the head of the trolley = This lowers blood flow to the brain.
Offer a glass of water = Not safe or useful now.

[42,78,44,96,16,4.9,Drowsy] The scope stops. Pressure is still low.
Lie them flat and raise the legs = This helps blood return to the heart.
Sit them up to breathe = This may make it worse.
Wait five minutes and recheck = Act now.

[40,74,42,95,18,4.6,Drowsy] No better after a minute.
Call for medical help, check IV access and prepare medicines as prescribed = It has not settled, so escalate. Think about bleeding or perforation too.
Give atropine without a prescription = Follow prescribing rules or a local protocol.
Continue to the caecum quickly = The stimulus would continue.

[68,112,66,98,14,5,Alert] They improve. The endoscopist asks if they can carry on.
Reassess as a team, ask the patient and check pain and abdomen = A shared decision, with other causes considered.
Say yes at once = The cause has not been confirmed.
Leave it to the endoscopist, it is not your role = Your observations matter.`)});

add('s-anaphylaxis','Anaphylaxis: first five minutes',E,'1.8','mon','Two minutes after an antibiotic, the patient says their throat feels tight.',{stages:st(`
[118,88,50,92,28,4.2,Anxious] Wheeze, swollen lips and a fast pulse. No rash is visible.
Call it: "Anaphylaxis. Emergency team now" = Airway, breathing or circulation problems of sudden onset are enough. A rash may be absent.
Wait for a rash to confirm it = Up to one in five have no skin changes.
Give an antihistamine and observe = Antihistamines are not first-line treatment.

[124,80,46,90,30,4.1,Anxious] The antibiotic infusion is still connected.
Stop the infusion and keep the IV access = Remove the trigger and keep a route for fluids.
Remove the cannula = You will need it.
Slow the infusion = It must be stopped.

[128,74,42,88,32,4,Anxious] What is the first-line medicine?
Adrenaline into the muscle of the outer thigh, under protocol = For adults the UK standard is 500 micrograms IM. Follow your local protocol.
A steroid through the drip = Not recommended in the first minutes.
Nebulised salbutamol alone = It may help wheeze but does not treat anaphylaxis.

[120,82,48,91,28,4.3,Anxious] The patient feels faint and tries to stand up.
Keep them lying down with legs raised, or sitting if breathing is hard = Standing can cause sudden collapse.
Help them to walk to recovery = This can be fatal.
Turn them face down = Airway care becomes impossible.

[122,84,48,92,26,4.4,Anxious] Five minutes have passed with little change.
Repeat adrenaline as the protocol allows and give fluids as prescribed = A second dose can be given after five minutes.
Wait fifteen minutes to judge the effect = Too long.
Switch to an antihistamine = Not a rescue medicine here.

[98,112,66,97,18,5,Alert] They improve. What else is needed?
Timed bloods if requested, allergy alert, admission and incident report = Symptoms can return, and the trigger must be recorded.
Home with an escort in an hour = Longer observation is needed.
Restart the antibiotic more slowly = Never.`)});

add('s-bleed','Upper GI bleed in the room',E,'1.8','mon','A patient with known liver disease vomits fresh blood as the scope goes in.',{stages:st(`
[122,86,50,95,24,4.4,Confused] Blood fills the mouth.
Suction, protect the airway and call for the emergency and anaesthetic team = Airway first. A confused, vomiting patient may need a tube.
Find the banding set first = Haemostasis comes after airway and resuscitation.
Give more sedation to keep them still = This is dangerous with an unprotected airway.

[130,78,44,93,26,4.2,Confused] Pressure is dropping.
Trigger the major haemorrhage protocol and give one clear blood request = One caller, one clear message, one runner.
Send a routine blood sample = Far too slow.
Wait for the haemoglobin result = Early readings can look normal.

[126,84,48,95,22,4.6,Sedated by anaesthetist] The airway is secured. Two large cannulae are in.
Prepare banding and other haemostasis equipment, and check it aloud = Varices are likely with this history.
Prepare only a biopsy forceps = This will not stop bleeding.
Pack away the suction = You will need it more than ever.

[112,98,56,97,16,4.9,Sedated by anaesthetist] The endoscopist asks for a band.
Repeat the command, confirm ready and count each band aloud = Closed-loop communication under pressure.
Fire as soon as you see red = Only on command.
Pass clips instead = Say so if you disagree. Do not swap without speaking.

[96,110,64,98,14,5,Sedated by anaesthetist] The bleeding stops.
Hand over to critical care with times, blood given, bands and plan = Then debrief, record and restock.
Move to recovery with a support worker = Not a safe level of care.
Clean the scope tomorrow = Bedside cleaning starts now.`)});

add('s-perforation','Pain after polypectomy',E,'1.8','mon','One hour after a colonoscopy with a large polyp removed, a patient in recovery has worsening pain.',{stages:st(`
[104,118,72,97,20,4.8,Alert] "It is much worse and I cannot pass wind." The abdomen is firm.
Examine, take full observations and call the endoscopist now = Severe or rising pain with a firm abdomen needs urgent review.
Explain that wind pain is normal = It is not normal when it is severe and getting worse.
Give strong pain relief and reassess in an hour = This could delay the diagnosis.

[110,110,66,96,22,4.7,Alert] While you wait, the patient asks for tea and toast.
Keep them nil by mouth and explain why = Surgery may be needed.
Give the tea without toast = Still not safe.
Give a small meal to settle the stomach = No.

[116,102,60,95,24,4.6,Alert] Make the call. What do you say first?
"Possible perforation after polypectomy. I need you here now" = Problem first, then a clear request.
"Sorry to bother you, are you busy?" = It hides the urgency.
"One of the patients has a bit of tummy ache" = This is vague.

[118,98,58,95,24,4.6,Alert] The doctor arrives. What do you prepare?
IV access, bloods, urgent imaging and surgical contact as directed = Move quickly to confirm and treat.
Discharge papers = The patient is not going home.
Another bowel preparation = Harmful here.

[112,104,62,96,20,4.8,Alert] The scan confirms a perforation. The family is waiting.
Support the clinician to be open, say sorry and explain the plan = Openness starts now. Record who said what.
Tell the family everything went well = This is not honest.
Say you are not allowed to comment = Find the right person to speak to them now.`)});

add('s-sbar','Build an SBAR call',E,'1.8','path','Blood pressure is falling after a therapeutic procedure. Build the call, one line at a time.',{stages:st(`
Situation
"This is Sam, recovery nurse, endoscopy. Bed 3 has a pressure of 84/50 and is pale" = Who, where and what is wrong now.
"Hi, just a quick one about a patient who had a scope" = No location, no urgency.
"I think someone should probably come at some point" = Unclear request.

Background
"Large polyp removed 40 minutes ago. Takes apixaban, restarted yesterday" = Only the history that matters now.
"Seventy years old, likes gardening, very pleasant" = Not useful now.
"It is all in the notes" = The listener cannot see them.

Assessment
"Pulse 118 and rising, fresh blood on the pad. I think this is bleeding" = Numbers, findings and your concern.
"The pressure is a bit funny" = Vague.
"I am not a doctor, so I cannot say" = You can say what you see and what worries you.

Recommendation
"I need you at bed 3 now. I am starting the bleeding pathway" = A direct request with a time.
"Let me know what you think when you are free" = No urgency.
"Should I just keep an eye on it?" = This hands the risk back.

The doctor says, "OK, I will come." What finishes the call?
Ask them to repeat back the problem and how soon they will arrive = Read-back closes the loop.
Hang up quickly = You do not know what they heard.
Say thank you and record nothing = Record the time, the name and the reply.`)});

add('s-trolley','Emergency trolley',K,'1.8','id3','Find each part of a generic emergency trolley. Your own trolley may be laid out differently.',{kind:'trolley',parts:[['Airway drawer','Airways, masks and suction catheters'],['Breathing drawer','Bag-mask and oxygen masks'],['Circulation drawer','Cannulae, fluids and giving sets'],['Drugs drawer','Emergency medicines in sealed boxes'],['Defibrillator','Reads the heart rhythm and delivers a shock'],['Suction','Clears the airway'],['Oxygen cylinder','Portable gas. Check the contents gauge'],['Seal and checklist','Shows it has been checked and not opened']]});

add('s-discharge','Ready to go home?',P,'1.9','flag','Read this made-up recovery record. Mark five reasons why this patient should not leave yet.',{rows:fl(`
Procedure|Gastroscopy with dilatation, sedation given
Consciousness|Fell asleep twice while you were talking|Not back to baseline.
Observations|Pulse 112, was 74 before the procedure|A new fast pulse after dilatation needs review.
Oxygen saturation|97% on air
Pain|Chest pain 6 out of 10, new|New chest pain after dilatation may mean a perforation.
Drinking|Sips of water tolerated
Cannula|Still in place|It must be removed and recorded before home.
Escort|Neighbour will "wave from the window"|There must be a responsible adult as local policy requires.
Leaflet|Dilatation leaflet given and explained
Report|Copy given to the patient
Contact number|Day and night numbers explained and written down`)});

add('s-handover','Receive a safe handover',P,'1.9','path','A patient arrives in recovery. The procedure nurse is in a hurry.',{stages:st(`
"This is the 10 o'clock. All fine. Bye." What do you say?
"Please stay for one minute while we do the full handover" = Responsibility has not passed until handover is complete.
"Thanks, I will read the notes" = Key risks can be missed.
"Fine, off you go" = Unsafe.

What do you check first, while listening?
Airway, breathing, colour and response = Look at the patient while you listen.
The property bag = Important, but not first.
The appointment for next week = Later.

They mention "some sedation". What do you ask?
Which medicines, total doses and time of the last dose = This tells you when the peak effect may come.
Whether the patient liked it = Not the safety question.
Nothing, it is in the record = Hear it and check it.

They add, "We took a few polyps."
"How many, which sites, any clips or diathermy, and are the pots reconciled?" = Bleeding risk and specimen safety.
"Great, well done" = No information gained.
"I will tell the patient" = Results belong to the endoscopist's conversation.

What ends the handover?
Both agree the warning signs, plan and who to call = A shared plan with a named contact.
A wave from the door = Not a handover.
The next patient arriving = Do not be rushed.`)});

add('s-specimen','Specimen reconciliation',P,'1.10','sort','Check pots against the request before the porter arrives. The errors change each time.',{buckets:['Safe to send','Stop and correct'],items:()=>{const sites=['Caecum','Ascending colon','Transverse colon','Sigmoid colon','Rectum','Antrum','Duodenum','Lower oesophagus'];const bad=pick([s=>[`Label says ${s}. Request says ${s==='Rectum'?'Caecum':'Rectum'}.`,'The site on the pot and on the request must match.'],s=>[`${s}. No patient identity on the pot.`,'An unlabelled pot must never be guessed at. Follow the local policy.'],s=>[`${s}. The request says two pieces. The pot looks empty.`,'Check the pot, trap and gauze at once and tell the endoscopist.'],s=>[`${s}. The lid is loose and fluid has leaked in the bag.`,'Formalin leak: contain it, protect yourself and report.'],s=>[`${s}. Urgent on the request, routine tray.`,'An urgent specimen in a routine tray could delay a cancer diagnosis.'],s=>[`${s}. Dry pot, but the request says histology.`,'Tissue without the correct fixative can be ruined.']],3);
return pick([...sites.slice(0,5).map(s=>[`${s}. Label, request and number of pieces agree. Lid tight.`,0,'All details match.']),...bad.map((f,i)=>{const[a,b]=f(sites[5+i]);return[a,1,b]})],8)}});

add('s-room','Procedure room hazard hunt',K,'5.6','room','Look around before the first patient. Find every hazard. They change each time you play.',{room:'proc'});
add('s-decon','Decontamination room hazard hunt',D,'3.5','room','Find every break in the one-way flow. The hazards change each time.',{room:'decon'});

add('s-tower','Endoscopy tower',K,'4.2','id3','Explore a generic tower, then find each part, then try it against the clock.',{kind:'tower',parts:EA.towerParts});
add('s-scope','The flexible endoscope',K,'4.5','id3','Turn the scope around and find each part.',{kind:'scope',parts:EA.scopeParts});
add('s-duodenoscope','Duodenoscope tip',K,'4.6','id3','A close view of a generic side-viewing tip. The elevator and its recess are where soil hides.',{kind:'duod',parts:[['Camera lens','Looks sideways at the ampulla'],['Light guide','Lights the view'],['Air and water nozzle','Washes the lens'],['Elevator','Lifts and steers tools'],['Elevator recess','The space behind, where soil hides'],['Channel opening','Where tools come out'],['Accessory (catheter)','Passed through the channel'],['Distal end housing','The outer shell. Some models have a removable cap']]});
add('s-ewd','Washer-disinfector: a failed cycle',K,'3.10','ewd','Load the washer, choose what to do when it alarms, and decide whether the scope can be used.',{kind:'ewd'});
add('s-monitor','Patient monitor',K,'4.11','id3','Find each reading on a generic monitor.',{kind:'monitor',parts:[['Heart rate','Beats per minute, from the ECG or probe'],['Blood pressure','Cuff reading and how often it repeats'],['Oxygen saturation','Oxygen in the blood. Falls late'],['Respiration and CO2','Shows each breath'],['Alarm light','Shows how urgent an alarm is'],['Cable ports','Where the leads connect'],['Display','The whole screen'],['Stand','Must be stable, with brakes on']]});
add('s-pump','Insufflator and water pump',K,'4.2','id3','Find each part and what it does.',{kind:'pump',parts:[['CO2 insufflator','Controls the gas flow'],['CO2 cylinder','Supplies gas. Check contents and spare'],['Water pump','Pushes water to the scope'],['Sterile water bottle','Changed as local policy and the maker require'],['Water foot pedal','Starts the jet'],['Tubing','Single-use or changed on schedule']]});
add('s-transport','Transport trolley',K,'3.7','id3','Tell used from ready at a glance.',{kind:'transport',parts:[['Used-scope tray','Marked and lined for contaminated scopes'],['Rigid lid, marked used','Covers the used scope'],['Used endoscope','Kept moist, lumens not full of fluid'],['Ready-scope tray','Clean, separate tray'],['Release label','Shows processing time and who released it'],['Trolley','Cleaned between dirty and clean journeys']]});

add('s-colon','Assisting a difficult colonoscopy',P,'2.2','path','The scope will not advance through the sigmoid colon. The patient is uncomfortable.',{stages:st(`
You are asked to press on the abdomen. What do you do first?
Tell the patient, confirm where to press and use safe posture = Pressure is directed, gentle and explained.
Push hard with straight arms until the scope moves = This can injure you both.
Refuse, as it is never allowed = It is a recognised technique when trained and directed.

You feel firm resistance and the patient cries out.
Release and say "Resistance and pain. Please stop" = Pain with resistance is a warning.
Press harder for one more try = Risk of perforation or injury.
Ask the patient to hold their breath = Does not address the cause.

The endoscopist wants to turn the patient onto their back.
Count aloud, move together and protect the scope and lines = Safe handling for all.
Pull the patient by the arm = Unsafe for skin, shoulder and staff.
Let the drowsy patient turn alone = Risk of a fall.

A 9 mm polyp is found. A snare is requested.
Repeat the type and size, check expiry, test it, then hand it over = Checks before the pack is used.
Open two sizes to be ready = Wasteful and confusing.
Pass the one already on the trolley = It may be the wrong size or used.

The polyp is retrieved. The next patient is waiting.
Label the pot at the side of the patient, with site, size and pieces = Label straight away, before anything else.
Put it with the last pot and label later = This is how mix-ups happen.
Ask someone in the office to print labels after lunch = Same risk.`)});

add('s-peg','PEG insertion: stop or go',P,'2.15','path','You are preparing for a PEG insertion.',{stages:st(`
The patient has dementia. The form is signed by a relative "on their behalf".
Stop and ask for a capacity assessment and lawful best-interests decision = A relative cannot consent for an adult unless they have legal authority.
Carry on, the family agree = Agreement by family is not consent.
Ask the patient to add an initial = This does not fix the problem.

This is sorted out. The chart shows no antibiotic decision.
Raise it in the team brief before starting = Prophylaxis is a prescribed, timed decision.
Give the usual antibiotic from stock = It needs a prescription and allergy check.
Assume the ward did it = Check.

During the procedure there is no clear light seen through the abdominal wall.
Say it aloud. The site is not confirmed = Poor transillumination may mean bowel in the way.
Mark a spot by guesswork = Risk of injury to bowel.
Turn the lights on to help = This makes it harder to see.

The tube is in. What do you record?
Type, size, batch, length at the skin, position and time = The next team depends on this.
"PEG done" = Not enough.
Only the size = Incomplete.

Three hours later there is pain when feed starts, and leaking.
Stop the feed at once and call for urgent senior advice = This is a red flag after gastrostomy.
Slow the feed and give pain relief = Harm may continue.
Flush with more water = Not until reviewed.`)});

add('s-radiation','Radiation and ERCP room check',K,'2.19','sort','X-ray is about to be used. Sort each finding.',{buckets:['Safe to start','Stop and fix'],items:()=>pick(so(`
Everyone in the room has a lead apron and thyroid shield|0|Good protection. Check aprons for cracks as scheduled.
Dose badges worn as the radiation supervisor directs|0|Dose is monitored.
The warning light is on and the doors are closed|0|Access is controlled.
Pregnancy status checked and recorded under local rules|0|This is required before exposure when relevant.
The assistant stands behind the screen when not needed near the patient|0|Distance and shielding reduce dose.
Contrast allergy question left blank|1|Ask and record before contrast is used.
A visitor stands in the doorway without protection|1|Remove them before exposure.
A lead apron is folded over a chair|1|Folding cracks the lining. Inspect it and hang it up.
The scope's elevator recess has not been checked|1|A duodenoscope needs model-specific checks before use.
Nobody has named the person who may operate the X-ray|1|Only trained, entitled people may do this.`),8)});

add('s-esu','Electrosurgical unit',K,'4.10','id3','Find the parts, then check the patient, plate and settings before use.',{kind:'esu',parts:[['Generator','Makes high-frequency current'],['Settings screen','Read the settings aloud'],['Instrument sockets','The active instrument connects here'],['Return electrode socket','The return pad connects here'],['Foot pedal','Yellow for cut, blue for coagulation on many units'],['Return electrode','Whole contact on clean, dry, well-supplied muscle'],['Argon gas cylinder','Used only with argon plasma']]});

add('s-pou','Bedside cleaning in order',D,'3.6','order','The scope has just been taken out of the patient. Put the steps in a safe order. The exact fluids and volumes come from the scope\'s own instructions.',{steps:li(`
Keep the scope connected and check the instructions for this model
Wipe the insertion tube with a fresh cloth and the approved solution
Suck solution through the suction channel, then air
Flush the air, water and auxiliary channels with the correct adaptor
Look for damage and visible soil
Disconnect the scope and remove valves, keeping them with it
Put on any cap needed, place it in a lined tray and cover it as used
Record the scope, patient, time and your name
Take it to the dirty side without delay`),why:'Soil starts to dry within minutes. Cleaning begins beside the patient, before the scope is disconnected.'});

add('s-leak','Leak test',D,'3.8','path','You have a used colonoscope on the dirty side.',{stages:st(`
What must happen before the scope goes into detergent?
A leak test, as the scope's instructions describe = Fluid must not enter a leaking scope.
A cycle in the washer = Leak test and manual clean come first.
A visual check only = Small leaks cannot be seen.

You connect the leak tester. Before immersion, what do you check?
The tester works, pressure holds and the correct caps are fitted = A faulty tester gives false comfort.
The water is hot = Follow the solution temperature in the instructions.
Nothing else = Always confirm that the tester works.

The scope is under water. What helps to show a hidden leak?
Move the angulation wheels and bend the tip slowly = Some leaks open only when the rubber moves.
Shake the scope hard = This may damage it.
Look at the connector only = Check the full length.

A steady line of bubbles rises from the bending section.
Remove the scope while it is still pressurised, then hold and label it = Keeping the pressure on stops fluid entering.
Release the pressure under water = This lets water in.
Ignore it, as the washer tests again = A failed test stops the process.

What happens next?
Tell the lead, log it and ask for repair with contamination status stated = The repairer must know it has not been decontaminated.
Glue the hole = Repairs are for authorised engineers.
Return it to the cabinet with a note = A scope that failed must not sit with clean ones.`)});

add('s-decon-order','The full decontamination journey',D,'3.9','order','Put the whole journey in order.',{steps:li(`
Bedside wipe and flush
Covered transport marked as used
Record receipt on the dirty side
Leak test
Take apart removable parts
Manual clean and brush every channel that can be brushed
Rinse and inspect with light and magnification
Connect to the washer with the right connectors
Run a validated cycle and check that it passed
Dry and store, or use within the validated time
Check release record and match the scope to the patient`),why:'Each step makes the next one possible. A washer cannot correct a poor manual clean.'});

add('s-release','Release or quarantine?',D,'3.11','sort','Six scopes wait on the clean side. The records change each time.',{buckets:['Release','Quarantine and escalate'],items:()=>pick(so(`
Cycle passed, leak test passed, printout signed, stored 20 hours in a cabinet validated for 72 hours|0|Every link is present and in time.
Cycle passed, all channels connected, used straight after processing within the local limit|0|A complete record within the validated time.
Cycle passed, dry, sealed carrier intact, release name and time recorded|0|Complete.
Cycle passed, scope serial matches label, valves tracked with it|0|Complete.
Cycle finished with a flow warning on channel 2|1|A channel may not have been disinfected. Finished is not the same as passed.
Cycle passed, but there is no manual clean record|1|A pass cannot prove that cleaning came first.
Cycle passed, brown mark seen near the lens|1|Visible soil overrides any printout.
Cycle passed, scope serial on the label is different|1|The record belongs to another scope.
Cycle passed, stored beyond the validated time|1|It must be reprocessed.
The printer jammed and nobody can show the result|1|No proof, no release.
Cycle passed, yesterday's rinse water result is over the action limit|1|Water failure can recontaminate the scope. Get the decision of the decontamination lead.`),8)});

add('s-water','Final rinse water report',D,'3.12','flag','Read this made-up monthly water file for one washer. Mark four entries that need action. Limits come from your local policy and HTM 01-06.',{rows:fl(`
Week 1 total count|Below 1 cfu per 100 ml
Week 2 total count|6 cfu per 100 ml, trend noted
Week 3 total count|Sample not taken, no reason given|A missed test is a gap in assurance.
Week 4 total count|140 cfu per 100 ml. Filed with no comment|A high count needs an immediate risk assessment and action.
Pseudomonas aeruginosa|Detected. Washer still in use|This organism in rinse water calls for urgent advice from microbiology and the decontamination lead.
Filter change|Done on schedule, batch recorded
Self-disinfection cycle|Completed daily, records attached
Sampling method|Sampler trained, chilled transport, time recorded
Trend review|"Will look at it at year end"|Trends are reviewed as results arrive.`)});

add('s-cabinet','Drying cabinet alarm',D,'3.13','path','It is 7 am. The storage cabinet shows an air-flow alarm that started at 2 am.',{stages:st(`
Eight scopes are inside. The first list starts at 8.
Hold all eight and call the decontamination lead = Storage time cannot be assured without air flow.
Use the scopes at the front = All are affected.
Silence the alarm = That does not make them safe.

What does the lead need from you?
The alarm time, scopes inside, time each went in and the maker's advice = Facts for a decision.
Your best guess = Give data.
A new cabinet = Later, perhaps.

The maker's instructions say that storage is void if air flow stops for more than one hour.
Reprocess all affected scopes before use = Follow the validated limit.
Wipe the outside only = The channels are the risk.
Use them for lower-risk patients = No patient should get a scope that is not assured.

Lists will be delayed. What do you do?
Tell the nurse in charge, reorder the list and tell patients honestly = Plan openly.
Say nothing and hope = Hidden delay becomes pressure.
Borrow scopes with no records = This creates a second gap.

How is this closed?
Fault repaired, cabinet tested, incident logged and alarm response reviewed = Ask why nobody was told at 2 am.
Alarm volume turned down = Unsafe.
Note in the diary = Not enough.`)});

add('s-trace','Missing link: traceability',D,'3.14','sort','Check each made-up record before use. Can you prove the whole journey?',{buckets:['Complete, can be used','Broken link, hold'],items:()=>{const f=[['no leak test result','The leak test must be recorded for every use.'],['operator name missing','The person who cleaned it must be known.'],['cycle number belongs to another day','The record does not match the cycle.'],['no release signature','Nobody has taken responsibility for release.'],['two scopes with the same serial number','One is wrong. Check both against the scope itself.'],['no storage time','Without the time you cannot show that it is in date.'],['valves not matched to the scope','Valves stay with their scope as a set, following local policy.']];const n=()=>1000+Math.random()*8999|0;return pick([...pick(f,4).map(([a,b])=>[`Scope ${n()}: clean, wash and patient recorded, but ${a}`,1,b]),...[0,1,2,3].map(()=>[`Scope ${n()}: leak test, manual clean, cycle ${n()} pass, storage, release and valves all recorded`,0,'Every link is present.'])],8)}});

add('s-lookback','Look-back: who was exposed?',D,'3.14','sort','A washer failed its test today. The last good test was at 14:00 on Tuesday. Decide which patients are in the look-back.',{buckets:['Include','Not in this look-back'],items:()=>pick(so(`
Tuesday 11:00, patient P1, scope washed in washer A at 09:30|1|The scope was washed before the last good test.
Tuesday 16:00, patient P2, scope washed in washer A at 14:45|0|Washed after the last good test in the failed machine.
Wednesday 09:00, patient P3, scope washed in washer A at 17:10 on Tuesday|0|Washed in the window of doubt.
Wednesday 10:00, patient P4, scope washed in washer B|1|A different washer with its own passed tests.
Wednesday 13:00, patient P5, scope washed in washer A at 10:20|0|Washed in the window of doubt.
Thursday 09:00, patient P6, washer not recorded|0|Unknown must be treated as exposed until proven otherwise.
Thursday 11:00, patient P7, single-use sterile scope|1|This scope was never in the washer.
Thursday 12:00, patient P8, scope washed in washer A at 08:15|0|Washed in the window of doubt.`),8)});

add('s-spill','Chemical spill',D,'3.15','order','A container of disinfectant concentrate has split on the dirty side. Put the response in order.',{steps:li(`
Shout a warning and move people away
Give first aid to anyone splashed and call for help
Open ventilation or leave, and close off the area
Read the safety data sheet and spill plan
Put on the protection it names
Contain the spill with the correct kit
Dispose of the waste as chemical waste
Clean, ventilate and confirm that it is safe to return
Report, restock the kit and find the cause`),why:'People first. Nobody goes back in until they know the chemical and have the right protection.'});

add('s-ppe','PPE for the task',D,'3.4','sort','Match the protection to the task. Local risk assessment always decides.',{buckets:['Long gloves, gown and full face shield','Gloves and apron','Clean hands only'],items:()=>so(`
Brushing channels in the sink|0|High splash risk to eyes, face and arms.
Emptying a full suction canister|0|Splash risk with body fluid.
Changing a leaking detergent container|0|Chemical splash. Check the data sheet too.
Wiping the scope at the bedside|1|Contact with body fluid. Add eye protection if there is splash risk.
Removing the used linen|1|Contact with body fluid.
Emptying the general waste after gloves off|2|Clean hands before and after. Use gloves if it is contaminated.
Entering data at the clean computer|2|Never touch it with dirty gloves.
Handling a released scope in its clean tray|2|Clean hands, and gloves only as local policy says. Never used gloves.`)});

add('s-rooms','Clean the room between patients',D,'3.16','order','Put the turnover clean in order.',{steps:li(`
Check that the patient, specimens and used scope have left safely
Clean your hands and put on protection
Remove sharps, waste and linen safely
Deal with any blood or body fluid spill first
Clean from high to low and clean to dirty
Clean touch points: trolley rails, buttons, keyboard, pedals
Leave disinfectant wet for the full contact time
Remove protection and clean your hands
Restock, check equipment and sign the record`),why:'Spills first, then clean to dirty. Contact time is part of the clean, not an extra.'});

add('s-asset','Equipment record check',K,'4.1','flag','Check this made-up washer record before it goes back in service. Mark five gaps.',{rows:fl(`
Asset number|EN-0417, matches the plate
Model on plate|Different from the manual filed with it|The manual must be for the exact model and version.
Serial number|Matches the plate
Software version|Not known|Settings and menus depend on software.
Last service|Eleven months ago, report on file, passed
Next service due|Last week|It is overdue. Hold until the equipment lead decides.
Annual validation|Report attached, two failures, no action recorded|A failure without action is not assurance.
Safety notices|Register checked last month, one notice open for this model|An open safety notice needs a named owner and action.
Trained users|Six names, dates within one year
Loan status|Owned by the department`)});

add('s-fsn','A safety notice arrives',K,'4.12','path','An urgent maker\'s safety notice arrives about a duodenoscope model you may own.',{stages:st(`
What is the first step?
Check the notice against your asset register: model and serial numbers = You must know whether you are affected.
File it for the next meeting = It says urgent.
Email it to everyone with no comment = No one will own it.

Two of your scopes match.
Name an owner and decide with the leads whether they stay in use = One accountable person, a recorded decision.
Carry on, since they look fine = The fault may not be visible.
Send them away without a record = You would lose traceability.

The notice asks for staff retraining and a new manual.
Replace the old manual everywhere and record who has been trained = Old copies must be removed.
Pin the new manual over the old = The old copy could still be used.
Ask staff to read it at home = No proof of competence.

The notice asks for a reply form.
Send it by the date and keep a copy = The maker must know that you received it.
Ignore it, the hospital's safety office will do it = Confirm who does it.
Reply after the next audit = Too late.

When can you close the action?
When scopes, manuals, training and any patient follow-up are proven complete = Evidence, not intention.
When the email is read = No.
When nobody has complained = No.`)});

add('s-evidence','Is this evidence good enough?',L,'5.4','sort','Judge each piece of evidence as an inspector would.',{buckets:['Strong','Weak, improve it','Not evidence'],items:()=>pick(so(`
Audit of 40 records with actions, owners and a re-audit showing change|0|It shows a full improvement cycle.
Signed policy, in date, with a log of who has read it|0|Current, approved and shared.
Observed competence record with assessor, date and critical steps|0|It shows real practice.
Water test trend with action taken for each result over the limit|0|Results and response.
Policy that expired five months ago|1|Update, approve and share it.
Training list with no dates|1|Dates and assessor are needed.
Meeting minutes with the same action open for a year|1|Show who owns it and why it is late.
Patient survey with no summary or changes|1|Show what you learned and changed.
"We always do that," says the manager|2|A statement needs proof.
A brochure from a scope maker|2|It is not your policy, training record or manual.
Completion certificate with no practical assessment|2|It shows learning only, not competence.`),9)});

const F=st(`
The screen is black at the start. The tower has power.
Check input, cable and scope connection as the quick guide says, before the patient is sedated = Simple user checks first, with no patient at risk.
Take the lid off the processor = Never open equipment.
Hit the monitor = No.

The picture vanishes in the middle of a polypectomy.
Say "Picture lost, please hold still", then use the backup plan = No blind movement. Tell the team.
Tell the endoscopist to pull out quickly = Withdrawal without vision may cause harm unless directed.
Restart the tower without a word = The team must know.

Suction is weak and the patient is vomiting.
Switch to the backup suction at once, then find the fault = Airway first.
Clean the canister = It takes too long.
Wait for biomedical engineering = Too late for the patient.

The picture is suddenly very red with no detail.
Say that it may be against the wall or in blood, and flush under direction = Think of the patient and the view before the machine.
Change the colour settings = This may hide bleeding.
Ignore it = Not safe.

The processor smells of burning.
Make the patient safe, turn off, unplug if safe, quarantine and call for help = Fire and shock risk.
Carry on and finish the list = No.
Spray it with water = Never on electrical equipment.

Air and water do not work before a case.
Check the valve, bottle, tubing and pump switch. If it is not fixed, swap the scope = User checks, then replace.
Poke the nozzle with a pin = This damages the nozzle.
Use it anyway = Lens washing and inflation are essential.

The angulation wheel feels loose and the tip is not bending fully.
Do not use it. Label it, log it and send it for repair = A tip that will not straighten may injure.
Tighten it with pliers = Never.
Use it for short cases only = No.

An alarm sounds on the generator: return electrode fault.
Stop, do not activate, and check plate contact and cable. Replace if needed = The alarm protects against burns.
Turn up the power = Dangerous.
Hold the plate on with your hand = No.

The patient's name on the screen is the last patient.
Stop and correct the identity before any image is stored = Images in the wrong record can cause harm.
Fix it later = It may be forgotten.
Take a photo of the screen = Not a fix, and a privacy risk.

A new model has replaced your usual tower on loan.
Do not use it until identity, manual, safety check and training are confirmed = Loan equipment needs the same checks.
Use it, they are all the same = They are not.
Ask the company driver to train you = Training must be by a qualified person.`);
add('s-faults','Equipment fault drill',K,'4.12','path','Six faults, drawn at random. Keep the patient safe first, then do simple user checks, then hold and report.',{stages:()=>pick(F,6)});

add('s-stock','Stock check',L,'6.9','sort','Use the numbers. Decide what to do with each item. They change each time.',{buckets:['Order now','Enough','Remove from use'],items:()=>['Snares 10 mm','Clips','Biopsy forceps','Banding sets','Injection needles','Return electrodes','Mouthguards','Dilatation balloons'].map((n,i)=>{const u=4+Math.random()*12|0,l=2+Math.random()*3|0;const t=i<3?0:i<6?1:2,h=t===0?Math.max(1,u*l-(1+Math.random()*u|0)):u*l+u*(2+Math.random()*3|0);return[`${n}: ${h} on the shelf, ${u} used each week, ${l} weeks to arrive${t===2?', expired last month':', in date'}`,t,t===0?`You need ${u*l} to last until delivery and have ${h}.`:t===1?`You need ${u*l} for the wait and have ${h}.`:'Expired stock must be removed and recorded, then replaced.']}).sort(()=>Math.random()-.5)});

add('s-inspector','Meet the inspector',L,'5.5','path','An inspector stops you in the corridor. Choose the answer that is honest, specific and backed by evidence.',{stages:st(`
"How do you know this scope is safe to use?"
"I match the serial number, check the passed cycle and storage time, then look at it" = Specific, and you can show it.
"The decontamination team always do a good job" = Trust is not evidence.
"The light on the cabinet is green" = Only one part of the story.

"What would you do if the cycle had failed?"
"Hold it, tell the lead, check earlier scopes and record it" = It covers action, escalation and learning.
"Run it again and hope it passes" = You must find out why.
"That has never happened here" = Not believable, and not an answer.

"How do you know that you are competent?"
"I was assessed in March for these tasks. I still need supervision for banding" = Honest about limits.
"I have worked here for 15 years" = Time is not proof.
"I did the online course" = Learning is not competence.

"What changed after your last incident?"
"We mislabelled a pot. We now label at the bedside, and the re-audit was 40 out of 40" = An event, a change and a result.
"We were all told to be more careful" = Weak action.
"I do not know of any incidents" = Suggests poor sharing.

You do not know the answer to the last question.
"I am not sure. I would check this policy and ask our lead. Shall I show you?" = Honest and shows the route to the answer.
Make up something that sounds right = This can be checked.
Say nothing and walk off = Not helpful.`)});

add('s-manager','A manager\'s Monday',L,'6.1','path','You are in charge today. Every choice affects safety, people and the list.',{stages:st(`
7:30. One washer is down, two nurses are off sick and there are four full lists.
Hold a short huddle, match lists to safe staffing and scopes, and reduce activity = Safe capacity decides the lists.
Run everything and ask people to work faster = This moves risk to patients.
Cancel the whole day without review = Urgent patients may be harmed.

9:00. An urgent cancer-pathway patient is on a list you may cut.
Review by clinical urgency with the lead and keep that slot = Priority by need.
Cut the last patients on each list = Order is not urgency.
Leave the choice to reception = It needs a clinical decision.

11:00. A consultant wants a nurse who is not signed off to assist a complex case.
Say no, explain the risk and offer a safe alternative = Competence is not negotiable.
Agree just this once = That is how harm happens.
Let the nurse decide alone = Your job is to protect them.

14:00. A supplier offers a loan washer today.
Accept only after identity, validation, manual, water and training checks = Loan equipment is not exempt.
Plug it in to catch up = No assurance.
Refuse all loans for ever = It may be useful once it has been checked.

17:00. The day ends.
Record delays, tell patients affected, thank the team and update the risk register = Close the loop.
Go home, it is over = Learning is lost.
Send an email naming who was off sick = Unfair and private.`)});

add('s-rota','Build a safe rota',L,'6.3','rota','Fill each role for the morning. Each person can be in one place only, and must be signed off for the role.',{});

add('s-conflict','The rushed list',L,'6.14','path','Two colleagues argue in the corridor. A nurse says, "He rolled his eyes when I asked for the checklist."',{stages:st(`
What do you do first?
Move it to a private space and check that patients are safe = Dignity and safety first.
Tell them both to grow up = It shames people.
Walk past = Silence allows it to go on.

The nurse is upset. How do you start?
"Tell me what happened and what you need" = Listen before judging.
"Are you sure you are not being sensitive?" = It dismisses the concern.
"I will sort him out" = You have not heard both sides.

You meet the doctor. What do you say?
"When the checklist was brushed off, the team felt unable to speak. What was happening?" = Behaviour, effect and an open question.
"Everyone says you are rude" = Vague and hostile.
"The nurse complained about you" = It puts the nurse at risk.

He says that the list was running late.
Agree the checklist is never optional, and look at the list timing together = Hold the standard and fix the cause.
Accept skipping it on busy days = Unsafe.
Threaten to report him to the regulator = Out of proportion as a first step.

What follows?
Check on both, record actions, and watch for a pattern = Follow-up shows that it matters.
Consider it closed = You will not know if it worked.
Tell the story at the staff meeting = It breaks confidence.`)});

add('s-incident','Investigate an incident',L,'6.15','order','A patient was given another patient\'s leaflet and report. Put the response in order.',{steps:li(`
Make sure both patients are safe and have the right information
Tell the nurse in charge and preserve the facts
Tell the patients what happened and say sorry
Report the incident and the data breach the same day
Talk with the staff involved, with support, not blame
Map what happened and compare it with normal work
Find the system causes
Agree strong actions with owners and dates
Check later that the change worked and share the learning`),why:'Care and honesty first, then learning. Asking "who?" stops learning. Asking "how did this make sense at the time?" starts it.'});

add('s-continuity','Water supply failure',L,'6.20','path','At 10 am the building loses its water supply. Two procedures are under way.',{stages:st(`
What is the first priority?
Finish or stop the current procedures safely = People already in the room come first.
Call all patients due tomorrow = Later.
Refill the bottles from a kitchen tap = Never.

Six used scopes are waiting. The washers cannot run.
Start the bedside clean, log times and ask the lead about the delayed-cleaning process = Time matters. The maker's limit applies.
Leave them in the sink until water is back = Soil will dry.
Wipe them and put them in the cabinet = They are contaminated.

There are three processed scopes in date. Eight patients are waiting.
Give them to the most urgent patients after clinical review = Use the limited supply by need.
First come, first served = Not based on need.
Share scopes between patients = Never.

How do you tell the patients?
Say what has happened, what it means and when they will hear from you = Clear, honest and with a date.
Say that the doctor is ill = Untrue.
Ask reception to deal with it = Give them facts and support.

Water returns at 3 pm. When do you restart?
After the water, washers and first cycles are checked and released by the leads = Pipes and filters may be affected.
At once = No assurance.
Next week = Not based on evidence.`)});
EA.sims=S;EA.simIds=S.map(s=>s.id);EA.simStages=st;
})();
