const originText = document.getElementById("origin-text");
const typedText = document.getElementById("typed-text");
const approval = document.getElementById("approved-container");

const approvalLabel = approval.innerText; 
approval.innerText = '';

typedText.addEventListener('input', (event) => {
    //console.log("what is event?", event)
    const current = typedText.innerText;
    const perfect = originText.innerText;
    if (current === perfect) {
        approval.innerText = approvalLabel;
        typedText.contentEditable = false;
        typedText.innerHTML = perfect;
        return
    }
    approval.innerText = '';

    const currentSplit = current.split(' ');
    const perfectSplit = perfect.split(' ');
    const correction = [];
    for (let i = 0; i < currentSplit.length; i++) {
        const word = currentSplit[i];
        const perfectWord = perfectSplit[i];
        if (word !== perfectWord) {
            correction.push(`<span class="error">${word}</span>`)
        } else {
            correction.push(word);
        }
    }

    typedText.innerHTML = correction.join(' ');

    const range = document.createRange()
    const selection = window.getSelection()

    range.selectNode(typedText);
    range.setStart(typedText, typedText.childNodes.length)
    range.collapse(true)
    
    selection.removeAllRanges()
    selection.addRange(range)
})

