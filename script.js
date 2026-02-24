function analyzeLogs() {
    const fileInput = document.getElementById("fileInput");
    const file = fileInput.files[0];

    if (!file) {
        alert("Please select a log file first!");
        return;
    }

    const reader = new FileReader();

    reader.onload = function (event) {
        const content = event.target.result;

        let errorCount = 0;
        let warningCount = 0;
        let infoCount = 0;

        const lines = content.split("\n");

        lines.forEach(line => {
            if (line.includes("ERROR")) errorCount++;
            else if (line.includes("WARNING")) warningCount++;
            else if (line.includes("INFO")) infoCount++;
        });

        document.getElementById("errorCount").textContent = errorCount;
        document.getElementById("warningCount").textContent = warningCount;
        document.getElementById("infoCount").textContent = infoCount;
    };

    reader.readAsText(file);
}


/* Show Selected File Name */
document.getElementById("fileInput").addEventListener("change", function () {
    const fileNameDisplay = document.getElementById("fileName");

    if (this.files.length > 0) {
        fileNameDisplay.textContent = "✅ Selected: " + this.files[0].name;
        fileNameDisplay.style.color = "#00ffcc";
    } else {
        fileNameDisplay.textContent = "";
    }
});