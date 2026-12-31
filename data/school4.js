// status: seen = Claude opened the document; page = manufacturer page reachable; request = must be requested
EA.equipment=[
['olympus-x1','Olympus','EVIS X1','CV-1500','Video system centre (processor and light source in one unit)','Very high','tower'],
['olympus-cv190','Olympus','EVIS EXERA III','CV-190','Video system centre','Very high','tower'],
['olympus-clv190','Olympus','Xenon light source','CLV-190','Light source for EVIS EXERA III','Very high','tower'],
['olympus-gifhq190','Olympus','Gastroscope','GIF-HQ190','Upper GI video endoscope','Very high','scope'],
['olympus-cfhq190','Olympus','Colonoscope','CF-HQ190 series','Lower GI video endoscope','Very high','scope'],
['olympus-pcfh190','Olympus','Slim colonoscope','PCF-H190 series','Slimmer lower GI endoscope','High','scope'],
['olympus-gif1100','Olympus','Gastroscope','GIF-1100 series','Upper GI endoscope for EVIS X1','High','scope'],
['olympus-cfhq1100','Olympus','Colonoscope','CF-HQ1100 series','Lower GI endoscope for EVIS X1','High','scope'],
['olympus-tjfq190v','Olympus','Duodenoscope','TJF-Q190V','Side-viewing scope for ERCP','Specialist','duod'],
['olympus-gfuct','Olympus','Ultrasound endoscope','GF-UCT series','Linear echoendoscope','Specialist','duod'],
['olympus-ucr','Olympus','CO2 insufflator','UCR','Endoscopic CO2 regulation unit','High','co2'],
['olympus-ofp2','Olympus','Flushing pump','OFP-2','Water irrigation pump','High','pump'],
['olympus-esg300','Olympus','Electrosurgical generator','ESG-300','Electrosurgical unit','Specialist','esu'],
['fuji-vp7000','Fujifilm','ELUXEO processor','VP-7000','Video processor','High','tower'],
['fuji-bl7000','Fujifilm','ELUXEO light source','BL-7000','LED light source','High','tower'],
['fuji-eg760','Fujifilm','Gastroscope','EG-760 series','Upper GI endoscope','High','scope'],
['fuji-ec760','Fujifilm','Colonoscope','EC-760 series','Lower GI endoscope','High','scope'],
['fuji-ed580','Fujifilm','Duodenoscope','ED-580 series','Side-viewing scope','Specialist','duod'],
['fuji-eg580ut','Fujifilm','Ultrasound endoscope','EG-580UT','Linear echoendoscope','Specialist','duod'],
['fuji-dbe','Fujifilm','Double-balloon system','DBE and PB series controller','Deep enteroscopy','Specialist','pump'],
['pentax-inspira','PENTAX Medical','INSPIRA','EPK-i8020c','Video processor','High','tower'],
['pentax-optivista','PENTAX Medical','OPTIVISTA','EPK-i7010','Video processor','High','tower'],
['pentax-defina','PENTAX Medical','DEFINA','EPK-3000','Video processor','Medium','tower'],
['pentax-i10','PENTAX Medical','Gastroscopes and colonoscopes','i10 series','Video endoscopes','High','scope'],
['pentax-i20c','PENTAX Medical','Gastroscopes','i20c series','Video endoscopes','High','scope'],
['pentax-dec','PENTAX Medical','Duodenoscope','DEC series','Side-viewing scope','Specialist','duod'],
['steris-advplus','STERIS','MEDIVATORS ADVANTAGE PLUS','Manual 4007235','Automated endoscope reprocessor','High','ewd'],
['steris-enspire','STERIS','enspire 3000 Series','Manual 110/49737','Cleaning and liquid chemical sterilant processing system','High','ewd'],
['steris-rapidaer','STERIS','MEDIVATORS RAPIDAER','To confirm','Automated endoscope reprocessor','Medium','ewd'],
['getinge-edflow','Getinge','ED-FLOW','To confirm','Automated endoscope reprocessor','High','ewd'],
['olympus-etd','Olympus','ETD series','To confirm','Endoscope washer-disinfector','High','ewd'],
['wassenburg-wd','Wassenburg','WD series','To confirm','Endoscope washer-disinfector','Medium','ewd'],
['soluscope','Soluscope','Endoscope reprocessors','To confirm','Endoscope washer-disinfector','Medium','ewd'],
['steelco','Steelco','Endoscope washer-disinfectors','To confirm','Endoscope washer-disinfector','Medium','ewd'],
['cabinet','Several makers','Drying and storage cabinets','To confirm','Controlled environment storage','High','cabinet'],
['erbe-vio3','ERBE','VIO 3','80115-501','Electrosurgical unit','Specialist','esu'],
['erbe-vio300d','ERBE','VIO 300 D','To confirm','Electrosurgical unit','Specialist','esu'],
['erbe-apc3','ERBE','APC 3 and APC 2','To confirm','Argon plasma coagulation','Specialist','esu'],
['accessories','Boston Scientific and Cook Medical','Therapeutic accessories','By product code','Snares, clips, stents, needles','High','esu'],
['monitor','Philips, GE HealthCare, Mindray','Patient monitors and capnography','To confirm','Patient monitoring','High','monitor'],
['support','Several makers','Suction, oxygen, infusion pumps, syringe drivers','To confirm','Supporting equipment','High','pump'],
['emergency','Several makers','Defibrillator and emergency trolley','To confirm','Emergency equipment','Very high','trolley']
].map(a=>({id:a[0],maker:a[1],name:a[2],model:a[3],what:a[4],pri:a[5],sim:a[6]}));

