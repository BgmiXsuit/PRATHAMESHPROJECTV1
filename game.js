let scene = new THREE.Scene();

let camera = new THREE.PerspectiveCamera(
75,
window.innerWidth/window.innerHeight,
0.1,
1000
);

let renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth,window.innerHeight);
document.body.appendChild(renderer.domElement);

let light = new THREE.HemisphereLight(0xffffff,0x444444);
scene.add(light);

let floor = new THREE.Mesh(
new THREE.PlaneGeometry(200,200),
new THREE.MeshStandardMaterial({color:0x333333})
);

floor.rotation.x = -Math.PI/2;
scene.add(floor);

camera.position.y = 1.6;

let enemies = [];
let score = 0;

function spawnEnemy(){

let enemy = new THREE.Mesh(
new THREE.BoxGeometry(1,2,1),
new THREE.MeshStandardMaterial({color:0xff0000})
);

enemy.position.set(
Math.random()*40-20,
1,
-Math.random()*60
);

scene.add(enemy);
enemies.push(enemy);

}

for(let i=0;i<5;i++) spawnEnemy();

document.addEventListener("keydown",move);

function move(e){

if(e.key=="w") camera.position.z -= 1;
if(e.key=="s") camera.position.z += 1;
if(e.key=="a") camera.position.x -= 1;
if(e.key=="d") camera.position.x += 1;

}

document.addEventListener("click",shoot);

function shoot(){

let ray = new THREE.Raycaster();
ray.setFromCamera({x:0,y:0},camera);

let hit = ray.intersectObjects(enemies);

if(hit.length>0){

scene.remove(hit[0].object);
enemies.splice(enemies.indexOf(hit[0].object),1);

score++;
document.getElementById("score").innerText="Score: "+score;

spawnEnemy();

}

}

function animate(){

requestAnimationFrame(animate);

renderer.render(scene,camera);

}

animate();
