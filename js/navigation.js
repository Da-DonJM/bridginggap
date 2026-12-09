
/* =========================================================
   BRIDGING GAP INSURANCE AGENCY
   Navigation Controller
   File: js/navigation.js
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    // ELEMENT REFERENCES
    const menuToggle = document.getElementById("menuToggle");
    const mainNavigation = document.getElementById("mainNavigation");

    const insuranceDropdown = document.getElementById(
        "insuranceDropdown"
    );

    const dropdownToggle = insuranceDropdown
        ? insuranceDropdown.querySelector(".dropdown-toggle")
        : null;

    // CHECK REQUIRED ELEMENTS
    if (!menuToggle || !mainNavigation) {
        return;
    }

    // =====================================================
    // MOBILE MENU
    // =====================================================

    function openMenu() {

        mainNavigation.classList.add("active");

        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute("aria-label", "Close navigation menu");

        menuToggle.innerHTML =
            '<span aria-hidden="true">&times;</span>';
    }

    function closeMenu() {

        mainNavigation.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");

        menuToggle.innerHTML =
            '<span aria-hidden="true">&#9776;</span>';

        closeDropdown();
    }

    menuToggle.addEventListener("click", function () {

        const isOpen = mainNavigation.classList.contains("active");

        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }

    });

    // =====================================================
    // INSURANCE DROPDOWN
    // =====================================================

    function openDropdown() {

        if (!insuranceDropdown || !dropdownToggle) return;

        insuranceDropdown.classList.add("open");

        dropdownToggle.setAttribute("aria-expanded", "true");
    }

    function closeDropdown() {

        if (!insuranceDropdown || !dropdownToggle) return;

        insuranceDropdown.classList.remove("open");

        dropdownToggle.setAttribute("aria-expanded", "false");
    }

    if (dropdownToggle && insuranceDropdown) {

        dropdownToggle.addEventListener("click", function (event) {

            if (window.innerWidth <= 768) {

                event.preventDefault();

                const isOpen =
                    insuranceDropdown.classList.contains("open");

                if (isOpen) {
                    closeDropdown();
                } else {
                    openDropdown();
                }
            }
        });
    }

    // =====================================================
    // CLOSE MENU AFTER SELECTING ANY NAVIGATION LINK
    // =====================================================

    const navigationLinks = mainNavigation.querySelectorAll(
        "a:not(.dropdown-toggle)"
    );

    navigationLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            if (window.innerWidth <= 768) {

                const destination = new URL(
                    link.href,
                    window.location.href
                );

                // NORMALISE URL PATHS
                const currentPath =
                    window.location.pathname.replace(/\/+$/, "");

                const destinationPath =
                    destination.pathname.replace(/\/+$/, "");

                const isSamePage =
                    destination.origin === window.location.origin &&
                    destinationPath === currentPath &&
                    destination.search === window.location.search &&
                    !destination.hash;

                // PREVENT UNNECESSARY RELOAD ON CURRENT PAGE
                if (isSamePage) {
                    event.preventDefault();
                }

                // ALWAYS CLOSE MOBILE NAVIGATION
                closeMenu();
            }

        });

    });

    // =====================================================
    // CLOSE WHEN CLICKING OUTSIDE
    // =====================================================

    document.addEventListener("click", function (event) {

        const clickedInsideNavigation =
            mainNavigation.contains(event.target);

        const clickedMenuButton =
            menuToggle.contains(event.target);

        if (!clickedInsideNavigation && !clickedMenuButton) {

            if (window.innerWidth <= 768) {
                closeMenu();
            }

            closeDropdown();
        }

    });

    // =====================================================
    // KEYBOARD ACCESSIBILITY
    // =====================================================

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            closeMenu();

            menuToggle.focus();
        }

    });

    // =====================================================
    // RESPONSIVE WINDOW HANDLING
    // =====================================================

    window.addEventListener("resize", function () {

        if (window.innerWidth > 768) {
            closeMenu();
        }

    });

});
