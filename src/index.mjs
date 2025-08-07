import characters from "./data/caracters.mjs";
import readline from "readline";
import sleep from "./utils/sleep.mjs";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

main();

async function main() {
  // Initial messages
  console.log("🍄 Welcome to Mario Kart Race Battles Simulator! 🍌");

  await sleep(() => console.log("Prepare to select your character!"));

  let selectedCharacter = await selectCharacter();
  console.log(`Welcome, ${selectedCharacter.icon} ${selectedCharacter.name}!`);

  const opponents = characters.filter((c) => c.id !== selectedCharacter.id);
  const randomCharacter =
    opponents[Math.floor(Math.random() * opponents.length)];

  await sleep(() =>
    console.log(
      `Your opponent will be ${randomCharacter.icon} ${randomCharacter.name}!`
    )
  );

  await sleep(() => console.log(`🚦 The race will start now 🚥`));

  await sleep(() => race(5, selectedCharacter, randomCharacter));
}

// --------- Functions --------- //
async function selectCharacter() {
  while (true) {
    const input = await askQuestion(
      `Select a character by its number:\n${characters
        .map((c) => `${c.id} - ${c.icon} ${c.name}`)
        .join("\n")}\n> `
    );

    const selected = characters.find((c) => c.id === Number(input));
    if (selected) return selected;

    await sleep(() => console.log("Invalid character. Try again."), 1000);
  }
}

function askQuestion(query) {
  return new Promise((resolve) => rl.question(query, resolve));
}

