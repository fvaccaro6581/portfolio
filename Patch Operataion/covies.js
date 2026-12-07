const csv = `Patch,Date,From,Blurb
RAM,2025,Training, SSShhhhh
Lettuce,March 18 2025,First Annual Lettuce Eating TMU,I got this patch the day after my dad had a heart attack. The 17th really sucked but he told me to go to school the next day. Nikki was very confused to hear that I was 1.At school 2.Asking for hotsauce and 3. Eating Lettuce
Fuecoco,Dec 25 2024,ROMAN,This was part of a christmas gift from my friends along with a sweater. Fuecoco is my favourite pokemon and now he sits over my heart. 
I Participated,????????????????,??????????????????,No clue when this patch was aquired or who I aquired it from. Despite this it is one of my favourites because of how nice it is. Despite the reputation of the participation trophy these covies are proof that I participated.
MET DIAMOND BACK,April 4 2025,Integration 2025,Integration is an event where you get sized for covies and recieve your leader nickname. The trials to get there are not listed so that any froshie who may see this will not be informed of anything. 
81,Summer 2026,Bought Myself,Phil Kessel is my favourite hockey player. I played hockey till I was 18 years old winning the championship of my league in my final year. I played defense all my life cause I was a big fast kid. Phil Kessel was the player my dad always pointed out when we watched the Leafs because of the way he walked the blueline. I continue to wear 81.
REP THE,Summer 2027,Bought Myself,Somtimes Conner Kent Superboy's Jacket says Rep the S and I think Rep the met sounds cool.
VACCARO,Summer 2028,Bought Myself,It means cowboy in italian. despite the fact the vaccaro's were shepards
MET GOT TALENT,2026,ENG PLAY N00N3R,Won at the Engplay n00ner!? With David and.........Jeremy?!??!?!?!
MET PRIDE,2026,ENG PLAY N00N3R,Won at the Engplay n00ner!? . spirtiually earned when I went to Pride with The RAM GUARDS and K.O.G for UofT's Float when my close friend Simone Trenche Was president of UofT's Engsoc.
Blast Music Play Sports,2026,Wyatt,I did not attend goat fest however Blast Music Play Sports Was universal.
Chud Hamster,2026,Manija,One of my captains for Frosh 2026. She gave me this patch for like 2 dollars. I dont love the chud hamster memes and their influence during this frosh. however this one is awesome. It was also the only one I had during frosh cause wyatt's was late
Some of you will die,2026,Wyatt,Arrived post frosh. I like this design wayyyyyyyyyy more. love K.O.G in the background. 
PUP,2026,PUP x Jimmy Eats World concert 2026,PUP is my favourite band of all time. I say them 2025 Mega CIty Maddness Last Day at History with Nikki. I got this patch the next time with my dad when they played Budwiser with Kimmy Eats world. Dark Days is currently my favourite song by them but See you at your funneral was my fav in highschool. Theyre Toronto Boy like my. Their google photo has stefan wearing a shirt from my highschool. Its good to see them in the Lois Lane James Gunn Playlist. 
Trade Patches,2026,McMaster VPX 2026,My first interschool trade. I got it because it looks like a heart attack thing and I thought it was funny. 
Guelph Leg,2026,Guelp VPSL from ESSCO soccer tourney,Marcus took the bottom part of both legs for his. I cut off some extra and hemmed it myself. I am better.
Bug Push F1,2025,MUES TENT. Bug Push,My first bug push. I had the Night patch as well but I lost it and it makes me quite sad.
2026 Day,2026,MUES TENT. Bug Push,I was schmoooving the whole event.
2026 Night,2026,MUES TENT. Bug Push,Gurp that photo you took of me is the fattest ive ever looked.
Iron Pin 4,September 2026,Saad. Capture the Flag 2026,My foruth Iron Pin. given to me by Saad at Capture the Flag 2026
MEC PIN,2024,Event Organizers,I got during MEC 2024 when it was pushed to winter. I did that comp with matthew. david. and sam. We did not win. But we had a lot of fun. 
2026 BUG PIN,2026,,Really cool Pin.
MECU,2026,MECU OFFICE,2026 Student Life Director.
MIME,2026, MECU OFFICE,Obtained Legally. 
MCU,2026,FROSH MUES TENT,I DEADASS THOUGHT THIS WAS THE MECU PATCH. I BOUGHT IT FOR NO REASON AND SPENT LIKE 2 MONTHS TRYING TO PAWN IT OFF.
Mechanical Raccoon,2026,,I LOVE RACCOONS. BIG FAN OF THEIR NOCTURNAL HABBITS AND POSABLE THUMBS. THE ANIMAL OF THE CITY. AND ALL THE OTHER RACCOON PATCHES ARE REALLY CUTE. 
Engplay General,Sept 2026,SLC form Raayan and Muni,Joining Engplay was really scary but im glad I joined it. 
2026 Bug Graffitti,2026,Bug Push MUES TENT,Sick ass patch
Mech Eng F1,2026,MUES OFFICE,I thought this patch looked cool and my girlfriend really likes F1
Saad VPSL,2026,During general orientation training 2026. from the man himself,Just a cool patch to keep with the rest of my Bug Push patches to remember a phenomenal event. 
Guelp Eng Pub,2026,Guelp VPSL from ESSCO soccer tourney,Cool Drink
Nefario House Patch,2025,FROSH MUES TENT,NEFARIO
Despicable Frosh,2025,FROSH MUES TENT,First Leader frosh
Shrosh,2026,FROSH MUES TENT,2nd Leader Frosh
Velociraptor,2026,Guelp VPSL from ESSCO soccer tourney,I like dinos
Cinematic Pussy,April 4 2025,Integration 2025,Me name
Pink Duck,2026,Friday After 6IX 2026 from Kam,Shoutsouts pink duck
Nothing Works,Nov 26 2026,Post n00n3r?! After Tour for Keiran ONTECH 2026 Pres,its true
Essco,,Guelp VPSL from ESSCO soccer tourney,cool af
Mues,2022,Too Many to count,My boys
MOVEMBER MUES,2024,Movember Stand run by Sara,moustache
2026 Eng Month MUes,2026,Bug Push MUES TENT,eng month best month. besides pride
FAIRY GODMOTHER STRIPPER	FROSH,2026,Matthew Kool on the Island,Techinically illegal???? I think cause it has MUES Logo Proper`;

const rows = csv.trim().split(/\r?\n/);
const headers = rows[0].split(",").map((h) => h.trim());

const arrayOfObjects = rows.slice(1).map((row) => {
  const values = row.split(",");
  const obj = {};
  headers.forEach((header, index) => {
    obj[header] = (values[index] ?? "").trim();
  });
  return obj;
});

function patches(name) {
  const target = String(name ?? "").trim().toLowerCase();
  const patchstuff = arrayOfObjects.find(
    (item) => (item.Patch ?? "").trim().toLowerCase() === target
  );

  if (!patchstuff) {
    document.querySelector("#patch-name").textContent = "You";
    document.querySelector("#patch-date").textContent = "Donked";
    document.querySelector("#patch-from").textContent = "Up";
    document.querySelector("#patch-blurb").textContent = "Fr";
    return;
  }

  document.querySelector("#patch-name").textContent = patchstuff.Patch;
  document.querySelector("#patch-date").textContent = patchstuff.Date;
  document.querySelector("#patch-from").textContent = patchstuff.From;
  document.querySelector("#patch-blurb").textContent = patchstuff.Blurb;
}