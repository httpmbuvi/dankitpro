
document.addEventListener("DOMContentLoaded", () => {
    const deviceBtns = document.querySelectorAll(".device-btn");
    const frame = document.getElementById("deviceFrame");
    const iframe = document.getElementById("previewFrame");
    const rotateBtn = document.getElementById("rotateBtn");
    const refreshBtn = document.getElementById("refreshBtn");
    const zoomSelect = document.getElementById("zoomSelect");
    
    let isLandscape = false;
    let currentScale = 0.75;
    
    // Update frame size based on selected device
    const updateFrame = () => {
        const activeBtn = document.querySelector(".device-btn.active");
        let width = parseInt(activeBtn.getAttribute("data-width"));
        let height = parseInt(activeBtn.getAttribute("data-height"));
        
        if (isLandscape) {
            const temp = width;
            width = height;
            height = temp;
        }
        
        frame.style.width = `${width}px`;
        frame.style.height = `${height}px`;
        
        // Update styling class (notch, bezels)
        frame.className = "device-frame " + activeBtn.getAttribute("data-device");
        
        // Update scale
        frame.style.transform = `scale(${currentScale})`;
    };
    
    deviceBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            deviceBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            updateFrame();
        });
    });
    
    rotateBtn.addEventListener("click", () => {
        isLandscape = !isLandscape;
        updateFrame();
    });
    
    refreshBtn.addEventListener("click", () => {
        iframe.src = iframe.src;
    });
    
    zoomSelect.addEventListener("change", (e) => {
        currentScale = parseFloat(e.target.value);
        updateFrame();
    });
});

