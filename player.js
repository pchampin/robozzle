/* globals base,robozzle */

var puzzles = [{
    id:27,
    title:"Stairs",
    about:"",
    robotCol:3,
    robotRow:10,
    robotDir:0,
    subs:[10,0,0,0,0],
    allowedCommands:0,
    board:"                            BB             BB             BB             BB             BB             BB             BB             BB             BB             bB                           "
}];

base.require('html', 'robozzle');

base.domReady(function() {
    robozzle.CreateBoard(16, 12, 5, 10);
    robozzle.LoadPuzzle(puzzles[0],[]);
});

