(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const canvas = $('game'), ctx = canvas.getContext('2d');
  const GRID = 24, CELL = 20;
  let snake, food, direction, nextDirection, score, best = 0, speed, timer = null, running = false, over = false;
  try { best = Number(localStorage.getItem('snake-retro-best')) || 0; } catch (_) {}
  function spawnFood() {
    let p;
    do { p = {x: Math.floor(Math.random()*GRID), y: Math.floor(Math.random()*GRID)}; }
    while (snake.some(s => s.x === p.x && s.y === p.y));
    return p;
  }
  function stats() { $('score').textContent=score; $('best').textContent=best; $('speed').textContent=speed+'x'; }
  function draw() {
    ctx.fillStyle='#101c20'; ctx.fillRect(0,0,480,480);
    ctx.strokeStyle='#1b2b2b'; ctx.lineWidth=.7;
    for(let i=0;i<=GRID;i++){ctx.beginPath();ctx.moveTo(i*CELL,0);ctx.lineTo(i*CELL,480);ctx.stroke();ctx.beginPath();ctx.moveTo(0,i*CELL);ctx.lineTo(480,i*CELL);ctx.stroke();}
    ctx.fillStyle='#ff6370';ctx.shadowColor='#ff4059';ctx.shadowBlur=14;ctx.beginPath();ctx.arc(food.x*CELL+10,food.y*CELL+10,7.5,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;
    snake.forEach((s,i)=>{const pad=i===0?2:3;ctx.fillStyle=i===0?'#7fffb1':`hsl(${145-i*2},55%,${48-Math.min(i,10)*1.5}%)`;ctx.beginPath();ctx.roundRect(s.x*CELL+pad,s.y*CELL+pad,CELL-pad*2,CELL-pad*2,5);ctx.fill();if(i===0){ctx.fillStyle='#10251a';if(direction.x!==0){ctx.beginPath();ctx.arc(s.x*CELL+10+(direction.x*3),s.y*CELL+6,1.7,0,7);ctx.arc(s.x*CELL+10+(direction.x*3),s.y*CELL+14,1.7,0,7);ctx.fill();}else{ctx.beginPath();ctx.arc(s.x*CELL+6,s.y*CELL+10+direction.y*3,1.7,0,7);ctx.arc(s.x*CELL+14,s.y*CELL+10+direction.y*3,1.7,0,7);ctx.fill();}}});
  }
  function reset() {
    clearInterval(timer); running=false; over=false; score=0; speed=1;
    snake=[{x:11,y:12},{x:10,y:12},{x:9,y:12}]; direction={x:1,y:0}; nextDirection={...direction}; food=spawnFood();
    stats(); draw(); $('overlay').classList.remove('hidden'); $('overlayEmoji').textContent='🐍'; $('overlayTitle').textContent='贪吃蛇'; $('overlayDesc').textContent='吃掉食物，不要撞到墙壁或自己！'; $('overlayStart').textContent='开始游戏 ▶'; $('play').textContent='▶ 开始游戏'; $('pause').textContent='Ⅱ 暂停';
  }
  function end() {
    running=false;over=true;clearInterval(timer);$('overlay').classList.remove('hidden');$('overlayEmoji').textContent='💥';$('overlayTitle').textContent='游戏结束';$('overlayDesc').textContent=`最终得分：${score} 分${score===best&&score>0?' · 新纪录！':' · 再来挑战一次吧！'}`;$('overlayStart').textContent='再玩一次 ↻';$('play').textContent='↻ 再玩一次';
  }
  function tick() {
    direction={...nextDirection};const head={x:snake[0].x+direction.x,y:snake[0].y+direction.y};const eating=head.x===food.x&&head.y===food.y;
    if(head.x<0||head.x>=GRID||head.y<0||head.y>=GRID||snake.slice(0,eating?snake.length:snake.length-1).some(s=>s.x===head.x&&s.y===head.y)){end();return;}
    snake.unshift(head);
    if(eating){score+=10;food=spawnFood();const newSpeed=Math.min(5,1+Math.floor(score/50));if(newSpeed!==speed){speed=newSpeed;clearInterval(timer);timer=setInterval(tick,Math.max(65,145-(speed-1)*20));}if(score>best){best=score;try{localStorage.setItem('snake-retro-best',String(best));}catch(_){}}stats();}
    else snake.pop();draw();
  }
  function start(){if(over)reset();if(running)return;running=true;$('overlay').classList.add('hidden');$('play').textContent='▶ 游戏中';$('pause').textContent='Ⅱ 暂停';clearInterval(timer);timer=setInterval(tick,Math.max(65,145-(speed-1)*20));}
  function pause(){if(!running)return;running=false;clearInterval(timer);$('overlay').classList.remove('hidden');$('overlayEmoji').textContent='⏸️';$('overlayTitle').textContent='游戏暂停';$('overlayDesc').textContent='准备好继续挑战了吗？';$('overlayStart').textContent='继续游戏 ▶';$('play').textContent='▶ 继续游戏';$('pause').textContent='Ⅱ 已暂停';}
  const dirs={up:{x:0,y:-1},down:{x:0,y:1},left:{x:-1,y:0},right:{x:1,y:0}};
  function turn(d){if(d.x===-direction.x&&d.y===-direction.y)return;nextDirection=d;}
  document.addEventListener('keydown',e=>{const d={ArrowUp:dirs.up,KeyW:dirs.up,ArrowDown:dirs.down,KeyS:dirs.down,ArrowLeft:dirs.left,KeyA:dirs.left,ArrowRight:dirs.right,KeyD:dirs.right}[e.code];if(d){e.preventDefault();turn(d);}else if(e.code==='Space'){e.preventDefault();running?pause():start();}else if(e.code==='Enter'&&!running)start();});
  document.querySelectorAll('[data-dir]').forEach(b=>b.addEventListener('click',()=>turn(dirs[b.dataset.dir])));
  $('overlayStart').addEventListener('click',start);$('play').addEventListener('click',start);$('pause').addEventListener('click',()=>running?pause():start());$('reset').addEventListener('click',reset);
  reset();
})();