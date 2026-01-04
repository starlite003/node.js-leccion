//                                 MODULES

// commonJS,every file is modeule (by default)
// Modules - encapsulated code (only share minimum)

const names = require("./4-names");
console.log(names);

const sayHi = require("./5-utils");
const data = require("./6-alternative-flavour");
console.log(data);

require("./7-mind-grenade");
const { julio, alberto } = names;

// sayHi("ernesto");
// sayHi(julio);
// sayHi(alberto);
