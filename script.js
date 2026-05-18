/* ==========================================================================
   Lógica del Examen de Física - UTN Concepción
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Elementos del DOM
    const registrationSection = document.getElementById('registration-section');
    const examSection = document.getElementById('exam-section');
    const registrationForm = document.getElementById('registration-form');
    const displayName = document.getElementById('display-name');
    const displayDni = document.getElementById('display-dni');
    const questionsContainer = document.getElementById('questions-container');
    
    // Estado de la Aplicación
    let currentStudent = {
        name: '',
        dni: '',
        progress: 0,
        answers: {}
    };

    // Verificar si ya hay datos en LocalStorage (Persistencia)
    const savedStudent = localStorage.getItem('fisica_student_data');
    if (savedStudent) {
        currentStudent = JSON.parse(savedStudent);
        showExamScreen();
    }

    // Manejador del Formulario de Registro
    registrationForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const nameInput = document.getElementById('student-name').value;
        const dniInput = document.getElementById('student-dni').value;

        currentStudent.name = nameInput;
        currentStudent.dni = dniInput;

        // Guardar en LocalStorage
        localStorage.setItem('fisica_student_data', JSON.stringify(currentStudent));

        showExamScreen();
    });

    // Función para cambiar a la pantalla del examen
    function showExamScreen() {
        registrationSection.classList.add('hidden');
        examSection.classList.remove('hidden');
        
        displayName.textContent = `Alumno: ${currentStudent.name}`;
        displayDni.textContent = `DNI: ${currentStudent.dni}`;
        
        loadQuestions();
    }

    // Plantillas de preguntas
    const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
    const questionTemplates = [
        {
            id: 1,
            topic: 'Magnitudes',
            text: 'Un depósito frigorífico mide <strong>{l} m</strong> × <strong>{w} m</strong> × <strong>{h} m</strong>. Calcular su volumen en <strong>Litros</strong>.',
            generate: () => {
                const l = rand(10, 15);
                const w = rand(5, 10);
                const h = parseFloat((Math.random() * 2 + 3).toFixed(1));
                const v = l * w * h;
                const v_litros = v * 1000;
                return {
                    params: { l, w, h },
                    correct: v_litros.toFixed(0),
                    unit: 'Litros',
                    help: '<strong>Fórmula:</strong> Volumen = Largo × Ancho × Alto. Recordá que 1 m³ equivale a 1000 Litros.'
                };
            },
            help: '<strong>Fórmula:</strong> Volumen = Largo × Ancho × Alto. Recordá que 1 m³ equivale a 1000 Litros.'
        },
        {
            id: 2,
            topic: 'Conversiones',
            text: 'Una cinta transportadora opera a <strong>{v} m/s</strong>. Expresar esta velocidad en km/h y en cm/min.',
            generate: () => {
                const v = parseFloat((Math.random() * 2 + 1.5).toFixed(1));
                return {
                    params: { v },
                    correct: `${(v * 3.6).toFixed(1)}, ${(v * 6000).toFixed(0)}`,
                    unit: 'km/h y cm/min',
                    help: '<strong>Ayuda (Fórmula):</strong> Para pasar de m/s a km/h multiplicá por 3.6. Para cm/min, multiplicá por 100 (cm) y por 60 (seg).'
                };
            },
            help: '<strong>Fórmula:</strong> Para pasar de m/s a km/h multiplicá por 3.6. Para cm/min, multiplicá por 100 (cm) y por 60 (seg).'
        },
        {
            id: 3,
            topic: 'Notación Científica',
            text: 'Expresar en notación científica el número <strong>{n}</strong>.',
            generate: () => {
                const base = rand(100, 999);
                const n = base * 100000;
                return {
                    params: { n },
                    correct: `${(base/100).toFixed(2)} x 10^7`,
                    unit: 'Notación',
                    help: '<strong>Ejemplo Invertido:</strong> Si el número fuera 450 000, la coma se corre 5 lugares a la izquierda: 4,5 x 10^5.'
                };
            },
            help: '<strong>Ejemplo Invertido:</strong> Si el número fuera 450 000, la coma se corre 5 lugares a la izquierda: 4,5 x 10^5.'
        },
        {
            id: 4,
            topic: 'Errores',
            text: 'Un termómetro marca <strong>{t1} °C</strong> cuando la temperatura real es <strong>{t2} °C</strong>. Calcular el error absoluto.',
            generate: () => {
                const t2 = 20.0;
                const t1 = parseFloat((t2 - (Math.random() * 2 + 0.5)).toFixed(1));
                return {
                    params: { t1, t2 },
                    correct: (t2 - t1).toFixed(1),
                    unit: '°C',
                    help: '<strong>Fórmula:</strong> Error Absoluto = |Valor Real - Valor Medido|.'
                };
            },
            help: '<strong>Fórmula:</strong> Error Absoluto = |Valor Real - Valor Medido|.'
        },
        {
            id: 5,
            topic: 'Estadística',
            text: 'Se realizan 3 mediciones de masa: 150 kg, <strong>{m1} kg</strong> y <strong>{m2} kg</strong>. Calcular la masa promedio.',
            generate: () => {
                const m1 = 150 + rand(-5, 5);
                const m2 = 150 + rand(-5, 5);
                const avg = (150 + m1 + m2) / 3;
                return {
                    params: { m1, m2 },
                    correct: avg.toFixed(1),
                    unit: 'kg',
                    help: '<strong>Fórmula:</strong> Promedio = Suma de todos los valores / Cantidad de valores.'
                };
            },
            help: '<strong>Fórmula:</strong> Promedio = Suma de todos los valores / Cantidad de valores.'
        },
        {
            id: 6,
            topic: 'Vectores',
            text: 'Un operario desplaza un pallet mediante dos fuerzas: F₁ = <strong>{f1} N</strong> hacia el este y F₂ = <strong>{f2} N</strong> hacia el norte. Calcular la magnitud de la resultante.',
            generate: () => {
                const f1 = rand(300, 500);
                const f2 = rand(300, 500);
                return {
                    params: { f1, f2 },
                    correct: Math.sqrt(f1*f1 + f2*f2).toFixed(1),
                    unit: 'N',
                    help: '<strong>Ejemplo Invertido:</strong> Si las fuerzas fueran 3 N y 4 N, la resultante es √(3² + 4²) = 5 N.'
                };
            },
            help: '<strong>Ejemplo Invertido:</strong> Si las fuerzas fueran 3 N y 4 N, la resultante es √(3² + 4²) = 5 N.'
        },
        {
            id: 7,
            topic: 'Descomposición',
            text: 'Descomponer una fuerza de <strong>{f} N</strong> que forma <strong>{angle}°</strong> con la horizontal en su componente horizontal (Fx).',
            generate: () => {
                const f = rand(500, 800);
                const angle = rand(20, 50);
                const rad = angle * Math.PI / 180;
                return {
                    params: { f, angle },
                    correct: (f * Math.cos(rad)).toFixed(1),
                    unit: 'N',
                    help: '<strong>Fórmulas:</strong> Fx = F · cos(α) | Fy = F · sen(α).'
                };
            },
            help: '<strong>Fórmulas:</strong> Fx = F · cos(α) | Fy = F · sen(α).'
        },
        {
            id: 8,
            topic: 'Estática',
            text: 'Un cartel de <strong>{weight} N</strong> cuelga de dos cuerdas simétricas que forman 30° y 60° con la horizontal. Calcular la tensión en la cuerda de 30°.',
            generate: () => {
                const weight = rand(200, 400);
                return {
                    params: { weight },
                    correct: (weight / 2).toFixed(1),
                    unit: 'N',
                    help: '<strong>Fórmula:</strong> Para este caso especial de ángulos (30° y 60°), la tensión en la cuerda de 30° es igual a la mitad del peso.'
                };
            },
            help: '<strong>Fórmula:</strong> Para este caso especial de ángulos (30° y 60°), la tensión en la cuerda de 30° es igual a la mitad del peso.'
        },
        {
            id: 9,
            topic: 'Vigas',
            text: 'Una viga de 6 m tiene dos cargas: <strong>{c1} N</strong> a 2 m del apoyo A, y <strong>{c2} N</strong> a 4.5 m de A. Calcular la reacción en el apoyo B.',
            generate: () => {
                const c1 = rand(400, 600);
                const c2 = rand(500, 700);
                const rb = (c1 * 2 + c2 * 4.5) / 6;
                return {
                    params: { c1, c2 },
                    correct: rb.toFixed(1),
                    unit: 'N',
                    help: '<strong>Fórmula:</strong> Sumatoria de Momentos en A = 0. (Carga1 × d1) + (Carga2 × d2) = Rb × Largo.'
                };
            },
            help: '<strong>Fórmula:</strong> Sumatoria de Momentos en A = 0. (Carga1 × d1) + (Carga2 × d2) = Rb × Largo.'
        },
        {
            id: 10,
            topic: 'MRU',
            text: 'Un camión parte a una velocidad constante de <strong>{v} km/h</strong> hacia una ciudad a <strong>{d} km</strong> de distancia. ¿Cuánto tiempo tarda en llegar?',
            generate: () => {
                const t = rand(2, 5);
                const v = rand(60, 90);
                const d = v * t;
                return {
                    params: { v, d },
                    correct: t.toFixed(1),
                    unit: 'horas',
                    help: '<strong>Ejemplo Invertido:</strong> Si viaja a 80 km/h y tarda 2 horas, la distancia es 160 km. d = v · t.'
                };
            },
            help: '<strong>Ejemplo Invertido:</strong> Si viaja a 80 km/h y tarda 2 horas, la distancia es 160 km. d = v · t.'
        },
        {
            id: 11,
            topic: 'Encuentro',
            text: 'Dos vehículos parten uno hacia el otro desde ciudades separadas <strong>{d} km</strong>. Uno viaja a <strong>{v1} km/h</strong> y el otro a <strong>{v2} km/h</strong>. ¿Cuánto tiempo tardan en encontrarse?',
            generate: () => {
                const v1 = rand(80, 100);
                const v2 = rand(60, 80);
                const t = parseFloat((Math.random() * 2 + 1).toFixed(1));
                const d = parseFloat(((v1 + v2) * t).toFixed(1));
                return {
                    params: { d, v1, v2 },
                    correct: t.toFixed(1),
                    unit: 'horas',
                    help: '<strong>Fórmula:</strong> Tiempo de encuentro = Distancia / (v1 + v2).'
                };
            },
            help: '<strong>Fórmula:</strong> Tiempo de encuentro = Distancia / (v1 + v2).'
        },
        {
            id: 12,
            topic: 'MRUV',
            text: 'Un montacargas parte del reposo y acelera a <strong>{a} m/s²</strong> durante <strong>{t} s</strong>. Calcular la distancia recorrida.',
            generate: () => {
                const a = parseFloat((Math.random() * 1 + 0.5).toFixed(1));
                const t = rand(10, 15);
                return {
                    params: { a, t },
                    correct: (0.5 * a * t * t).toFixed(1),
                    unit: 'm',
                    help: '<strong>Fórmula:</strong> Distancia = v0·t + 0.5·a·t². Como parte del reposo, v0 = 0.'
                };
            },
            help: '<strong>Fórmula:</strong> Distancia = v0·t + 0.5·a·t². Como parte del reposo, v0 = 0.'
        },
        {
            id: 13,
            topic: 'Frenado',
            text: 'Un camión que circula a <strong>{v0_km} km/h</strong> frena con una desaceleración de <strong>{a} m/s²</strong>. ¿Cuál es la distancia de frenado?',
            generate: () => {
                const v0_km = rand(72, 108);
                const v0 = v0_km / 3.6;
                const a = rand(3, 5);
                return {
                    params: { v0_km, a },
                    correct: (v0 * v0 / (2 * a)).toFixed(1),
                    unit: 'm',
                    help: '<strong>Fórmula:</strong> Distancia = v0² / (2·a). Recordá pasar la velocidad a m/s dividiendo por 3.6.'
                };
            },
            help: '<strong>Fórmula:</strong> Distancia = v0² / (2·a). Recordá pasar la velocidad a m/s dividiendo por 3.6.'
        },
        {
            id: 14,
            topic: 'Caída Libre',
            text: 'Una caja cae desde un estante de <strong>{h} m</strong> de altura. Calcular la velocidad de impacto (usar g = 9.8 m/s²).',
            generate: () => {
                const h = parseFloat((Math.random() * 3 + 2).toFixed(1));
                return {
                    params: { h },
                    correct: Math.sqrt(2 * 9.8 * h).toFixed(1),
                    unit: 'm/s',
                    help: '<strong>Fórmula:</strong> Velocidad final = √(2 · g · h).'
                };
            },
            help: '<strong>Fórmula:</strong> Velocidad final = √(2 · g · h).'
        },
        {
            id: 15,
            topic: 'Tiro Vertical',
            text: 'Un operario lanza una bola hacia arriba con velocidad inicial de <strong>{v0} m/s</strong> desde el suelo. Calcular la altura máxima (usar g = 9.8 m/s²).',
            generate: () => {
                const v0 = rand(12, 20);
                return {
                    params: { v0 },
                    correct: (v0 * v0 / (2 * 9.8)).toFixed(1),
                    unit: 'm',
                    help: '<strong>Fórmula:</strong> Altura máxima = v0² / (2 · g).'
                };
            },
            help: '<strong>Fórmula:</strong> Altura máxima = v0² / (2 · g).'
        },
        {
            id: 16,
            topic: 'Dinámica',
            text: 'Un carretón de <strong>{m} kg</strong> es empujado con una fuerza horizontal de <strong>{f} N</strong> (sin roce). Calcular la aceleración.',
            generate: () => {
                const m = rand(50, 80);
                const f = rand(200, 300);
                return {
                    params: { m, f },
                    correct: (f / m).toFixed(1),
                    unit: 'm/s²',
                    help: '<strong>Fórmula:</strong> F = m · a  =>  a = F / m.'
                };
            },
            help: '<strong>Fórmula:</strong> F = m · a  =>  a = F / m.'
        },
        {
            id: 17,
            topic: 'Peso',
            text: 'Calcular el peso de una persona de <strong>{m} kg</strong> (usar g = 9.8 m/s²).',
            generate: () => {
                const m = rand(70, 90);
                return {
                    params: { m },
                    correct: (m * 9.8).toFixed(1),
                    unit: 'N',
                    help: '<strong>Fórmula:</strong> Peso = masa · g.'
                };
            },
            help: '<strong>Fórmula:</strong> Peso = masa · g.'
        },
        {
            id: 18,
            topic: 'Tensiones',
            text: 'Una caja cuelga de dos cuerdas verticales paralelas. Su peso es de <strong>{p} N</strong>. ¿Cuánto debe soportar cada cuerda?',
            generate: () => {
                const p = rand(1000, 2000);
                return {
                    params: { p },
                    correct: (p / 2).toFixed(1),
                    unit: 'N',
                    help: '<strong>Ayuda:</strong> Como las cuerdas son paralelas y simétricas, cada una soporta la mitad del peso total.'
                };
            },
            help: '<strong>Ayuda:</strong> Como las cuerdas son paralelas y simétricas, cada una soporta la mitad del peso total.'
        },
        {
            id: 19,
            topic: 'Fuerza Neta',
            text: 'Dos fuerzas horizontales actúan sobre una caja de <strong>{m} kg</strong>: F₁ = <strong>{f1} N</strong> (derecha) y F₂ = <strong>{f2} N</strong> (izquierda). ¿Cuál es la aceleración?',
            generate: () => {
                const m = rand(100, 200);
                const f1 = rand(800, 1000);
                const f2 = rand(300, 500);
                const fneta = f1 - f2;
                return {
                    params: { m, f1, f2 },
                    correct: (fneta / m).toFixed(1),
                    unit: 'm/s²',
                    help: '<strong>Fórmulas:</strong> Fuerza Neta = F1 - F2. Luego usá a = Fuerza Neta / masa.'
                };
            },
            help: '<strong>Fórmulas:</strong> Fuerza Neta = F1 - F2. Luego usá a = Fuerza Neta / masa.'
        },
        {
            id: 20,
            topic: 'Plano Inclinado',
            text: 'Una rampa de <strong>{angle}°</strong> se usa para bajar pallets. El coeficiente de roce es <strong>{mu}</strong>. Calcular la aceleración de descenso (usar g = 9.8 m/s²).',
            generate: () => {
                const angle = rand(20, 40);
                const mu = parseFloat((Math.random() * 0.1 + 0.15).toFixed(2));
                const rad = angle * Math.PI / 180;
                const a = 9.8 * (Math.sin(rad) - mu * Math.cos(rad));
                return {
                    params: { angle, mu },
                    correct: a.toFixed(1),
                    unit: 'm/s²',
                    help: '<strong>Fórmula:</strong> a = g · (sen(α) - μ · cos(α)). La masa no influye en la aceleración.'
                };
            },
            help: '<strong>Fórmula:</strong> a = g · (sen(α) - μ · cos(α)). La masa no influye en la aceleración.'
        },
        {
            id: 21,
            topic: 'Trabajo',
            text: 'Un operario tira de un carro con una fuerza de <strong>{f} N</strong> formando un ángulo de <strong>{angle}°</strong> con la horizontal. El carro se desplaza <strong>{d} m</strong>. Calcular el trabajo realizado.',
            generate: () => {
                const f = rand(200, 400);
                const angle = rand(20, 45);
                const d = rand(10, 25);
                const rad = angle * Math.PI / 180;
                return {
                    params: { f, angle, d },
                    correct: (f * d * Math.cos(rad)).toFixed(1),
                    unit: 'J',
                    help: '<strong>Fórmula:</strong> Trabajo = F · d · cos(α).'
                };
            },
            help: '<strong>Fórmula:</strong> Trabajo = F · d · cos(α).'
        },
        {
            id: 22,
            topic: 'Trabajo Horizontal',
            text: 'Un autoelevador ejerce una fuerza horizontal de <strong>{f} N</strong> para desplazar un pallet durante <strong>{d} m</strong>. Calcular el trabajo realizado.',
            generate: () => {
                const f = rand(500, 1000);
                const d = rand(30, 50);
                return {
                    params: { f, d },
                    correct: (f * d).toFixed(1),
                    unit: 'J',
                    help: '<strong>Fórmula:</strong> Trabajo = F · d (ya que la fuerza es horizontal, el ángulo es 0 y cos(0) = 1).'
                };
            },
            help: '<strong>Fórmula:</strong> Trabajo = F · d (ya que la fuerza es horizontal, el ángulo es 0 y cos(0) = 1).'
        },
        {
            id: 23,
            topic: 'Energía Cinética',
            text: 'Un vehículo de transporte tiene una masa de <strong>{m} kg</strong> y circula a <strong>{v} m/s</strong>. Calcular su energía cinética.',
            generate: () => {
                const m = rand(1000, 2000);
                const v = rand(5, 15);
                return {
                    params: { m, v },
                    correct: (0.5 * m * v * v).toFixed(1),
                    unit: 'J',
                    help: '<strong>Fórmula:</strong> Ec = 0.5 · m · v².'
                };
            },
            help: '<strong>Fórmula:</strong> Ec = 0.5 · m · v².'
        },
        {
            id: 24,
            topic: 'Trabajo Neto',
            text: 'Un montacargas de <strong>{m} kg</strong> aumenta su velocidad desde <strong>{v1} m/s</strong> hasta <strong>{v2} m/s</strong>. Calcular el trabajo neto realizado.',
            generate: () => {
                const m = rand(1500, 2000);
                const v1 = rand(1, 3);
                const v2 = rand(5, 10);
                const ec1 = 0.5 * m * v1 * v1;
                const ec2 = 0.5 * m * v2 * v2;
                return {
                    params: { m, v1, v2 },
                    correct: (ec2 - ec1).toFixed(1),
                    unit: 'J',
                    help: '<strong>Fórmula:</strong> Trabajo Neto = ΔEc = Ec_final - Ec_inicial.'
                };
            },
            help: '<strong>Fórmula:</strong> Trabajo Neto = ΔEc = Ec_final - Ec_inicial.'
        },
        {
            id: 25,
            topic: 'Potencia',
            text: 'Una grúa realiza un trabajo de <strong>{w} J</strong> en <strong>{t} s</strong>. Calcular la potencia en Watts.',
            generate: () => {
                const w = rand(300000, 500000);
                const t = rand(20, 40);
                return {
                    params: { w, t },
                    correct: (w / t).toFixed(1),
                    unit: 'W',
                    help: '<strong>Fórmula:</strong> Potencia = Trabajo / Tiempo.'
                };
            },
            help: '<strong>Fórmula:</strong> Potencia = Trabajo / Tiempo.'
        }
    ];

    // Función para cargar las preguntas
    function loadQuestions() {
        // Generar preguntas para el alumno si no existen
        if (!currentStudent.questions || currentStudent.questions.length === 0) {
            currentStudent.questions = questionTemplates.map(template => {
                const generated = template.generate();
                return {
                    id: template.id,
                    topic: template.topic,
                    text: template.text,
                    params: generated.params,
                    correct: generated.correct,
                    unit: generated.unit,
                    help: template.help,
                    userAnswer: '',
                    helpUsed: false // Opción 4: Rastrear si usó ayuda
                };
            });
            localStorage.setItem('fisica_student_data', JSON.stringify(currentStudent));
        }

        renderQuestions();
    }

    // Función para renderizar las preguntas en el HTML
    function renderQuestions() {
        questionsContainer.innerHTML = '';
        
        currentStudent.questions.forEach((q, index) => {
            // Reemplazar parámetros en el texto
            let questionText = q.text;
            for (const param in q.params) {
                questionText = questionText.replace(`{${param}}`, q.params[param]);
            }

            const qCard = document.createElement('div');
            qCard.className = 'question-card glass';
            qCard.innerHTML = `
                <div class="question-header">
                    <span class="topic-tag">${q.topic}</span>
                    <span class="question-number">Ejercicio ${index + 1}</span>
                </div>
                <p class="question-text">${questionText}</p>
                <div class="answer-group">
                    <input type="text" id="ans-${q.id}" value="${q.userAnswer}" placeholder="Solo el valor numérico">
                    <span class="unit-tag">${q.unit}</span>
                </div>
                <div class="action-buttons">
                    <button class="btn-help" onclick="showHelp(${q.id})">💡 Ver Ayuda</button>
                    <button class="btn-save" onclick="saveAnswer(${q.id})">💾 Guardar</button>
                </div>
            `;
            questionsContainer.appendChild(qCard);
        });
    }

    // Hacer funciones accesibles globalmente para los onclick
    window.showHelp = (id) => {
        const q = currentStudent.questions.find(item => item.id === id);
        
        // Opción 4: Marcar que usó ayuda
        q.helpUsed = true;
        localStorage.setItem('fisica_student_data', JSON.stringify(currentStudent));
        
        const modal = document.getElementById('help-modal');
        const helpContent = document.getElementById('help-content');
        
        helpContent.innerHTML = `
            <h3>Ayuda para ${q.topic}</h3>
            <p>${q.help}</p>
        `;
        modal.classList.remove('hidden');
    };

    window.saveAnswer = (id) => {
        const input = document.getElementById(`ans-${id}`);
        const q = currentStudent.questions.find(item => item.id === id);
        q.userAnswer = input.value;
        localStorage.setItem('fisica_student_data', JSON.stringify(currentStudent));
        alert('Respuesta guardada localmente.');
    };

    // Funciones para el Modal de Ayuda
    const modal = document.getElementById('help-modal');
    const closeModal = document.querySelector('.close-modal');

    if (closeModal) {
        closeModal.addEventListener('click', () => {
            modal.classList.add('hidden');
        });
    }

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.add('hidden');
        }
    });

    // Lógica para finalizar y enviar el examen
    const btnSubmit = document.getElementById('btn-submit');
    const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycby3WMh23HRcis_HKOS6ZfYvWhPnC7UR6Iu4rpeqROQmx6C24XYNa7JUTWkn8spEO0udyw/exec'; // URL de Google Apps Script

    if (btnSubmit) {
        btnSubmit.classList.remove('hidden'); // Mostrar el botón
        btnSubmit.addEventListener('click', () => {
            if (confirm('¿Estás seguro de que querés finalizar y enviar el examen? Esta acción no se puede deshacer.')) {
                
                // Mostrar estado de carga
                btnSubmit.disabled = true;
                btnSubmit.textContent = 'Enviando...';

                fetch(SCRIPT_URL, {
                    method: 'POST',
                    mode: 'no-cors',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(currentStudent)
                })
                .then(() => {
                    alert('¡Examen enviado con éxito! Ya podés cerrar esta pestaña.');
                    localStorage.removeItem('fisica_student_data');
                    window.location.reload();
                })
                .catch(error => {
                    console.error('Error:', error);
                    alert('Hubo un error al enviar. Intentá de nuevo.');
                    btnSubmit.disabled = false;
                    btnSubmit.textContent = 'Finalizar y Enviar';
                });
            }
        });
    }
});
