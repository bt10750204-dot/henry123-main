// 猜數字遊戲邏輯
let targetNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

const guessInput = document.getElementById('guessInput');
const guessBtn = document.getElementById('guessBtn');
const resetBtn = document.getElementById('resetBtn');
const message = document.getElementById('message');
const attemptsDisplay = document.getElementById('attempts');

guessBtn.addEventListener('click', function() {
    const guess = parseInt(guessInput.value);
    if (isNaN(guess) || guess < 1 || guess > 100) {
        message.textContent = '請輸入1到100的整數！';
        message.style.color = 'red';
        return;
    }

    attempts++;
    attemptsDisplay.textContent = `嘗試次數: ${attempts}`;

    if (guess === targetNumber) {
        message.textContent = `恭喜！你猜對了！答案是 ${targetNumber}。`;
        message.style.color = 'green';
        guessBtn.disabled = true;
    } else if (guess < targetNumber) {
        message.textContent = '太小了！再試試看。';
        message.style.color = 'orange';
    } else {
        message.textContent = '太大了！再試試看。';
        message.style.color = 'orange';
    }

    guessInput.value = '';
    guessInput.focus();
});

resetBtn.addEventListener('click', function() {
    targetNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;
    attemptsDisplay.textContent = '嘗試次數: 0';
    message.textContent = '';
    guessBtn.disabled = false;
    guessInput.value = '';
    guessInput.focus();
});

// 初始化
guessInput.focus();