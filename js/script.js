function convert(){

    let txt=document.getElementById('text').value.toLowerCase().trim();
    let spch=new SpeechSynthesisUtterance(txt)
    speechSynthesis.speak(spch)
}