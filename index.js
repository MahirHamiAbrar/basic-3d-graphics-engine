const BACKGROUND = "#101010";
const FOREGROUND = "#06dd06";

const game = document.getElementById("game");   // can comment it out!
console.log(game);  // you still can use "game"-id if it follow a valid JS variable name-pattern

document.body.style.backgroundColor = "#262629";

game.width = 800;
game.height = 800;

// get a 2d context to render our objects on
const ctx = game.getContext("2d");
console.log(ctx);

function clear() {
    ctx.fillStyle = BACKGROUND;
    ctx.fillRect(0, 0, game.width, game.height);
}

function point({x, y}) {
    const size = 7;
    ctx.fillStyle = FOREGROUND;
    ctx.fillRect(x - size/2, y - size/2, size, size);
}

function line(p1, p2) {
    ctx.setStrokeWidth = 10;
    ctx.strokeStyle = FOREGROUND;
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.stroke();
}

function screen(p) {
    // -1..1  => 0..2  => 0..1     => 0..w/h
    //      +1       /2       *w/*h
    return {
        x: (p.x + 1) / 2 * game.width,
        y:(1 - (p.y + 1) / 2) * game.height,
    };
}

function project({x, y, z}) {
    return {
        x: x/z, y: y/z
    }
}

function translate_z({x, y, z}, dz) {
    return {
        x, y, z: z + dz
    }
}

function rotate_yz({x, y, z}, angle) {  // rotate around X axis
    const s = Math.sin(angle);
    const c = Math.cos(angle);
    return {
        x,
        y: y*c - z*s,
        z: y*s + z*c,
    }
}

function rotate_zx({x, y, z}, angle) {  // rotate around Y axis
    const s = Math.sin(angle);
    const c = Math.cos(angle);
    return {
        x: x*c - z*s,
        y,
        z: x*s + z*c,
    }    
}    

function rotate_xy({x, y, z}, angle) {  // rotate around Z axis
    const s = Math.sin(angle);
    const c = Math.cos(angle);
    return {
        x: y*s + x*c,
        y: y*c - x*s,
        z,
    }
}

const FPS = 60;
let dz = 1;
let angle = 0;

// vertecies
const vs = [
    {x:  0.25,  y:  0.25, z:  0.25},
    {x: -0.25,  y:  0.25, z:  0.25},
    {x: -0.25,  y: -0.25, z:  0.25},
    {x:  0.25,  y: -0.25, z:  0.25},
    
    {x:  0.25,  y:  0.25, z: -0.25},
    {x: -0.25,  y:  0.25, z: -0.25},
    {x: -0.25,  y: -0.25, z: -0.25},
    {x:  0.25,  y: -0.25, z: -0.25},
];

const fs = [
    [0, 1, 2, 3],
    [4, 5, 6, 7],
    [0, 4],
    [1, 5],
    [2, 6],
    [3, 7],
];

function frame() {
    const dt = 1 / FPS;
    // dz += 0.25 * dt;
    
    angle += 0.5 * Math.PI * dt;
    clear();

    // for (const f of fs) {
    //     for (let i = 0; i < f.length; i++) {
    //         const a = vs[f[i]];
    //         const b = vs[f[(i + 1) % f.length]];
    //         line(
    //             screen(project(translate_z(rotate_xy(a, angle), dz))),
    //             screen(project(translate_z(rotate_xy(b, angle), dz)))
    //         );
    //     }
    // }
    
    // for (const f of fs) {
    //     for (let i = 0; i < f.length; i++) {
    //         const a = vs[f[i]];
    //         const b = vs[f[(i + 1) % f.length]];
    //         line(
    //             screen(project(translate_z(rotate_yz(a, angle), dz))),
    //             screen(project(translate_z(rotate_yz(b, angle), dz)))
    //         );
    //     }
    // }

    for (const f of fs) {
        for (let i = 0; i < f.length; i++) {
            const a = vs[f[i]];
            const b = vs[f[(i + 1) % f.length]];
            line(
                screen(project(translate_z(rotate_zx(a, angle), dz))),
                screen(project(translate_z(rotate_zx(b, angle), dz)))
            );
        }
    }
   
    for (const v of vs) {
        point(screen(project(translate_z(rotate_zx(v, angle), dz))));
    }
    setTimeout(frame, 1000/FPS);
}

setTimeout(frame, 1000/FPS);

