function saveSleep() {
  const sleepTime = document.getElementById("sleepTime").value;
  const wakeTime = document.getElementById("wakeTime").value;

  if(!sleepTime || !wakeTime){
    document.getElementById("sleepMessage").innerText="❌ لطفاً ساعت خواب و بیداری را وارد کنید";
    return;
  }

  localStorage.setItem("sleep", JSON.stringify({sleepTime, wakeTime}));
  document.getElementById("sleepMessage").innerText="✅ اطلاعات خواب ذخیره شد";

  setTimeout(()=>{
    document.getElementById("sleepMessage").innerText="";
    window.location.href="index.html";
  },1500);
}