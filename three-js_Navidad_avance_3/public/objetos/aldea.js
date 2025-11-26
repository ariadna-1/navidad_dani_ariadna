import* as THREE from "../js/three.module.js";

  export default function ald1({x,y,z}){


// ---------- CAMINOS MARRONES ----------
var matCamino = new THREE.MeshLambertMaterial({ color: 0x7a5230 });

// Camino principal (recto frente a pista)
var geoCam1 = new THREE.BoxGeometry(40, 0.1, 8);
var meshCam1 = new THREE.Mesh(geoCam1, matCamino);
meshCam1.position.set(0, 0.05, 12);
//scene.add(meshCam1);

// Camino lateral izquierdo
var geoCam2 = new THREE.BoxGeometry(20, 0.1, 6);
var meshCam2 = new THREE.Mesh(geoCam2, matCamino);
meshCam2.position.set(-20, 0.05, 0);
//scene.add(meshCam2);

// Camino lateral derecho
var geoCam3 = new THREE.BoxGeometry(20, 0.1, 6);
var meshCam3 = new THREE.Mesh(geoCam3, matCamino);
meshCam3.position.set(20, 0.05, 0);
//scene.add(meshCam3);

// Pequeños senderos (frente a casas)
var geoCam4 = new THREE.BoxGeometry(10, 0.1, 4);
var meshCam4 = new THREE.Mesh(geoCam4, matCamino);
meshCam4.position.set(-10, 0.05, 6);
//scene.add(meshCam4);

var meshCam5 = new THREE.Mesh(geoCam4, matCamino);
meshCam5.position.set(10, 0.05, 6);
//scene.add(meshCam5);

// ---------- PISTA DE HIELO (RECTANGULAR BRILLANTE) ----------
var geoPista = new THREE.BoxGeometry(26, 0.15, 14);
var matPista = new THREE.MeshLambertMaterial({ color: 0xaee6ff });
var meshPista = new THREE.Mesh(geoPista, matPista);
meshPista.position.set(0, 0.1, 0);
//scene.add(meshPista);

// Borde de nieve alrededor de la pista (plano alzado)
var geoBorde = new THREE.BoxGeometry(28, 0.2, 16);
var matBorde = new THREE.MeshLambertMaterial({ color: 0xffffff });
var meshBorde = new THREE.Mesh(geoBorde, matBorde);
meshBorde.position.set(0, 0.21, 0);
//scene.add(meshBorde);

// ---------- PUESTO / KIOSCO (frontal de la pista) ----------
var grupoKiosco = new THREE.Group();

var geoKBase = new THREE.BoxGeometry(3.2, 1.2, 2.2);
var matKBase = new THREE.MeshLambertMaterial({ color: 0xffe0b2 });
var meshKBase = new THREE.Mesh(geoKBase, matKBase);
meshKBase.position.set(0, 0.6, 8);
//grupoKiosco.add(meshKBase);

// Tejadillo simple
var geoKTecho = new THREE.ConeGeometry(2.4, 1.2, 4);
var matKTecho = new THREE.MeshLambertMaterial({ color: 0xff3333 });
var meshKTecho = new THREE.Mesh(geoKTecho, matKTecho);
meshKTecho.position.set(0, 1.55, 8);
//grupoKiosco.add(meshKTecho);

// Mostrador frontal (rectangular)
var geoMost = new THREE.BoxGeometry(2.6, 0.6, 0.3);
var matMost = new THREE.MeshLambertMaterial({ color: 0xd35400 });
var meshMost = new THREE.Mesh(geoMost, matMost);
meshMost.position.set(0, 0.9, 9.1);
//grupoKiosco.add(meshMost);

grupoKiosco.position.set(0, 0, 8);
//scene.add(grupoKiosco);

// ---------- FAROLES (4 esquinas de la pista) ----------
var matFarol = new THREE.MeshLambertMaterial({ color: 0x222222 });
var matLuzFarol = new THREE.MeshLambertMaterial({ color: 0xffff99 });

var farol1 = new THREE.Group();
var geoFarolPost = new THREE.CylinderGeometry(0.12, 0.12, 3.2, 6);
var meshFarolPost1 = new THREE.Mesh(geoFarolPost, matFarol);
meshFarolPost1.position.set(0, 1.6, 0);
//farol1.add(meshFarolPost1);

var geoFarolTop = new THREE.BoxGeometry(0.6, 0.6, 0.6);
var meshFarolTop1 = new THREE.Mesh(geoFarolTop, matLuzFarol);
meshFarolTop1.position.set(0, 2.1, 0);
//farol1.add(meshFarolTop1);

farol1.position.set(-13, 0, 7);
//scene.add(farol1);

var farol2 = new THREE.Group();
var meshFarolPost2 = new THREE.Mesh(geoFarolPost, matFarol);
meshFarolPost2.position.set(0, 1.6, 0);
//farol2.add(meshFarolPost2);
var meshFarolTop2 = new THREE.Mesh(geoFarolTop, matLuzFarol);
meshFarolTop2.position.set(0, 2.1, 0);
farol2.add(meshFarolTop2);
farol2.position.set(13, 0, 7);
//scene.add(farol2);

var farol3 = new THREE.Group();
var meshFarolPost3 = new THREE.Mesh(geoFarolPost, matFarol);
meshFarolPost3.position.set(0, 1.6, 0);
//farol3.add(meshFarolPost3);
var meshFarolTop3 = new THREE.Mesh(geoFarolTop, matLuzFarol);
meshFarolTop3.position.set(0, 2.1, 0);
//farol3.add(meshFarolTop3);
farol3.position.set(-13, 0, -7);
//scene.add(farol3);

var farol4 = new THREE.Group();
var meshFarolPost4 = new THREE.Mesh(geoFarolPost, matFarol);
meshFarolPost4.position.set(0, 1.6, 0);
//farol4.add(meshFarolPost4);
var meshFarolTop4 = new THREE.Mesh(geoFarolTop, matLuzFarol);
meshFarolTop4.position.set(0, 2.1, 0);
farol4.add(meshFarolTop4);
farol4.position.set(13, 0, -7);
//scene.add(farol4);

// ---------- MUÑECO DE NIEVE (cerca de casa derecha) ----------
var grupoMuneco = new THREE.Group();
var matBlanco = new THREE.MeshLambertMaterial({ color: 0xffffff });
var matNegro = new THREE.MeshLambertMaterial({ color: 0x000000 });
var matNaranja = new THREE.MeshLambertMaterial({ color: 0xff9900 });

var geoBaseMun = new THREE.SphereGeometry(1.1, 12, 12);
var meshBaseMun = new THREE.Mesh(geoBaseMun, matBlanco);
meshBaseMun.position.set(0, 1.0, 0);
//grupoMuneco.add(meshBaseMun);

var geoMedMun = new THREE.SphereGeometry(0.75, 12, 12);
var meshMedMun = new THREE.Mesh(geoMedMun, matBlanco);
meshMedMun.position.set(0, 2.2, 0);
//grupoMuneco.add(meshMedMun);

var geoHeadMun = new THREE.SphereGeometry(0.5, 12, 12);
var meshHeadMun = new THREE.Mesh(geoHeadMun, matBlanco);
meshHeadMun.position.set(0, 3.0, 0);
//grupoMuneco.add(meshHeadMun);

var geoNarizMun = new THREE.ConeGeometry(0.12, 0.5, 4);
var meshNarizMun = new THREE.Mesh(geoNarizMun, matNaranja);
meshNarizMun.position.set(0.4, 3.0, 0);
grupoMuneco.add(meshNarizMun);

grupoMuneco.position.set(10, 0, 9);
//scene.add(grupoMuneco);

// ---------- 6 CASAS (posicionadas alrededor de la pista) ----------

// Casa A (izq trasera)
var grupoCasaA = new THREE.Group();
var geoCasaA = new THREE.BoxGeometry(4.2, 3.4, 3.2);
var matCasaA = new THREE.MeshLambertMaterial({ color: 0xffd27f });
var meshCasaA = new THREE.Mesh(geoCasaA, matCasaA);
meshCasaA.position.set(0, 1.7, 0);
//grupoCasaA.add(meshCasaA);

var geoTechoA = new THREE.ConeGeometry(3.4, 1.8, 4);
var matTechoA = new THREE.MeshLambertMaterial({ color: 0xcc0000 });
var meshTechoA = new THREE.Mesh(geoTechoA, matTechoA);
meshTechoA.position.set(0, 3.6, 0);
//grupoCasaA.add(meshTechoA);

// Ventanas (prismas)
var geoVent = new THREE.BoxGeometry(0.8, 1.0, 0.08);
var matVent = new THREE.MeshLambertMaterial({ color: 0xffffcc });
var meshVentA1 = new THREE.Mesh(geoVent, matVent);
meshVentA1.position.set(-1.0, 2.0, 1.61);
//grupoCasaA.add(meshVentA1);
var meshVentA2 = new THREE.Mesh(geoVent, matVent);
meshVentA2.position.set(1.0, 2.0, 1.61);
//grupoCasaA.add(meshVentA2);

grupoCasaA.position.set(-26, 0, -6);
//scene.add(grupoCasaA);

// Casa B (izq frontal)
var grupoCasaB = new THREE.Group();
var geoCasaB = new THREE.BoxGeometry(3.6, 3.0, 3.0);
var matCasaB = new THREE.MeshLambertMaterial({ color: 0x99dd99 });
var meshCasaB = new THREE.Mesh(geoCasaB, matCasaB);
meshCasaB.position.set(0, 1.5, 0);
//grupoCasaB.add(meshCasaB);
var geoTechoB = new THREE.ConeGeometry(3.0, 1.6, 4);
var meshTechoB = new THREE.Mesh(geoTechoB, new THREE.MeshLambertMaterial({ color: 0xff3333 }));
meshTechoB.position.set(0, 2.95, 0);
//grupoCasaB.add(meshTechoB);
// Ventana y puerta
var meshVentB = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.8, 0.06), matVent);
meshVentB.position.set(0, 1.6, 1.51);
//grupoCasaB.add(meshVentB);
var meshPuertaB = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1.2, 0.06), new THREE.MeshLambertMaterial({ color: 0x8b4513 }));
meshPuertaB.position.set(0, 0.6, 1.51);
//grupoCasaB.position.set(-18, 0, 10);
//scene.add(grupoCasaB);

