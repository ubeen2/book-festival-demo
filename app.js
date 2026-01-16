const screens = Array.from(document.querySelectorAll(".screen"));
const tabs = Array.from(document.querySelectorAll("[data-go]"));

function go(name){
  screens.forEach(s => s.classList.toggle("is-active", s.dataset.screen === name));
  // 탭 active 처리
  document.querySelectorAll(".tab").forEach(t=>{
    t.classList.toggle("is-active", t.dataset.go === name);
  });
}

go("splash");

// 1.2초 후 로그인으로 이동 (원하면 home으로 바꿔도 됨)
setTimeout(() => {
  go("login");
}, 1200);

// 로그인 화면에서 "비회원 둘러보기" 누르면 홈으로
document.querySelectorAll(".btn").forEach(btn=>{
  btn.addEventListener("click", () => {
    if (btn.textContent.includes("둘러보기")) go("home");
  });
});

tabs.forEach(t => t.addEventListener("click", () => go(t.dataset.go)));
