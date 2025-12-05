// Vanilla JS: show/hide message on Home page
document.addEventListener("DOMContentLoaded", function () {
    var btn = document.getElementById("showMessageBtn");
    var msg = document.getElementById("hiddenMessage");

    if (btn && msg) {
        btn.addEventListener("click", function () {
            if (msg.classList.contains("hidden")) {
                msg.classList.remove("hidden");
            } else {
                msg.classList.add("hidden");
            }
        });
    }
});

// jQuery: toggle dark / light theme + simple animation
$(document).ready(function () {
    $("#themeToggle").click(function () {
        $("body").toggleClass("dark");

        // Small effect
        $(".card").hide(200).show(200);
    });
});
