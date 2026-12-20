const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const testcolor = document.getElementById("testcolor");
const tctx = testcolor.getContext("2d");
const bchess = document.getElementById("gameTypeChess");
const echess = document.getElementById("gameTypeExtra");
const pressplay = document.getElementById("setboard");
const theme = document.getElementById("theme");
const setType = document.getElementById("setType");

const BORDER = (canvas.offsetWidth - canvas.width) / 2;
const BOARD_H = 8;
const BOARD_W = 8;
const TILE_H = canvas.height / BOARD_H;
const TILE_W = canvas.width / BOARD_W;
const board = Array.from({ length: BOARD_H }, () =>
  Array.from({ length: BOARD_W }, () => " ")
);
const inPlay = new Set([]);
const inGrave = new Set([]);

const color = {
  black: "#333333",
  ebony: "#331122",
  white: "#cccccc",
  ivory: "#ffffee",
  grey: "#555555",
  blood: "#aa0033",
  red: "#ff4444",
  pink: "#ff9999",
  hotpink: "#ffaacc",
  tangerine: "#ff8866",
  orange: "#ff9944",
  yellow: "#eeff22",
  sunflower: "#eedd00",
  lime: "#66ff22",
  green: "#00cc00",
  seafoam: "#00cccc",
  cyan: "#0099ff",
  azure: "#0066ee",
  blue: "#0000ff",
  violet: "#bb00cc",
  purple: "#770077",
  heartwood: "#774422",
  sapwood: "#eecc77",
  brown: "#997722",
  tan: "#ccaa77"
};
const tcolor = [color.brown, color.tan, color.heartwood, color.sapwood];
const Pieces = {
  rook: ["♖", "♜"],
  bishop: ["♗", "♝"],
  knight: ["♘", "♞"],
  king: ["♔", "♚"],
  queen: ["♕", "♛"],
  pawn: ["♙", "♟"],
  golem: ["☃", "⛇"],
  standard: ["⚐", "⚑"],
  cardinal: ["♱", "♰"],
  hazard: ["☢", "☣"],
  lance: ["⚜", "⚔"],
  corpse: ["☠", "♯"]
};
var isSet = false;
var stype = 0;
var isSelected = [];
var clicky = 0;
class Piece {
  constructor(x, y, piece, albedo, color, name, moves) {
    this.x = x;
    this.y = y;
    this.piece = piece;
    this.albedo = albedo;
    this.color = color;
    this.name = name;
    this.moves = moves;
  }
}
const crs= new Piece(0,0,"0", 2,color.red,"cursor","empty")
function setBoard() {
  console.log("setting board");
  const cs = document.getElementById("colorSelect").value;
  if (bchess.value === "on" && isSet === false) {
    console.log("basic chess selected");
    switch (cs) {
      case "white":
        console.log("white selected");
        inPlay.add(
          new Piece(1, 1, Pieces.rook[stype], 0, tcolor[2], "bKRook", "rook")
        );
        board[0][0] = ["b","rook"]
        inPlay.add(
          new Piece(
            2,
            1,
            Pieces.knight[stype],
            0,
            tcolor[2],
            "bKKnight",
            "knight"
          )
        );
        board[1][0] = ["b","knight"]
        inPlay.add(
          new Piece(
            3,
            1,
            Pieces.bishop[stype],
            0,
            tcolor[2],
            "bKBishop",
            "bishop"
          )
        );
        board[2][0] = ["b","bishop"]
        inPlay.add(
          new Piece(4, 1, Pieces.king[stype], 0, tcolor[2], "bKing", "king")
        );
        board[3][0] = ["b","king"]
        inPlay.add(
          new Piece(5, 1, Pieces.queen[stype], 0, tcolor[2], "bQueen", "queen")
        );
        board[4][0] = ["b","queen"]
        inPlay.add(
          new Piece(
            6,
            1,
            Pieces.bishop[stype],
            0,
            tcolor[2],
            "bQBishop",
            "bishop"
          )
        );
        board[5][0] = ["b","bishop"]
        inPlay.add(
          new Piece(
            7,
            1,
            Pieces.knight[stype],
            0,
            tcolor[2],
            "bQKnight",
            "knight"
          )
        );
        board[6][0] = ["b","knight"]
        inPlay.add(
          new Piece(8, 1, Pieces.rook[stype], 0, tcolor[2], "bQRook", "rook")
        );
        board[7][0] = ["b","rook"]
        inPlay.add(
          new Piece(1, 8, Pieces.rook[stype], 1, tcolor[3], "wKRook", "rook")
        );
        board[0][7] = ["w","rook"]
        inPlay.add(
          new Piece(
            2,
            8,
            Pieces.knight[stype],
            1,
            tcolor[3],
            "wKKnight",
            "knight"
          )
        );
        board[1][7] = ["w","knight"]
        inPlay.add(
          new Piece(
            3,
            8,
            Pieces.bishop[stype],
            1,
            tcolor[3],
            "wKBishop",
            "bishop"
          )
        );
        board[2][7] = ["w","bishop"]
        inPlay.add(
          new Piece(4, 8, Pieces.king[stype], 1, tcolor[3], "wKing", "king")
        );
        board[3][8] = ["w","king"]
        inPlay.add(
          new Piece(5, 8, Pieces.queen[stype], 1, tcolor[3], "wQueen", "queen")
        );
        board[4][7] = ["w","queen"]
        inPlay.add(
          new Piece(
            6,
            8,
            Pieces.bishop[stype],
            1,
            tcolor[3],
            "wQBishop",
            "bishop"
          )
        );
        board[5][7] = ["w","bishop"]
        inPlay.add(
          new Piece(
            7,
            8,
            Pieces.knight[stype],
            1,
            tcolor[3],
            "wQKnight",
            "knight"
          )
        );
        board[6][7] = ["w","knight"]
        inPlay.add(
          new Piece(8, 8, Pieces.rook[stype], 1, tcolor[3], "wQRook", "rook")
        );
        board[7][7] = ["w","rook"]
        for (let i = 1; i <= 8; i++) {
          inPlay.add(
            new Piece(
              i,
              2,
              Pieces.pawn[stype],
              0,
              tcolor[2],
              "bPawn" + i,
              "pawn"
            )
          );
          board[i-1][1] = ["b","pawn"]
          inPlay.add(
            new Piece(
              i,
              7,
              Pieces.pawn[stype],
              1,
              tcolor[3],
              "wPawn" + i,
              "pawn"
            )
          );
          board[i-1][6] = ["w","pawn"]
        }
        break;
      case "black":
        console.log("black selected");
        inPlay.add(
          new Piece(1, 8, Pieces.rook[stype], 0, tcolor[2], "bQRook", "rook")
        );
        board[0][7] = ["b","rook"]
        inPlay.add(
          new Piece(
            2,
            8,
            Pieces.knight[stype],
            0,
            tcolor[2],
            "bQKnight",
            "knight"
          )
        );
        board[1][7] = ["b","knight"]
        inPlay.add(
          new Piece(
            3,
            8,
            Pieces.bishop[stype],
            0,
            tcolor[2],
            "bQBishop",
            "bishop"
          )
        );
        board[2][7] = ["b","bishop"]
        inPlay.add(
          new Piece(5, 8, Pieces.king[stype], 0, tcolor[2], "bKing", "king")
        );
        board[4][7] = ["b","king"]
        inPlay.add(
          new Piece(4, 8, Pieces.queen[stype], 0, tcolor[2], "bQueen", "queen")
        );
        board[3][7] = ["b","queen"]
        inPlay.add(
          new Piece(
            6,
            8,
            Pieces.bishop[stype],
            0,
            tcolor[2],
            "bKBishop",
            "bishop"
          )
        );
        board[5][7] = ["b","bishop"]
        inPlay.add(
          new Piece(
            7,
            8,
            Pieces.knight[stype],
            0,
            tcolor[2],
            "bKKnight",
            "knight"
          )
        );
        board[6][7] = ["b","knight"]
        inPlay.add(
          new Piece(8, 8, Pieces.rook[stype], 0, tcolor[2], "bKRook", "rook")
        );
        board[7][7] = ["b","rook"]
        inPlay.add(
          new Piece(1, 1, Pieces.rook[stype], 1, tcolor[3], "wQRook", "rook")
        );
        board[0][0] = ["w","rook"]
        inPlay.add(
          new Piece(
            2,
            1,
            Pieces.knight[stype],
            1,
            tcolor[3],
            "wQKnight",
            "knight"
          )
        );
        board[1][0] = ["w","knight"]
        inPlay.add(
          new Piece(
            3,
            1,
            Pieces.bishop[stype],
            1,
            tcolor[3],
            "wQBishop",
            "bishop"
          )
        );
        board[2][0] = ["w","bishop"]
        inPlay.add(
          new Piece(5, 1, Pieces.king[stype], 1, tcolor[3], "wKing", "king")
        );
        board[4][0] = ["w","king"]
        inPlay.add(
          new Piece(4, 1, Pieces.queen[stype], 1, tcolor[3], "wQueen", "queen")
        );
        board[3][0] = ["w","queen"]
        inPlay.add(
          new Piece(
            6,
            1,
            Pieces.bishop[stype],
            1,
            tcolor[3],
            "wKBishop",
            "bishop"
          )
        );
        board[5][0] = ["w","bishop"]
        inPlay.add(
          new Piece(
            7,
            1,
            Pieces.knight[stype],
            1,
            tcolor[3],
            "wKKnight",
            "knight"
          )
        );
        board[6][0] = ["w","knight"]
        inPlay.add(
          new Piece(8, 1, Pieces.rook[stype], 1, tcolor[3], "wKRook", "rook")
        );
        board[7][0] = ["w","rook"]
        for (let i = 1; i <= 8; i++) {
          inPlay.add(
            new Piece(
              i,
              7,
              Pieces.pawn[stype],
              0,
              tcolor[2],
              "bPawn" + i,
              "pawn"
            )
          );
          board[i-1][6] = ["b","pawn"]
          inPlay.add(
            new Piece(
              i,
              2,
              Pieces.pawn[stype],
              1,
              tcolor[3],
              "wPawn" + i,
              "pawn"
            )
          );
          board[i-1][1] = ["w","pawn"]
        }
        break;
    }
    isSet = true;
  }
}
function drawBoard() {
  let w = 0;
  let h = 0;
  for (let p = 0; p <= (BOARD_H + 1) * BOARD_W; p++) {
    switch (p % 2) {
      case 0:
        ctx.fillStyle = tcolor[0];
        ctx.fillRect(w, h, w + TILE_W, h + TILE_H);
        break;
      case 1:
        ctx.fillStyle = tcolor[1];
        ctx.fillRect(w, h, w + TILE_W, h + TILE_H);
        break;
    }
    w += TILE_W;
    switch ((p + 1) % (BOARD_W + 1)) {
      case 0:
        w = 0;
        h += TILE_H;
        break;
    }
    //console.log(p, p % 2, (p + 1) % (BOARD_W + 1));
  }
  if (bchess.value === "on") {
    for (p of inPlay) {
      //console.log("printing " + p.name + " at " + (p.x * TILE_W - TILE_W / 1.2) + ", " + (p.y * TILE_H - TILE_H / 4));
      ctx.font = "30px Serif";
      ctx.fillStyle = p.color;
      ctx.fillText(
        p.piece[0],
        p.x * TILE_W - TILE_W / 1.2,
        p.y * TILE_H - TILE_H / 4
      );
    }
  }
}
function moves() {
////checks valid moves
  //init the things
  let x1 = isSelected[0].x;
  let x2 = isSelected[1].x;
  let y1 = isSelected[0].y;
  let y2 = isSelected[1].y;
  let xd = 0;
  let yd = 0;
  let quad = 0;
  let diag = 0;
  if((x1 === x2 && y1 !== y2)||(x1 !== x2 && y1 === y2)){
    diag = false;
    quad = true;
  }
  if(x1 !== x2 && y1 !== y2){
    diag = true;
    quad = false;
  }
  if(diag === true && x1 > x2){xd = -1};
  if(diag === true && y1 > y2){yd = -1};
  if(diag === true && x2 > x1){xd = 1};
  if(diag === true && y2 > y1){yd = 1};
  if(quad === true && x1 === x2){xd = 0};
  if(quad === true && y1 === y2){yd = 0};
  console.log(quad, diag);
  switch (isSelected[0].moves) {
    case "rook":
      console.log("rook selected against "+ isSelected[1].moves)
      switch (quad !== diag) {
        case true:
          console.log("is Perpendicular")
          for (let i of inPlay) {
            console.log(xd,yd)
            switch(xd){
              case 1:
                if(i !== isSelected[1] && (i.y === y1 && i.x > x1 && i.x < x2)){isSelected.splice(1,1);console.log("illegal move");break;}
                if(i === isSelected[1] || (i.y === y1 && i.x > x2)){inGrave.add(i);inPlay.delete(i);console.log(isSelected[0].name + " takes " +isSelected[1].name);isSelected[0].x = isSelected[1].x}
                break;
              case -1:
                if(i !== isSelected[1] && (i.y === y1 && i.x > x2)){isSelected.splice(1,1);console.log("illegal move");break;}
                if(i === isSelected[1] || (i.y === y1 && i.x < x2)){inGrave.add(i);inPlay.delete(i);console.log(isSelected[0].name + " takes " +isSelected[1].name);isSelected[0].x = isSelected[1].x}
                break;
            }
            switch(yd){
              case 1:
                if(i !== isSelected[1] && (i.x === x1 && i.y < y2)){isSelected.splice(1,1);console.log("illegal move");break;}
                if(i === isSelected[1] || (i.x === x1 && i.y > y2)){inGrave.add(i);inPlay.delete(i);console.log(isSelected[0].name + " takes " +isSelected[1].name);isSelected[0].y = isSelected[1].y}
                break;
              case -1:
                if(i !== isSelected[1] && (i.x === x1 && i.y > y2)){isSelected.splice(1,1);console.log("illegal move");break;}
                if(i === isSelected[1] || (i.x === x1 && i.y < y2)){inGrave.add(i);inPlay.delete(i);console.log(isSelected[0].name + " takes " +isSelected[1].name);isSelected[0].y = isSelected[1].y}
                break;
            }
          }
          break;
        case false:
          console.log("illigal diagonal move")
          isSelected.pop();
          render()
          break;
      }
      break;
    case "bishop":
      break;
    case "knight":
      break;
    case "king":
      break;
    case "queen":
      break;
    case "pawn":
      switch(quad){
        case true:
          
          break;
        case false:
          break;
      }
      break;
    case "golem":
      break;
    case "standard":
      break;
    case "cardinal":
      break;
    case "hazard":
      break;
    case "lance":
      break;
    case "corpse":
      break;
  }
}
function basicChess() {
  /*if(checkformove moves(piece)){
    
  }*/
}
function render() {
  ctx.clearRect(canvas.x, canvas.y, canvas.width, canvas.height);
  ctx.fillStyle = crs.color
  ctx.fillText(crs.piece,Math.floor((crs.x + BORDER + TILE_W / 2) / TILE_W),Math.floor((crs.y+BORDER + TILE_H/2)/TILE_H))
  drawBoard();
}
bchess.onclick = () => {
  if (echess.checked === true) {
    echess.checked = false;
  }
};
echess.onclick = () => {
  if (bchess.checked === true) {
    bchess.checked = false;
  }
};
theme.addEventListener("change", function (event) {
  console.log("selected");

  switch (this.value) {
    case "classic":
      tcolor.splice(
        0,
        4,
        color.brown,
        color.tan,
        color.heartwood,
        color.sapwood
      );
      break;
    case "ebonyIvory":
      tcolor.splice(0, 4, color.ebony, color.ivory, color.black, color.white);
      break;
    case "neon":
      tcolor.splice(
        0,
        4,
        color.violet,
        color.green,
        color.tangerine,
        color.lime
      );
      break;
    case "dusk":
      tcolor.splice(0, 4, color.ebony, color.blood, color.purple, color.red);
      break;
    case "bright":
      tcolor.splice(
        0,
        4,
        color.hotpink,
        color.sunflower,
        color.pink,
        color.yellow
      );
      break;
    case "agua":
      tcolor.splice(0, 4, color.blue, color.cyan, color.azure, color.seafoam);
      break;
    case "forest":
      tcolor.splice(
        0,
        4,
        color.heartwood,
        color.green,
        color.azure,
        color.lime
      );
      break;
    case "trans":
      tcolor.splice(0, 4, color.cyan, color.ivory, color.azure, color.pink);
      break;
    case "intersex":
      tcolor.splice(
        0,
        4,
        color.purple,
        color.sunflower,
        color.violet,
        color.yellow
      );
      break;
  }
  if (isSet === true) {
    for (let i of inPlay) {
      switch (i.albedo) {
        case 0:
          i.color = tcolor[2];
          break;
        case 1:
          i.color = tcolor[3];
          break;
      }
    }
  }
  tctx.fillStyle = tcolor[0];
  tctx.fillRect(0, 0, 20, 20);
  tctx.fillStyle = tcolor[1];
  tctx.fillRect(20, 0, 20, 20);
  tctx.fillStyle = tcolor[2];
  tctx.fillRect(40, 0, 20, 20);
  tctx.fillStyle = tcolor[3];
  tctx.fillRect(60, 0, 20, 20);
  drawBoard();
});
setType.addEventListener("change", function () {
  switch (setType.value) {
    case "glass":
      stype = 0;
      break;
    case "stone":
      stype = 1;
      break;
  }
});
pressplay.onclick = () => {
  setBoard();
  console.log("Play pressed");
  //colorSelect.disabled = true;
  //pressplay.disabled = true;
  render();
};
canvas.addEventListener("click", function (event) {
  var x = event.clientX;
  var y = event.clientY;
  if (clicky === 2) {
    isSelected.pop();
    isSelected.pop();
    clicky = 0
  }
  if (clicky === 1) {
    render();

    for (let i of inPlay) {
      if (
        i.x === Math.floor((x + BORDER + TILE_W / 2) / TILE_W) &&
        i.y === Math.floor((y + BORDER + TILE_H / 2) / TILE_H) &&
        i.albedo === isSelected[0].albedo
      ) {     
          if (i !== isSelected[0]){
          console.log("other clicked");
          switch (isSelected.length) {
            case 1:
              isSelected.pop();
              break;
            case 2:
              isSelected.pop();
              isSelected.pop();
              break;
          }      
          isSelected.push(i);
          return;
        }
        //not here moves(isSelected.moves);
      }
      if (
        i.x === Math.floor((x + BORDER + TILE_W / 2) / TILE_W) &&
        i.y === Math.floor((y + BORDER + TILE_H / 2) / TILE_H) &&
        i !== isSelected[0] &&
        i.albedo !== isSelected[0].albedo
      ) {
        ctx.strokeStyle = color.red;
        ctx.beginPath();
        ctx.moveTo(
          Math.floor(isSelected[0].x * TILE_W - TILE_W / 2),
          Math.floor(isSelected[0].y * TILE_H - TILE_H / 2)
        );
        ctx.lineTo(
          Math.floor(i.x * TILE_W - TILE_W / 2),
          Math.floor(i.y * TILE_H - TILE_H / 2)
        );
        ctx.closePath();
        ctx.stroke();
        switch (isSelected.length) {
          case 1:
            isSelected.push(i);
            break;
          case 2:
            isSelected.pop();
            isSelected.push(i);
            break;
        }
      }
    }
    ctx.fillStyle = color.red;
    ctx.strokeStyle = color.red;
    ctx.lineWidth = 3;
    if (setType.value === "glass") {
      ctx.fillText(
        Pieces[isSelected[0].moves][1],
        isSelected[0].x * TILE_W - TILE_W / 1.2,
        isSelected[0].y * TILE_H - TILE_H / 4
      );
    }
    if (setType.value === "stone") {
      ctx.fillText(
        Pieces[isSelected[0].moves][0],
        isSelected[0].x * TILE_W - TILE_W / 1.2,
        isSelected[0].y * TILE_H - TILE_H / 4
      );
    }
    ctx.strokeRect(
      Math.floor(isSelected[0].x * TILE_W - TILE_W),
      Math.floor(isSelected[0].y * TILE_H - TILE_H),
      TILE_W,
      TILE_H
    );
    if (isSelected.length > 1){
      moves();
      clicky=2;
    }
  }
  if (clicky === 0) {
    for (let i of inPlay) {
      if (
        i.x === Math.floor((x + BORDER + TILE_W / 2) / TILE_W) &&
        i.y === Math.floor((y + BORDER + TILE_H / 2) / TILE_H)
      ) {
        if (isSelected.length > 0){isSelected.pop();}
        isSelected.push(i);
        clicky = 1;
      }
    }
  }
});
render();
