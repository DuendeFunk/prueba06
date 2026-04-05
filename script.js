document.addEventListener("DOMContentLoaded", () => {
    
    // Hypebeast Copy Alias Logic
    const tipJarBox = document.getElementById("tip-btn");
    const aliasTextNode = document.getElementById("alias-text");
    const actionBtn = tipJarBox.querySelector('.hype-action-btn');
    const copyAlias = "repartobuenaonda";

    if (tipJarBox && aliasTextNode) {
        tipJarBox.addEventListener("click", () => {
            if (navigator.clipboard) {
                navigator.clipboard.writeText(copyAlias)
                    .then(() => showFeedback())
                    .catch(() => fallbackCopy(copyAlias));
            } else {
                fallbackCopy(copyAlias);
            }
        });
    }

    function fallbackCopy(text) {
        const tempInput = document.createElement("input");
        tempInput.value = text;
        tempInput.style.position = "fixed";
        tempInput.style.top = "0";
        tempInput.style.left = "0";

        document.body.appendChild(tempInput);
        tempInput.focus();
        tempInput.select();

        try {
            document.execCommand("copy");
            showFeedback();
        } catch (err) {
            console.error("Fallback fail.", err);
        }
        document.body.removeChild(tempInput);
    }

    function showFeedback() {
        const originalText = aliasTextNode.innerText;
        const originalBtnText = actionBtn.innerText;
        
        aliasTextNode.innerText = '"COPIED"';
        actionBtn.innerText = '"DATA_SECURED"';
        
        // Add a red tape effect dynamically during feedback
        tipJarBox.style.background = "#FF3333";
        tipJarBox.style.color = "#FFFFFF";
        actionBtn.style.color = "#FF3333";
        actionBtn.style.background = "#FFFFFF";
        actionBtn.style.border = "none";
        
        setTimeout(() => {
            aliasTextNode.innerText = originalText;
            actionBtn.innerText = originalBtnText;
            tipJarBox.style.background = "";
            tipJarBox.style.color = "";
            actionBtn.style.color = "";
            actionBtn.style.background = "";
            actionBtn.style.border = "";
        }, 1500);
    }

});
