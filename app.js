let stage = 1;
const boardWidth  = 16;
const boardHeight = 9;

const boardElement = document.getElementById('board');
const wrapperElement = document.getElementById('board-wrapper');
const pathLayer = document.getElementById('path-layer');

const SVG_NS = 'http://www.w3.org/2000/svg';


const announceElement = document.getElementById("announce");
const announcement = announceElement.querySelector("h2");
const announceButton = announceElement.querySelector("button");
announceElement.style.display = "none";

const character = {
    aoko: {
        path: "./characters/aoko.png",
        val: 1
    },

    aoko_2: {
        path: "./characters/aoko_2.png",
        val: 2
    },

    chiikabu: {
        path: "./characters/chiikabu.png",
        val: 3
    },

    chiikabu_2: {
        path: "./characters/chiikabu_2.png",
        val: 4
    },

    chiikawa: {
        path: "./characters/chiikawa.png",
        val: 5
    },

    chiikawa_2: {
        path: "./characters/chiikawa_2.png",
        val: 6
    },

    chiikawa_3: {
        path: "./characters/chiikawa_3.png",
        val: 7
    },

    chiikawa_4: {
        path: "./characters/chiikawa_4.png",
        val: 8
    },

    chiikawa_5: {
        path: "./characters/chiikawa_5.png",
        val: 9
    },

    furuhonya: {
        path: "./characters/furuhonya.png",
        val: 10
    },

    furuhonya_2: {
        path: "./characters/furuhonya_2.png",
        val: 11
    },

    furuhonya_3: {
        path: "./characters/furuhonya_3.png",
        val: 12
    },

    hachiware: {
        path: "./characters/hachiware.png",
        val: 13
    },

    hachiware_2: {
        path: "./characters/hachiware_2.png",
        val: 14
    },

    hachiware_3: {
        path: "./characters/hachiware_3.png",
        val: 15
    },

    kurimanju: {
        path: "./characters/kurimanju.png",
        val: 16
    },

    kurimanju_2: {
        path: "./characters/kurimanju_2.png",
        val: 17
    },

    momonga: {
        path: "./characters/momonga.png",
        val: 18
    },

    momonga_2: {
        path: "./characters/momonga_2.png",
        val: 19
    },

    momonga_3: {
        path: "./characters/momonga_3.png",
        val: 20
    },

    rakko: {
        path: "./characters/rakko.png",
        val: 21
    },

    rakko_2: {
        path: "./characters/rakko_2.png",
        val: 22
    },

    rakko_3: {
        path: "./characters/rakko_3.png",
        val: 23
    },

    rakko_4: {
        path: "./characters/rakko_4.png",
        val: 24
    },

    shisa: {
        path: "./characters/shisa.png",
        val: 25
    },

    shisa_2: {
        path: "./characters/shisa_2.png",
        val: 26
    },

    shisa_3: {
        path: "./characters/shisa_3.png",
        val: 27
    },

    siren: {
        path: "./characters/siren.png",
        val: 28
    },

    siren_2: {
        path: "./characters/siren_2.png",
        val: 29
    },

    usagi: {
        path: "./characters/usagi.png",
        val: 30
    },

    usagi_2: {
        path: "./characters/usagi_2.png",
        val: 31
    },

    usagi_3: {
        path: "./characters/usagi_3.png",
        val: 32
    },

    usagi_4: {
        path: "./characters/usagi_4.png",
        val: 33
    },

    usagi_5: {
        path: "./characters/usagi_5.png",
        val: 34
    },

    usagi_6: {
        path: "./characters/usagi_6.png",
        val: 35
    },
};

const charKeys = Object.keys(character);

const timerElement = document.querySelector("#timer")
const remainTimeEl = timerElement.querySelector("#remain-time")
const stageTime = 60 * 5;
let finishedStage = false;


let board = Array.from({length: boardHeight + 2}, () => {
    return Array(boardWidth + 2).fill(0);
});

console.log(board);
console.log(board.length);
console.log(board[1].length);


// <====================== GET RANDOM CARD PAIRS ======================>
function getRandomPairs() {
    const pairCount = (boardWidth * boardHeight) / 2;   // 72 pairs
    const list = [];

    const keys = [...charKeys];  // Create copy of charKeys
    shuffle(keys);

    // Phát lần lượt theo vòng tròn: key0, key1, ..., key27, key0, key1, ...
    for (let i = 0; i < pairCount; i++) {
        const key = keys[i % keys.length];
        list.push(key, key);
    }

    shuffle(list);
    return list;
}

