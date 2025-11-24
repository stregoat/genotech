// Загрузка
document.addEventListener('DOMContentLoaded', function () {
    setTimeout(function () {
        const splash = document.getElementById('splash-screen');
        splash.style.opacity = '0';
        splash.style.transition = 'opacity 1s ease-in-out';

        setTimeout(() => splash.remove(), 1500);
    }, 1500);

    setTimeout(function () {
        const logoText = document.querySelector('.logo-text');
        logoText.classList.add('animate');
    }, 50);
});
// Загрузка

// Корзина
function openCart() {
    const cartContainer = document.getElementById('cart-container');

    document.body.style.overflow = 'hidden';

    cartContainer.style.display = 'block';

    setTimeout(() => {
        cartContainer.classList.add('active');
    }, 10);

    cartContainer.addEventListener('click', function (e) {
        if (e.target === this) {
            closeCart();
        }
    });
}

function closeCart() {
    const cartContainer = document.getElementById('cart-container');

    cartContainer.classList.remove('active');

    document.body.style.overflow = 'auto';

    setTimeout(() => {
        cartContainer.style.display = 'none';
    }, 500);
}


const openCartBtn = document.getElementById('open-cart');
if (openCartBtn) {
    openCartBtn.addEventListener('click', openCart);
}

const closeCartBtn = document.getElementById('close-cart');
if (closeCartBtn) {
    closeCartBtn.addEventListener('click', closeCart);
}

const closeCartBtn2 = document.getElementById('close-cart-btn');
if (closeCartBtn2) {
    closeCartBtn2.addEventListener('click', closeCart);
}

const cartContainer = document.getElementById('cart-container');
if (cartContainer) {
    cartContainer.addEventListener('click', function (e) {
        if (e.target === this) {
            closeCart();
        }
    });
}

// Корзина

// Логин
const loginContainer = document.getElementById('login-container');
const openLoginBtn = document.getElementById('open-login');
const closeLoginBtn = document.getElementById('close-login');

function openLogin() {
    document.body.style.overflow = 'hidden';

    loginContainer.style.display = 'flex';

    setTimeout(() => {
        loginContainer.classList.add('active');
    }, 10);
}


function closeLogin() {

    loginContainer.classList.remove('active');

    document.body.style.overflow = 'auto';

    setTimeout(() => {
        loginContainer.style.display = 'none';
    }, 400);
}

if (openLoginBtn) {
    openLoginBtn.addEventListener('click', openLogin);
}

if (closeLoginBtn) {
    closeLoginBtn.addEventListener('click', closeLogin);
}

loginContainer.addEventListener('click', function (e) {
    if (e.target === this) {
        closeLogin();
    }
});
// Логин


// Маска телефона

const phoneInput = document.getElementById('phone-input');

phoneInput.addEventListener('input', function (e) {
    let value = e.target.value.replace(/\D/g, '');

    if (value.length > 0 && value[0] !== '1') {
        value = '1' + value;
    }

    let formattedValue = '+1';

    if (value.length > 1) {
        formattedValue += ' ' + value.substring(1, 4);
    }
    if (value.length > 4) {
        formattedValue += ' ' + value.substring(4, 6);
    }
    if (value.length > 6) {
        formattedValue += ' ' + value.substring(6, 8);
    }

    e.target.value = formattedValue;
});

phoneInput.addEventListener('keydown', function (e) {
    if (e.key === 'Backspace') {
        setTimeout(() => {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length <= 1) {
                e.target.value = '+1';
            }
        }, 0);
    }
});

// Маска телефона

// Маска кода

const inputs = document.querySelectorAll('.code input');

inputs.forEach((input, index) => {
    input.addEventListener('input', function (e) {
        if (this.value.length > 1) {
            this.value = this.value.slice(0, 1);
        }

        if (this.value.length === 1 && index < inputs.length - 1) {
            inputs[index + 1].focus();
            inputs[index + 1].select();
        }

        if (this.value.length === 1) {
            this.classList.add('filled');
        } else {
            this.classList.remove('filled');
        }
    });

    input.addEventListener('keydown', function (e) {
        if (e.key === 'Backspace') {
            if (this.value.length === 0 && index > 0) {

                inputs[index - 1].focus();
                inputs[index - 1].select();
            } else if (this.value.length === 1) {

                this.value = '';
                this.classList.remove('filled');
            }
        }

        if (e.key === 'ArrowLeft' && index > 0) {
            e.preventDefault();
            inputs[index - 1].focus();
            inputs[index - 1].select();
        }

        if (e.key === 'ArrowRight' && index < inputs.length - 1) {
            e.preventDefault();
            inputs[index + 1].focus();
            inputs[index + 1].select();
        }
    });

    input.addEventListener('paste', function (e) {
        e.preventDefault();
        const pastedText = (e.clipboardData || window.clipboardData).getData('text');
        const characters = pastedText.replace(/\s/g, '').split('').slice(0, inputs.length);

        characters.forEach((char, charIndex) => {
            if (index + charIndex < inputs.length) {
                inputs[index + charIndex].value = char;
                inputs[index + charIndex].classList.add('filled');
            }
        });

        const lastFilledIndex = Math.min(index + characters.length - 1, inputs.length - 1);
        inputs[lastFilledIndex].focus();
    });

    input.addEventListener('keypress', function (e) {
        if (!/\d/.test(e.key)) {
            e.preventDefault();
        }
    });
});