// Casa C (frontal derecha)
var grupoCasaC = new THREE.Group();
var geoCasaC = new THREE.BoxGeometry(4.0, 3.2, 3.2);
var matCasaC = new THREE.MeshLambertMaterial({ color: 0xff99cc });
var meshCasaC = new THREE.Mesh(geoCasaC, matCasaC);
meshCasaC.position.set(0, 1.6, 0);
//grupoCasaC.add(meshCasaC);
var geoTechoC = new THREE.ConeGeometry(3.2, 1.8, 4);
var meshTechoC = new THREE.Mesh(geoTechoC, new THREE.MeshLambertMaterial({ color: 0x006600 }));
meshTechoC.position.set(0, 3.4, 0);
//grupoCasaC.add(meshTechoC);
// Ventanas
var meshVentC1 = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.0, 0.08), matVent);
meshVentC1.position.set(-1.0, 2.0, 1.61);
//grupoCasaC.add(meshVentC1);
var meshVentC2 = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.0, 0.08), matVent);
meshVentC2.position.set(1.0, 2.0, 1.61);
//grupoCasaC.add(meshVentC2);

grupoCasaC.position.set(18, 0, 12);
//scene.add(grupoCasaC);

// Casa D (derecha trasera)
var grupoCasaD = new THREE.Group();
var geoCasaD = new THREE.BoxGeometry(3.8, 3.0, 3.0);
var matCasaD = new THREE.MeshLambertMaterial({ color: 0x66ccff });
var meshCasaD = new THREE.Mesh(geoCasaD, matCasaD);
meshCasaD.position.set(0, 1.5, 0);
//grupoCasaD.add(meshCasaD);
var geoTechoD = new THREE.ConeGeometry(2.8, 1.6, 4);
var meshTechoD = new THREE.Mesh(geoTechoD, new THREE.MeshLambertMaterial({ color: 0xcc3300 }));
meshTechoD.position.set(0, 2.9, 0);
//grupoCasaD.add(meshTechoD);
// ventana
var meshVentD = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.8, 0.06), matVent);
meshVentD.position.set(0, 1.6, 1.51);
//grupoCasaD.add(meshVentD);