EA.manuals=[
// eq ids, title, ref, revision, region, date, url, status, note
['steris-advplus','Operator Manual, MEDIVATORS ADVANTAGE PLUS','4007235','C','English','7 May 2025','https://ww1.steris.com/onbDocs/V581/1/4827811.pdf','seen','Identity and revision read on the document. Local configuration and UK market not confirmed.'],
['steris-enspire','Operator Manual, enspire 3000 Series, International Units','11049737','C','English, international units','8 Oct 2025','https://ww1.steris.com/onbDocs/V596/1/4967972.pdf','seen','Identity and revision read on the document. This is a liquid chemical sterilant system, not a conventional washer-disinfector.'],
['erbe-vio3','User Manual, VIO 3, software V 1.4.x','80115-501','V26386','English','Dec 2025','https://register.erbe-med.com/productfinder/Marketingmaterialien/80115-501_ERBE_EN_VIO_3_V_14x__D247327.pdf','seen','Applies to software 1.4.x and unit REF 10160-000. Check the version on your own unit.'],
['erbe-vio3','Quick reference guide, VIO 3','80114-411','Not read','English','Not read','https://register.erbe-med.com/productfinder/Marketingmaterialien/80114-411_ERBE_EN_VIO_3__D110389.pdf','page','Link opens. Older and shorter than the user manual, so the manual comes first.'],
['erbe-vio3,erbe-apc3','VIO 3 and APC 3 in endoscopy (educational brochure)','85160-101','Not read','English','Not read','https://register.erbe-med.com/productfinder/Marketingmaterialien/85160-101_ERBE_EN_VIO_3_APC_3_in_endoscopy__D142875.pdf','page','Education and marketing, not instructions for use.'],
['olympus-cv190','EVIS EXERA III user guides','QR 07.281','V1.0','Australia and New Zealand','Nov 2019','https://www.olympusprofed.com/wp-content/uploads/2023/03/EVIS-EXERA-III_User-Guides_QR07.281.pdf','seen','Not a UK document. Good for familiarisation with the keyboard and menus only. It tells the reader to use the Instructions for Use.'],
['olympus-tjfq190v','TJF-Q190V Reprocessing Manual, Part 2','Not shown','Not shown','Not shown','Not shown','https://www.olympusprofed.com/wp-content/uploads/2026/04/TJF-Q190V_Reprocessing_Manual_Part2.pdf','seen','Incomplete: it starts at section 5.6. Excluded from practical teaching until the full matched UK set is held.'],
['olympus-tjfq190v','Urgent Field Safety Notice, TJF duodenoscopes','QIL FY26-EMEA-07-FY26-902-F','17 Oct 2025','Ireland copy (HPRA)','17 Oct 2025','https://assets.hpra.ie/data/docs/default-source/product-updates/fsn/field-safety-notices/summary-of-field-safety-notices-october-2025/olympus-duodenovideoscopes_olympus-medical-systems-corporation_advice-regarding-the-use-of-the-device.pdf?sfvrsn=afc8a90_14','alert','Covers all serial numbers of TJF-Q190V, Q290V and Q170V. Requires training, updated manuals and a visual inspection guide with 10x magnification. Get the UK copy from Olympus or MHRA.'],
['olympus-x1','EVIS X1 CV-1500 product information','Not read','Not read','Europe','Not read','https://mdc.olympus.eu/asset/084438885177/03959ad12f66f107e16e0ab0f6445688?content-disposition=inline','unreached','Did not open when tested on 31 December 2026. Product information is not an operating manual.'],
['olympus-x1,olympus-cv190,olympus-clv190,olympus-gifhq190,olympus-cfhq190,olympus-pcfh190,olympus-gif1100,olympus-cfhq1100,olympus-tjfq190v,olympus-gfuct,olympus-ucr,olympus-ofp2,olympus-esg300,olympus-etd','Olympus UK instructions for use, search by REF number','By REF','Current','United Kingdom','Live','https://www.olympus.co.uk/medical/en/Contact-and-support/search_page.html','page','The controlling source for Olympus in the UK. Needs the REF from the label on your device.'],
['fuji-vp7000,fuji-bl7000,fuji-eg760,fuji-ec760,fuji-ed580,fuji-eg580ut,fuji-dbe','Fujifilm UK contact for manual requests','To request','','United Kingdom','','https://www.fujifilm.com/uk/en/contact','request','No public UK operating manual was found. Ask with serial numbers.'],
['fuji-vp7000,fuji-bl7000,fuji-eg760,fuji-ec760','Fujifilm GI equipment catalogue','Not read','','Europe','','https://www.healthcare-eu.fujifilm.com/media/rqwmz4zf/fujifilm_endosolutions-gi_en-compressed.pdf','page','Catalogue only. Not enough for technical teaching.'],
['pentax-inspira,pentax-optivista,pentax-defina,pentax-i10,pentax-i20c,pentax-dec','PENTAX Medical EMEA instructions for use library','By model','Current','EMEA','Live','https://ifu.pentaxmedical.net/emea/login','login','Free library that needs a registered account.'],
['getinge-edflow','Getinge electronic instructions for use','By product','Current','By country','Live','https://eifu.getinge.com/search/','page','Search by product and country.'],
['wassenburg-wd,soluscope,steelco,cabinet,steris-rapidaer,erbe-vio300d,accessories,monitor,support,emergency','Request from the supplier with asset and serial number','To request','','United Kingdom','','','request','Not yet held.']
].map(a=>({eq:a[0].split(','),title:a[1],ref:a[2],rev:a[3],region:a[4],date:a[5],url:a[6],status:a[7],note:a[8]}));