// Маска кода

// 3d модель днк 
const maxWidth = 1200;
const containerWidth = Math.min(window.innerWidth, maxWidth);
const containerHeight = window.innerHeight;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, containerWidth / containerHeight, 0.1, 1000);

const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true
});
renderer.setSize(containerWidth, containerHeight);
renderer.setClearColor(0x000000, 0);
document.getElementById('dna-container').appendChild(renderer.domElement);

scene.add(new THREE.AmbientLight(0xffffff, 0.3));

const directionalLight = new THREE.DirectionalLight(0xe6d5ff, 1.5);
directionalLight.position.set(3, 5, 3);
scene.add(directionalLight);

const pointLight = new THREE.PointLight(0xd4c2ff, 1.2, 15);
pointLight.position.set(0, 0, 2);
scene.add(pointLight);

const haloLight = new THREE.PointLight(0xb8a1ff, 0.8, 25);
haloLight.position.set(0, 0, 0);
scene.add(haloLight);

const dna = new THREE.Group();

const dnaMaterial = new THREE.MeshPhongMaterial({
    color: 0xf0e6ff,
    shininess: 120,
    emissive: 0x8a74cc,
    emissiveIntensity: 0.1, // Увеличиваем интенсивность свечения
    transparent: true,
    opacity: 1
});

// Дополнительный материал для большего размытия и сияния
const glowMaterial = new THREE.MeshBasicMaterial({
    color: 0xd4c2ff,
    transparent: true,
    opacity: 0.4,
    blending: THREE.AdditiveBlending // Режим смешивания для сияния
});

const segments = 150;
const helixHeight = 16;

for (let i = 0; i < segments; i++) {
    const t = i / 8;
    const radius = 1.8;

    // Основная сфера
    const sphere1 = new THREE.Mesh(
        new THREE.SphereGeometry(0.15, 12, 12),
        dnaMaterial
    );
    sphere1.position.set(
        radius * Math.cos(t),
        i / 6 - helixHeight / 2,
        radius * Math.sin(t)
    );
    dna.add(sphere1);

    // Сфера сияния (больше и прозрачнее)
    const glowSphere1 = new THREE.Mesh(
        new THREE.SphereGeometry(0.25, 8, 8), // Больший размер для эффекта ореола
        glowMaterial
    );
    glowSphere1.position.copy(sphere1.position);
    dna.add(glowSphere1);

    // Вторая цепочка - основная сфера
    const sphere2 = new THREE.Mesh(
        new THREE.SphereGeometry(0.15, 12, 12),
        dnaMaterial
    );
    sphere2.position.set(
        radius * Math.cos(t + Math.PI),
        i / 6 - helixHeight / 2,
        radius * Math.sin(t + Math.PI)
    );
    dna.add(sphere2);

    // Вторая цепочка - сфера сияния
    const glowSphere2 = new THREE.Mesh(
        new THREE.SphereGeometry(0.25, 8, 8),
        glowMaterial
    );
    glowSphere2.position.copy(sphere2.position);
    dna.add(glowSphere2);

    // Соединительные элементы с сиянием
    if (i % 4 === 0) {
        const connectionGeometry = new THREE.CylinderGeometry(0.04, 0.04, radius * 2, 6);
        const connection = new THREE.Mesh(connectionGeometry, dnaMaterial);

        connection.position.set(
            (sphere1.position.x + sphere2.position.x) / 2,
            sphere1.position.y,
            (sphere1.position.z + sphere2.position.z) / 2
        );

        connection.lookAt(sphere2.position);
        connection.rotateX(Math.PI / 2);
        dna.add(connection);

        // Дополнительный прозрачный коннектор для сияния
        const glowConnection = new THREE.Mesh(
            new THREE.CylinderGeometry(0.07, 0.07, radius * 2.1, 6),
            glowMaterial
        );
        glowConnection.position.copy(connection.position);
        glowConnection.rotation.copy(connection.rotation);
        dna.add(glowConnection);
    }
}