grupoCasaD.position.set(26, 0, -6);
//scene.add(grupoCasaD);

// Casa E (izq centro)
var grupoCasaE = new THREE.Group();
var geoCasaE = new THREE.BoxGeometry(3.6, 2.8, 3.0);
var matCasaE = new THREE.MeshLambertMaterial({ color: 0xffe6a8 });
var meshCasaE = new THREE.Mesh(geoCasaE, matCasaE);
meshCasaE.position.set(0, 1.4, 0);
//grupoCasaE.add(meshCasaE);
var geoTechoE = new THREE.ConeGeometry(2.8, 1.5, 4);
var meshTechoE = new THREE.Mesh(geoTechoE, new THREE.MeshLambertMaterial({ color: 0x993333 }));
meshTechoE.position.set(0, 2.7, 0);
//grupoCasaE.add(meshTechoE);
var meshVentE = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.7, 0.06), matVent);
meshVentE.position.set(0, 1.4, 1.51);
//grupoCasaE.add(meshVentE);

grupoCasaE.position.set(-6, 0, -14);
//scene.add(grupoCasaE);

// Casa F (der centro)
var grupoCasaF = new THREE.Group();
var geoCasaF = new THREE.BoxGeometry(3.8, 3.0, 3.2);
var matCasaF = new THREE.MeshLambertMaterial({ color: 0xd3a8ff });
var meshCasaF = new THREE.Mesh(geoCasaF, matCasaF);
meshCasaF.position.set(0, 1.5, 0);
//grupoCasaF.add(meshCasaF);

