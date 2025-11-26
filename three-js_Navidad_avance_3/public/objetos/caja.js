 import* as THREE from "../js/three.module.js";

  export default function ca1({x,y,z}){


  //____________Comienza codigo caja de regalo____________________________________________
    //3d box caja

        var geometry01 = new THREE.BoxGeometry(10,12,10);
        var material01 = new THREE.MeshLambertMaterial({
            color: 0xFF2A00
        });
        var mesh01 = new THREE.Mesh(geometry01, material01);
        mesh01.position.set(0, 30, 0);
        //scene.add(mesh01);

    //3d box liston blanco 1 LATERAL

        var geometry02 = new THREE.BoxGeometry(0.5,12,2);
        var material02 = new THREE.MeshLambertMaterial({
            color: 0xFFFFFF
        });
        var mesh02 = new THREE.Mesh(geometry02, material02);
        mesh02.position.set(5.2, 30, 0);
        //scene.add(mesh02);

    //3d box liston blanco 2 LATERAL

        var geometry03 = new THREE.BoxGeometry(0.5,12,2);
        var material03 = new THREE.MeshLambertMaterial({
            color: 0xFFFFFF
        });
        var mesh03 = new THREE.Mesh(geometry03, material03);
        mesh03.position.set(-5.2, 30, 0);
        //scene.add(mesh03);

    //3d box liston blanco 3 FRENTE

        var geometry04 = new THREE.BoxGeometry(2,12,0.5);
        var material04 = new THREE.MeshLambertMaterial({
            color: 0xFFFFFFFF
        });
        var mesh04 = new THREE.Mesh(geometry04, material04);
        mesh04.position.set(0, 30, 5.2);
        //scene.add(mesh04); 

    //3d box liston blanco 4 ATRÁS

        var geometry05 = new THREE.BoxGeometry(2,12,0.5);
        var material05 = new THREE.MeshLambertMaterial({
            color: 0xFFFFFFFF
        });
        var mesh05 = new THREE.Mesh(geometry05, material05);
        mesh05.position.set(0, 30, -5.2);
        //scene.add(mesh05); 

    //3d box liston blanco 1 ARRIBA HORIZONTAL

        var geometry06 = new THREE.BoxGeometry(10.9,0.5,2);
        var material06 = new THREE.MeshLambertMaterial({
            color: 0xFFFFFFFF
        });
        var mesh06 = new THREE.Mesh(geometry06, material06);
        mesh06.position.set(0, 36, 0);
       // scene.add(mesh06);    
    
    //torus HORIZONTAL

        var geometry07 = new THREE.TorusGeometry(2, 0.5, 20, 30);
        var material07 = new THREE.MeshBasicMaterial({
            color: 0xFFF5F5
        });
        var mesh07= new THREE.Mesh(geometry07, material07);
        mesh07.position.set(0, 35.5, 0);
        //scene.add(mesh07);

    //torus VERTICAL

        var geometry08 = new THREE.TorusGeometry(2, 0.5, 20, 30);
        var material08 = new THREE.MeshBasicMaterial({
            color: 0xFFF5F5
        });
        var mesh08= new THREE.Mesh(geometry08, material08);
        mesh08.position.set(0,35.5, 0);
        mesh08.rotation.set(0,1.57,2);
        //scene.add(mesh08);

    //torus CRUZADO 1

        var geometry09 = new THREE.TorusGeometry(2, 0.5, 20, 30);
        var material09 = new THREE.MeshBasicMaterial({
            color: 0xFFF5F5
        });
        var mesh09= new THREE.Mesh(geometry09, material09);
        mesh09.position.set(0, 35.5, 0);
        mesh09.rotation.set(0,2.355,2);
       // scene.add(mesh09);

    //torus CRUZADO 2

        var geometry10 = new THREE.TorusGeometry(2, 0.5, 20, 30);
        var material10 = new THREE.MeshBasicMaterial({
            color: 0xFFF5F5
        });
        var mesh10= new THREE.Mesh(geometry10, material10);
        mesh10.position.set(0, 35.5, 0);
        mesh10.rotation.set(0,-2.355,2);
       // scene.add(mesh10);

        //3d box liston blanco 1 ARRIBA VERTICAL

        var geometry11 = new THREE.BoxGeometry(2,0.5,10.9);
        var material11 = new THREE.MeshLambertMaterial({
            color: 0xFFFFFFFF
        });
        var mesh11 = new THREE.Mesh(geometry11, material11);
        mesh11.position.set(0, 36, 0);
        //scene.add(mesh11);


    //codigo para js
        var caja = new THREE.Group();
        caja.add(mesh01, mesh02,mesh03, mesh04,mesh05,mesh06,mesh07,mesh08,mesh09,mesh10,mesh11);
        caja.position.set(x,y,z);

        return caja;
}