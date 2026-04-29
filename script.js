// 💌 Typing Animation (only runs if #typing exists)
const text = `These 3 years with you have been the most beautiful journey of my life. 
From the little laughs to the deep talks, from the tough days to the happiest moments — every second with you has meant everything to me.

You didn’t just become a part of my life… you became my home, my comfort, my strength. 
I still feel the same butterflies, the same excitement, the same love — maybe even more with each passing day.

Thank you for loving me, understanding me, and standing by me through everything. 
I’m so grateful for every memory we’ve created and so excited for all the dreams we’re yet to live together.

On your special day, I just want you to know — no matter what happens, I will always choose you, again and again.

❤️ Happy Birthday, bava 💖 ✨ Here’s to forever with you ✨`;

let i = 0;
function typeEffect() {
    const el = document.getElementById("typing");
    if (!el) return;

    if (i < text.length) {
        el.innerHTML += text.charAt(i);
        i++;
        setTimeout(typeEffect, 30);
    }
}
typeEffect();


// 💥 Click Heart Explosion (works on both pages)
document.addEventListener("click", function(e) {
    for (let i = 0; i < 12; i++) {
        const heart = document.createElement("div");
        heart.innerHTML = "❤️";
        heart.className = "explosion-heart";
        document.body.appendChild(heart);

        heart.style.left = e.clientX + "px";
        heart.style.top = e.clientY + "px";

        const angle = Math.random() * 2 * Math.PI;
        const distance = Math.random() * 100 + 50;

        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;

        heart.style.setProperty("--x", x + "px");
        heart.style.setProperty("--y", y + "px");

        setTimeout(() => heart.remove(), 1000);
    }
});
