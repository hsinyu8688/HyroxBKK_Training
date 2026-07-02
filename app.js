const RACE_DAY = "2026-08-13";
const plan = [
["2026-07-02","四","F45 抗阻力","Strength"],
["2026-07-03","五","F45 綜合","Hybrid"],
["2026-07-04","六","休息 / 忙碌日","Rest"],
["2026-07-05","日","休息 / 忙碌日","Rest"],
["2026-07-06","一","F45 有氧","Cardio"],
["2026-07-07","二","F45 抗阻力 + Easy Run 5km","Strength + Run"],
["2026-07-08","三","F45 有氧 + Wall Ball 20×5","Cardio + Wall Ball"],
["2026-07-09","四","F45 抗阻力","Strength"],
["2026-07-10","五","F45 綜合","Hybrid"],
["2026-07-11","六","休息 / 忙碌日","Rest"],
["2026-07-12","日","休息 / 忙碌日","Rest"],
["2026-07-13","一","F45 有氧","Cardio"],
["2026-07-14","二","F45 抗阻力 + Easy Run 5km","Strength + Run"],
["2026-07-15","三","F45 有氧 + Wall Ball 20×5","Cardio + Wall Ball"],
["2026-07-16","四","F45 抗阻力","Strength"],
["2026-07-17","五","F45 綜合 80%","Hybrid"],
["2026-07-18","六","📚 UTA 上課 / Rest","UTA"],
["2026-07-19","日","📚 UTA 上課 / Rest","UTA"],
["2026-07-20","一","F45 有氧","Cardio"],
["2026-07-21","二","F45 抗阻力 + Easy Run","Strength + Run"],
["2026-07-22","三","F45 有氧 + Wall Ball","Cardio + Wall Ball"],
["2026-07-23","四","F45 抗阻力","Strength"],
["2026-07-24","五","F45 綜合 80%","Hybrid"],
["2026-07-25","六","Long Run 7km","Long Run"],
["2026-07-26","日","Mini HYROX：Run + Row + Wall Ball","Simulation"],
["2026-07-27","一","F45 有氧","Cardio"],
["2026-07-28","二","F45 抗阻力","Strength"],
["2026-07-29","三","F45 有氧 + Wall Ball","Cardio + Wall Ball"],
["2026-07-30","四","F45 抗阻力","Strength"],
["2026-07-31","五","F45 綜合 80%","Hybrid"],
["2026-08-01","六","Long Run 8km","Long Run"],
["2026-08-02","日","Mini HYROX：Run + Lunges + Wall Ball","Simulation"],
["2026-08-03","一","F45 有氧 70%","Taper"],
["2026-08-04","二","Easy Run 5km","Taper Run"],
["2026-08-05","三","Wall Ball 技術 60顆","Wall Ball"],
["2026-08-06","四","F45 輕鬆 / 不做重腿","Race Week"],
["2026-08-07","五","休息 / 伸展","Race Week"],
["2026-08-08","六","Easy Run 4km","Race Week"],
["2026-08-09","日","伸展 / Mobility","Race Week"],
["2026-08-10","一","休息","Race Week"],
["2026-08-11","二","動態暖身 20分鐘","Race Week"],
["2026-08-12","三","領物資 / 補水 / 早睡","Race Week"],
["2026-08-13","四","🏁 HYROX BANGKOK Race Day","Race Day"]
];

const gear = ["比賽鞋","壓縮襪","運動內衣","比賽服","護照","Race QR Code","能量膠","電解質","毛巾","換洗衣物","行動電源","痠痛貼布"];
const badges = [
  ["firstDone","First Check-in"],
  ["run5","First 5K"],
  ["run8","First 8K"],
  ["wb100","100 Wall Balls"],
  ["lowNoRep","No Rep ≤ 3"],
  ["mini","Mini HYROX"],
  ["week7","7 Days Done"],
  ["ready","HYROX Ready"]
];

const $ = id => document.getElementById(id);
const key = k => "hyroxBkkV2_" + k;
const get = k => JSON.parse(localStorage.getItem(key(k)) || "null");
const set = (k,v) => localStorage.setItem(key(k), JSON.stringify(v));

function todayLocal(){
  const d = new Date();
  const y=d.getFullYear(), m=String(d.getMonth()+1).padStart(2,"0"), day=String(d.getDate()).padStart(2,"0");
  return `${y}-${m}-${day}`;
}
function done(date){ return get("done_"+date) === true; }
function log(date){ return get("log_"+date) || {}; }

function render(){
  const today = todayLocal();
  const race = new Date(RACE_DAY+"T00:00:00");
  const now = new Date(today+"T00:00:00");
  $("daysLeft").textContent = Math.max(0, Math.ceil((race-now)/(1000*60*60*24)));

  const total = plan.length, completed = plan.filter(p=>done(p[0])).length;
  const pct = Math.round(completed/total*100);
  $("readyPercent").textContent = pct + "%";
  $("readyRing").style.background = `conic-gradient(var(--yellow) ${pct*3.6}deg,#333 0deg)`;
  $("progressText").textContent = `完成 ${completed} / ${total} 天`;

  const todayPlan = plan.find(p=>p[0]===today) || plan[0];
  $("todayDate").textContent = todayPlan ? `${todayPlan[0]}（${todayPlan[1]}）` : today;
  $("todayWorkout").textContent = todayPlan ? todayPlan[2] : "今天沒有安排";
  $("todayDoneBtn").textContent = todayPlan && done(todayPlan[0]) ? "Done ✓" : "Mark Done";

  renderCalendar();
  renderStats();
  renderGear();
  renderBadges();
}

