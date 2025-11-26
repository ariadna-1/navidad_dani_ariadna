import* as THREE from "../js/three.module.js";

  export default function es1({x,y,z}){

  //____________Comienza codigo esfera____________________________________________
   
  //esfera grande

    var geometry01 = new THREE.SphereGeometry(2,30,50);
    var material01 = new THREE.MeshBasicMaterial({
        color: 0xCF0000
    });
    var mesh01 = new THREE.Mesh(geometry01, material01);
    mesh01.position.set(0, 0, 0);
    //scene.add(mesh01);


    //torus HORIZONTAL
    
            var geometry07 = new THREE.TorusGeometry(2, 0.5, 20, 30);
            var material07 = new THREE.MeshBasicMaterial({
                color: 0xFFF5F5
            });
            var mesh07= new THREE.Mesh(geometry07, material07);
            mesh07.position.set(0, 0, 0);
            //scene.add(mesh07);
   
    //torus HORIZONTAL
    
            var geometry03 = new THREE.TorusGeometry(2, 0.5, 20, 30);
            var material03 = new THREE.MeshBasicMaterial({
                color: 0xFFF5F5
            });
            var mesh03= new THREE.Mesh(geometry03, material03);
            mesh03.position.set(0, 0, 0);
            //scene.add(mesh03);
   
   
   
 //codigo para js
            var esfera = new THREE.Group();
            esfera.add(mesh01,mesh03 ,mesh07);
            esfera.position.set(x,y,z);
    
            return esfera;
    }
