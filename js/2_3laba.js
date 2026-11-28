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

    // устанавливаем позицию камеры
    var camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 300000);
    camera.position.set(25000, 10000, 35000);

    // создаем orbit controls 
    var controls = new THREE.OrbitControls(camera, renderer.domElement);

    // фоновый свет
    var light1 = new THREE.AmbientLight(0x222222);
    scene.add(light1);

    // создаём точечный источник света
    var light = new THREE.PointLight(0xffffff, 3, 200000);
    light.position.set(0, 0, 0);
    light.castShadow = true;

    // качество теней
    light.shadow.mapSize.width = 2048;
    light.shadow.mapSize.height = 2048;
    scene.add(light);

    // солнце
    var geo_sun = new THREE.SphereGeometry(2300, 80, 80);
    var sun_loader = new THREE.TextureLoader();
    var sun_texture = sun_loader.load('../image/planets/sun2.jpg')
    sun_texture.anisotropy = 16;
    var mat_sun = new THREE.MeshPhongMaterial({ map: sun_texture, emissive: 0xff5500 });
    var mesh_sun = new THREE.Mesh(geo_sun, mat_sun);
    scene.add(mesh_sun);

    // меркурий
    var geo_mercury = new THREE.SphereGeometry(60, 20, 20);
    var mercury_loader = new THREE.TextureLoader();
    var mercury_texture = mercury_loader.load('../image/planets/mercury.jpg');
    mercury_texture.anisotropy = 16;
    var mat_mercury = new THREE.MeshPhongMaterial({ map: mercury_texture })
    var mesh_mercury = new THREE.Mesh(geo_mercury, mat_mercury);
    mesh_mercury.castShadow = true;
    scene.add(mesh_mercury);

    // венера
    var geo_venus = new THREE.SphereGeometry(90, 20, 20);
    var venus_loader = new THREE.TextureLoader();
    var venus_texture = venus_loader.load('../image/planets/venus.jpg');
    venus_texture.anisotropy = 16;
    var mat_venus = new THREE.MeshPhongMaterial({ map: venus_texture });
    var mesh_venus = new THREE.Mesh(geo_venus, mat_venus);
    mesh_venus.castShadow = true;
    scene.add(mesh_venus);

    // земля
    var geo_earth = new THREE.SphereGeometry(100, 40, 40);
    var earth_loader = new THREE.TextureLoader();
    var earth_texture = earth_loader.load('../image/planets/earth.jpg');
    earth_texture.anisotropy = 16;
    var mat_earth = new THREE.MeshPhongMaterial({ map: earth_texture });
    var mesh_earth = new THREE.Mesh(geo_earth, mat_earth);
    mesh_earth.castShadow = true;
    scene.add(mesh_earth);

    // марс
    var geo_mars = new THREE.SphereGeometry(80, 20, 20);
    var mars_loader = new THREE.TextureLoader();
    var mars_texture = mars_loader.load('../image/planets/mars.jpg');
    mars_texture.anisotropy = 16;
    var mat_mars = new THREE.MeshPhongMaterial({ map: mars_texture });
    var mesh_mars = new THREE.Mesh(geo_mars, mat_mars);
    mesh_mars.castShadow = true;
    scene.add(mesh_mars);

    // юпитер
    var geo_jupiter = new THREE.SphereGeometry(350, 20, 20);
    var jupiter_loader = new THREE.TextureLoader();
    var jupiter_texture = jupiter_loader.load('../image/planets/jupiter.jpg');
    jupiter_texture.anisotropy = 16;
    var mat_jupiter = new THREE.MeshPhongMaterial({ map: jupiter_texture });
    var mesh_jupiter = new THREE.Mesh(geo_jupiter, mat_jupiter);
    mesh_jupiter.castShadow = true;
    scene.add(mesh_jupiter);

    // сатурн
    var geo_saturn = new THREE.SphereGeometry(230, 20, 20);
    var saturn_loader = new THREE.TextureLoader();
    var saturn_texture = saturn_loader.load('../image/planets/saturn.jpg');
    saturn_texture.anisotropy = 16;
    var mat_saturn = new THREE.MeshPhongMaterial({ map: saturn_texture });
    var mesh_saturn = new THREE.Mesh(geo_saturn, mat_saturn);
    mesh_saturn.castShadow = true;
    scene.add(mesh_saturn);

    // уран
    var geo_uranus = new THREE.SphereGeometry(150, 30, 30);
    var uranus_loader = new THREE.TextureLoader();
    var uranus_texture = uranus_loader.load('../image/planets/uranus.jpg');
    uranus_texture.anisotropy = 16;
    var mat_uranus = new THREE.MeshPhongMaterial({ map: uranus_texture });
    var mesh_uranus = new THREE.Mesh(geo_uranus, mat_uranus);
    mesh_uranus.castShadow = true;
    scene.add(mesh_uranus);

    // нептун
    var geo_neptune = new THREE.SphereGeometry(140, 30, 30);
    var neptune_loader = new THREE.TextureLoader();
    var neptune_texture = neptune_loader.load('../image/planets/neptune.jpg');
    neptune_texture.anisotropy = 16;
    var mat_neptune = new THREE.MeshPhongMaterial({ map: neptune_texture });
    var mesh_neptune = new THREE.Mesh(geo_neptune, mat_neptune);
    mesh_neptune.castShadow = true;
    scene.add(mesh_neptune);

    // плутон
    var geo_pluto = new THREE.SphereGeometry(40, 16, 16);
    var pluto_loader = new THREE.TextureLoader();
    var pluto_texture = pluto_loader.load('../image/planets/pluto.jpg');
    pluto_texture.anisotropy = 16;
    var mat_pluto = new THREE.MeshPhongMaterial({ map: pluto_texture });
    var mesh_pluto = new THREE.Mesh(geo_pluto, mat_pluto);
    mesh_pluto.castShadow = true;
    scene.add(mesh_pluto);

    // КОЛЬЦО САТУРНА

    // создание геометрии для кольца
    var ring_saturn_geometry = new THREE.BufferGeometry();
    
    // массив для вершин кольца
    var ring_vertices = [];

    // материал для частиц
    var ring_material = new THREE.PointsMaterial({
        color: 0x3A3A3A,
        size: 1,
        sizeAttenuation: false
    });

    // создание 20000 частиц в цикле
    for (var i = 0; i < 20000; i++) {
        // координаты для кольца
        var x = Math.sin(Math.PI / 180 * i) * (550 - i / 80);
        var y = Math.random() * 20;
        var z = Math.cos(Math.PI / 180 * i) * (550 - i / 80);
        
        ring_vertices.push(x, y, z);
    }

    // добавление вершин в геометрию
    ring_saturn_geometry.setAttribute('position', new THREE.Float32BufferAttribute(ring_vertices, 3));

    // создание системы частиц
    var ring_saturn = new THREE.Points(ring_saturn_geometry, ring_material);
    ring_saturn.castShadow = true;
    scene.add(ring_saturn);

    // создание геометрии для орбиты земли
    var earth_orbit_geometry = new THREE.BufferGeometry();
    
    // массив для вершин орбиты земли
    var earth_vertices = [];

    // материал для орбиты земли 
    var earth_orbit_material = new THREE.PointsMaterial({
        color: 0xffffff,
        size: 1,
        sizeAttenuation: false
    });

    // радиус орбиты земли
    var earth_radius = 7500;

    // создание 200000 частиц для орбиты земли 
    for (var j = 0; j < 200000; j++) {
        // координаты для орбиты
        var x = Math.sin(180 / Math.PI * j) * earth_radius;
        var z = Math.cos(180 / Math.PI * j) * earth_radius;
        
        earth_vertices.push(x, 0, z);
    }

    // добавление вершин в геометрию
    earth_orbit_geometry.setAttribute('position', new THREE.Float32BufferAttribute(earth_vertices, 3));

    // создание системы частиц для орбиты земли
    var earth_orbit = new THREE.Points(earth_orbit_geometry, earth_orbit_material);
    earth_orbit.castShadow = true;
    scene.add(earth_orbit);

    // функция создания орбиты 
    function Orbit(radius) {
        this.radius = radius;

        this.draw = function (scene) {
            // создание геометрии
            var og = new THREE.BufferGeometry();
            
            // массив для вершин
            var orbit_vertices = [];

            // создание материала
            var om = new THREE.PointsMaterial({
                color: 0xbfbfbf,
                size: 1,
                sizeAttenuation: false
            });

            // цикл для создания 50000 частиц 
            for (var i = 0; i < 50000; i++) {
                // координаты с использованием this.radius 
                var x = Math.sin(180 / Math.PI * i) * this.radius;
                var z = Math.cos(180 / Math.PI * i) * this.radius;
                
                orbit_vertices.push(x, 0, z);
            }

            // добавление вершин в геометрию
            og.setAttribute('position', new THREE.Float32BufferAttribute(orbit_vertices, 3));

            // создание объекта орбиты
            var obj = new THREE.Points(og, om);
            scene.add(obj);
        };
    }

    // орбита меркурия 
    var mercuryOrbit = new Orbit(4000);
    mercuryOrbit.draw(scene);

    // орбита венеры 
    var venusOrbit = new Orbit(5500);
    venusOrbit.draw(scene);

    // орбита марса 
    var marsOrbit = new Orbit(8000);
    marsOrbit.draw(scene);

    // орбита юпитера 
    var jupiterOrbit = new Orbit(10700);
    jupiterOrbit.draw(scene);

    // орбита сатурна 
    var saturnOrbit = new Orbit(12000);
    saturnOrbit.draw(scene);

    // орбита урана 
    var uranusOrbit = new Orbit(18000);
    uranusOrbit.draw(scene);

    // орбита нептуна 
    var neptuneOrbit = new Orbit(21000);
    neptuneOrbit.draw(scene);

    // орбита плутона 
    var plutoOrbit = new Orbit(24000);
    plutoOrbit.draw(scene);

    // первая система - белые звёзды
    var starsGeometry = new THREE.BufferGeometry();
    
    // массив для вершин звезд
    var stars_vertices = [];

    var starsMaterial = new THREE.PointsMaterial({
        color: 0xffffff,
        opacity: 0.3, //прозрачность 30%
        transparent: true, //включает прозрачность.
        size: 1,
        sizeAttenuation: false
    });

    // создание 40000 частиц в цикле
    for (var i = 0; i < 40000; i++) {
        // случайные координаты от -1 до 1
        var x = Math.random() * 2 - 1;
        var y = Math.random() * 2 - 1;
        var z = Math.random() * 2 - 1;
        
        x *= 2000;
        y *= 2000;
        z *= 2000;
        
        stars_vertices.push(x, y, z);
    }

    // добавление вершин в геометрию
    starsGeometry.setAttribute('position', new THREE.Float32BufferAttribute(stars_vertices, 3));

    // создание системы частиц
    var stars = new THREE.Points(starsGeometry, starsMaterial);
    stars.scale.set(100, 100, 100);
    scene.add(stars);

    // вторая система - синеватые звёзды
    var starsGeometryBlue = new THREE.BufferGeometry();
    
    // массив для синих звезд
    var stars_blue_vertices = [];

    var starsMaterialBlue = new THREE.PointsMaterial({
        color: 0x88aaff,
        opacity: 0.35,
        transparent: true,
        size: 1.5,
        sizeAttenuation: false
    });

    // создаём 20000 частиц
    for (var i = 0; i < 20000; i++) {
        var x = Math.random() * 2 - 1;
        var y = Math.random() * 2 - 1;
        var z = Math.random() * 2 - 1;
        
        x *= 2500;
        y *= 2500;
        z *= 2500;
        
        stars_blue_vertices.push(x, y, z);
    }

    // добавление вершин в геометрию
    starsGeometryBlue.setAttribute('position', new THREE.Float32BufferAttribute(stars_blue_vertices, 3));

    var starsBlue = new THREE.Points(starsGeometryBlue, starsMaterialBlue);
    starsBlue.scale.set(90, 90, 90);
    scene.add(starsBlue);

    // время для анимации
    var t = 0;

    // функция рендеринга
    var rendering = function () {
        requestAnimationFrame(rendering);

        t += 0.03;

        // вращение солнца
        mesh_sun.rotation.y += 0.001;

        // меркурий
        mesh_mercury.position.x = Math.sin(t * 0.3) * 4000;
        mesh_mercury.position.z = Math.cos(t * 0.3) * 4000;
        mesh_mercury.rotation.y += 0.02;

        // венера
        mesh_venus.position.x = Math.sin(t * 0.2) * 5500;
        mesh_venus.position.z = Math.cos(t * 0.2) * 5500;
        mesh_venus.rotation.y += 0.015;

        // земля
        mesh_earth.position.x = Math.sin(t * 0.1) * 7500;
        mesh_earth.position.z = Math.cos(t * 0.1) * 7500;
        mesh_earth.rotation.y += 0.01;

        // марс
        mesh_mars.position.x = Math.sin(t * 0.08) * 8000;
        mesh_mars.position.z = Math.cos(t * 0.08) * 8000;
        mesh_mars.rotation.y += 0.008;

        // юпитер
        mesh_jupiter.position.x = Math.sin(t * 0.08) * 10700;
        mesh_jupiter.position.z = Math.cos(t * 0.08) * 10700;
        mesh_jupiter.rotation.y += 0.03;

        // сатурн
        mesh_saturn.position.x = Math.sin(t * 0.08) * 12000;
        mesh_saturn.position.z = Math.cos(t * 0.08) * 12000;
        mesh_saturn.rotation.y += 0.025;

        // уран
        mesh_uranus.position.x = Math.sin(t * 0.02) * 18000;
        mesh_uranus.position.z = Math.cos(t * 0.02) * 18000;
        mesh_uranus.rotation.y += 0.02;

        // нептун
        mesh_neptune.position.x = Math.sin(t * 0.015) * 21000;
        mesh_neptune.position.z = Math.cos(t * 0.015) * 21000;
        mesh_neptune.rotation.y += 0.018;

        // плутон
        mesh_pluto.position.x = Math.sin(t * 0.01) * 24000;
        mesh_pluto.position.z = Math.cos(t * 0.01) * 24000;
        mesh_pluto.rotation.y += 0.01;

        // кольцо сатурна
        ring_saturn.position.x = mesh_saturn.position.x;
        ring_saturn.position.z = mesh_saturn.position.z;
        ring_saturn.rotation.y -= 0.001;

        controls.update();
        renderer.render(scene, camera);
    };

    rendering();
};