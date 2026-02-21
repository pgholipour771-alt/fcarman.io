function saveProgress() {
  const progress={};
  ["shoot","pass","dribble","stamina","goalkeeping","aerobic"].forEach(name=>{
    progress[name]=document.getElementById("progress_"+name)?.checked||false;
  });
  localStorage.setItem("progress", JSON.stringify(progress));
  document.getElementById("progressMessage").innerText="✅ پیشرفت ذخیره شد";

  setTimeout(()=>{
    document.getElementById("progressMessage").innerText="";
    window.location.href="index.html";
  },1500);
}