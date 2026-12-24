const $ = (id) => document.getElementById(id);
const welcome = $("welcome");
const app = $("app");
const message = $("loginMessage");
let activeWife = "halima";

function showApp() {
  welcome.hidden = true;
  app.hidden = false;
  renderBranch(activeWife);
}
function renderBranch(key) {
  activeWife = key;
  const branch = familyData.wives[key];
  $("branchName").textContent = branch.name;
  $("branchCount").textContent = `${branch.reportedChildren} أفراد`;
  $("peopleList").innerHTML = "";
  document.querySelectorAll(".tab").forEach(btn => btn.classList.toggle("active", btn.dataset.wife === key));

  branch.people.forEach((person, index) => {
    const button = document.createElement("button");
    button.className = "person";
    const sub = person.birthYear ? `مواليد ${person.birthYear}` : person.type;
    button.innerHTML = `<span><span class="person-name"></span><span class="person-meta"></span></span><span class="chevron">‹</span>`;
    button.querySelector(".person-name").textContent = person.name;
    button.querySelector(".person-meta").textContent = sub;
    button.addEventListener("click", () => showPerson(person));
    $("peopleList").appendChild(button);
  });
  $("personDetails").hidden = true;
}
function showPerson(person) {
  $("detailName").textContent = person.name;
  const rows = [
    ["الصفة", person.type],
    ["سنة الميلاد", person.birthYear || "غير مسجلة"],
    ["الزوج / الزوجة", person.spouse || "غير مسجل"],
    ["الإقامة", person.residence || "غير محددة"],
    ["المهنة", person.occupation || "غير مسجلة"],
    ["الدراسة", person.education || "غير مسجلة"],
    ["ملاحظات", person.note || "لا توجد"]
  ];
  $("detailInfo").innerHTML = "";
  rows.forEach(([label, value]) => {
    const row = document.createElement("div");
    row.className = "info-row";
    const a = document.createElement("span");
    const b = document.createElement("strong");
    a.textContent = label; b.textContent = value;
    row.append(a,b); $("detailInfo").appendChild(row);
  });
  $("detailChildren").innerHTML = "";
  if (person.children && person.children.length) {
    const title = document.createElement("h4");
    title.className = "children-title"; title.textContent = "الأبناء";
    $("detailChildren").appendChild(title);
    person.children.forEach(name => {
      const chip = document.createElement("span");
      chip.className = "child-chip"; chip.textContent = name;
      $("detailChildren").appendChild(chip);
    });
  }
  $("personDetails").hidden = false;
  $("personDetails").scrollIntoView({behavior:"smooth", block:"nearest"});
}

$("enterBtn").addEventListener("click", () => {
  if ($("familyCode").value === FAMILY_ACCESS_CODE) {
    message.textContent = "";
    showApp();
  } else {
    message.textContent = "رمز الدخول غير صحيح.";
  }
});
$("familyCode").addEventListener("keydown", e => { if (e.key === "Enter") $("enterBtn").click(); });
$("logoutBtn").addEventListener("click", () => { app.hidden = true; welcome.hidden = false; $("familyCode").value = ""; });
$("closeDetails").addEventListener("click", () => $("personDetails").hidden = true);
document.querySelectorAll(".tab").forEach(btn => btn.addEventListener("click", () => renderBranch(btn.dataset.wife)));
