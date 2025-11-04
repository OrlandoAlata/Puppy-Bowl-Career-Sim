const API_URL = "https://fsa-puppy-bowl.herokuapp.com/api/2510-Orlando/players";

const allPlayers = document.querySelector("#allPlayers");
const singlePlayerDiv = document.querySelector("#singlePlayer");
const addPlayerForm = document.querySelector("#addPlayerForm");

let players = [];
let singlePlayer;

const getTeamName = (teamId) => {
  if (teamId === 10378) return "Fluff";
  if (teamId === 10377) return "Ruff";
  return "Unassigned";
};

const fetchAllPlayers = async () => {
  try {
    const response = await fetch(
      "https://fsa-puppy-bowl.herokuapp.com/api/2510-Orlando/players"
    );
    const data = await response.json();
    console.log(data.data);
    players = data.data.players;
    render();
  } catch (error) {
    console.error(error);
  }
};
fetchAllPlayers();

const render = () => {
  const html = players.map((player) => {
    return `<div>
        <h2 class="pName" data-id="${player.id}">${player.name}</h2>
      </div>`;
  });

  allPlayers.innerHTML = html.join("");

  if (!singlePlayer) {
    singlePlayerDiv.innerHTML = "Click a player to view their info!";
  } else {
    singlePlayerDiv.innerHTML = `
      <div>
        <img src = "${singlePlayer.imageUrl}"/>
        <h2> Name: ${singlePlayer.name}</h2>
        <h3> ID: ${singlePlayer.id}</h3>
        <h3> Breed: ${singlePlayer.breed}</h3>
        <h3> Team: ${getTeamName(singlePlayer.teamId)}</h3>
        <h3> Status: ${singlePlayer.status}</h3>
        <button class="playerDelete" data-id="${
          singlePlayer.id
        }">Remove Player</button>
      </div>
    `;
  }
};

allPlayers.addEventListener("click", async (event) => {
  if (event.target.classList.contains("pName")) {
    const id = event.target.getAttribute("data-id") * 1;
    console.log(id);
    try {
      const response = await fetch(
        `https://fsa-puppy-bowl.herokuapp.com/api/2510-Orlando/players/${id}`
      );
      const data = await response.json();
      console.log(data.data);
      singlePlayer = data.data.player;
      render();
    } catch (error) {
      console.error(error);
    }
  }
});

addPlayerForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const formData = new FormData(addPlayerForm);
  const newPlayer = {
    name: formData.get("pName"),
    breed: formData.get("pBreed"),
    status: formData.get("pStatus"),
  };
  try {
    const response = await fetch(
      "https://fsa-puppy-bowl.herokuapp.com/api/2510-Orlando/players",
      {
        method: "POST",
        headers: { "Content-type": "application/json" },
        body: JSON.stringify(newPlayer),
      }
    );
    const data = await response.json();
    console.log("POST response:", data);
    players.push(data.data.newPlayer);
    render();
  } catch (error) {
    console.error(error);
  }
});

singlePlayerDiv.addEventListener("click", async (event) => {
  if (event.target.classList.contains("playerDelete")) {
    const id = event.target.getAttribute("data-id") * 1;
    console.log(id);
    try {
      const response = await fetch(
        `https://fsa-puppy-bowl.herokuapp.com/api/2510-Orlando/players/${id}`,
        {
          method: "DELETE",
        }
      );
      players = players.filter((player) => {
        return player.id !== id;
      });
      singlePlayer = null;
      render();
      const data = await response.json();
      console.log(data);
    } catch (error) {
      console.error(error);
    }
  }
});
const init = async () => {
  await fetchAllPlayers();

  render();
};

init();
