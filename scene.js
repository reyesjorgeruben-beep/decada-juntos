// Coordinates are centers, as percentages of the screen. The last two
// coordinates override the first pair on phones. Omit them to hide a motif.
(() => {
  const scene = document.getElementById('scene');
  if (!scene) return;
  const layout = [
    // shape, color, width, x, y, phone x, phone y, aspect ratio or tilt
    ['pill','fox',81,18,4,19,4,5.5],
    ['pill','dolphin',49,33,23,80,17,4.2],
    ['pill','dolphin',81,8,74,6,63,5.4],
    ['pill','fox',42,29,91,36,95,3.8],
    ['pill','fox',64,79,15,99,48,4.5],
    ['pill','dolphin',92,90,81,92,93,5.5],
    ['pill','fox',47,100,31,null,null,4.5],
    ['pill','dolphin',45,57,106,null,null,4],
    ['ring','white',11,5,11,4,22],
    ['ring','white',18,19,60,93,65],
    ['ring','white',12,66,79,13,85],
    ['ring','white',15,95,7,90,2],
    ['ring','white',9,98,61],
    ['orb','dolphin',10,20,36,49,10],
    ['orb','fox',13,82,57,9,38],
    ['orb','dolphin',8,69,6],
    ['orb','fox',9,13,97],
    ['orb','fox',8,96,96,62,92],
    ['triangle','fox',8,4,40,65,6,-21],
    ['triangle','dolphin',9,18,84,12,95,16],
    ['triangle','dolphin',8,87,27,93,30,-15],
    ['triangle','fox',7,73,93,null,null,15],
    ['step','dolphin',5,4,92,29,9],
    ['step','fox',5,11,48,3,77],
    ['step','fox',5,39,7,95,81],
    ['step','dolphin',6,76,45,71,97],
    ['step','fox',5,92,44],
    ['step','dolphin',6,81,84],
    ['step','fox',5,45,95]
  ];
  const paths = {
    triangle: '<path stroke-width="9" d="M22 22 Q22 10 33 16 L82 43 Q94 50 82 57 L33 84 Q22 90 22 78 Z"/>',
    step: '<path stroke-linejoin="miter" stroke-width="17" d="M5 16 H32 V39 H58 V62 H84 V91"/>'
  };
  layout.forEach(([shape,color,w,x,y,mx,my,detail],i) => {
    const item = document.createElement('div');
    item.className = 'motif ' + shape + ' ' + color + (mx == null ? ' wide-only' : '');
    const travel = (shape === 'pill' ? 7 : 2) * (i % 2 ? -1 : 1);
    const base = 13 + (i * 7 % 10);
    // Distribute turns across the cycle, including motifs with the same base speed.
    const seconds = base / (base >= 20 ? 1.5 : 1.2) * (0.945 + (i * 0.41421356 % 1) * 0.11);
    const phase = (0.17 + i * 0.61803399) % 1;
    item.style.cssText = `--x:${x}%;--y:${y}%;--mx:${mx ?? x}%;--my:${my ?? y}%;
      --w:${w};--travel:${travel};--ratio:${detail || 1};--tilt:${detail || 0}deg;
      --seconds:${seconds}s;--phase:-${seconds * phase}s`;
    if (paths[shape]) {
      item.innerHTML = `<svg viewBox="0 0 100 100">${paths[shape]}</svg>`;
    } else {
      item.append(document.createElement('span'));
    }
    scene.append(item);
  });
})();