var geoTechoF = new THREE.ConeGeometry(3.0, 1.6, 4);
var meshTechoF = new THREE.Mesh(geoTechoF, new THREE.MeshLambertMaterial({ color: 0xff3333 }));
meshTechoF.position.set(0, 2.95, 0);
//grupoCasaF.add(meshTechoF);

var meshVentF = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.9, 0.06), matVent);
meshVentF.position.set(0, 1.6, 1.51);
//grupoCasaF.add(meshVentF);

grupoCasaF.position.set(8, 0, -14);
//scene.add(grupoCasaF);

// ---------- MUCHOS ÁRBOLES GRANDES PARA RELLENAR (alineados y fondo) ----------
var matTronco = new THREE.MeshLambertMaterial({ color: 0x8b4513 });
var matVerde = new THREE.MeshLambertMaterial({ color: 0x0b6623 });

// fila - frente izquierda
var a1 = new THREE.Group();
var t1 = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 3.2, 6), matTronco);
t1.position.set(0, 1.6, 0); //a1.add(t1);
var c11 = new THREE.Mesh(new THREE.ConeGeometry(3.6, 5.0, 6), matVerde);
c11.position.set(0, 5.0, 0); //a1.add(c11);
var c12 = new THREE.Mesh(new THREE.ConeGeometry(2.8, 4.0, 6), matVerde);
c12.position.set(0, 8.0, 0); //a1.add(c12);
a1.position.set(-22, 0, 4);
//scene.add(a1);

var a2 = new THREE.Group();
var t2 = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, 3.0, 6), matTronco);
t2.position.set(0, 1.5, 0); //a2.add(t2);
var c21 = new THREE.Mesh(new THREE.ConeGeometry(3.2, 4.4, 6), matVerde);
c21.position.set(0, 4.6, 0); //a2.add(c21);
var c22 = new THREE.Mesh(new THREE.ConeGeometry(2.4, 3.3, 6), matVerde);
c22.position.set(0, 7.2, 0); //a2.add(c22);
a2.position.set(-18, 0, 6);
//scene.add(a2);

var a3 = new THREE.Group();
var t3 = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 2.6, 6), matTronco);
t3.position.set(0, 1.3, 0); //a3.add(t3);
var c31 = new THREE.Mesh(new THREE.ConeGeometry(2.6, 3.6, 6), matVerde);
c31.position.set(0, 3.8, 0); //a3.add(c31);
a3.position.set(-14, 0, 8);
//scene.add(a3);

// fila - frente derecha
var a4 = new THREE.Group();
var t4 = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 3.2, 6), matTronco);
t4.position.set(0, 1.6, 0); //a4.add(t4);
var c41 = new THREE.Mesh(new THREE.ConeGeometry(3.6, 5.0, 6), matVerde);
c41.position.set(0, 5.0, 0); //a4.add(c41);
var c42 = new THREE.Mesh(new THREE.ConeGeometry(2.8, 4.0, 6), matVerde);
c42.position.set(0, 8.0, 0); //a4.add(c42);
a4.position.set(22, 0, 4);
//scene.add(a4);