// <---------- Fisher-Yates Shuffle ---------->
function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
}


function renderNewBoard() {
    for (let r=1; r <= boardHeight; r++) {
        for (let c=1; c <= boardWidth; c++) {
            board[r][c] = 1;
        }
    }
    boardElement.replaceChildren();
    let charsList = getRandomPairs();

    for (let r_idx=1; r_idx <= boardHeight; r_idx++) {
        const rowElement = document.createElement('div');
        rowElement.className = 'row';
        
        for (let c_idx=1; c_idx <= boardWidth; c_idx++) {
            if (board[r_idx][c_idx] !== 0) {
                const key = charsList.pop();
                
                const button = document.createElement('button');
                button.className = 'char-card';
                button.dataset.row = r_idx;
                button.dataset.col = c_idx;

                const img = document.createElement('img');
                img.src = character[key].path;
                img.alt = key;
                board[r_idx][c_idx] = character[key].val;

                button.append(img);
                rowElement.append(button);
            }
        }

        boardElement.append(rowElement);
    }

    finishedStage = false;
    countDown(stageTime);
}

renderNewBoard();
if (!findMove()) {
    setTimeout(shuffleBoard(), 450);
}

console.log(board);


// <====================== CHECK CONNECTION ======================>
function lineClear(r1, c1, r2, c2) {
    // HORIZONTAL LINE
    if (r1 === r2) {
        for (let c = Math.min(c1, c2) + 1; c < Math.max(c1, c2); c++) {
            if (board[r1][c] !== 0) {
                return false;
            }
        }
        return true
    }

    // VERTICAL LINE
    if (c1 === c2) {
        for (let r = Math.min(r1, r2) + 1; r < Math.max(r1, r2); r++) {
            if (board[r][c1] !== 0) {
                return false;
            }
        }
        return true;
    }
    
    return false;
}

function canConnect(a, b) {
    const [r1, c1] = a;
    const [r2, c2] = b;

    if (r1 === r2 && c1 === c2) return null;
    if (
        board[r1][c1] !== board[r2][c2] ||
        board[r1][c1] === 0
    ) return null;

    // 0 lần rẽ
    if (
        (r1 === r2 || c1 === c2) &&
        lineClear(r1, c1, r2, c2)
    ) return [a, b];

    // 1 lần rẽ: chữ L, thử 2 góc (r1,c2) và (r2,c1)
    if (
        board[r1][c2] === 0 &&
        lineClear(r1, c1, r1, c2) &&
        lineClear(r1, c2, r2, c2)
    ) return [a, [r1, c2], b];

    if (
        board[r2][c1] === 0 &&
        lineClear(r1, c1, r2, c1) &&
        lineClear(r2, c1, r2, c2)
    ) return [a, [r2, c1], b];

    // 2 lần rẽ: quét từng cột làm đường dọc trung gian
    for (let c = 0; c < boardWidth + 2; c++) {
        if (c === c1 || c === c2) continue;
        if (board[r1][c] === 0 &&
            board[r2][c] === 0 &&
            lineClear(r1, c1, r1, c) &&
            lineClear(r1, c, r2, c) &&
            lineClear(r2, c, r2, c2)
        ) return [a, [r1, c], [r2, c], b];
    }
    
    // 2 lần rẽ: quét từng hàng làm đường ngang trung gian
    for (let r = 0; r < boardHeight + 2; r++) {
        if (r === r1 || r === r2) continue;
        if (board[r][c1] === 0 &&
            board[r][c2] === 0 &&
            lineClear(r1, c1, r, c1) && // Từ điểm đầu -> điểm bắt đầu đg nối ngang
            lineClear(r, c1, r, c2) &&  // Điểm bắt đầu đg ngang -> điểm cuối đg ngang
            lineClear(r, c2, r2, c2)    // Điểm cuối đg ngang -> điểm cuối
        ) return [a, [r, c1], [r, c2], b];
    }

    return null;
}


// <====================== DRAW CONNECT PATH ======================>

function getCard(row, col) {
    return boardElement.querySelector(
        `.char-card[data-row="${row}"][data-col="${col}"]`
    );
}

