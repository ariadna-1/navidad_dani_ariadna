import* as THREE from "../js/three.module.js";

  export default function ch({x,y,z}){

  //____________Comienza codigo chimenea____________________________________________
    //3d box caja

        var geometry01 = new THREE.BoxGeometry(20,25,20);
        var material01 = new THREE.MeshLambertMaterial({
            color: 0xFF2A00
        });
        var mesh01 = new THREE.Mesh(geometry01, material01);
        mesh01.position.set(0, 30, 0);
       // scene.add(mesh01);

   //3d box caja

        var geometry02 = new THREE.BoxGeometry(30,7,30);
        var material02 = new THREE.MeshLambertMaterial({
            color: 0x0000
        });
        var mesh02 = new THREE.Mesh(geometry02, material02);
        mesh02.position.set(0, 40, 0);
       // scene.add(mesh02);


     //3d box caja

        var geometry03 = new THREE.BoxGeometry(21,3,21);
        var material03 = new THREE.MeshLambertMaterial({
            color: 0xFFFFFF
        });
        var mesh03 = new THREE.Mesh(geometry03, material03);
        mesh03.position.set(0, 30, 0);
        //scene.add(mesh03);

        
    //codigo para js
                    var chime = new THREE.Group();
                    chime.add(mesh01,mesh02,mesh03);
                    chime.position.set(x,y,z);
            
                    return chime;
            }