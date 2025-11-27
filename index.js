const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Enter number of seconds to countdown: ", (seconds) => {
  let timeLeft = Number(seconds);

  const timer = setInterval(() => {
    console.log(timeLeft);
    timeLeft--;

    if (timeLeft < 0) {
      clearInterval(timer);
      console.log("Countdown Complete!");
      rl.close();
    }
  }, 1000);

  const checkStop = () => {
    rl.question("", (input) => {
      if (input.toLowerCase() === "s") {
        clearInterval(timer);
        console.log("Countdown Stopped by User!");
        rl.close();
      } else {
        setTimeout(checkStop, 0);
      }
    });
  };

  checkStop();
});
