require('dotenv').config();
const mongoose = require('mongoose');
const Curso = require('./modelos/Curso');

const cursos = [
  {
    titulo: 'Desarrollo Web Full Stack con MEAN',
    descripcion: 'Aprende a crear aplicaciones web completas desde cero usando MongoDB, Express.js, Angular y Node.js.',
    instructor: 'Carlos Martínez',
    categoria: 'Programación',
    precio: 89.99,
    duracion: '40 horas',
    nivel: 'Intermedio',
    imagen: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800',
    calificacion: 4.8,
    estudiantes: 1250,
    loQueAprenderas: ['Crear apps full stack', 'Dominar MongoDB', 'APIs REST', 'Angular avanzado'],
    requisitos: ['JavaScript básico', 'HTML y CSS']
  },
  {
    titulo: 'Diseño UX/UI Profesional',
    descripcion: 'Conviértete en diseñador UX/UI. Crea experiencias digitales increíbles.',
    instructor: 'Ana García',
    categoria: 'Diseño',
    precio: 79.99,
    duracion: '30 horas',
    nivel: 'Principiante',
    imagen: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800',
    calificacion: 4.7,
    estudiantes: 890,
    loQueAprenderas: ['Principios UX/UI', 'Figma y Adobe XD', 'Prototipos', 'Investigación usuarios'],
    requisitos: ['Ninguno']
  },
  {
    titulo: 'Marketing Digital Avanzado 2024',
    descripcion: 'Domina marketing digital: SEO, SEM, redes sociales, email marketing.',
    instructor: 'Luis Rodríguez',
    categoria: 'Marketing',
    precio: 99.99,
    duracion: '35 horas',
    nivel: 'Avanzado',
    imagen: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
    calificacion: 4.9,
    estudiantes: 2100,
    loQueAprenderas: ['SEO y SEM', 'Redes sociales', 'Analytics', 'Automatización'],
    requisitos: ['Marketing básico']
  },
  {
    titulo: 'Python para Data Science',
    descripcion: 'Análisis de datos, visualización y machine learning con Python.',
    instructor: 'María López',
    categoria: 'Programación',
    precio: 94.99,
    duracion: '50 horas',
    nivel: 'Intermedio',
    imagen: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800',
    calificacion: 4.8,
    estudiantes: 1670,
    loQueAprenderas: ['Python data analysis', 'NumPy y Pandas', 'Machine Learning', 'Proyectos reales'],
    requisitos: ['Programación básica']
  },
  {
    titulo: 'Inglés de Negocios',
    descripcion: 'Mejora tu inglés profesional para el mundo corporativo.',
    instructor: 'Jennifer Smith',
    categoria: 'Idiomas',
    precio: 69.99,
    duracion: '25 horas',
    nivel: 'Intermedio',
    imagen: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=800',
    calificacion: 4.6,
    estudiantes: 3200,
    loQueAprenderas: ['Vocabulario negocios', 'Emails profesionales', 'Presentaciones', 'Negociaciones'],
    requisitos: ['Inglés intermedio básico']
  },
  {
    titulo: 'Producción Musical con Ableton',
    descripcion: 'Crea música profesional: producción, mezcla y masterización.',
    instructor: 'DJ Mike Torres',
    categoria: 'Música',
    precio: 84.99,
    duracion: '28 horas',
    nivel: 'Principiante',
    imagen: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800',
    calificacion: 4.7,
    estudiantes: 980,
    loQueAprenderas: ['Ableton Live', 'Teoría musical', 'Producción', 'Mezcla y master'],
    requisitos: ['Computadora con Ableton']
  }
];

async function sembrarDatos() {
  try {
    await mongoose.connect(process.env.URI_MONGODB);
    console.log('✅ Conectado a MongoDB');
    
    await Curso.deleteMany({});
    console.log('🗑️  Datos antiguos eliminados');
    
    await Curso.insertMany(cursos);
    console.log(`✅ ${cursos.length} cursos agregados exitosamente`);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

sembrarDatos();