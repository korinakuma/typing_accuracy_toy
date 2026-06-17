const originText = document.getElementById("origin-text");
const typedText = document.getElementById("typed-text");
const approval = document.getElementById("approved-container");

const approvalLabel = approval.innerText; 
approval.innerText = '';

typedText.addEventListener('input', (event) => {
    //console.log("what is event?", event)
    const current = event.target.innerText;
    const perfect = originText.innerText;
    if (current === perfect) {
        approval.innerText = approvalLabel;
    }
})