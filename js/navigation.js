
document.addEventListener("DOMContentLoaded", () => {
    const mobileMenu = document.querySelector("header details");

    if (!mobileMenu) return;

    const menuLinks = mobileMenu.querySelectorAll("a");

    menuLinks.forEach((link) => {
        link.addEventListener("click", () => {
            mobileMenu.removeAttribute("open");
        });
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            mobileMenu.removeAttribute("open");
        }
    });
});


document.addEventListener("DOMContentLoaded", () => {
    const copyEmailButton = document.getElementById("copyEmail");
    const toast = document.getElementById("toast");
    const toastMessage = document.getElementById("toastMessage");

    let toastTimeout;

    function showToast(message) {
        toastMessage.textContent = message;

        toast.classList.remove(
            "opacity-0",
            "translate-y-3"
        );

        toast.classList.add(
            "opacity-100",
            "translate-y-0"
        );

        clearTimeout(toastTimeout);

        toastTimeout = setTimeout(() => {
            toast.classList.add(
                "opacity-0",
                "translate-y-3"
            );

            toast.classList.remove(
                "opacity-100",
                "translate-y-0"
            );
        }, 2500);
    }

    copyEmailButton?.addEventListener("click", async () => {
        try {
            await navigator.clipboard.writeText(
                "nolaristiyanti@gmail.com"
            );

            showToast("Email copied to clipboard!");
        } catch (error) {
            showToast("Unable to copy email.");
        }
    });
});