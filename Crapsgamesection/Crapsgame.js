// HTML Element IDs
const CrapsUsernameInput = "craps-username-input"
const CrapsRegistrationPane = "craps-game-registration-pane"
const CrapsMainSection = "craps-main-section"

function RegisterCrapsGamePlayer() {
    let Crapsusername = document.getElementById(CrapsUsernameInput).value
    
    //Username validation check
    let FirstCharIsDigitRegex = /^[0-9]|[^a-zA-Z0-9_]/g
    
    if (Crapsusername.length < 5 || FirstCharIsDigitRegex.test(Crapsusername)) {
        alert("username must be at least 5 characters long, alphanumeric and underscores only, no spaces, and cannot start with a number")
    }else {
        RemoveRegistrationPane()
        ShowMainGameSection()
    }
}

function RemoveRegistrationPane() {
    document.getElementById(CrapsRegistrationPane).style.display = "none"

}
function ShowMainGameSection() {
    document.getElementById(CrapsMainSection).style.display = "block"

}