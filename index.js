
    // ТАЙМЕР ДО НОВОГО 2025 ГОДА
    function updateTimer() {
        const newYear = new Date('January 1, 2025 00:00:00').getTime();
        const now = new Date().getTime();
        const diff = newYear - now;

        if (diff < 0) {
            document.getElementById('days').textContent = '00';
            document.getElementById('hours').textContent = '00';
            document.getElementById('minutes').textContent = '00';
            document.getElementById('seconds').textContent = '00';
            return;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        document.getElementById('days').textContent = days < 10 ? '0' + days : days;
        document.getElementById('hours').textContent = hours < 10 ? '0' + hours : hours;
        document.getElementById('minutes').textContent = minutes < 10 ? '0' + minutes : minutes;
        document.getElementById('seconds').textContent = seconds < 10 ? '0' + seconds : seconds;
    }
    
    updateTimer();
    setInterval(updateTimer, 1000);


    let audioCtx, isMusicPlaying = false;
    const musicBtn = document.getElementById('musicToggle');

    function playChristmasTune() {
        if (!audioCtx) {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }

        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }

        const now = audioCtx.currentTime;
        const osc1 = audioCtx.createOscillator();
        const osc2 = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();

        osc1.type = 'triangle';
        osc2.type = 'sine';
        
        osc1.frequency.setValueAtTime(659.25, now);
        osc1.frequency.setValueAtTime(587.33, now + 0.3);
        osc1.frequency.setValueAtTime(523.25, now + 0.6);
        osc1.frequency.setValueAtTime(587.33, now + 0.9);
        osc1.frequency.setValueAtTime(659.25, now + 1.2);
        osc1.frequency.setValueAtTime(659.25, now + 1.5);
        osc1.frequency.setValueAtTime(659.25, now + 1.8);

        osc2.frequency.setValueAtTime(329.63, now);
        osc2.frequency.setValueAtTime(293.66, now + 0.3);
        osc2.frequency.setValueAtTime(261.63, now + 0.6);
        osc2.frequency.setValueAtTime(293.66, now + 0.9);
        osc2.frequency.setValueAtTime(329.63, now + 1.2);
        osc2.frequency.setValueAtTime(329.63, now + 1.5);
        osc2.frequency.setValueAtTime(329.63, now + 1.8);

        gainNode.gain.setValueAtTime(0.1, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 2);

        osc1.connect(gainNode);
        osc2.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        osc1.start(now);
        osc2.start(now);
        osc1.stop(now + 2.1);
        osc2.stop(now + 2.1);

        if (isMusicPlaying) {
            setTimeout(playChristmasTune, 2100);
        }
    }

    musicBtn.addEventListener('click', () => {
        isMusicPlaying = !isMusicPlaying;
        if (isMusicPlaying) {
            musicBtn.innerHTML = '🔊 Музыка: Вкл';
            playChristmasTune();
        } else {
            musicBtn.innerHTML = '🔇 Музыка: Выкл';
            if (audioCtx) {
                audioCtx.close().then(() => { audioCtx = null; });
            }
        }
    });

 
    let snowInterval;
    const snowBtn = document.getElementById('snowToggle');
    let snowEnabled = true;

    function createSnowflake() {
        const snowflake = document.createElement('div');
        snowflake.classList.add('snowflake');
        snowflake.innerHTML = ['❄️','❄️','✨','🌟'][Math.floor(Math.random() * 4)];
        snowflake.style.left = Math.random() * 100 + '%';
        snowflake.style.animationDuration = Math.random() * 3 + 5 + 's';
        snowflake.style.fontSize = (Math.random() * 20 + 15) + 'px';
        snowflake.style.opacity = Math.random() * 0.7 + 0.3;
        document.body.appendChild(snowflake);

        let posY = -10;
        const speed = Math.random() * 1 + 0.5;
        const moveSnowflake = setInterval(() => {
            posY += speed;
            snowflake.style.top = posY + 'px';
            if (posY > window.innerHeight) {
                clearInterval(moveSnowflake);
                snowflake.remove();
            }
        }, 30);
    }

    function startSnow() {
        if (snowInterval) clearInterval(snowInterval);
        snowInterval = setInterval(createSnowflake, 200);
    }

    function stopSnow() {
        clearInterval(snowInterval);
        snowInterval = null;
        document.querySelectorAll('.snowflake').forEach(el => el.remove());
    }

    startSnow();

    snowBtn.addEventListener('click', () => {
        snowEnabled = !snowEnabled;
        if (snowEnabled) {
            startSnow();
            snowBtn.innerHTML = '❄️ Снег: Вкл';
        } else {
            stopSnow();
            snowBtn.innerHTML = '❄️ Снег: Выкл';
        }
    });

    const timerBlocks = document.querySelectorAll('.timer-block');

    document.getElementById('garlandRed').addEventListener('click', () => {
        timerBlocks.forEach(block => {
            block.style.boxShadow = '0 0 30px #ff4d4d, 0 0 60px red';
            block.style.borderColor = '#ff9999';
        });
    });
    
    document.getElementById('garlandBlue').addEventListener('click', () => {
        timerBlocks.forEach(block => {
            block.style.boxShadow = '0 0 30px #4da6ff, 0 0 60px blue';
            block.style.borderColor = '#99ccff';
        });
    });
    
    document.getElementById('garlandGreen').addEventListener('click', () => {
        timerBlocks.forEach(block => {
            block.style.boxShadow = '0 0 30px #66ff66, 0 0 60px green';
            block.style.borderColor = '#ccffcc';
        });
    });


    const gift1 = document.getElementById('gift1');
    const gift2 = document.getElementById('gift2');
    const gift3 = document.getElementById('gift3');

    gift1.addEventListener('click', () => {
        gift1.style.background = 'radial-gradient(circle at 30% 30%, #ffaa33, #b37400)';
        gift1.querySelector('span').textContent = '🎉 Айфон 20про!';
    });
    
    gift2.addEventListener('click', () => {
        gift2.style.background = 'radial-gradient(circle at 30% 30%, #aaffaa, #22aa22)';
        gift2.querySelector('span').textContent = '🎉 Компухтер!';
    });
    
    gift3.addEventListener('click', () => {
        gift3.style.background = 'radial-gradient(circle at 30% 30%, #aaaaff, #3333aa)';
        gift3.querySelector('span').textContent = '🎉 Плейстейшон!';
    });


    [gift1, gift2, gift3].forEach(gift => {
        gift.addEventListener('dblclick', function() {
            this.style.background = 'radial-gradient(circle at 30% 30%, #ff4d4d, #b30000)';
            this.querySelector('span').textContent = '🎁 Подарок ' + (this.id === 'gift1' ? '1' : this.id === 'gift2' ? '2' : '3');
        });
    });