// Tâm của ô (r, c) theo pixel, tính từ góc trên trái của khung bọc
function cellCenter(r, c) {
    const wrapRect = wrapperElement.getBoundingClientRect();
    const first = getCard(1, 1).getBoundingClientRect();
    const stepX = getCard(1, 2).getBoundingClientRect().left - first.left;
    const stepY = getCard(2, 1).getBoundingClientRect().top - first.top;

    return {
        x: first.left - wrapRect.left + first.width / 2 + (c - 1) * stepX,
        y: first.top - wrapRect.top + first.height / 2 + (r - 1) * stepY
    };
}

function drawPath(path) {
    const points = path
        .map(([r, c]) => {
            const p = cellCenter(r, c);
            return `${p.x},${p.y}`;
        })
        .join(' ');

    const line = document.createElementNS(SVG_NS, 'polyline');
    line.setAttribute('points', points);
    line.setAttribute('class', 'path-line');
    pathLayer.append(line);

    setTimeout(() => line.remove(), 400);   // tự xoá sau 0,4 giây
}


// <====================== SELECT CELL ======================>
let selected = null;

function select(row, col, el) {
    selected = { row, col, el };
    selected.el.classList.add('active');
}

function clearSelection() {
    if (selected) {
        selected.el.classList.remove('active');
    }
    selected = null;
}

function removePair(cell_1, cell_2) {
    board[cell_1.row][cell_1.col] = 0;
    board[cell_2.row][cell_2.col] = 0;
    
    cell_1.el.style.visibility = 'hidden';   // Hide element, keep the board layout
    cell_2.el.style.visibility = 'hidden';
}


// <====================== FIND A VALID MOVE ======================>
function findMove() {
    // Gom các ô còn lại theo loại: { val: [[r, c], ...] }
    const groups = {};
    for (let r = 1; r <= boardHeight; r++) {
        for (let c = 1; c <= boardWidth; c++) {
            const val = board[r][c];
            if (val === 0) continue;
            if (!groups[val]) {
                groups[val] = [];
            }
            groups[val].push([r, c]);
        }
    }

    // Thử mọi cặp trong cùng một nhóm
    for (const cells of Object.values(groups)) {
        for (let i = 0; i < cells.length; i++) {
            for (let j = i + 1; j < cells.length; j++) {
                const path = canConnect(cells[i], cells[j]);
                if (path) {
                    return { a: cells[i], b: cells[j], path };
                }
            }
        }
    }

    return null;   // hết nước đi
}

function isBoardCleared() {
    for (let r = 1; r <= boardHeight; r++)
        for (let c = 1; c <= boardWidth; c++)
            if (board[r][c] !== 0) return false;
    return true;
}


// <====================== SHUFFLE BOARD ======================>
// val -> key (để từ giá trị trong ma trận tìm lại đường dẫn ảnh)
const keyByVal = {};
for (const key of charKeys) {
    keyByVal[character[key].val] = key;
}

function setCardImg(r, c, val) {
    const key = keyByVal[val];
    const img = getCard(r, c).querySelector('img');
    img.src = character[key].path;
    img.alt = key;
}

function shuffleBoard() {
    boardElement.querySelectorAll('.char-card.hint')
        .forEach(card => card.classList.remove('hint'));
    clearSelection();

    const cells = [];
    const vals = [];
    for (let r = 1; r <= boardHeight; r++) {
        for (let c = 1; c <= boardWidth; c++) {
            if (board[r][c] !== 0) {
                cells.push([r, c]);
                vals.push(board[r][c]);
            }
        }
    }

    if (cells.length === 0) return;

    for (let attempt = 0; attempt < 200; attempt++) {
        shuffle(vals);

        cells.forEach(([r, c], i) => {
            board[r][c] = vals[i];
        });

        if (findMove()) {
            break;
        }
    }

    // 3. Cập nhật ảnh trên giao diện
    cells.forEach(([r, c]) => setCardImg(r, c, board[r][c]));
}

function showHint() {
    clearSelection();

    const move = findMove();
    
    if (!move) return;
    getCard(...move.a).classList.add('hint');
    getCard(...move.b).classList.add('hint');
    setTimeout(() => {
        getCard(...move.a).classList.remove('hint');
        getCard(...move.b).classList.remove('hint');
    }, 800);
}


// <====================== PULL DOWN ======================>
function pullDown() {
    for (let c = 1; c <= boardWidth; c++) {
        let bottomGap = boardHeight;

        for (let r = boardHeight; r >= 1; r--) {
            if (board[r][c] === 0) continue;

            if (r != bottomGap) {
                board[bottomGap][c] = board[r][c];
                board[r][c] = 0;
            }
            
            bottomGap--;
        }
    }
}


