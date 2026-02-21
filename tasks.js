function saveTasks() {
  const tasks = document.getElementById("tasks").value.trim();
  if(!tasks){
    document.getElementById("tasksMessage").innerText="❌ لطفاً وظایف را وارد کنید";
    return;
  }
  localStorage.setItem("tasks", tasks);
  document.getElementById("tasksMessage").innerText="✅ وظایف ذخیره شد";

  setTimeout(()=>{
    document.getElementById("tasksMessage").innerText="";
    window.location.href="index.html";
  },1500);
}