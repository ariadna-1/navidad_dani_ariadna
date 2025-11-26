import* as THREE from "../js/three.module.js";

  export default function ar1({x,y,z}){
 
  //____________Comienza codigo arbol____________________________________________
  
  //cono base

    var geometry01 = new THREE.ConeGeometry(4, 6, 50, 15);
    var material01 = new THREE.MeshLambertMaterial({
        color: 0x04820A
    });
    var mesh01 = new THREE.Mesh(geometry01, material01);
    mesh01.position.set(0, 3, 0);
    //scene.add(mesh01);

//cono 2

    var geometry02 = new THREE.ConeGeometry(3, 5, 50, 15);
    var material02 = new THREE.MeshLambertMaterial({
        color: 0x04820A
    });
    var mesh02 = new THREE.Mesh(geometry02, material02);
    mesh02.position.set(0, 5, 0);
    //scene.add(mesh02);


//cono 3

    var geometry03 = new THREE.ConeGeometry(2, 4, 50, 15);
    var material03 = new THREE.MeshLambertMaterial({
        color: 0x04820A
    });
    var mesh03 = new THREE.Mesh(geometry03, material03);
    mesh03.position.set(0, 7, 0);
    //scene.add(mesh03);


//cono 4

    var geometry04 = new THREE.ConeGeometry(1, 2, 50, 15);
    var material04 = new THREE.MeshLambertMaterial({
        color: 0x04820A
    });
    var mesh04 = new THREE.Mesh(geometry04, material04);
    mesh04.position.set(0, 8.5, 0);
    //scene.add(mesh04);
    
    
//cilindro tronco

    var geometry05 = new THREE.CylinderGeometry(1,1,8,27,7);
    var material05 = new THREE.MeshLambertMaterial({
        color: 0x784900
    });
    var mesh05= new THREE.Mesh(geometry05, material05);
    mesh05.position.set(0, 0, 0);
    //scene.add(mesh05);

//codigo para js
            var arbol = new THREE.Group();
            arbol.add(mesh01, mesh02, mesh03,mesh04,mesh05);
            arbol.position.set(x,y,z);
    
            return arbol;
    }
