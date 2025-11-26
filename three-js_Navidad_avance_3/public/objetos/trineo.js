import* as THREE from "../js/three.module.js";

  export default function trineo({x,y,z}){
// ===== GRUPO DEL TRINEO =====
var trineo = new THREE.Group();

// ===== CUERPO PRINCIPAL =====
var cuerpo = new THREE.Mesh(
    new THREE.BoxGeometry(15, 4, 7),
    new THREE.MeshStandardMaterial({ color: 0xc40000 })
);
cuerpo.position.set(0, 3, 0);
trineo.add(cuerpo);

// ===== PARED IZQUIERDA (inclinada a la derecha) =====
var paredI = new THREE.Mesh(
    new THREE.BoxGeometry(15, 4.5, 0.5),
    new THREE.MeshStandardMaterial({ color: 0xffd700 })
);
paredI.position.set(0, 5, -3.6);
paredI.rotation.z = -0.35;
trineo.add(paredI);


// ===== PARED DERECHA (inclinada a la derecha) =====
var paredD = new THREE.Mesh(
    new THREE.BoxGeometry(15, 4.5, 0.5),
    new THREE.MeshStandardMaterial({ color: 0xffd700 })
);
paredD.position.set(0, 5, 3.6);
paredD.rotation.z = -0.35;
trineo.add(paredD);




// ===== RESPALDO INCLINADO =====
var respaldo = new THREE.Mesh(
    new THREE.BoxGeometry(5, 5, 7),
    new THREE.MeshStandardMaterial({ color: 0xc40000 })
);
respaldo.position.set(-8.5, 6, 0);
respaldo.rotation.z = 0.5;
trineo.add(respaldo);

// ===== FRENTE CURVADO =====
var frente = new THREE.Mesh(
    new THREE.BoxGeometry(4, 3.5, 7),
    new THREE.MeshStandardMaterial({ color: 0xc40000 })
);
frente.position.set(9, 4.8, 0);
frente.rotation.z = -0.45;
trineo.add(frente);

// ===== PATÍN IZQUIERDO (barra larga) =====
var patinI = new THREE.Mesh(
    new THREE.BoxGeometry(18, 0.8, 0.9),
    new THREE.MeshStandardMaterial({ color: 0xffd700 })
);
patinI.position.set(0, 1.5, -3.8);
trineo.add(patinI);

// ===== PATÍN DERECHO (barra larga) =====
var patinD = new THREE.Mesh(
    new THREE.BoxGeometry(18, 0.8, 0.9),
    new THREE.MeshStandardMaterial({ color: 0xffd700 })
);
patinD.position.set(0, 1.5, 3.8);
trineo.add(patinD);

// ===== CURVA IZQUIERDA (tres piezas) =====
var curvaI1 = new THREE.Mesh(
    new THREE.CylinderGeometry(1.4, 1.4, 0.4, 8),
    new THREE.MeshStandardMaterial({ color: 0xffd700 })
);
curvaI1.rotation.z = 1.57;
curvaI1.position.set(11, 2.2, -3.8);
trineo.add(curvaI1);

var curvaI2 = new THREE.Mesh(
    new THREE.TorusGeometry(1.1, 0.25, 8, 12),
    new THREE.MeshStandardMaterial({ color: 0xffd700 })
);
curvaI2.position.set(12, 2.2, -3.8);
curvaI2.rotation.x = 1.57;
trineo.add(curvaI2);

var curvaI3 = new THREE.Mesh(
    new THREE.TorusGeometry(0.7, 0.25, 8, 12),
    new THREE.MeshStandardMaterial({ color: 0xffd700 })
);
curvaI3.position.set(12.8, 2.2, -3.8);
curvaI3.rotation.x = 1.57;
trineo.add(curvaI3);

// ===== CURVA DERECHA (tres piezas) =====
var curvaD1 = new THREE.Mesh(
    new THREE.CylinderGeometry(1.4, 1.4, 0.4, 8),
    new THREE.MeshStandardMaterial({ color: 0xffd700 })
);
curvaD1.rotation.z = 1.57;
curvaD1.position.set(11, 2.2, 3.8);
trineo.add(curvaD1);

var curvaD2 = new THREE.Mesh(
    new THREE.TorusGeometry(1.1, 0.25, 8, 12),
    new THREE.MeshStandardMaterial({ color: 0xffd700 })
);
curvaD2.position.set(12, 2.2, 3.8);
curvaD2.rotation.x = 1.57;
trineo.add(curvaD2);

var curvaD3 = new THREE.Mesh(
    new THREE.TorusGeometry(0.7, 0.25, 8, 12),
    new THREE.MeshStandardMaterial({ color: 0xffd700 })
);
curvaD3.position.set(12.8, 2.2, 3.8);
curvaD3.rotation.x = 1.57;
trineo.add(curvaD3);

// ===== AGREGAR A LA ESCENA =====
//scene.add(trineo);




 //codigo para js
            var trineo = new THREE.Group();
            trineo.add(trineo, cuerpo,curvaD1,curvaD2,curvaD3,curvaI1,curvaI2,curvaI3, paredD,paredI,patinD,patinI,respaldo,frente);
            trineo.position.set(x,y,z);
    
            return trineo;
    }



