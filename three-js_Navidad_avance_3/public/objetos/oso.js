import* as THREE from "../js/three.module.js";
import {RoundedBoxGeometry} from "../js/RoundedBoxGeometry.js"
  export default function os({x,y,z}){


 /// aqui empieza el codigo para Oso___________________________________________________________________//


//Cabeza- esfera____________________________________________________________________________________________________
     var geometry02 = new THREE.SphereGeometry(15,90,90);
    var material02 = new THREE.MeshLambertMaterial({
        color: 0x8C4400
    });
    var mesh02 = new THREE.Mesh(geometry02, material02);
    mesh02.position.set(0, 54, 0);
    //scene.add(mesh02);

//Cuerpo- esfera___________________________________________________________________________________________________
     var geometry03 = new THREE.SphereGeometry(15,90,90);
    var material03 = new THREE.MeshLambertMaterial({
        color: 0x8C4400
    });
    var mesh03 = new THREE.Mesh(geometry03, material03);
    mesh03.position.set(0, 26, 0);
    //scene.add(mesh03);
 //oreja 1 -esfera___________________________________________________________________________________________________
     var geometry04 = new THREE.SphereGeometry(5,90,90);
    var material04 = new THREE.MeshLambertMaterial({
        color: 0x8C4400
    });
    var mesh04 = new THREE.Mesh(geometry04, material04);
    mesh04.position.set(10, 69, 0);
    //scene.add(mesh04);

 //oreja 2- esfera___________________________________________________________________________________________________
     var geometry05 = new THREE.SphereGeometry(5,90,90);
    var material05 = new THREE.MeshLambertMaterial({
        color: 0x8C4400
    });
    var mesh05 = new THREE.Mesh(geometry05, material05);
    mesh05.position.set(-10, 69, 0);
    //scene.add(mesh05);

//pierna 1- box redondeado___________________________________________________________________________________________________
    var geometry06 = new RoundedBoxGeometry(6.5,15,6.5,8,2);
    var material06 = new THREE.MeshLambertMaterial({
        color: 0x8C4400
    });
    var mesh06 = new THREE.Mesh(geometry06, material06);
    mesh06.position.set(7, 9, 0);
    //scene.add(mesh06);
//pierna 2- box redondeado___________________________________________________________________________________________________
    var geometry07 = new RoundedBoxGeometry(6.5,15,6.5,8,2);
    var material07 = new THREE.MeshLambertMaterial({
        color: 0x8C4400
    });
    var mesh07 = new THREE.Mesh(geometry07, material07);
    mesh07.position.set(-7, 9, 0);
    //scene.add(mesh07);

//pie 1- box redondeado______________________________________________________________________________________________________
    var geometry08 = new RoundedBoxGeometry(7.5,8,6.5,4.,2);
    var material08 = new THREE.MeshLambertMaterial({
        color: 0x8C4400
    });
    var mesh08 = new THREE.Mesh(geometry08, material08);
    mesh08.position.set(-7, 5.4, 4);
   // scene.add(mesh08);
//pie 2-box redondeado______________________________________________________________________________________________________
    var geometry09 = new RoundedBoxGeometry(7.5,8,6.5,4.,2);
    var material09 = new THREE.MeshLambertMaterial({
        color: 0x8C4400
    });
    var mesh09 = new THREE.Mesh(geometry09, material09);
    mesh09.position.set(7, 5.4, 4);
    //scene.add(mesh09);
//Brazo 1 - box redondeado____________________________________________________________________________________________________
    var geometry10 = new RoundedBoxGeometry(6.5,15,6.5,4.,2);
    var material10 = new THREE.MeshLambertMaterial({
        color: 0x8C4400
    });
    var mesh10 = new THREE.Mesh(geometry10, material10);
    mesh10.position.set(17, 38, 4);
    mesh10.rotation.set(0,0,2);
   // scene.add(mesh10);

//Brazo 2______________________________________________________________________________________________________
    var geometry11 = new RoundedBoxGeometry(6.5,15,6.5,4.,2);
    var material11 = new THREE.MeshLambertMaterial({
        color: 0x8C4400
    });
    var mesh11 = new THREE.Mesh(geometry11, material11);
    mesh11.position.set(-17, 38, 4);
    mesh11.rotation.set(0,0,-2);
    //scene.add(mesh11);
//Nariz - cono________________________________________________________________________________________________________

    var geometry12 = new THREE.ConeGeometry(4,10,50,15,10);
    var material12 = new THREE.MeshLambertMaterial({
        color: 0x8C4400
    });
    var mesh12 = new THREE.Mesh(geometry12, material12);
    mesh12.position.set(0, 54, 15);
    mesh12.rotation.set(1,0,0);
    //scene.add(mesh12);
//Punta Nariz - tetra________________________________________________________________________________________________________
    var geometry13 = new THREE.OctahedronGeometry(2,1);
    var material13 = new THREE.MeshLambertMaterial({
        color: 0x100D12
    });
    var mesh13= new THREE.Mesh(geometry13, material13);
    mesh13.position.set(0, 56, 18);
//    scene.add(mesh13);

//ojo 1 esfera______________________________________________________________________________________________________
    var geometry14 = new THREE.SphereGeometry(2,90,90);
    var material14 = new THREE.MeshLambertMaterial({
        color: 0x000000
    });
    var mesh14 = new THREE.Mesh(geometry14, material14);
    mesh14.position.set(6, 60, 11);
    //scene.add(mesh14);
//ojo 2 esfera______________________________________________________________________________________________________
    var geometry16 = new THREE.SphereGeometry(2,90,90);
    var material16 = new THREE.MeshLambertMaterial({
        color: 0x000000
    });
    var mesh16 = new THREE.Mesh(geometry16, material16);
    mesh16.position.set(-6, 60, 11);
    //scene.add(mesh16);
//ceja 1 ring_____________________________________________________________________________________________________
    var geometry15 = new THREE.RingGeometry(1,3,50);
    var material15 = new THREE.MeshLambertMaterial({
        color: 0x000000
    });
    var mesh15 = new THREE.Mesh(geometry15, material15);
    mesh15.position.set(5, 61, 10);
    //scene.add(mesh15);
//ceja ring_____________________________________________________________________________________________________
    var geometry17 = new THREE.RingGeometry(1,3,50);
    var material17 = new THREE.MeshLambertMaterial({
        color: 0x000000
    });
    var mesh17 = new THREE.Mesh(geometry17, material17);
    mesh17.position.set(-5, 61, 10);
    //scene.add(mesh17);


//boca- torus_______________________________________________________________________________________________________________________

    var geometry19 = new THREE.TorusKnotGeometry(3, 0.7, 20, 20,1);
    var material19 = new THREE.MeshLambertMaterial({
        color: 0x00000
    });
    var mesh19= new THREE.Mesh(geometry19, material19);
    mesh19.position.set(1,52,11.7);
    mesh19.rotation.set(12,19,-2);
   // scene.add(mesh19);

    

 //codigo para js
            var oso = new THREE.Group();
            oso.add(mesh02,mesh03,mesh04,mesh05,mesh06,mesh07,mesh08,mesh09,mesh10,mesh11,mesh12,mesh13,mesh14,mesh15,mesh16,mesh17,mesh19);
            oso.position.set(x,y,z);
    
            return oso;
    }