var a5 = new THREE.Group();
var t5 = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, 3.0, 6), matTronco);
t5.position.set(0, 1.5, 0); //a5.add(t5);
var c51 = new THREE.Mesh(new THREE.ConeGeometry(3.2, 4.4, 6), matVerde);
c51.position.set(0, 4.6, 0); //a5.add(c51);
var c52 = new THREE.Mesh(new THREE.ConeGeometry(2.4, 3.3, 6), matVerde);
c52.position.set(0, 7.2, 0); //a5.add(c52);
a5.position.set(18, 0, 6);
//scene.add(a5);

var a6 = new THREE.Group();
var t6 = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 2.6, 6), matTronco);
t6.position.set(0, 1.3, 0); //a6.add(t6);
var c61 = new THREE.Mesh(new THREE.ConeGeometry(2.6, 3.6, 6), matVerde);
c61.position.set(0, 3.8, 0); //a6.add(c61);
a6.position.set(14, 0, 8);
//scene.add(a6);

// fila - fondo (más árboles para crear bosque)
var b1 = new THREE.Group();
var tb1 = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 5, 6), matTronco);
tb1.position.set(0, 2.5, 0); //b1.add(tb1);
var cb11 = new THREE.Mesh(new THREE.ConeGeometry(5.0, 7.0, 6), matVerde);
cb11.position.set(0, 6.0, 0); //b1.add(cb11);
var cb12 = new THREE.Mesh(new THREE.ConeGeometry(4.0, 6.0, 6), matVerde);
cb12.position.set(0, 10.0, 0); //b1.add(cb12);
b1.position.set(-10, 0, -28);
//scene.add(b1);

var b2 = new THREE.Group();
var tb2 = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, 4.4, 6), matTronco);
tb2.position.set(0, 2.2, 0); //b2.add(tb2);
var cb21 = new THREE.Mesh(new THREE.ConeGeometry(4.2, 6.0, 6), matVerde);
cb21.position.set(0, 6.0, 0); //b2.add(cb21);
b2.position.set(6, 0, -30);
//scene.add(b2);

var b3 = new THREE.Group();
var tb3 = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.3, 5.2, 6), matTronco);
tb3.position.set(0, 2.6, 0); //b3.add(tb3);
var cb31 = new THREE.Mesh(new THREE.ConeGeometry(5.2, 7.2, 6), matVerde);
cb31.position.set(0, 6.5, 0); //b3.add(cb31);
b3.position.set(22, 0, -28);
//scene.add(b3);

// ---------- CIELO / LUNA (luna estática por ahora) ----------
var geoCielo = new THREE.SphereGeometry(220, 24, 24);
var matCielo = new THREE.MeshLambertMaterial({ color: 0x041634, side: THREE.BackSide });
var meshCielo = new THREE.Mesh(geoCielo, matCielo);
//scene.add(meshCielo);

var geoLuna = new THREE.SphereGeometry(4.0, 20, 20);
var matLuna = new THREE.MeshLambertMaterial({ color: 0xffffcc });
var meshLuna = new THREE.Mesh(geoLuna, matLuna);
meshLuna.position.set(-30, 48, -20);
//scene.add(meshLuna);

//codigo para js
            var aldea = new THREE.Group();
            aldea.add(meshBaseMun, meshBorde, meshCam1, meshCam2, meshCam3, meshCam4, meshCam5, meshCasaA, meshCasaB, meshCasaC, meshCasaD, meshCasaE, meshCasaF, meshCielo, meshFarolPost1, meshFarolPost2, meshFarolTop3, meshFarolPost4, meshHeadMun, meshKBase, meshKTecho, meshLuna, meshMedMun, meshMost, meshNarizMun, meshPista, meshPuertaB, meshTechoA, meshTechoB, meshTechoC, meshTechoD, meshTechoE, meshTechoF, meshVentA1, meshVentA2, meshVentB,meshVentC1, meshVentC2, meshVentD, meshVentE, meshVentF,a1, a2, a3, a5,a4, a5, a6, grupoCasaA, grupoCasaB,grupoCasaC, grupoCasaD,grupoCasaE,grupoCasaF, grupoKiosco,grupoMuneco, c11,c12,c21,c22,c31,c41,c42,c51,c61,cb11,cb12,cb21);
            aldea.position.set(x,y,z);
    
            return aldea;
    }