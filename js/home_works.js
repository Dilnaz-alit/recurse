
const gmailInput = document.getElementById('gmail_input')
const gmailButton = document.getElementById('gmail_button')
const gmailResult = document.getElementById('gmail_result')

gmailButton.onclick = () => {
    const value = gmailInput.value.trim()
    const gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/ 

    if (gmailRegex.test(value)) {
        gmailResult.style.color = "green"
        gmailResult.textContent = "Beaty Gmail!"
    } else {
        gmailResult.style.color = "red"
        gmailResult.textContent = "Bad Gmail!"
    }
}



// ghghghghghgh second -----------------

const child = document.querySelector('.child_block')
const parent = document.querySelector('.parent_block')

let position = 0

function moveBlock() {
    const maxRight = parent.clientWidth - child.clientWidth

    if (position <= maxRight) {
        child.style.left = `${position}px`
        position += 3
        requestAnimationFrame(moveBlock)
    }
}

moveBlock()
