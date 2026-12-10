// Craps Main Data
let Crapsusername = ""

//Craps Game Settings
const StartingMoney = 1000
const StartingRoundsPlayed = 0

// HTML Element IDs
const CrapsUsernameInput = "craps-username-input"
const CrapsRegistrationPane = "craps-game-registration-pane"
const CrapsMainSection = "craps-main-section"
const CrapsStatsUserName = "craps-user-name"
const CrapsStatsUserMoney = "craps-user-money"
const CrapsStatsUserRounds = "craps-user-rounds"

// In-game Variables
let currentMoney = StartingMoney
let currentRoundsPlayed = StartingRoundsPlayed


function RegisterCrapsGamePlayer() {
     Crapsusername = document.getElementById(CrapsUsernameInput).value
    
    //Username validation check
    let FirstCharIsDigitRegex = /^[0-9]|[^a-zA-Z0-9_]/g
    
    if (Crapsusername.length < 5 || FirstCharIsDigitRegex.test(Crapsusername)) {
        alert("username must be at least 5 characters long, alphanumeric and underscores only, no spaces, and cannot start with a number")
    } else {
        RemoveRegistrationPane()
        ShowMainGameSection()
        SetUpFirstRound()
    }
}

function RemoveRegistrationPane() {
    document.getElementById(CrapsRegistrationPane).style.display = "none"

}
function ShowMainGameSection() {
    document.getElementById(CrapsMainSection).style.display = "block"

}

function SetUpFirstRound() {
    document.getElementById(CrapsStatsUserName).innerHTML = Crapsusername
    currentMoney = StartingMoney
    currentRoundsPlayed = StartingRoundsPlayed
    StatsMoneyUpdate(currentMoney)
    StatsRoundsUpdate(currentRoundsPlayed)
}

function StatsMoneyUpdate(money) {
    document.getElementById(CrapsStatsUserMoney).innerHTML = money
}

function StatsRoundsUpdate(rounds) {
    document.getElementById(CrapsStatsUserRounds).innerHTML = rounds
}