// Добавляем частицы для дополнительного сияния
const particleCount = 50;
const particles = new THREE.Group();

for (let i = 0; i < particleCount; i++) {
    const particleGeometry = new THREE.SphereGeometry(0.05 + Math.random() * 0.08, 6, 6);
    const particleMaterial = new THREE.MeshBasicMaterial({
        color: 0xe6d5ff,
        transparent: true,
        opacity: 0.3 + Math.random() * 0.4,
        blending: THREE.AdditiveBlending
    });

    const particle = new THREE.Mesh(particleGeometry, particleMaterial);

    // Случайная позиция вокруг ДНК
    const angle = Math.random() * Math.PI * 2;
    const distance = 2 + Math.random() * 1.5;
    particle.position.set(
        Math.cos(angle) * distance,
        (Math.random() - 0.5) * helixHeight,
        Math.sin(angle) * distance
    );

    particles.add(particle);
}

scene.add(particles);

// Поворачиваем ДНК
dna.rotation.x = Math.PI / 4;
dna.rotation.z = Math.PI / 6;
particles.rotation.copy(dna.rotation);

scene.add(dna);
camera.position.z = 6;

// Отслеживание курсора
let targetRotationY = 0;
let targetRotationX = 0;

document.addEventListener('mousemove', (e) => {
    const rect = renderer.domElement.getBoundingClientRect();
    const relativeX = (e.clientX - rect.left) / containerWidth;
    const relativeY = (e.clientY - rect.top) / containerHeight;

    targetRotationY = relativeX * Math.PI * 2;
    targetRotationX = relativeY * Math.PI - Math.PI / 2;
});

function animate() {
    requestAnimationFrame(animate);

    // Плавное следование за курсором
    dna.rotation.y += (targetRotationY - dna.rotation.y) * 0.05;
    dna.rotation.x += (targetRotationX - dna.rotation.x) * 0.05 + Math.PI / 4;
    particles.rotation.copy(dna.rotation);

    // Пульсация сияния
    const time = Date.now() * 0.001;
    const pulse = Math.sin(time * 1) * 0.05 + 0.85;
    const glowPulse = Math.sin(time * 1.5) * 0.2 + 0.8;

    dna.scale.set(pulse, pulse, pulse);

    // Анимация частиц сияния
    particles.children.forEach((particle, index) => {
        particle.position.y += Math.sin(time + index) * 0.01;
        particle.rotation.x += 0.01;
        particle.rotation.y += 0.02;
    });

    // Меняем интенсивность свечения
    pointLight.intensity = 0.8 + Math.sin(time * 3) * 0.4;
    haloLight.intensity = 0.5 + Math.sin(time * 2) * 0.3;

    renderer.render(scene, camera);
}

animate();

window.addEventListener('resize', () => {
    const newWidth = Math.min(window.innerWidth, maxWidth);
    const newHeight = window.innerHeight * 0.8;

    camera.aspect = newWidth / newHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(newWidth, newHeight);
});
// 3d модель днк 


// Поиск
document.addEventListener('DOMContentLoaded', function () {
    const searchContainer = document.getElementById('search');
    const searchInput = searchContainer.querySelector('input');
    const menuIcon = searchContainer.querySelector('.menu-icon');
    let isOpen = false;

    menuIcon.addEventListener('click', function () {
        if (!isOpen) {
            searchInput.classList.add('active');
            searchInput.focus();
        } else {

            searchInput.classList.remove('active');
            searchInput.blur();
        }

        this.classList.add('animate');

        setTimeout(() => {
            this.classList.remove('animate');
        }, 300);

        isOpen = !isOpen;
    });

    document.addEventListener('click', function (event) {
        if (!searchContainer.contains(event.target) && isOpen) {
            searchInput.classList.remove('active');
            menuIcon.classList.remove('animate');
            searchInput.blur();
            isOpen = false;
        }
    });

    searchContainer.addEventListener('click', function (event) {
        event.stopPropagation();
    });
});
// Поиск

// Разделы
document.addEventListener('DOMContentLoaded', function () {
    const sectionTitles = document.querySelectorAll('.section-title');

    if (sectionTitles.length > 0) {
        const firstSection = sectionTitles[0].parentElement;
        firstSection.classList.add('active');
    }


    sectionTitles.forEach(title => {
        title.addEventListener('click', function () {
            const section = this.parentElement;
            section.classList.toggle('active');
        });
    });
});
// Разделы