document.addEventListener("DOMContentLoaded", () => {
    const learnMoreBtn = document.getElementById("learnMoreBtn");
    const problemSolvingSection = document.getElementById("problemSolvingSection");

    if (learnMoreBtn && problemSolvingSection) {
        learnMoreBtn.addEventListener("click", () => {
            if (problemSolvingSection.style.display === "none") {
                problemSolvingSection.style.display = "block";
                learnMoreBtn.textContent = "Hide Problem Solving Details";
            } else {
                problemSolvingSection.style.display = "none";
                learnMoreBtn.textContent = "Learn More about Problem Solving";
            }
        });
    }
});
