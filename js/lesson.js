
const phoneInput = document.querySelector("#phone_input")
const phoneButton = document.querySelector("#phone_button")
const phoneResult = document.querySelector("#phone_result")

phoneButton.onclick = () => {
    const value = phoneInput.value.trim()

    const phoneRegex = /^\+996 \d{3}-\d{2}-\d{2}-\d{2}$/

    if (phoneRegex.test(value)) {
        phoneResult.style.color = "green"
        phoneResult.textContent = "You are hero!"
    } else {
        phoneResult.style.color = "red"
        phoneResult.textContent = "Bad number!"
    }
}
