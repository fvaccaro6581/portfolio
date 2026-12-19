const csv = `Tittle,Details,Desc
Jeff the Landshark I Need A Hero,2024 Marvel Rivals,TO THE ASSHOLE WHO KEPT TELLING ME TO SWITCH I HOPE YOU ENJOYED GETTING EATEN. GOD I HATE THIS FUCKING GAME
Superman I Need A Hero,2025 Fortnite,Shoutout Daniel Pawliek for making that Superman drawing during a round of Garticphone.
Spider-Man vs Iron Man,2023 Marvel Rivals,"This clip lowkey sucks now, but so was gas during the first week of Marvel Rivals. The dodging, the weaving, the way neither of us knew what was going on. It was incredible"
Spider-Man Slow Mo,2024 Marvel Rivals,Ong i think these players were blind as hell theres no way they couldnt have heard me.
Batman Halloween,2025 Halloween,My favourite Halloween coustume ever. This shit was so fucking gas. I made it in like 2 weeks. Nikki looked so good. 10/10 coustume I will reuse 4eva.
Optimus Prime Bazooka Snipe,2023 Fortnite,Just truly generational.`;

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
    (item) => (item.Tittle ?? "").trim().toLowerCase() === target
  );

  if (!patchstuff) {
    document.querySelector("#Tittle").textContent = "You";
    document.querySelector("#Details").textContent = "Donked";
    document.querySelector("#Desc").textContent = "Up";
    return;
  }

  document.querySelector("#Tittle").textContent = patchstuff.Tittle;
  document.querySelector("#Details").textContent = patchstuff.Details;
  document.querySelector("#Desc").textContent = patchstuff.Desc;
}