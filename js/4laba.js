window.onload = function () {
    // высота и ширина
    var width = window.innerWidth;
    var height = window.innerHeight;

    // получаем тег canvas из html
    var canvas = document.getElementById('canvas');

    // растягиваем canvas на весь экран (ВАЖНО!)
    canvas.setAttribute('width', width);
    canvas.setAttribute('height', height);

    // создание сцены 
    var scene = new THREE.Scene();

    // создание камеры 
    var camera = new THREE.PerspectiveCamera(60, width / height, 1, 100000);
    camera.position.set(0, 0.1, 2);

    // создание рендера 
    var render = new THREE.WebGLRenderer({ canvas: canvas });
    render.setClearColor(0xFFFAFA);

    // orbit controls 
    var controls = new THREE.OrbitControls(camera, render.domElement);
    controls.enableDamping = true; // плавное замедление при вращении

    // создание источников света 
    var light = new THREE.DirectionalLight(0xffffff);
    light.position.set(-1, -1, -1); // слева, снизу, спереди
    scene.add(light);

    light = new THREE.DirectionalLight(0x111111);
    light.position.set(0, -1, 1); // по центру, снизу, сзади
    scene.add(light);

    light = new THREE.DirectionalLight(0xffffff);
    light.position.set(0, 1, 1); // по центру, сверху, сзади
    scene.add(light);

    light = new THREE.DirectionalLight(0x222222);
    light.position.set(1, 0, 1); // справа, по центру, сзади
    scene.add(light);

    light = new THREE.DirectionalLight(0x222222);
    light.position.set(-1, 0, 1); // слева, по центру, сзади
    scene.add(light);

    // индикатор загрузки
    const loaderDiv = document.createElement('div');
    loaderDiv.className = 'loader-container'; // контейнер для спиннера и текста

    const spinner = document.createElement('div');
    spinner.className = 'spinner'; // крутящийся элемент

    const text = document.createElement('div');
    text.className = 'loader-text';
    text.textContent = 'Загрузка...'; // текст под спиннером

    loaderDiv.appendChild(spinner);
    loaderDiv.appendChild(text);
    document.body.appendChild(loaderDiv); // добавляем индикатор на страницу

    // функция для скрытия индикатора загрузки
    function hideLoader() {
        if (loaderDiv.parentNode) {
            loaderDiv.parentNode.removeChild(loaderDiv); // удаляем со страницы
        }
    }

    // менеджеры загрузок 
    var manager = new THREE.LoadingManager();
    var loader = new THREE.ImageLoader(manager); // загрузчик изображений

    init();

    //загрузка модели
    function init() {
        // создание объекты текстур
        var textureDerevo = new THREE.Texture();      // коричневая текстура для дерева
        var textureRed = new THREE.Texture();         // красная текстура
        var texturePink = new THREE.Texture();        // розовая текстура
        var textureGreen = new THREE.Texture();       // зеленая текстура
        var textureGray = new THREE.Texture();        // серая текстура
        var textureBlue = new THREE.Texture();        // синяя текстура
        var textureYellow = new THREE.Texture();      // желтая текстура

        // загрузка текстур из файлов
        loader.load('../image/train/texture4.jpg', function (image) {
            textureDerevo.image = image;
            textureDerevo.needsUpdate = true; // отмечаем, что текстуру нужно обновить
            textureDerevo.anisotropy = 12; // улучшение качества под углом
        });

        loader.load('../image/train/texture2.jpg', function (image) {
            textureRed.image = image;
            textureRed.needsUpdate = true;
            textureRed.anisotropy = 12;
        });

        loader.load('../image/train/texture5.jpg', function (image) {
            texturePink.image = image;
            texturePink.needsUpdate = true;
            texturePink.anisotropy = 12;
        });

        loader.load('../image/train/texture3.jpg', function (image) {
            textureGreen.image = image;
            textureGreen.needsUpdate = true;
            textureGreen.anisotropy = 12;
        });

        loader.load('../image/train/texture7.jpg', function (image) {
            textureGray.image = image;
            textureGray.needsUpdate = true;
            textureGray.anisotropy = 12;
        });

        loader.load('../image/train/texture6.jpg', function (image) {
            textureBlue.image = image;
            textureBlue.needsUpdate = true;
            textureBlue.anisotropy = 12;
        });

        loader.load('../image/train/texture1.jpg', function (image) {
            textureYellow.image = image;
            textureYellow.needsUpdate = true;
            textureYellow.anisotropy = 12;
        });

        // массив для хранения отдельных частей модели
        var meshessch = [];

        // загрузчик obj файлов
        var objLoader = new THREE.OBJLoader();

        // загрузка модели поезда
        objLoader.load('../model/toyTrain.obj', function (object) {
            console.log("загружается модель:", object);

            // проходим по всем дочерним элементам модели
            object.traverse(function (child) {
                // если это mesh, добавляем в массив
                if (child instanceof THREE.Mesh) {
                    meshessch.push(child);
                }
            });

            console.log("загружено элементов:", meshessch.length);

            // создание панели управления с кнопками
            const panel = document.createElement('div');
            panel.className = 'control-panel';

            // создание кнопок 
            function createButton(text, onClick) {
                const btn = document.createElement('button');
                btn.textContent = text;
                btn.className = 'control-btn';
                btn.onclick = onClick;
                return btn;
            }

            function showAll() {
                meshessch.forEach(mesh => {
                    if (mesh)
                        mesh.visible = true;
                });
            }

            function hideAll() {
                meshessch.forEach(mesh => {
                    if (mesh)
                        mesh.visible = false;
                });
            }

            // кнопка показать всё
            panel.appendChild(createButton('Показать всё', showAll));

            // кнопка скрыть всё
            panel.appendChild(createButton('Скрыть всё', hideAll));

            // массив с описанием частей модели и их индексами в массиве meshessch
            const parts = [
                { name: 'Бревна', index: 0 },      // первая часть - бревна
                { name: 'Кабинка', index: 1 },     // вторая часть - кабинка
                { name: 'Кубики', index: 2 },      // третья часть - кубики
                { name: 'Бортики', index: 3 },     // четвертая часть - бортики
                { name: 'Соединения', index: 4 },  // пятая часть - соединения
                { name: 'Пол', index: 5 },         // шестая часть - пол
                { name: 'Колеса', index: 6 }       // седьмая часть - колеса
            ];

            // функция для переключения видимости части
            function togglePart(index) {
                if (meshessch[index]) {  // проверяем, существует ли такая часть
                    meshessch[index].visible = !meshessch[index].visible;
                }
            }

            // создаем кнопку для каждой части
            parts.forEach(function (part) { // перебираем все части из массива parts
                panel.appendChild(
                    createButton(
                        part.name,  // текст на кнопке
                        function () { // действие при клике
                            togglePart(part.index);  // вызвать togglePart с номером этой части
                        }));
            });

            document.body.appendChild(panel);

            if (meshessch.length >= 7) {
                var brevana = meshessch[0];      // бревна
                var kabinka = meshessch[1];      // кабинка
                var kubiki = meshessch[2];       // кубики
                var bortiki = meshessch[3];      // бортики
                var soedineniya = meshessch[4];  // соединения
                var pol = meshessch[5];          // пол
                var kolesa = meshessch[6];       // колеса

                console.log("переменные созданы для 7 объектов");

                // добавление всех частей на сцену
                scene.add(brevana);
                scene.add(kabinka);
                scene.add(kubiki);
                scene.add(bortiki);
                scene.add(soedineniya);
                scene.add(pol);
                scene.add(kolesa);

                // назначение текстур каждой части модели
                brevana.material = new THREE.MeshPhongMaterial({ map: textureDerevo });    // деревянная текстура для бревен
                kabinka.material = new THREE.MeshPhongMaterial({ map: textureRed });       // красная текстура для кабинки
                kubiki.material = new THREE.MeshPhongMaterial({ map: texturePink });       // розовая текстура для кубиков
                bortiki.material = new THREE.MeshPhongMaterial({ map: textureGreen });     // зеленая текстура для бортиков
                soedineniya.material = new THREE.MeshPhongMaterial({ map: textureGray });  // серая текстура для соединений
                pol.material = new THREE.MeshPhongMaterial({ map: textureBlue });          // синяя текстура для пола
                kolesa.material = new THREE.MeshPhongMaterial({ map: textureYellow });     // желтая текстура для колес

                console.log("модель загружена, текстуры назначены");
                hideLoader(); 
            } else {
                console.log("загружено меньше 7 элементов:", meshessch.length);
                for (var i = 0; i < meshessch.length; i++) {
                    scene.add(meshessch[i]);
                }
            }
        });
    }

    // функция рендеринга 
    var rendering = function () {
        requestAnimationFrame(rendering); // запрашиваем следующий кадр анимации
        controls.update(); // обновляем положение камеры для плавности
        render.render(scene, camera); // отрисовываем сцену
    };

    rendering(); 
};