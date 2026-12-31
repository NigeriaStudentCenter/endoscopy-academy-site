// Longer second options, so that the right answer cannot be guessed from its length. One line per stage; "-" keeps the original.
(()=>{const H={
's-consent':`Explain that the form is already signed, so the procedure can go ahead
Accept the partner's view, because they know the patient well
Hold the patient's hand and say that it is nearly finished
Suggest a sedative now, so the patient settles and can finish
Finish the last few centimetres first, since they are nearly there`,
's-safeguard':`Ask the relative directly how the bruises on the arms happened
Promise that whatever they say will stay just between the two of you
Whether they would like photographs taken of the bruises today
All the staff on the list, so that everyone can watch out
Your own opinion of what probably happened and who is to blame`,
's-reversal':`Go to fetch the reversal agent yourself and come straight back
Draw up both reversal agents now so that you save some time later
Move them to the discharge lounge, as they are talking
Let them sleep it off, as the reversal agent has already been given
Say nothing more, because the patient came to no lasting harm`,
's-oversedation':`Keep watching closely and act as soon as the saturation alarm sounds
Change the sampling line first, then wait for a better waveform to appear
Shake the patient and repeat their name for a full minute first
Put on a simple oxygen mask and wait for the team to arrive
Restart the procedure now, because the patient has woken up properly`,
's-vasovagal':`Raise the head of the trolley and ask the patient to breathe slowly
Sit them up so that they can breathe more easily
Give atropine from the emergency drawer straight away, as the pulse is slow
Say yes at once, because the numbers are back to normal now`,
's-anaphylaxis':`Wait a few minutes for a rash, to confirm the diagnosis
Remove the cannula so that no more drug can enter
A steroid through the drip, followed by an antihistamine
Help them to walk to recovery, where there is more space and staff
Wait fifteen minutes to judge the effect of the first dose properly
Send them home with an escort in an hour if they feel completely well`,
's-bleed':`Find the banding set first, since varices are the most likely cause of this
Send a routine blood sample, then wait for advice from the laboratory
Prepare biopsy forceps only, and wait to be asked for anything else
Fire each band as soon as you see red, to save precious time
Move to recovery with a support worker once the vital signs look normal`,
's-perforation':`Explain that wind pain is normal after this procedure and will soon pass
Give the tea but not the toast
"Sorry to bother you, are you busy at the moment or not?"
Discharge papers, a leaflet and the number for the ward to ring
Tell the family that everything went well and that this is only routine`,
's-sbar':`"Hi, it is only a quick one about a patient of yours who had a scope this morning"
"Seventy years old, likes gardening, very pleasant, came with a daughter"
"The pressure has gone a bit funny and they do not look quite right"
"Let me know what you think about it when you are next free"
Thank them politely and hang up quickly so that they can get going`,
's-handover':`"Thanks, I will read the notes once I have settled the patient in"
The property bag, the escort's name and the leaflet
Whether the patient liked the sedation and would have it again
"Great, well done. I will let the patient know they are all gone"
A signature on the form, with questions sent by email later`,
's-colon':`Push hard with straight arms until you feel the scope move forward
Press a little harder for one more try, as the scope may be nearly through
Pull the patient over by the arm while someone holds the scope
Open two different sizes, so that you are ready for either choice
Put it with the last pot and label both of them together after this list`,
's-peg':`Carry on, because the family know the patient and they all agree with it
Give the usual antibiotic from stock, as every patient has it
Mark the most likely spot and carry on with care
"PEG inserted without problems, patient comfortable, to be reviewed on the ward"
Slow the feed down, give some pain relief and check again in an hour`,
's-leak':`A full cycle in the washer, which has its own leak test
The water is hot, the sink is full and the timer has been set
Shake the scope firmly under the water to free any trapped bubbles
Release the pressure while it is under water, then lift it out to dry
Seal the hole with approved glue, then repeat the leak test to confirm it`,
's-cabinet':`Use the scopes at the front first, since they went in last
Your best guess of when the alarm began, so that work can go on
Wipe the outside again and use them first
Say nothing yet, because the delay may not be noticed by the patients
Alarm volume turned down, a note in the diary and the engineer thanked`,
's-fsn':`File it so that it can be discussed at the next governance meeting
Carry on using them for now, since both scopes look fine and work well
Pin the new manual up next to the old one so that both can be read
Leave it, because the safety office will do it
When everyone has confirmed that they opened and read the email about the notice`,
's-inspector':`"The decontamination team are very experienced and they always do a good job here"
"Run it again, and carry on as normal if it passes the second time"
"I have worked here for fifteen years and I trained most of the team myself"
"We were all reminded at the team meeting to be more careful with labels from now on"
Give the answer that sounds most likely, because hesitation looks bad to an inspector`,
's-manager':`Run every list and ask people to work faster, as patients have waited a long time
Cut the last patients on each list, because that is the fairest way for everyone
Agree just this once, because the consultant will be there with them
Plug it in now to catch up, and complete the paperwork at the end of the week
Email the whole team to explain the delays and name the two who were off sick`,
's-conflict':`Tell them both to behave like adults in front of patients
"Are you sure that you are not being a little sensitive about this?"
"The nurse has complained about you, and other people have said the same thing before"
Accept skipping it on very busy days, as long as the notes are complete
Consider it closed, since both have now had a chance to speak`,
's-continuity':`Call all of tomorrow's patients to warn them
Leave them soaking in the sink with detergent until the water supply comes back on
Take patients in the order they arrived, which is fairest
Say that the doctor has been taken ill and that they will get a letter in the post
At once, as long as the taps run clear and the washers start normally again`};
for(const s of EA.sims){if(!H[s.id])continue;H[s.id].split('\n').forEach((t,i)=>{if(t!=='-'&&s.stages[i])s.stages[i].o[1][0]=t})}
const F=EA.sims.find(s=>s.id==='s-faults'),old=F.stages,X=['Take the lid off the processor and check that the cables inside are tight','Ask the endoscopist to pull the scope out as quickly as possible','Change and clean the suction canister while someone holds the patient','Change the colour settings on the processor until the picture looks normal again','Carry on until the end of this list, then report the smell to engineering','Clear the nozzle gently with a fine pin, then test it again in a bowl','Tighten the wheel with pliers, then check that the tip bends fully again','Turn up the power slightly and try again while watching the patient plate closely','Finish the case, then move the images to the right record afterwards','Use it with care, since towers from the same maker all work in the same way'];
let all=null;F.stages=()=>{const r=old();r.forEach(st=>{const k=F.key(st.say);if(k>=0)st.o[1][0]=X[k]});return r};
const K=['The screen is black','The picture vanishes','Suction is weak','The picture is suddenly','The processor smells','Air and water','The angulation wheel','An alarm sounds','The patient\'s name','A new model'];F.key=t=>K.findIndex(k=>t.startsWith(k));
})();
// The same fix for the patient cases
(()=>{const H=`1=Carry on for now, because they look senior and somebody must have let them in
2=Try it on your own, slowly, so that you do not hold up the list
4=Agree this once, as the team know each other and are already running late
5=Reassure the patient that this is common and carry on
6=Ask about iron tablets and wait to see whether it happens again later
7=Give paracetamol for the fever and check the temperature again in an hour
8=Give more laxative and explain that it often takes a little longer to work
9=Ask the endoscopist to pull the scope out quickly while you restart the whole tower
10=Use it today, because the picture is good and it fits the connector perfectly
12=Carry on and change the name at the end, before the report is printed
13=Proceed as planned and put on extra clips
15=Thank the son for helping, and continue as long as the patient nods
16=Offer sweet tea and ask them to sit quietly until their turn comes
17=Tell the recovery nurse about it later, so that they can watch more closely
18=Hold the hand gently down and tell the patient that it is nearly finished
20=Offer sips of water and encourage gentle walking
21=Offer a bowl, move them up the list and return when the next patient is ready
23=Believe what the patient says and carry on
24=Change the number on the report so that both of the records agree
25=Encourage walking and hot peppermint water to help the trapped wind to pass
28=Wait, because the saturation is still normal and they had only a small dose
29=Replace the sampling line first, then see whether the trace returns
30=Draw up the dose, as the endoscopist is responsible for the decision
31=Go quickly, because it only takes one minute and the monitor will alarm
32=Let them rest, because everybody is tired after sedation and reversal
33=Send them with the driver, who can ring if they are worried
36=Accept it, because the patient is an adult and knows their own home situation
37=Process it as usual, but choose the longest cycle on the washer
41=Move the clean tray to another shelf and wipe both surfaces down well
42=Send it now and tell the laboratory about the mistake by phone later on
44=Estimate the values from the monitor trend, so that the record is complete
45=Ask about it kindly in front of the escort, so nothing is hidden
47=Leave it until Monday, when the equipment lead is back at work
49=Date the form for last month, since the nurse has the skill anyway
50=Present the 95 percent score and explain that the open actions are minor`;
H.split('\n').forEach(x=>{const i=x.indexOf('='),c=EA.scenarios.find(c=>c.id==='c'+x.slice(0,i));c.opts[1]=x.slice(i+1)})})();