function renderCalendar(){
  const el = $("calendar"); el.innerHTML = "";
  plan.forEach(p=>{
    const [date,dow,workout,type]=p;
    const div = document.createElement("div");
    div.className = "day" + (done(date)?" done":"") + (type==="Race Day"?" race":"") + (type==="UTA"?" uta":"");
    div.innerHTML = `<div><div class="dnum">${date.slice(5).replace("-","/")}</div><div class="dow">${dow}</div></div>
      <div><div class="workout">${workout}</div><div class="tag">${type}</div></div>
      <div class="check">${done(date)?"✓":"＋"}</div>`;
    div.onclick = () => openModal(date);
    el.appendChild(div);
  });
}

function renderStats(){
  let km=0, wb=0, nr=0, f45=0;
  plan.forEach(p=>{
    const l = log(p[0]);
    km += Number(l.run || 0);
    wb += Number(l.wb || 0);
    nr += Number(l.nr || 0);
    if(done(p[0]) && p[2].includes("F45")) f45++;
  });
  $("runKm").textContent = km.toFixed(km%1?1:0);
  $("wallBalls").textContent = wb;
  $("noReps").textContent = nr;
  $("f45Done").textContent = f45;

  const now = new Date(todayLocal()+"T00:00:00");
  const day = now.getDay(); // Sun 0
  const monday = new Date(now); monday.setDate(now.getDate() - (day===0?6:day-1));
  const sunday = new Date(monday); sunday.setDate(monday.getDate()+6);
  const inWeek = plan.filter(p=>{
    const d = new Date(p[0]+"T00:00:00");
    return d>=monday && d<=sunday;
  });
  const weekDone = inWeek.filter(p=>done(p[0])).length;
  $("weekRate").textContent = `This week ${inWeek.length?Math.round(weekDone/inWeek.length*100):0}%`;
}

function renderGear(){
  const el=$("gearList"); el.innerHTML="";
  gear.forEach(item=>{
    const id="gear_"+item;
    const div=document.createElement("label");
    div.className="gear";
    div.innerHTML=`<input type="checkbox" ${get(id)?"checked":""}> ${item}`;
    div.querySelector("input").onchange=e=>set(id,e.target.checked);
    el.appendChild(div);
  });
}

function renderBadges(){
  const el=$("badges"); el.innerHTML="";
  const totalDone=plan.filter(p=>done(p[0])).length;
  let maxRun=0, totalWb=0, minGoodNr=false, hasMini=false;
  plan.forEach(p=>{
    const l=log(p[0]);
    maxRun=Math.max(maxRun, Number(l.run||0));
    totalWb+=Number(l.wb||0);
    if(Number(l.wb||0)>=100 && Number(l.nr||99)<=3) minGoodNr=true;
    if(done(p[0]) && p[3]==="Simulation") hasMini=true;
  });
  const active = {
    firstDone: totalDone>=1,
    run5: maxRun>=5,
    run8: maxRun>=8,
    wb100: totalWb>=100,
    lowNoRep: minGoodNr,
    mini: hasMini,
    week7: totalDone>=7,
    ready: totalDone>=Math.ceil(plan.length*.8)
  };
  badges.forEach(([id,name])=>{
    const b=document.createElement("div");
    b.className="badge "+(active[id]?"active":"");
    b.textContent=(active[id]?"🏅 ":"⚪ ")+name;
    el.appendChild(b);
  });
}

let currentDate=null;
function openModal(date){
  currentDate=date;
  const p=plan.find(x=>x[0]===date);
  const l=log(date);
  $("modalDate").textContent = `${date}（${p[1]}）`;
  $("modalWorkout").textContent = p[2];
  $("modalRun").value = l.run || "";
  $("modalSleep").value = l.sleep || "";
  $("modalFeeling").value = l.feeling || "";
  $("modalNote").value = l.note || "";
  $("wbInput").value = l.wb || "";
  $("nrInput").value = l.nr || "";
  $("modal").classList.add("show");
}
function saveCurrent(extra={}){
  const old = log(currentDate);
  set("log_"+currentDate, {...old, ...extra});
  set("done_"+currentDate, true);
  render();
}

$("todayDoneBtn").onclick = ()=>{
  const p=plan.find(x=>x[0]===todayLocal()) || plan[0];
  set("done_"+p[0], !done(p[0]));
  render();
};
$("todayNoteBtn").onclick = ()=>{
  const p=plan.find(x=>x[0]===todayLocal()) || plan[0];
  openModal(p[0]);
};
$("closeModal").onclick=()=>$("modal").classList.remove("show");
$("saveModal").onclick=()=>{
  saveCurrent({run:$("modalRun").value, sleep:$("modalSleep").value, feeling:$("modalFeeling").value, note:$("modalNote").value});
  $("modal").classList.remove("show");
};
$("saveWallBall").onclick=()=>{
  const p=plan.find(x=>x[0]===todayLocal()) || plan[0];
  currentDate=p[0];
  saveCurrent({wb:$("wbInput").value, nr:$("nrInput").value});
};
$("resetBtn").onclick=()=>{
  if(confirm("確定要清空所有打卡紀錄？")){
    Object.keys(localStorage).filter(k=>k.startsWith("hyroxBkkV2_")).forEach(k=>localStorage.removeItem(k));
    render();
  }
};

if("serviceWorker" in navigator){ navigator.serviceWorker.register("sw.js").catch(()=>{}); }
render();
