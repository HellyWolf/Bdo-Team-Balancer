const players = [];
let generatedTeams = [];

const teamCount = document.getElementById("teamCount");
const teamSize = document.getElementById("teamSize");

for (let i = 2; i <= 20; i++) {

    let option1 = document.createElement("option");
    option1.value = i;
    option1.textContent = i;
    teamCount.appendChild(option1);

    let option2 = document.createElement("option");
    option2.value = i;
    option2.textContent = i;
    teamSize.appendChild(option2);
}

document.querySelectorAll('input[name="mode"]').forEach(radio => {

    radio.addEventListener("change", () => {

        if (radio.value === "teams" && radio.checked) {

            document.getElementById("teamsMode").style.display = "block";
            document.getElementById("sizeMode").style.display = "none";
        }

        if (radio.value === "size" && radio.checked) {

            document.getElementById("teamsMode").style.display = "none";
            document.getElementById("sizeMode").style.display = "block";
        }
    });
});

function addPlayer() {

    const name = document.getElementById("playerName").value.trim();
    const playerClass = document.getElementById("playerClass").value;

    if (!name) {
        alert("Please enter a player name.");
        return;
    }

    players.push({
        name,
        class: playerClass
    });

    document.getElementById("playerName").value = "";

    renderPlayers();
}

function removePlayer(index) {

    players.splice(index, 1);

    renderPlayers();
}

function renderPlayers() {

    const playerList = document.getElementById("playerList");

    playerList.innerHTML = "";

    players.forEach((player, index) => {

        const div = document.createElement("div");

        div.className = "player";

        div.innerHTML = `
            ${player.name}
            <span class="class-label">(${player.class})</span>
            <button class="remove-btn" onclick="removePlayer(${index})">X</button>
        `;

        playerList.appendChild(div);
    });
}

function shuffle(array) {

    for (let i = array.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [array[i], array[j]] = [array[j], array[i]];
    }
}

function generateTeams() {

    if (players.length === 0) {
        alert("Add players before generating teams.");
        return;
    }

    const mode = document.querySelector('input[name="mode"]:checked').value;

    let teamCountValue;

    if (mode === "teams") {

        teamCountValue = parseInt(teamCount.value);

    } else {

        const size = parseInt(teamSize.value);

        teamCountValue = Math.ceil(players.length / size);
    }

    const teams = [];

    for (let i = 0; i < teamCountValue; i++) {
        teams.push([]);
    }

    const classGroups = {};

    players.forEach(player => {

        if (!classGroups[player.class]) {
            classGroups[player.class] = [];
        }

        classGroups[player.class].push(player);
    });

    Object.values(classGroups).forEach(group => {

        shuffle(group);

        group.forEach(player => {

            let smallestTeam = teams[0];

            teams.forEach(team => {

                if (team.length < smallestTeam.length) {
                    smallestTeam = team;
                }
            });

            smallestTeam.push(player);
        });
    });

    generatedTeams = teams;

    displayTeams();
}

function displayTeams() {

    const result = document.getElementById("teamsResult");

    result.innerHTML = "<h2>Generated Teams</h2>";

    const container = document.createElement("div");

    container.className = "team-container";

    generatedTeams.forEach((team, index) => {

        const classCount = {};

        team.forEach(player => {
            classCount[player.class] = (classCount[player.class] || 0) + 1;
        });

        const div = document.createElement("div");

        div.className = "team";

        let html = `
            <h3>
                Team ${index + 1}<br>
                <span class="count">${team.length} players</span>
            </h3>
        `;

        team.forEach(player => {

            html += `
                <div>
                    ${player.name}
                    <span class="class-label">(${player.class})</span>
                </div>
            `;
        });

        html += "<hr><strong>Class distribution:</strong><br>";

        for (const cls in classCount) {

            html += `${cls}: ${classCount[cls]}<br>`;
        }

        div.innerHTML = html;

        container.appendChild(div);
    });

    result.appendChild(container);
}

function copyDiscord() {

    if (generatedTeams.length === 0) {
        alert("No teams generated.");
        return;
    }

    let text = "";

    generatedTeams.forEach((team, index) => {

        text += `=== TEAM ${index + 1} ===\n`;

        team.forEach(player => {
            text += `${player.name} (${player.class})\n`;
        });

        text += "\n";
    });

    navigator.clipboard.writeText(text);

    alert("Copied to clipboard!");
}