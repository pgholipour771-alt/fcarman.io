function sendAll() {
  const player = localStorage.getItem("player");
  const food = JSON.parse(localStorage.getItem("food") || "{}");
  const training = JSON.parse(localStorage.getItem("training") || "{}");
  const sleep = JSON.parse(localStorage.getItem("sleep") || "{}");
  const tasks = localStorage.getItem("tasks");
  const progress = JSON.parse(localStorage.getItem("progress") || "{}");

  if (!player || !tasks) {
    document.getElementById("finalMessage").innerText =
      "❌ لطفاً همه بخش‌ها را کامل کنید";
    return;
  }

  // پر کردن اطلاعات در قالب عکس
  document.getElementById("exPlayer").innerText = player;

  document.getElementById("exFood").innerText =
    `صبحانه: ${food.breakfast} | ناهار: ${food.lunch} | شام: ${food.dinner}`;

  document.getElementById("exTraining").innerText =
    Object.keys(training).filter(k => training[k]).join(" ، ") || "—";

  document.getElementById("exSleep").innerText =
    `${sleep.sleepTime} تا ${sleep.wakeTime}`;

  document.getElementById("exTasks").innerText = tasks;

  document.getElementById("exProgress").innerText =
    Object.keys(progress).filter(k => progress[k]).join(" ، ") || "—";

  document.getElementById("exDate").innerText =
    new Date().toLocaleString("fa-IR");

  const exportArea = document.getElementById("exportArea");
  exportArea.style.display = "block";

  html2canvas(exportArea).then(canvas => {
    const imageData = canvas.toDataURL("image/png");

    const link = document.createElement("a");
    link.href = imageData;
    link.download = `${player}_report.png`;
    link.click();

    exportArea.style.display = "none";

    document.getElementById("finalMessage").innerText =
      "✅ تایید شد و تصویر دانلود شد";

    document.getElementById("downloadImage").style.display = "block";

    // پاک‌سازی برای روز بعد
    localStorage.clear();
  });
}