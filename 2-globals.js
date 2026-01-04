
/* in node.js we have GLOBALS and not WINDOWS

__dirname - path to current directory 
__ filename - filename
require  - function  to use modules (commonJS)
moduel - info about current module(file)
process - info about env where the program is being executed
 */

console.log(__dirname);

setInterval(() => {
  console.log("hola el mundo");
}, 1000);
