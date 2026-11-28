window.onload = function () {
    // высота и ширина
    var width = window.innerWidth;
    var height = window.innerHeight;

    // получаем тег canvas
    var canvas = document.getElementById('canvas');

    // растягиваем на весь экран
    canvas.setAttribute('width', width);
    canvas.setAttribute('height', height);

    // создаём renderer
    var renderer = new THREE.WebGLRenderer({ canvas: canvas });
    renderer.setClearColor(0x000000);

    // создаём сцену
    var scene = new THREE.Scene();

    // создаём камеру
    var camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 8000);
    camera.position.set(0, 0, 1500);

    // создаем orbit controls 
    var controls = new THREE.OrbitControls(camera, renderer.domElement);

    // создаем источник освещения
    var light = new THREE.AmbientLight(0xffffff);
    scene.add(light);

    // добавляем поверхность с сеткой
    var geometry = new THREE.PlaneGeometry(300, 300, 12, 12);
    var material = new THREE.MeshBasicMaterial({ color: 0x00ff00, wireframe: true });
    var mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // создаем три тора и кольцо на одном из них
    // первый тор
    var geotorus1 = new THREE.TorusGeometry(80, 25, 12, 50); // радиус 80, толщина 25
    var mattorus1 = new THREE.MeshNormalMaterial()
    var meshtorus1 = new THREE.Mesh(geotorus1, mattorus1);
    scene.add(meshtorus1);

    meshtorus1.position.x = -250;
    meshtorus1.position.y = 300;

    // второй тор 
    var geotorus2 = new THREE.TorusGeometry(80, 25, 12, 50);
    var mattorus2 = new THREE.MeshNormalMaterial()
    var meshtorus2 = new THREE.Mesh(geotorus2, mattorus2);
    scene.add(meshtorus2);

    meshtorus2.position.x = 0;
    meshtorus2.position.y = 300;

    // третий тор 
    var geotorus3 = new THREE.TorusGeometry(80, 25, 12, 50);
    var mattorus3 = new THREE.MeshNormalMaterial()
    var meshtorus3 = new THREE.Mesh(geotorus3, mattorus3);
    scene.add(meshtorus3);

    meshtorus3.position.x = 250;
    meshtorus3.position.y = 300;

    // кольцо на третьем торе
    var georing = new THREE.TorusGeometry(105, 5, 8, 50);
    var matring = new THREE.MeshNormalMaterial();
    var ringontorus = new THREE.Mesh(georing, matring);
    scene.add(ringontorus);
    ringontorus.position.x = 250;
    ringontorus.position.y = 300;
    ringontorus.rotation.x = 90;
    ringontorus.rotation.z = 90;

    // олимпийские кольца
    // синее
    var georing1 = new THREE.TorusGeometry(80, 15, 8, 25);
    var matring1 = new THREE.MeshBasicMaterial({ color: 0x0000ff, wireframe: true });
    var ring1 = new THREE.Mesh(georing1, matring1);
    scene.add(ring1);
    ring1.position.x = -100;
    ring1.position.y = -300;

    // серое 
    var georing2 = new THREE.TorusGeometry(80, 15, 8, 25);
    var matring2 = new THREE.MeshBasicMaterial({ color: 0x808080, wireframe: true });
    var ring2 = new THREE.Mesh(georing2, matring2);
    scene.add(ring2);
    ring2.position.x = 0;
    ring2.position.y = -300;

    // красное (нераскрывающееся)
    var georing3 = new THREE.TorusGeometry(30, 6, 4, 10);
    var matring3 = new THREE.MeshBasicMaterial({ color: 0xff0000, wireframe: true });
    var ring3 = new THREE.Mesh(georing3, matring3);
    scene.add(ring3);
    ring3.position.x = 200;
    ring3.position.y = -250;

    // желтое 
    var georing4 = new THREE.TorusGeometry(80, 15, 8, 25);
    var matring4 = new THREE.MeshBasicMaterial({ color: 0xffff00, wireframe: true });
    var ring4 = new THREE.Mesh(georing4, matring4);
    scene.add(ring4);
    ring4.position.x = -50;
    ring4.position.y = -350;

    // зеленое 
    var georing5 = new THREE.TorusGeometry(80, 15, 8, 25);
    var matring5 = new THREE.MeshBasicMaterial({ color: 0x00ff00, wireframe: true });
    var ring5 = new THREE.Mesh(georing5, matring5);
    scene.add(ring5);
    ring5.position.x = 100;
    ring5.position.y = -350;

    // три куба с разным количеством ячеек
    // большой куб (2 сегмента)
    var geocube1 = new THREE.BoxGeometry(200, 200, 200); // длина, ширина, высота, сегменты по длине, по ширине и высоте
    var matcube1 = new THREE.MeshBasicMaterial({ color: 0xf19cbb, wireframe: true });
    var meshcube1 = new THREE.Mesh(geocube1, matcube1);
    scene.add(meshcube1);
    meshcube1.position.x = -600;
    meshcube1.position.y = 300;

    // средний куб (4 сегмента) 
    var geocube2 = new THREE.BoxGeometry(150, 150, 150);
    var matcube2 = new THREE.MeshBasicMaterial({ color: 0xf19cbb, wireframe: true });
    var meshcube2 = new THREE.Mesh(geocube2, matcube2);
    scene.add(meshcube2);
    meshcube2.position.x = -600;
    meshcube2.position.y = 0;

    // маленький куб (6 сегментов)
    var geocube3 = new THREE.BoxGeometry(100, 100, 100);
    var matcube3 = new THREE.MeshBasicMaterial({ color: 0xf19cbb, wireframe: true });
    var meshcube3 = new THREE.Mesh(geocube3, matcube3);
    scene.add(meshcube3);
    meshcube3.position.x = -600;
    meshcube3.position.y = -300;

    // функция рендеринга
    var rendering = function () {
        requestAnimationFrame(rendering);
        // Обновляем controls (обязательно для работы)
        controls.update();
        renderer.render(scene, camera);
    };

    rendering();

    // var geocub = new THREE.CubeGeometry(300, 300, 300);
    // var matcub = new THREE.MeshNormalMaterial();
    // var meshcub = new THREE.Mesh(geocub, matcub);
    // scene.add(meshcub);

    // meshcub.position.x = 200;
    // meshcub.position.y = 200;

    // var geoSphere = new THREE.SphereGeometry(150, 10, 10);
    // var matSphere = new THREE.MeshBasicMaterial({ color: 0x00ff00, wireframe: true });
    // var meshSphere = new THREE.Mesh(geoSphere, matSphere);
    // scene.add(meshSphere);

    // meshSphere.position.x = -200;
    // meshSphere.position.y = 200;

    // var geoСylinder = new THREE.CylinderGeometry(100, 100, 300);
    // var matCylinder = new THREE.MeshBasicMaterial({ color: 0x00ff00, wireframe: true });
    // var meshCylinder = new THREE.Mesh(geoСylinder, matCylinder);
    // scene.add(meshCylinder);

    // meshCylinder.position.x = -200;  
    // meshCylinder.position.y = -200;  

    // var geoCone = new THREE.ConeGeometry(150, 300); 
    // var matCone = new THREE.MeshBasicMaterial({ color: 0x00ff00, wireframe: true });
    // var meshCone = new THREE.Mesh(geoCone, matCone);
    // scene.add(meshCone);

    // meshCone.position.x = 200; 
    // meshCone.position.y = -200;  
};