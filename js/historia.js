document.addEventListener("DOMContentLoaded", () => {
    const sections = document.querySelectorAll(".history-section");

    const observer = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("active");
                } else {
                    entry.target.classList.remove("active");
                }
            });
        },
        {
            threshold: 0.4
        }
    );

    sections.forEach(section => observer.observe(section));
});