EA.videos=[
['Olympus','EVIS X1 basic operation','https://www.olympusprofed.com/gi/evis-x1/39681/','demo','olympus-x1','Manufacturer demonstration page. May ask for a free account.'],
['Olympus','EVIS X1 system introduction','https://www.youtube.com/watch?v=Ss-oYAH8Dh4','film','olympus-x1','Published by Olympus Corporation on YouTube. An overview, not operating instructions.'],
['Olympus','GI endoscope reprocessing education','https://www.olympusprofed.com/reprocess/gi/21328/','demo','olympus-gifhq190','Check that the model and region match yours.'],
['Olympus','EndoAtlas clinical image library','https://www.olympusprofed.com/gi/endoatlas/871/','course','olympus-x1','Image recognition practice.'],
['Olympus','Professional education library','https://www.olympusprofed.com/','course','olympus-cv190','Main education site.'],
['Fujifilm','ELUXEO technology introduction','https://www.youtube.com/watch?v=kobigy-5S0s','film','fuji-vp7000','Published by Fujifilm EMEA on YouTube.'],
['Fujifilm','Healthcare Academy (GEMS)','https://solutions.healthcare-eu.fujifilm.com/fujifilm-healthcare-academy/fujifilm-healthcare-gems/','course','fuji-vp7000','Mostly for doctors and trainees.'],
['Fujifilm','Basic colonoscopy training 2026','https://solutions.healthcare-eu.fujifilm.com/basic-colonoscopy-training-2026/','course','fuji-ec760','The 2026 dates will be passing. Check for a 2027 course.'],
['Fujifilm','GIEQs education partnership','https://www.gieqs.com/partners/fujifilm','course','fuji-vp7000','Independent education supported by Fujifilm.'],
['PENTAX Medical','Forward Academy','https://www.pentaxmedical.com/en/endoscopy-training/forward-academy','course','pentax-inspira','Training centres and programmes.'],
['PENTAX Medical','Education and partnerships','https://www.pentaxmedical.com/global/endoscopy-training/endoscopy-training','course','pentax-inspira','Programme overview.'],
['PENTAX Medical','Training centre, EMEA','https://www.youtube.com/watch?v=KsLRLPzmavs','film','pentax-inspira','Published by PENTAX Medical EMEA on YouTube.'],
['PENTAX Medical','Training for Excellence','https://www.youtube.com/watch?v=Qzhamitpphk','film','pentax-inspira','Posted by a distributor, Papapostolou Healthcare Technologies, not by PENTAX itself.'],
['Getinge','ED-FLOW user eLearning','https://www.getinge.com/de/news-und-events/akademie/endoscope-reprocessing/elearnings/getinge-ed-flow-user-training-elearning/','course','getinge-edflow','Listed as 90 minutes, with a certificate through a free account. The link opens the German site.'],
['Getinge','UK technical service training','https://www.getinge.com/uk/services/technical-service-training/','engineer','getinge-edflow','For qualified technical staff.'],
['STERIS','ADVANTAGE PLUS classroom course','https://servicetraining.steris.com/classroom-training/advantage-plus/','engineer','steris-advplus','For equipment technicians, not nurses.'],
['STERIS','Automated reprocessor courses','https://servicetraining.steris.com/classroom-training/cantel-medivators/','engineer','steris-advplus','For equipment technicians.'],
['STERIS','Technical training centre','https://servicetraining.steris.com/','engineer','steris-enspire','For equipment technicians.'],
['ERBE','VIO 3 and APC 3 in endoscopy','https://register.erbe-med.com/productfinder/Marketingmaterialien/85160-101_ERBE_EN_VIO_3_APC_3_in_endoscopy__D142875.pdf','course','erbe-vio3','Educational PDF, not instructions for use.']
].map(a=>({maker:a[0],title:a[1],url:a[2],kind:a[3],eq:a[4],note:a[5]}));

