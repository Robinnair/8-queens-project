   const board = document.querySelector('.chessboard');
    let cells = [];
    let queens = [];
    renderboard();
    function renderboard() {
        for (let i = 0; i < 64; i++) {
            let cell = document.createElement('div');
            cell.classList.add('cell');
            let row = Math.floor(i / 8);
            let column = i % 8;
            if ((column + row) % 2 == 0) {
                cell.style.backgroundColor = 'olivedrab';
            }
            else {
                cell.style.backgroundColor = 'antiquewhite';
            }
            board.appendChild(cell);
            cells.push(cell);
        }
    }

    function placequeen(row, column, cells, queens) {
        let index = row * 8 + column;
        cells[index].innerHTML = '<img src="../images/queen.png" class="queen_image">';
        queens[row] = column;
        highlight(row, column, queens, cells);
    }

    function highlight(row, column, queens, cells) {


        function mark(r, c) {
            const idx = r * 8 + c;


            if (r === row && c === column) return;

            if (cells[idx].querySelector('.queen_image')) {

                cells[idx].classList.add('alert');
            } else {
                cells[idx].classList.add('highlight');
            }
        }

        // ROW
        for (let c = 0; c < 8; c++) {
            mark(row, c);
        }

        // COLUMN
        for (let r = 0; r < 8; r++) {
            mark(r, column);
        }


        for (let i = 1; i < 8; i++) {

            if (row + i < 8 && column + i < 8)
                mark(row + i, column + i);


            if (row - i >= 0 && column - i >= 0)
                mark(row - i, column - i);

            if (row - i >= 0 && column + i < 8)
                mark(row - i, column + i);

            if (row + i < 8 && column - i >= 0)
                mark(row + i, column - i);
        }
    }

    async function solve(row, queens) 
    {
        if (row === 8) {
            const sound_object=new Audio("../sound/44714600_tada-fanfare_by_greenwaysound_preview.mp3");
            sound_object.play();
            return true;
        }
        let column=shuffledcolumns();
        for (let col of column) 
        {
            if (!isAttacked(row, col, queens)) 
            {
                placequeen(row, col, cells, queens);
                queens[row] = col;
                playfor(1000);
                await sleep(400);
                if (await solve(row + 1, queens)) {
                    return true;
                }
            
                removequeen(row,col,queens,cells);
                await sleep(400);
                queens[row] = undefined;
            }
        }
        return false;
    }

        function shuffledcolumns()
        {
            let col=[0,1,2,3,4,5,6,7];
            for(let i=col.length-1;i>=0;i--)
            {
                let j=Math.floor(Math.random()*(i+1));
                [col[i],col[j]]=[col[j],col[i]];
            }
            return col;
        }

        function sleep(ms)
        {
            return new Promise(resolve=>setTimeout(resolve,ms));
        }
        function playfor(ms)
        {
            const sound_object= new Audio("../sound/11657386_chess-pieces-and-board_by_soundhills_preview.mp3");
            sound_object.currentTime=0;
            sound_object.play();

            setTimeout(()=>{
                sound_object.pause();
                sound_object.currentTime=0;
            },ms);
        }

    function removequeen(row,col,queens,cells)
    {
            let index=row*8+col;
            cells[index].innerHTML="";
            clearBoardHighlights(cells);
            queens[row]=undefined;
    }

    function isAttacked(row, col,queens) {
        for (let r = 0; r < queens.length; r++) 
        {
            let c = queens[r];
            if (c === col || Math.abs(r - row) === Math.abs(c - col)) 
            {
                return true;
            }
        }
        return false;
    }

    function clearBoardHighlights(cells) 
    {
        for (let cell of cells) 
        {
            cell.classList.remove('highlight', 'alert');
        }
    }
