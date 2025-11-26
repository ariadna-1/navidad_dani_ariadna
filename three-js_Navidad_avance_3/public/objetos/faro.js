import* as THREE from "../js/three.module.js";

  export default function fa({x,y,z}){
// 💡 Faro 
var grupoFaro = new THREE.Group();

// Base del faro
var baseFaro = new THREE.Mesh(
  new THREE.CylinderGeometry(1.5, 2.5, 2, 8),
  new THREE.MeshLambertMaterial({ color: 0x999999 })
);
baseFaro.position.set(0, 1, 0);
//grupoFaro.add(baseFaro);

// Torre del faro
var torreFaro = new THREE.Mesh(
  new THREE.CylinderGeometry(0.8, 1.2, 6, 8),
  new THREE.MeshLambertMaterial({ color: 0xff4444 })
);
torreFaro.position.set(0, 4, 0);
//grupoFaro.add(torreFaro);

// Sección de luz
var luzFaro = new THREE.Mesh(
  new THREE.BoxGeometry(1.5, 1, 1.5),
  new THREE.MeshLambertMaterial({ color: 0xffee66 })
);
luzFaro.position.set(0, 7.5, 0);
//grupoFaro.add(luzFaro);

// Techo del faro
var techoFaro = new THREE.Mesh(
  new THREE.ConeGeometry(1.2, 1.2, 6),
  new THREE.MeshLambertMaterial({ color: 0x333333 })
);
techoFaro.position.set(0, 8.4, 0);
//grupoFaro.add(techoFaro);

grupoFaro.position.set(9, 0, -9);
//scene.add(grupoFaro);


 //codigo para js
            var faro = new THREE.Group();
            faro.add(faro,luzFaro, baseFaro, grupoFaro, techoFaro, torreFaro);
            faro.position.set(x,y,z);
    
            return faro;
    }

