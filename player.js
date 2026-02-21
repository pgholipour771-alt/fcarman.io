function savePlayer() {
  const playerName = document.getElementById("playerName").value.trim();
  const familyName = document.getElementById("familyName").value.trim();

  if(!playerName || !familyName){
    document.getElementById("playerMessage").innerText="❌ لطفاً نام و نام خانوادگی را وارد کنید";
    return;
  }

  localStorage.setItem("player", `${playerName} ${familyName}`);
  document.getElementById("playerMessage").innerText="✅ اطلاعات بازیکن ذخیره شد";

  setTimeout(()=>{
    document.getElementById("playerMessage").innerText="";
    window.location.href="index.html";
  },1500);
}