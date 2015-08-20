/* jshint browser: true, devel: true */
/* globals base,robozzle */


(function() {
    base.require('html', 'robozzle');
    
    base.domReady(function() {
        console.log(getURLParams());
        var puzzleName = getURLParams().load || "stairs1";
        var xhr = new XMLHttpRequest();
        xhr.open("GET", "puzzles/" + puzzleName + ".json");
        xhr.onerror = function() {
            alert("could not load puzzle");
        };
        xhr.onload = function() {
            var puzzle = JSON.parse(xhr.responseText);
            preparePuzzle(puzzle);
            robozzle.CreateBoard(
                puzzle.boardRows[0].length,
                puzzle.boardRows.length,
                puzzle.subs.length,
                Math.max.apply(null, puzzle.subs));
            robozzle.LoadPuzzle(puzzle,[]);
            var pNext = document.getElementById('next');
            console.log(puzzle.next);
            if (puzzle.next) {
                pNext.href="?load=" + puzzle.next;
            } else {
                pNext.style.display = "none";
            }
        };
        xhr.send();
    });

    function getURLParams() {
        var ret = {};
        var items = document.location.search.substr(1).split("&");
        for (var item of items) {
            var pair = item.split("=");
            ret[pair[0]] = pair[1];
        }
        return ret;
    }
                  
    function preparePuzzle(puzzle) {
        /* transform the JSON puzzle into what robozzle.LoadPuzzle expects */

        if (puzzle.board === undefined) {
            puzzle.board = String.concat.apply(null, puzzle.boardRows);
        }

        if (puzzle.robotCol === undefined) {
            puzzle.robotCol = puzzle.robot.col;
            puzzle.robotRow = puzzle.robot.row;
            puzzle.robotDir = puzzle.robot.dir;
        }

        if (puzzle.allowedCommands === undefined) {
            puzzle.allowedCommands = 0;
            var coloring = puzzle.coloring || "";
            if (coloring.contains('r')) { puzzle.allowedCommands += 1; }
            if (coloring.contains('g')) { puzzle.allowedCommands += 2; }
            if (coloring.contains('b')) { puzzle.allowedCommands += 4; }
        }
    }
}());

