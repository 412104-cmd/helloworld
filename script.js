const translations = {
    en: { title: "HELLO WORLD", desc: "It's watching you..." },
    zh: { title: "你好，世界", desc: "它在陰影中注視著。" },
    jp: { title: "世界よ、こんにちは", desc: "背後に誰かいる。" },
    hell: { title: "† H̷E̷L̷L̷O̷ †", desc: "Y̵o̵u̵ ̵a̵r̵e̵ ̵n̵e̵x̵t̵" }
};

const titleEl = document.getElementById('title');
const descEl = document.getElementById('description');
const actionBtn = document.getElementById('action-btn');
const overlay = document.querySelector('.scare-overlay');

// 1. 強大的「詛咒」效果：隨機竄改文字
function distortText(text) {
    const chars = "!@#$%^&*()_+-=[]{}|;':,./<>?";
    return text.split('').map(c => Math.random() > 0.8 ? chars[Math.floor(Math.random()*chars.length)] : c).join('');
}

setInterval(() => {
    if(Math.random() > 0.95) {
        const original = descEl.textContent;
        descEl.textContent = distortText(original);
        setTimeout(() => descEl.textContent = original, 100);
    }
}, 500);

// 2. 切換語言時的閃爍
document.getElementById('lang-select').addEventListener('change', (e) => {
    const data = translations[e.target.value];
    titleEl.textContent = data.title;
    descEl.textContent = data.desc;
    
    // 觸發閃光
    overlay.classList.add('flash-active');
    setTimeout(() => overlay.classList.remove('flash-active'), 150);
});

// 3. 按鈕啟動「強大」的驚嚇功能
actionBtn.addEventListener('click', () => {
    // 震動畫面
    document.body.style.animation = "shake 0.2s cubic-bezier(.36,.07,.19,.97) both";
    setTimeout(() => document.body.style.animation = "", 200);
    
    // 改變游標
    document.body.style.cursor = "wait";
    
    // 控制台警告
    console.error("警告：非法訪問深層領域。");
});
const scaryBtn = document.getElementById('action-btn');
const jumpscare = document.getElementById('jumpscare-overlay');

// 1. 強大的心理恐懼：按鈕逃跑
scaryBtn.addEventListener('mouseover', () => {
    // 隨機計算位置，讓按鈕在卡片範圍內逃跑
    const x = Math.random() * 200 - 100; 
    const y = Math.random() * 200 - 100;
    scaryBtn.style.transform = `translate(${x}px, ${y}px)`;
    
    // 增加按鈕的紅光
    scaryBtn.style.boxShadow = "0 0 30px #ff0000";
});

// 2. 多國語言語音功能 (Web Speech API)
function speak(text, lang) {
    const msg = new SpeechSynthesisUtterance();
    msg.text = text;
    // 設定語系對應
    const langMap = { en: 'en-US', zh: 'zh-TW', jp: 'ja-JP', hell: 'el-GR' };
    msg.lang = langMap[lang] || 'en-US';
    msg.pitch = 0.1; // 超低音，聽起來更恐怖
    msg.rate = 0.7;  // 語速變慢
    window.speechSynthesis.speak(msg);
}

// 監聽語言切換
document.getElementById('lang-select').addEventListener('change', (e) => {
    const lang = e.target.value;
    const data = translations[lang];
    // 切換時自動朗讀「詛咒」
    speak(data.title + "... " + data.desc, lang);
});

// 3. 隨機驚嚇 (隨機間隔閃現黑影)
function triggerGlitch() {
    const delay = Math.random() * 10000 + 5000; // 5-15秒閃一次
    setTimeout(() => {
        jumpscare.style.opacity = "0.1";
        document.body.classList.add('intense-shake');
        
        setTimeout(() => {
            jumpscare.style.opacity = "0";
            document.body.classList.remove('intense-shake');
            triggerGlitch(); // 遞迴循環
        }, 50); // 只閃現 50 毫秒，讓人懷疑自己看錯
    }, delay);
}
triggerGlitch();

// 真正的按鈕點擊效果 (如果你抓得到的話)
scaryBtn.addEventListener('click', () => {
    document.body.innerHTML = "<h1 style='color:red; text-align:center; margin-top:20%; font-family:serif;'>你不該進來的。</h1>";
    speak("You should not have done that.", "en");
});