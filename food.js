function saveFood() {
  const breakfast = document.querySelector('input[name="breakfast"]:checked')?.value;
  const lunch = document.querySelector('input[name="lunch"]:checked')?.value;
  const dinner = document.querySelector('input[name="dinner"]:checked')?.value;

  if(!breakfast || !lunch || !dinner){
    document.getElementById("foodMessage").innerText="❌ لطفاً همه گزینه‌ها را انتخاب کنید";
    return;
  }

  localStorage.setItem("food", JSON.stringify({breakfast,lunch,dinner}));
  document.getElementById("foodMessage").innerText="✅ اطلاعات تغذیه ذخیره شد";

  setTimeout(()=>{
    document.getElementById("foodMessage").innerText="";
    window.location.href="index.html"; // برگشت خودکار به پنل اصلی
  },1500);
}