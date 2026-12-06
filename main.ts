import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, FACES, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';

// Rotate the viewing frame around the URF corner. Each of the three frames
// has a different pair of opposite faces available for phase-two quarter turns.
const normal = [[0,1,0],[1,0,0],[0,0,1],[0,-1,0],[-1,0,0],[0,0,-1]];
const right = [[1,0,0],[0,0,-1],[1,0,0],[1,0,0],[0,0,1],[-1,0,0]];
const down = [[0,0,1],[0,-1,0],[0,-1,0],[0,0,-1],[0,-1,0],[0,-1,0]];
const rotateVector = ([x,y,z]) => [y,z,x];
const dot = (a,b) => a.reduce((sum,v,i) => sum + v*b[i], 0);
const nextFace = [1,2,0,4,5,3];
const rotatedIndex = Array.from({length:54}, (_,i) => {
  const f = Math.floor(i/9), target = nextFace[f];
  const col = i%3-1, row = Math.floor(i%9/3)-1;
  const p = rotateVector(normal[f].map((v,j) => v+col*right[f][j]+row*down[f][j]));
  return 9*target + 3*(1+dot(p,down[target])) + 1+dot(p,right[target]);
});
function rotate(facelets) {
  const result = Array(54);
  for (let i=0; i<54; i++) result[rotatedIndex[i]] = FACES[nextFace[FACES.indexOf(facelets[i])]];
  return result.join('');
}
function inverse(cube) {
  const result = new Cube();
  for (let i=0; i<8; i++) {
    result.cp[cube.cp[i]] = i;
    result.co[cube.cp[i]] = (3-cube.co[i])%3;
  }
  for (let i=0; i<12; i++) {
    result.ep[cube.ep[i]] = i;
    result.eo[cube.ep[i]] = cube.eo[i];
  }
  return result;
}
function shortestFound(facelets) {
  const original = Cube.fromFacelets(facelets);
  if (!original) throw new Error('Invalid facelet layout');
  let best = solve(original, {first:true}).moves;
  for (let frame=0; frame<3; frame++, facelets=rotate(facelets)) {
    const view = Cube.fromFacelets(facelets);
    for (const reversed of [false,true]) {
      if (best?.length === 0) return best;
      const {moves} = solve(reversed ? inverse(view) : view, {
        maxLength: best ? best.length-1 : 24, nodes: 1800000
      });
      if (!moves) continue;
      if (reversed) moves.reverse();
      best = moves.map(m => {
        let f = Math.floor(m/3);
        for (let k=0; k<frame; k++) f = nextFace.indexOf(f);
        return 3*f + (reversed ? 2-m%3 : m%3);
      });
    }
  }
  if (!best || !original.apply(best).isSolved()) throw new Error('Solution replay failed');
  return best;
}
const input = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const output = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
initTables();
for (const id of readdirSync(input).sort()) {
  const moves = shortestFound(readFileSync(join(input,id,'cube.txt'),'utf8').trim());
  mkdirSync(join(output,id), {recursive:true});
  writeFileSync(join(output,id,'solution.txt'),moves.map(moveName).join(' ')+'\n');
}
