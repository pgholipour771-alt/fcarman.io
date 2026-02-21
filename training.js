function saveTraining() {
  const training = {};
  ["shoot","pass","dribble","stamina","goalkeeping","aerobic"].forEach(name=>{
    training[name] = document.getElementById(name)?.checked || false;
  });

  localStorage.setItem("training", JSON.stringify(training));
  document.getElementById("trainingMessage").innerText="✅ اطلاعات تمرین ذخیره شد";

  setTimeout(()=>{
    document.getElementById("trainingMessage").innerText="";
    window.location.href="index.html";
  },1500);
}