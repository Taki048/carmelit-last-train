const people = [
  ["influencer","משפיענית","רגע, רגע, אני בלייב!","081_00"],
  ["savta","סבתא","אכלת משהו היום?","086_00"],
  ["vaad","ועד הבית","בין שתיים לארבע לא יורים!","083_01"],
  ["courier","שליח","קומה רביעית בלי מעלית!","082_00"],
  ["techie","סטארטאפיסט","זה לא באג, זה פיצ'ר!","084_01"],
  ["trainer","מאמן כושר","בלי תירוצים! תן לי עשר!","085_03"],
  ["realtor","מתווך","נוף לים! אם מתכופפים!","087_00"],
  ["clerk","פקידה","תיקח מספר!","031_01"],
  ["manager","מנהל","כמו שכתבתי במייל הקודם!","033_02"],
  ["inspector","פקח","רב קו, בבקשה!","035_00"],
  ["intern","מתמחה","אמרו לי שיהיה פה פירות!","030_03"],
  ["bureaucrat","פקיד בכיר","תחזור ביום ראשון!","032_02"],
  ["guard","שומר","אין כניסה עם נעלי ספורט!","104_01"],
];
const list = document.getElementById("faces"), voice = new Audio();
let on = null;
const off = () => { on?.classList.remove("on"); on = null; };
voice.addEventListener("ended", off);
for (const [id, name, line, file] of people) {
  const li = document.createElement("li"), b = document.createElement("button");
  b.type = "button";
  b.innerHTML = `<img src="img/p_${id}.jpg" alt="" loading="lazy" width="480" height="600"><span class="t"><b>${name}</b><span class="q">${line}</span></span>`;
  b.addEventListener("click", () => {
    off();
    document.querySelector("video").pause();
    voice.src = `voice/${file}.mp3`;
    voice.play().then(() => { on = b; b.classList.add("on"); }).catch(() => {});
  });
  li.append(b); list.append(li);
}
// light up the row for this computer
const ua = navigator.userAgent, os = document.getElementById("os");
if (/iPhone|iPad/.test(ua) || (/Mac/.test(ua) && navigator.maxTouchPoints > 1)) {
  os.textContent = "אין גרסה לאייפון. שלחו לעצמכם את הקישור ושחקו במחשב";
} else {
  const me = /Android/.test(ua) ? "android" : /Windows/.test(ua) ? "win" : /Mac/.test(ua) ? "mac" : /Linux/.test(ua) ? "linux" : "";
  document.querySelector(`[data-os="${me}"]`)?.classList.add("you");
}