// <====================== PULL UP ======================>
function pullUp() {
    for (let c = 1; c <= boardWidth; c++) {
        let topGap = 1;

        for (let r = 1; r <= boardHeight; r++) {
            if (board[r][c] === 0) continue;

            if (r != topGap) {
                board[topGap][c] = board[r][c];
                board[r][c] = 0;
            }
            
            topGap++;
        }
    }
}


// <====================== PULL LEFT ======================>
function pullLeft() {
    for (let r = 1; r <= boardHeight; r++) {
        let leftGap = 1;

        for (let c = 1; c <= boardWidth; c++) {
            if (board[r][c] === 0) continue;

            if (c != leftGap) {
                board[r][leftGap] = board[r][c];
                board[r][c] = 0;
            }
            
            leftGap++;
        }
    }
}


// <====================== PULL RIGHT ======================>
function pullRight() {
    for (let r = 1; r <= boardHeight; r++) {
        let rightGap = boardWidth;

        for (let c = boardWidth; c >= 1; c--) {
            if (board[r][c] === 0) continue;

            if (c != rightGap) {
                board[r][rightGap] = board[r][c];
                board[r][c] = 0;
            }
            
            rightGap--;
        }
    }
}


// <====================== >>> PULL CENTER <<< ======================>
function pullCenter() {    
    for (let r = 1; r <= boardHeight; r++) {
        let leftGap = Math.floor(boardWidth/2) + 1;
        let rightGap = Math.floor(boardWidth/2);
        
        // from LEFT to CENTER >>>
        for (let c = Math.floor(boardWidth/2); c >= 1; c--) {
            if (board[r][c] === 0) continue;

            if (c != rightGap) {
                board[r][rightGap] = board[r][c];
                board[r][c] = 0;
            }
            
            rightGap--;
        }

        // from RIGHT to CENTER <<<
        for (let c = Math.floor(boardWidth/2) + 1; c <= boardWidth; c++) {
            if (board[r][c] === 0) continue;

            if (c != leftGap) {
                board[r][leftGap] = board[r][c];
                board[r][c] = 0;
            }
            
            leftGap++;
        }
    }
}


//                          ↓↓↓↓↓↓↓↓↓
// <====================== PULL MIDDLE ======================>
//                          ↑↑↑↑↑↑↑↑↑
function pullMiddle() {    
    for (let c = 1; c <= boardWidth; c++) {
        let topGap = Math.floor(boardHeight/2) + 1;
        let bottomGap = Math.floor(boardHeight/2);
        
        // from TOP to MIDDLE ↓↓↓
        for (let r = Math.floor(boardHeight/2); r >= 1; r--) {
            if (board[r][c] === 0) continue;

            if (r != bottomGap) {
                board[bottomGap][c] = board[r][c];
                board[r][c] = 0;
            }
            
            bottomGap--;
        }

        // from BOTTOM to MIDDLE ↑↑↑
        for (let r = Math.floor(boardHeight/2) + 1; r <= boardHeight; r++) {
            if (board[r][c] === 0) continue;

            if (r != topGap) {
                board[topGap][c] = board[r][c];
                board[r][c] = 0;
            }
            
            topGap++;
        }
    }
}

// <====================== <<< STRETCH HORIZONTALLY >>> ======================>
function stretchHorizontally() {
    for (let r = 1; r <= boardHeight; r++) {
        let leftGap = 1;
        let rightGap = boardWidth;
        
        // from CENTER to RIGHT >>>
        for (let c = boardWidth; c >= Math.floor(boardWidth/2) + 1; c--) {
            if (board[r][c] === 0) continue;

            if (c != rightGap) {
                board[r][rightGap] = board[r][c];
                board[r][c] = 0;
            }
            
            rightGap--;
        }

        // from CENTER to LEFT <<<
        for (let c = 1; c <= Math.floor(boardWidth/2); c++) {
            if (board[r][c] === 0) continue;

            if (c != leftGap) {
                board[r][leftGap] = board[r][c];
                board[r][c] = 0;
            }
            
            leftGap++;
        }
    }
}


