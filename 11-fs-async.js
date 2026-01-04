const { readFile, writeFile } = require("fs");

console.log("start");

readFile("./content/first.txt", "utf8", (err, result) => {
  if (err) {
    console.log(err);
    return;
  } else {
    const uno = result;
    readFile("./content/second.txt", "utf8", (error, result) => {
      if (err) {
        console.log(err);
        return;
      }
      const dos = result;
      writeFile(
        "./content/result-async.txt",
        "here are the values",
        (error, result) => {
          if (error) {
            console.log(error);
            return;
          }
          console.log("done with this task");
        }
      );
    });
  }
});

console.log("starting next task ");
