const x = document.getElementById("password")
const y = document.getElementById("password2")
const button = document.getElementById("checkButton")
const output = document.getElementById("output")

button.addEventListener("click", () => {
    const password1 = x.value.trim()
    const password2 = y.value.trim()

    if (password1 === "" || password2 === "") {
        output.textContent = "Please enter password"
        output.style.color = "#8D0202"
        return
    }

    if (password1 !== password2) {
        output.textContent = "Password not matched"
        output.style.color = "#DA2E1B"
        return
    }

    if (!/["',\-_+`!@#$%&]/.test(password1)) {
        output.textContent = "Please include at least one special character: \" , ' - _ + ` ! @ # $ % &"
        output.style.color = "#8D0202"
        return
    }

    if (password1.length <= 5) {
        output.textContent = "Very Weak password"
        output.style.color = "#FB0E0E"
        return
    }

    if (password1.length <= 10) {
        output.textContent = "Weak password"
        output.style.color = "#E67E22"
        return
    }

    if (password1.length <= 15) {
        output.textContent = "Moderate password"
        output.style.color = "#EB9447"
        return
    }

    if (password1.length <= 20) {
        output.textContent = "Strong password"
        output.style.color = "#34E301"
        return
    }

    output.textContent = "Very strong password"
    output.style.color = "#1a9f2c"
})