EA.lessons(4,String.raw`
## 4.1 Know your equipment: identity comes first | 4 | sims:s-tower,s-asset | refs:mhra,jag
> Match a real device to its own instructions before anyone teaches from them.
# Five things on the label
Manufacturer, model, REF, serial number and the UKCA or CE mark. The REF finds the instructions. The serial number finds the history, the safety notices and the service record.
# Why "nearly the same" is unsafe
Two scopes that look alike can have different channels, connectors and cleaning steps. A letter at the end of a model name can mean another connector set.
! A brochure, a video or the manual for a similar model is never enough for a technical task.
? Photograph (without patients) the label of each device in one room and find each manual.

## 4.2 The endoscopy tower | 6 | sims:s-tower | refs:olympus
> Name each unit on the stack, what it does and how it fails.
# From top to bottom
- Monitor: shows the image. A black screen may be a source selection, a cable, or a real failure.
- Video processor: turns the signal from the chip into a picture and controls image modes.
- Light source: xenon or LED. Bright light at the tip gets hot and can burn skin or drapes, so use standby when the scope is out.
- Air or CO2 supply: opens the lumen. CO2 is absorbed quickly and reduces bloating.
- Water bottle and pump: clean the lens and wash the view. Sterile water, changed as the local policy says.
- Suction: clears fluid. Check pressure, tubing, liner and a second unit.
- Electrosurgical unit: cuts and coagulates.
- Recorder and reporting system: saves images to the right patient record.
# Start of day
Identity and service label, cables, power, picture, white balance if required, light, suction, water, gas, image capture test, emergency spare. Record it.
? Ask to be shown what happens when the main cable is pulled out on a training stack.

## 4.3 Olympus EVIS X1 (CV-1500) familiarisation | 12 | sims:s-tower,s-faults | refs:olympus
> Understand what the system is for and what must be learned from the UK instructions.
# Lesson 1. Identification
The CV-1500 is a video system centre that combines the processor and an LED light source in one unit. Confirm model, REF, serial number, software version and the list of compatible scopes.
# Lesson 2. Familiarisation
Use the 3D tower to find each part, then find the same part on the real device with a trained user. Note differences.
# Lesson 3. Preparation
Authorised users only. Check installation label, cables, brightness, white balance, image capture and patient data entry. Clear the previous patient's details.
# Lesson 4. Imaging modes
- White light: the standard view.
- NBI (Narrow Band Imaging): blue and green bands that highlight surface vessels and patterns.
- TXI (Texture and Colour Enhancement Imaging): increases texture, brightness and colour contrast.
- RDI (Red Dichromatic Imaging): uses longer wavelengths to make deeper vessels and bleeding points easier to see.
These modes help the endoscopist. They do not make a diagnosis.
# Lesson 5. Compatibility
Use only the manufacturer's current compatibility list. An adaptor that fits is not proof that a scope is approved.
# Lesson 6. Faults
Look at the patient first. Say "no image" aloud. The endoscopist holds still or withdraws under direct vision only. Use approved first checks, change to the backup, then label and report.
# Lesson 7. Care
Approved wipes only, no liquid into vents or sockets, caps on, cables loosely coiled, nothing stored on top.
# Lesson 8. Sign-off
Supervised assessment on your unit's own device, using the EVIS X1 competency form.
! The product information link did not open during testing, and it is not an operating manual. Get the UK instructions by REF from Olympus before practical teaching.
? List three settings on your unit that were changed locally. Who approved them?

## 4.4 Olympus EVIS EXERA III (CV-190 and CLV-190) | 10 | sims:s-tower,s-faults | refs:olympus
> Work with a two-box system and know its limits.
# What is different
The processor (CV-190) and xenon light source (CLV-190) are separate units. Both must be on, connected and recognised. The lamp has a life counter and a spare or emergency lamp arrangement: check it in the instructions.
# Imaging
White light and NBI, with high-definition scopes such as the HQ190 series. Some scopes offer near focus.
# Patient data
Enter identity at the start of each case and close the examination at the end. If this is missed, images can be saved against the previous patient.
# Before a list
Check the lamp hours, scope recognition, white balance, image capture and keyboard.
! The guide linked in the library was produced for Australia and New Zealand. Use it to become familiar with the keyboard, not as a UK instruction.
? Which steps would stop images being saved to the wrong patient?

## 4.5 The flexible endoscope | 8 | sims:s-anatomy | anim:channels,angle | refs:htmc
> Name every external part and every channel.
# Parts
Control section with up-down and left-right wheels, locks, suction valve, air-water valve and remote buttons. Biopsy port. Insertion tube. Bending section. Distal tip with lens, light guides, air-water nozzle and channel opening. Universal cord. Connector.
# Handling
Never coil tightly, never let the tip hang or knock, never close the case on it. Carry the control body, tip and connector together.
# Pre-use check
Release record and time, outer surface, tip, angulation in all directions, locks free, air, water, suction, image and spare valves.
! A scratch, a dent or a stiff wheel is a reason to hold the scope and ask, not to hope.
? Do a pre-use check while explaining each step to a new starter.

## 4.6 Duodenoscopes and ultrasound endoscopes | 5 | sims:s-duodenoscope | anim:ercp | refs:fsn,htmc
> Know why these scopes need extra training and extra inspection.
# Side view and elevator
The camera looks sideways, and a small lever lifts accessories into the duct. Soil collects around the elevator. HTM 01-06 says staff who reprocess more complex scopes, such as those with wire-carrying channels, need additional training.
# Current safety notice
On 17 October 2025 Olympus issued an urgent field safety notice for all TJF-Q190V, TJF-Q290V and TJF-Q170V scopes. It updates the training material and operation manual, adds a visual inspection guide with 10x magnification, and asks sites to complete training and reply. The copy we read was the Irish regulator's.
! If your unit has one of these scopes, confirm with the decontamination lead that the notice was received and completed.
? Who in your unit has current, recorded competence for this exact model?

## 4.7 Fujifilm ELUXEO familiarisation | 5 | sims:s-tower,s-faults | refs:fuji
> Recognise the system and request the right documents.
# The system
The VP-7000 processor works with the BL-7000 LED light source and 700-series scopes such as EG-760 and EC-760.
# Imaging
- BLI (Blue Light Imaging): highlights vessels and surface patterns.
- LCI (Linked Colour Imaging): increases contrast between similar reds.
! No public UK operating manual was found. Hold practical teaching until Fujifilm UK supplies the instructions and compatibility list.
? If your unit has two brands, how do you stop connector and valve mix-ups?

## 4.8 PENTAX Medical familiarisation | 5 | sims:s-tower,s-faults | refs:pentax
> Recognise the system and use the official library.
# The systems
INSPIRA (EPK-i8020c), OPTIVISTA (EPK-i7010) and DEFINA (EPK-3000) processors, with i10 and i20c scopes. Check which scopes your processor supports.
# Imaging
i-scan is image enhancement for surface, contrast and tone.
! Instructions are in the PENTAX EMEA library, which needs a registered account.
? Who in your unit holds the login, and what if they leave?

## 4.9 Washers, dryers and storage cabinets | 8 | sims:s-ewd,s-cabinet | refs:advplus,enspire,htmc
> Operate only what you were trained on, and know what a record proves.
# ADVANTAGE PLUS
The operator manual (4007235 Rev C) warns repeatedly that some faults mean the scope may not be properly disinfected and must not be used on a patient. It also warns against storing information that could identify a patient in the machine and says reports should be kept secure.
# enspire 3000
Revision C describes cleaning and liquid chemical sterilant processing with its own sterilant. Learn it as its own system.
# ED-FLOW
Getinge offers user eLearning covering operation, alarms, chemical safety and routine maintenance awareness.
# Nurses and technicians
User checks belong to trained users. Opening panels, changing parameters and repairs belong to authorised engineers.
? Which alarms on your washer can a user clear, and which cannot?

## 4.10 Electrosurgery and argon plasma | 7 | sims:s-esu,s-stock | refs:erbe
> Prevent burns, interference and wrong settings.
# How it works
High-frequency current heats tissue at the active tip. In monopolar mode it returns through a large plate. If the plate has poor contact, the current concentrates and burns.
# Safe use
- Plate on clean, dry, muscular skin near the site, away from implants, scars and bony points, full contact.
- Pacemaker or defibrillator: follow the device plan agreed beforehand.
- Settings chosen by the endoscopist, read back aloud and recorded.
- One person controls the pedal. No pedals under trolleys.
- No flammable liquids or gases. Bowel well prepared, CO2 preferred.
# Argon
Gas flow distends the bowel. Suction often, and check the cylinder.
! The VIO 3 manual in the library applies to software version 1.4.x. Check yours before use.
? What is your unit's plan for a patient with an implanted defibrillator?

## 4.11 Patient monitoring and emergency equipment | 6 | sims:s-trolley,s-oversedation | refs:bsg,resus
> Prove that rescue equipment works before you need it.
# Daily
Defibrillator self-test, oxygen cylinder level, suction, airway kit, bag-valve-mask, medicines in date, reversal agents, seal number and signature.
# Monitor
Alarm limits suit this patient, volume audible, capnography line and connector available, spare probe and cuff sizes, battery charged for transfer.
! A signature without a check is worse than a blank box. It stops the next person looking.
? Open the trolley with permission and find six named items in one minute.

## 4.12 Reporting faults and safety notices | 4 | sims:s-faults,s-fsn | refs:mhra
> Turn a fault into protection for the next patient.
# When something fails
Patient safe, device out of use, label, keep it as it was (settings, disposables, packaging), record asset, serial, software, time and error text, then report locally and to the MHRA Yellow Card scheme if it caused or could have caused harm.
# When a notice arrives
Log it, match model and serial numbers, find every affected item including loans, act by the deadline, tell staff, reply to the manufacturer and file the evidence.
! An unread email is not an excuse an inspector accepts. Send notices to a shared mailbox.
? Pick the last notice. Can you prove that each action was finished?
`);