async function race(
  raceLength,
  user,
  opponent,
  currentBlock,
  userScore,
  opponentScore
) {
  let userPoints = !userScore || userScore <= 0 ? 0 : userScore;
  let opponentPoints = !opponentScore || opponentScore <= 0 ? 0 : opponentScore;

  // Selecting the current race block
  let raceBlocks = ["Straight 🛣️", "Curve 🏞", "Battle 💥"];

  let currentRaceBlockNumber = currentBlock ? currentBlock : 1;

  let randomBlock = raceBlocks[Math.floor(Math.random() * raceBlocks.length)];

  await sleep(() => console.log(`\n---------------------------------------\n`));

  if (currentRaceBlockNumber <= raceLength) {
    await sleep(() =>
      console.log(`The block number ${currentRaceBlockNumber} is...`)
    );

    await sleep(() => console.log(`${randomBlock.toUpperCase()}`));

    await sleep(() => console.log("🛡️ " + `Let's start the battle!!! ⚔️`));
    // Rolling User's and Opponent's dice
    await sleep(() => console.log(`Prepare to roll the dice 🎲`));

    await sleep(() => {});

    await askQuestion("Press ENTER ➥ ");

    let userDice = 0;
    userDice = rollDice();

    await sleep(() =>
      console.log(
        `${user.icon} ${user.name} received ${userDice} on the dice 🎲!`
      )
    );

    await sleep(() =>
      console.log(
        `Now it's ${opponent.icon} ${opponent.name}${
          opponent.name[opponent.name.length - 1].toLowerCase() === "s"
            ? "'"
            : "'s"
        } turn to roll the dice 🎲!`
      )
    );

    let opponentDice = 0;
    opponentDice = rollDice();

    await sleep(() =>
      console.log(
        `${opponent.icon} ${opponent.name} received ${opponentDice} on the dice 🎲!`
      )
    );

    // Beginning the battle

    switch (randomBlock) {
      case "Straight 🛣️":
        let totalUserSpeed = user.attributes.speed + userDice;
        let totalOpponentSpeed = opponent.attributes.speed + opponentDice;

        await sleep(() =>
          console.log(
            `${user.icon} ${user.name}${
              user.name[user.name.length - 1].toLowerCase() === "s" ? "'" : "'s"
            } total SPEED was: ${
              user.attributes.speed
            } + ${userDice} = ${totalUserSpeed} points! 💨`
          )
        );

        await sleep(() =>
          console.log(
            `And ${opponent.icon} ${opponent.name}${
              opponent.name[opponent.name.length - 1].toLowerCase() === "s"
                ? "'"
                : "'s"
            } total SPEED was: ${
              opponent.attributes.speed
            } + ${opponentDice} = ${totalOpponentSpeed} points! 💨`
          )
        );

        await sleep(() => {
          if (totalOpponentSpeed > totalUserSpeed) {
            opponentPoints += 1;
            console.log(
              `${opponent.icon} ${opponent.name} won the block! +1 point`
            );
          } else if (totalOpponentSpeed < totalUserSpeed) {
            userPoints += 1;
            console.log(`${user.icon} ${user.name} won the block! +1 point`);
          } else {
            opponentPoints += 1;
            userPoints += 1;
            console.log(`It was a TIE! Both got +1 point 🤝`);
          }
        });

        await sleep(() => {
          race(
            5,
            user,
            opponent,
            currentRaceBlockNumber + 1,
            userPoints,
            opponentPoints
          );
        });

        break;

      case "Curve 🏞":
        let totalUserHandling = user.attributes.handling + userDice;
        let totalOpponentHandling = opponent.attributes.handling + opponentDice;

        await sleep(() =>
          console.log(
            `${user.icon} ${user.name}${
              user.name[user.name.length - 1].toLowerCase() === "s" ? "'" : "'s"
            } total HANDLING was: ${
              user.attributes.handling
            } + ${userDice} = ${totalUserHandling} points! 🕹️`
          )
        );

        await sleep(() =>
          console.log(
            `And ${opponent.icon} ${opponent.name}${
              opponent.name[opponent.name.length - 1].toLowerCase() === "s"
                ? "'"
                : "'s"
            } total HANDLING was: ${
              opponent.attributes.handling
            } + ${opponentDice} = ${totalOpponentHandling} points! 🕹️`
          )
        );

        await sleep(() => {
          if (totalOpponentHandling > totalUserHandling) {
            opponentPoints += 1;
            console.log(
              `${opponent.icon} ${opponent.name} won the block! +1 point`
            );
          } else if (totalOpponentHandling < totalUserHandling) {
            userPoints += 1;
            console.log(`${user.icon} ${user.name} won the block! +1 point`);
          } else {
            opponentPoints += 1;
            userPoints += 1;
            console.log(`It was a TIE! Both got +1 point 🤝`);
          }
        });

        await sleep(() => {
          race(
            5,
            user,
            opponent,
            currentRaceBlockNumber + 1,
            userPoints,
            opponentPoints
          );
        });
        break;

      case "Battle 💥":
        let totalUserPower = user.attributes.power + userDice;
        let totalOpponentPower = opponent.attributes.power + opponentDice;

        await sleep(() =>
          console.log(
            `${user.icon} ${user.name}${
              user.name[user.name.length - 1].toLowerCase() === "s" ? "'" : "'s"
            } total POWER was: ${
              user.attributes.power
            } + ${userDice} = ${totalUserPower} points! 🔥`
          )
        );

        await sleep(() =>
          console.log(
            `And ${opponent.icon} ${opponent.name}${
              opponent.name[opponent.name.length - 1].toLowerCase() === "s"
                ? "'"
                : "'s"
            } total POWER was: ${
              opponent.attributes.power
            } + ${opponentDice} = ${totalOpponentPower} points! 🔥`
          )
        );

        await sleep(() => {
          if (totalOpponentPower > totalUserPower) {
            opponentPoints += 1;
            userPoints -= 1;
            console.log(
              `${opponent.icon} ${opponent.name} won the block! +1 point and -1 point to ${user.icon} ${user.name}`
            );
          } else if (totalOpponentPower < totalUserPower) {
            userPoints += 1;
            opponentPoints -= 1;
            console.log(
              `${user.icon} ${user.name} won the block! +1 point and -1 point to ${opponent.icon} ${opponent.name}`
            );
          } else {
            opponentPoints += 1;
            userPoints += 1;
            console.log(`It was a TIE! Both got +1 point 🤝`);
          }
        });

        await sleep(() => {
          race(
            5,
            user,
            opponent,
            currentRaceBlockNumber + 1,
            userPoints,
            opponentPoints
          );
        });
        break;
    }
  } else {
    await sleep(() => {
      console.log(`And the winner is...`);
    });
    if (userPoints > opponentPoints) {
      await sleep(() => {
        console.log(
          `🏆 ${user.icon} ${user.name}, with ${userPoints} points. Congratulations! 🥇`
        );
      });
      await sleep(() => {
        console.log("Feito por Luis Henrique. Obrigado por jogar!");
        rl.close();
      });
    } else if (userPoints < opponentPoints) {
      await sleep(() => {
        console.log(
          `🏆 ${opponent.icon} ${opponent.name}, with ${opponentPoints} points! 🥇`
        );
      });
      await sleep(() => {
        console.log("Feito por Luis Henrique. Obrigado por jogar!");
        rl.close();
      });
    } else {
      await sleep(() => {
        console.log(
          `🤝 It's a TIE! Both ${user.name} and ${opponent.name} got ${opponentPoints} points. ⚖️`
        );
      });
      await sleep(() => {
        console.log("Feito por Luis Henrique. Obrigado por jogar!");
        rl.close();
      });
    }
  }
}

function rollDice() {
  let random = Math.floor(Math.random() * 6) + 1;

  return random;
}