//                              ↑↑↑↑↑↑↑↑↑
// <====================== STRETCH VERTICALLY ======================>
//                              ↓↓↓↓↓↓↓↓↓
function stretchVertically() {    
    for (let c = 1; c <= boardWidth; c++) {
        let topGap = 1;
        let bottomGap = boardHeight;
        
        // from MIDDLE to BOTTOM ↓↓↓
        for (let r = boardHeight; r >= Math.floor(boardHeight/2) + 1; r--) {
            if (board[r][c] === 0) continue;

            if (r != bottomGap) {
                board[bottomGap][c] = board[r][c];
                board[r][c] = 0;
            }
            
            bottomGap--;
        }

        // from MIDDLE to TOP ↑↑↑
        for (let r = 1; r <= Math.floor(boardHeight/2); r++) {
            if (board[r][c] === 0) continue;

            if (r != topGap) {
                board[topGap][c] = board[r][c];
                board[r][c] = 0;
            }
            
            topGap++;
        }
    }
}

function syncBoardToDOM() {
    for (let r = 1; r <= boardHeight; r++) {
        for (let c = 1; c <= boardWidth; c++) {
            const card = getCard(r, c);
            const val  = board[r][c];

            if (val == 0) {
                card.style.visibility = 'hidden';
            } else {
                card.style.visibility = 'visible';
                setCardImg(r, c, val);
            }

            clearSelection();
        }
    }
}


// NEXT-STAGE button onclick
function nextStage() {
    renderNewBoard();
    if (!findMove()) {
        setTimeout(shuffleBoard(), 450);
    }
    announceElement.style.display = "none"
}


function countDown(seconds) {
    let remain = seconds;

    function render() {
        const minutes = String(Math.floor(remain / 60)).padStart(2, '0');
        const secs = String(remain % 60).padStart(2, '0');
        remainTimeEl.textContent = `${minutes}:${secs}`;
    }

    render();

    const timer = setInterval(() => {
        if (!finishedStage) {
            remain--;
        } else {
            clearInterval(timer);
        }
        render();

        if (remain <= 0) {
            clearInterval(timer);
            remainTimeEl.textContent = "00:00";
            announcement.textContent = "Time Out";
            announceButton.textContent = "Play Again"
            announceElement.style.display = "flex";
        }

    }, 1000);
}


// <====================== CELL CLICKED EVENT ======================>
boardElement.addEventListener('click', (e) => {
    const el = e.target.closest('.char-card');  // click on <img> still get data of <button>
    if (!el) return;
    
    const row = Number(el.dataset.row);
    const col = Number(el.dataset.col);
    
    if (board[row][col] === 0) return;
    
    // Click on not-selected cell -> select this cell
    if (!selected) {
        select(row, col, el);
        return;
    }
    
    // Click on selected cell -> unselect this cell
    if (selected.row === row && selected.col === col) {
        clearSelection();
        return;
    }
    
    // <-------------------- Check 2 selected cells -------------------- >
    //              Previously selected cell              Current cell
    const is_Same = board[selected.row][selected.col] === board[row][col];
    const path = is_Same ? canConnect([selected.row, selected.col], [row, col]) : null;
    
    // If can connect
    if (path) {
        drawPath(path);
        removePair(selected, { row, col, el });
        clearSelection();

        setTimeout(() => {
            // Check stage's pull direction
            if (stage == 2) {
                pullDown();
                syncBoardToDOM();
            } else if (stage == 3) {
                pullUp();
                syncBoardToDOM();
            } else if (stage == 4) {
                pullLeft();
                syncBoardToDOM();
            } else if (stage == 5) {
                pullRight();
                syncBoardToDOM();
            } else if (stage == 6) {
                pullCenter();
                syncBoardToDOM();
            } else if (stage == 7) {
                pullMiddle();
                syncBoardToDOM();
            } else if (stage == 8) {
                stretchHorizontally();
                syncBoardToDOM();
            } else if (stage == 9) {
                stretchVertically();
                syncBoardToDOM();
            }

            // Shuffle board if legal move is invalid
            if (!findMove()) {
                shuffleBoard();
            }
        }, 250);

        // Check if board is cleared
        if (isBoardCleared()) {
            finishedStage = true;
            if (stage < 9) {

                announcement.textContent = `Finished Stage ${stage}`;
                announceButton.textContent = "Next Stage";
                announceElement.style.display = "flex";
                
                stage++;
            }
            console.log(isBoardCleared());
        }
        
    } else {
        clearSelection();
        select(row, col, el);
    }
})