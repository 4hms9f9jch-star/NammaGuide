
function startApp() {
    document.getElementById("welcomeScreen").style.display = "none";
    document.getElementById("dashboard").style.display = "block";
}

function openEligibility() {
    const section = document.getElementById("eligibilitySection");

    section.style.display = "block";

    section.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

function checkEligibility() {
    const age = document.getElementById("age").value;
    const district = document.getElementById("district").value.trim();
    const category = document.getElementById("category").value;

    const result = document.getElementById("eligibilityResult");

    if (!age || !district || !category) {
        result.innerHTML = "Please answer all three questions.";
        return;
    }

    if (age < 1 || age > 120) {
        result.innerHTML = "Please enter a valid age.";
        return;
    }

    result.innerHTML = `
        <h3>Your Profile</h3>
        <p><strong>Age:</strong> ${age}</p>
        <p><strong>District:</strong> ${district}</p>
        <p><strong>Category:</strong> ${category}</p>
        <p>Profile received successfully! We are preparing verified scheme matches for this category.</p>
    `;
}
