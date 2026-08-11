let audioOSTVolume = .2, audioStepVolume = .25, audioOST = null, isOSTenabled = true;
function muteOST() {
    if (isOSTenabled) {
        isOSTenabled = false;
        audioOST?.pause();
        document.querySelector(".audio-ost-control").textContent = "OST muted";
        document.querySelector(".audio-ost-control").disabled = true
    } else {
        isOSTenabled = true;
        audioOSTplay()
    }
}
function audioOSTplay() {
    if (isOSTenabled) {
        audioOST = new Audio("assets/audio/OST.mp3");
        audioOST.volume = audioOSTVolume;
        audioOST.loop = true;
        audioOST.play()
    }
}
function audioStepPlay() {
    const audio = new Audio("assets/audio/steping-on-dry-leaf.wav");
    audio.volume = audioStepVolume;
    audio.play()
}
async function getMicVolume() {
    const stream = await navigator.mediaDevices.getUserMedia({
        audio: true
    });
    const audioContext = new AudioContext;
    const source = audioContext.createMediaStreamSource(stream);
    const analyser = audioContext.createAnalyser();
    analyser.fftSize = 256;
    source.connect(analyser);
    const dataArray = new Uint8Array(analyser.frequencyBinCount);
    function checkVolume() {
        analyser.getByteFrequencyData(dataArray);
        let sum = 0;
        for (let i = 0; i < dataArray.length; i++) {
            sum += dataArray[i]
        }
        const volume = sum / dataArray.length;
        console.log("Громкость:", volume);
        requestAnimationFrame(checkVolume)
    }
    checkVolume()
}
