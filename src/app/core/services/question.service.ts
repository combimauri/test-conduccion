import { Injectable } from '@angular/core';
import { Question } from '../models/question.model';

@Injectable({
  providedIn: 'root',
})
export class QuestionService {
  private readonly questions: Question[] = [
    {
      id: 1,
      text: '¿Cuál es la velocidad máxima permitida en una autovía para un turismo?',
      options: ['100 km/h', '120 km/h', '90 km/h'],
      correctOptionIndex: 1,
      explanation:
        'La velocidad máxima genérica para turismos y motocicletas en autovías y autopistas es de 120 km/h.',
    },
    {
      id: 2,
      text: 'Si su vehículo tiene una avería en la autopista, ¿cómo debe señalizarlo?',
      options: [
        'Con las luces de emergencia y los triángulos de preseñalización o luz V-16.',
        'Solo con las luces de posición.',
        'Sacando el brazo por la ventanilla.',
      ],
      correctOptionIndex: 0,
      explanation:
        'Debe señalizar el obstáculo utilizando las luces de emergencia y colocando los dispositivos de preseñalización de peligro o la señal V-16 en el techo.',
    },
    {
      id: 3,
      text: '¿Está permitido utilizar el teléfono móvil mientras conduce si emplea un sistema de manos libres?',
      options: ['No, nunca.', 'Sí, pero solo para llamadas cortas.', 'Sí, está permitido.'],
      correctOptionIndex: 2,
      explanation:
        'El uso de dispositivos de telefonía móvil está permitido únicamente si se utiliza un sistema de manos libres que no requiera el uso de las manos ni cascos o auriculares.',
    },
    {
      id: 4,
      text: '¿Cuándo es obligatorio llevar puesto el cinturón de seguridad?',
      options: [
        'Solo en vías interurbanas.',
        'En todo tipo de vías, tanto urbanas como interurbanas.',
        'Solo cuando viajen pasajeros.',
      ],
      correctOptionIndex: 1,
      explanation:
        'El uso del cinturón de seguridad es obligatorio para todos los ocupantes del vehículo en cualquier tipo de vía.',
    },
    {
      id: 5,
      text: 'En un paso estrecho sin señalizar, ¿quién tiene preferencia de paso?',
      options: [
        'El vehículo que entró primero.',
        'El vehículo más pesado.',
        'El vehículo con mayor dificultad de maniobra.',
      ],
      correctOptionIndex: 0,
      explanation:
        'En los pasos estrechos donde no sea posible el paso simultáneo de dos vehículos y no haya señalización, la preferencia la tiene el que haya entrado primero.',
    },
    {
      id: 6,
      text: '¿Qué indica una señal triangular con el borde rojo y fondo blanco?',
      options: ['Obligación.', 'Peligro.', 'Prohibición.'],
      correctOptionIndex: 1,
      explanation:
        'Las señales de advertencia de peligro tienen forma triangular con el borde rojo y el fondo blanco.',
    },
    {
      id: 7,
      text: 'Al adelantar a un ciclista, imperativamente debe dejar una separación lateral de al menos...',
      options: ['1,5 metros.', '1 metro.', '2 metros.'],
      correctOptionIndex: 0,
      explanation:
        'Para adelantar a un ciclista o grupo fuera de poblado, se debe dejar una separación lateral mínima de 1,5 metros y se puede invadir (total o parcialmente) el carril contiguo.',
    },
    {
      id: 8,
      text: '¿Es obligatorio llevar un chaleco reflectante en el coche?',
      options: [
        'No, es opcional.',
        'Sí, al menos uno, accesible desde el interior.',
        'Sí, pero se puede llevar en el maletero.',
      ],
      correctOptionIndex: 1,
      explanation:
        'Es obligatorio llevar al menos un chaleco reflectante de alta visibilidad, y debe estar accesible desde el interior del vehículo para ponérselo antes de salir en caso de emergencia.',
    },
    {
      id: 9,
      text: '¿Cuándo debe encender el alumbrado de cruce?',
      options: [
        'Solo de noche.',
        'Entre la puesta y la salida del sol, y en condiciones de visibilidad reducida.',
        'Siempre que conduzca.',
      ],
      correctOptionIndex: 1,
      explanation:
        'El alumbrado de cruce (o corto alcance) es obligatorio entre el ocaso y la salida del sol, así como en túneles y cuando las condiciones meteorológicas disminuyan la visibilidad.',
    },
    {
      id: 10,
      text: 'Si conduce bajo los efectos del alcohol, el tiempo de reacción...',
      options: ['Disminuye.', 'Aumenta.', 'Se mantiene igual.'],
      correctOptionIndex: 1,
      explanation:
        'El alcohol deprime el sistema nervioso central, lo que provoca que el conductor tarde más en procesar la información y reaccionar, aumentando así el tiempo de reacción.',
    },
    {
      id: 11,
      text: '¿Qué significa una luz roja fija en un semáforo?',
      options: ['Paso permitido con precaución.', 'Detención obligatoria.', 'Ceda el paso.'],
      correctOptionIndex: 1,
      explanation:
        'Una luz roja no intermitente prohíbe el paso. Los vehículos no deben rebasar el semáforo ni la línea de detención anterior.',
    },
    {
      id: 12,
      text: '¿Puede un conductor novel (menos de 1 año) circular a 120 km/h en autopista?',
      options: [
        'No, su límite es 90 km/h.',
        'No, su límite es 80 km/h.',
        'Sí, si las condiciones lo permiten.',
      ],
      correctOptionIndex: 2,
      explanation:
        'Actualmente no existe una limitación de velocidad específica para conductores noveles diferente a la genérica de la vía. Pueden circular a la velocidad máxima permitida (120 km/h en autopista).',
    },
    {
      id: 13,
      text: 'En una glorieta, ¿quién tiene preferencia de paso?',
      options: [
        'El vehículo que entra por la derecha.',
        'El vehículo que circula dentro de la glorieta.',
        'El vehículo que circula a mayor velocidad.',
      ],
      correctOptionIndex: 1,
      explanation:
        'En las glorietas, los vehículos que se encuentran dentro de la calzada circular tienen preferencia de paso sobre los que pretenden acceder a ella.',
    },
    {
      id: 14,
      text: '¿Está permitido parar en un carril bus?',
      options: [
        'Sí, si es por menos de 2 minutos.',
        'No, está prohibido parar y estacionar.',
        'Sí, para subir o bajar pasajeros.',
      ],
      correctOptionIndex: 1,
      explanation:
        'En los carriles reservados para autobuses (y taxis), está prohibido tanto parar como estacionar.',
    },
    {
      id: 15,
      text: 'El efecto túnel provocado por la velocidad hace que...',
      options: [
        'Se amplíe el campo visual.',
        'Se reduzca el campo visual lateral.',
        'Se perciban mejor las señales.',
      ],
      correctOptionIndex: 1,
      explanation:
        'A medida que aumenta la velocidad, el campo de visión del conductor se estrecha (efecto túnel), perdiendo información de los laterales.',
    },
    {
      id: 16,
      text: '¿Qué distancia de seguridad debe mantener con el vehículo que le precede?',
      options: [
        '10 metros siempre.',
        'La que permita detenerse en caso de frenado brusco sin colisionar.',
        '50 metros en autovía.',
      ],
      correctOptionIndex: 1,
      explanation:
        'Todo conductor debe mantener con el vehículo que le precede una distancia de seguridad fronta l suficiente para no colisionar en caso de frenado brusco.',
    },
    {
      id: 17,
      text: 'Si bebe alcohol y toma medicamentos...',
      options: [
        'No pasa nada, se contrarrestan.',
        'Puede potenciar los efectos negativos y el riesgo de accidente.',
        'El alcohol elimina el efecto del medicamento.',
      ],
      correctOptionIndex: 1,
      explanation:
        'La mezcla de alcohol y medicamentos es muy peligrosa; el alcohol puede potenciar los efectos secundarios de los fármacos (como la somnolencia) y alterar la capacidad de conducción.',
    },
    {
      id: 18,
      text: '¿Cuál es la tasa máxima de alcohol en aire espirado para conductores generales?',
      options: ['0,25 mg/l.', '0,15 mg/l.', '0,50 mg/l.'],
      correctOptionIndex: 0,
      explanation:
        'La tasa máxima permitida para conductores generales es de 0,25 mg/l en aire espirado (0,5 g/l en sangre).',
    },
    {
      id: 19,
      text: 'En un paso de peatones, ¿está permitido adelantar?',
      options: [
        'Sí, siempre.',
        'No, está prohibido como norma general.',
        'Sí, si se hace a velocidad muy reducida y sin peligro.',
      ],
      correctOptionIndex: 2,
      explanation:
        'Como norma general está prohibido, pero se permite si el adelantamiento se realiza a una velocidad tan reducida que permita detenerse a tiempo si surgiera peligro de atropello.',
    },
    {
      id: 20,
      text: '¿Qué debe hacer si empieza a llover y el asfalto se vuelve resbaladizo?',
      options: [
        'Aumentar la velocidad para llegar antes.',
        'Disminuir la velocidad y aumentar la distancia de seguridad.',
        'Frenar bruscamente para comprobar la adherencia.',
      ],
      correctOptionIndex: 1,
      explanation:
        'Con lluvia, la adherencia disminuye y la distancia de frenado aumenta. Se debe reducir la velocidad y aumentar la distancia de seguridad con el vehículo de delante.',
    },
  ];

  getRandomQuestions(count: number = 10): Question[] {
    // Shuffle logic (Fisher-Yates)
    const shuffled = [...this.questions];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled.slice(0, count);
  }
}
