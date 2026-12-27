
document.addEventListener("DOMContentLoaded", function () {

    // Get HTML elements
    const typingText = document.getElementById("typing-text");
    const unlockButton = document.getElementById("unlock-btn");
    const secretMessage = document.getElementById("secret-message");

    // Check required elements
    if (!typingText || !unlockButton || !secretMessage) {
        document.body.innerHTML = `
            <h2 style="color:red; font-family:monospace;">
                SYSTEM ERROR: REQUIRED HTML ELEMENT NOT FOUND
            </h2>
            <p style="color:white; font-family:monospace;">
                Check the IDs in index.html
            </p>
        `;
        return;
    }

    // Terminal messages
    const messages = [
        "INITIALIZING SECURE CONNECTION...",
        "ACCESSING CLASSIFIED FILE...",
        "VERIFYING IDENTITY...",
        "IDENTITY VERIFIED.",
        "A SPECIAL MESSAGE HAS BEEN DETECTED.",
        "SYSTEM READY. A SECRET AWAITS..."
    ];

    let messageIndex = 0;
    let characterIndex = 0;
    let isUnlocked = false;

    // Initial setup
    typingText.textContent = "";

    unlockButton.disabled = true;
    unlockButton.style.opacity = "0.4";
    unlockButton.style.cursor = "not-allowed";

    secretMessage.classList.add("hidden");

    // Typing animation
    function typeMessage() {

        if (messageIndex >= messages.length) {

            unlockButton.disabled = false;
            unlockButton.style.opacity = "1";
            unlockButton.style.cursor = "pointer";

            return;
        }

        const currentMessage = messages[messageIndex];

        if (characterIndex < currentMessage.length) {

            typingText.textContent += currentMessage.charAt(characterIndex);

            characterIndex++;

            setTimeout(typeMessage, 45);

        } else {

            typingText.textContent += "\n\n";

            messageIndex++;
            characterIndex = 0;

            setTimeout(typeMessage, 700);
        }
    }

    // Start terminal typing
    typeMessage();

    // Unlock secret file
    unlockButton.addEventListener("click", function () {

        if (isUnlocked || unlockButton.disabled) {
            return;
        }

        isUnlocked = true;

        unlockButton.disabled = true;

        unlockButton.textContent = "[ DECRYPTING FILE... ]";

        unlockButton.classList.add("glitch-effect");

        typingText.textContent =
            "ACCESS GRANTED.\nDECRYPTING SECRET MESSAGE...";

        // Cinematic decryption delay
        setTimeout(function () {

            typingText.textContent =
                "CLASSIFIED FILE UNLOCKED.\nMESSAGE DECRYPTED SUCCESSFULLY.";

            unlockButton.textContent =
                "[ SECRET FILE UNLOCKED ❤️ ]";

            // Prepare second page elements
            const heart = secretMessage.querySelector(".heart-glow");

            const revealElements = secretMessage.querySelectorAll(
                ".secret-heading, .secret-text, .question-heading, .choice-buttons"
            );

            // Set starting animation states
            revealElements.forEach(function (element) {

                element.style.opacity = "0";

                element.style.transform = "translateY(20px)";

                element.style.filter = "blur(5px)";

                element.style.transition =
                    "opacity 1s ease, transform 1s ease, filter 1s ease";

            });

            // Reveal the secret section
            secretMessage.classList.remove("hidden");

            // Trigger cinematic reveal
            void secretMessage.offsetWidth;

            secretMessage.classList.add("cinematic-reveal");

            // Heart reveal
            if (heart) {

                heart.classList.remove("heart-zoom");

                void heart.offsetWidth;

                heart.classList.add("heart-zoom");

            }

            // Sequential text reveal
            revealElements.forEach(function (element, index) {

                setTimeout(function () {

                    element.style.opacity = "1";

                    element.style.transform = "translateY(0)";

                    element.style.filter = "blur(0)";

                }, 500 + (index * 350));

            });

        }, 1500);

    });

    // YES / NO BUTTON RESPONSE
    const yesButton = document.getElementById("yes-btn");
    const noButton = document.getElementById("no-btn");
    const choiceResponse = document.getElementById("choice-response");

    if (yesButton && noButton && choiceResponse) {

        yesButton.addEventListener("click", function () {

            choiceResponse.textContent =
                "YAY! 💜 I'm really happy! Thank you for making my day special. Plz dm in Insta";

            choiceResponse.style.opacity = "0";

            choiceResponse.style.transform = "translateY(15px)";

            choiceResponse.style.transition =
                "opacity 0.8s ease, transform 0.8s ease";

            void choiceResponse.offsetWidth;

            choiceResponse.style.opacity = "1";

            choiceResponse.style.transform = "translateY(0)";

            yesButton.disabled = true;
            noButton.disabled = true;

        });

        noButton.addEventListener("click", function () {

            choiceResponse.textContent =
                "That's completely okay. 💙 Thank you for being honest. I respect your choice. Dm in Insta";

            choiceResponse.style.opacity = "0";

            choiceResponse.style.transform = "translateY(15px)";

            choiceResponse.style.transition =
                "opacity 0.8s ease, transform 0.8s ease";

            void choiceResponse.offsetWidth;

            choiceResponse.style.opacity = "1";

            choiceResponse.style.transform = "translateY(0)";

            yesButton.disabled = true;
            noButton.disabled = true;

        });

    }

});
