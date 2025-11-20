const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando seed de datos...');

  // Limpiar datos existentes (opcional, para evitar duplicados en pruebas)
  // await prisma.exam.deleteMany();
  // await prisma.patient.deleteMany();

  const patients = [
    {
      name: 'Ana García López',
      email: 'ana.garcia@ejemplo.com',
      phone: '5551234567',
      exams: [
        {
          title: 'Radiografía Panorámica',
          description: 'Evaluación general para tratamiento de ortodoncia. Se observan terceros molares impactados.',
          fileUrl: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=1000', // Foto de radiografía dental (stock)
        },
        {
          title: 'Fotografía Intraoral Frontal',
          description: 'Registro inicial de mordida y estado gingival.',
          fileUrl: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=1000', // Foto de sonrisa/dientes
        }
      ]
    },
    {
      name: 'Carlos Mendoza Ruiz',
      email: 'carlos.mendoza@ejemplo.com',
      phone: '5559876543',
      exams: [
        {
          title: 'Tomografía Cone Beam (CBCT)',
          description: 'Planificación para implante en zona 36. Hueso alveolar con densidad adecuada.',
          fileUrl: 'https://prod-images-static.radiopaedia.org/images/53343664/35e6f16002570a7205d255ad5952d9_jumbo.jpeg', // Ejemplo de tomografía
        }
      ]
    },
    {
      name: 'Lucía Fernández Torres',
      email: 'lucia.fer@ejemplo.com',
      phone: '5554567890',
      exams: [
        {
          title: 'Periapical Zona 11-21',
          description: 'Control post-endodoncia. Sellado apical correcto.',
          fileUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-y4X5c5y5y5y5y5y5y5y5y5y5y5y5y5y5&s', // Placeholder genérico
        },
        {
          title: 'Presupuesto de Rehabilitación',
          description: 'Propuesta de carillas de porcelana y blanqueamiento.',
          fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', // PDF Dummy
        }
      ]
    }
  ];

  for (const p of patients) {
    const patient = await prisma.patient.create({
      data: {
        name: p.name,
        email: p.email,
        phone: p.phone,
        exams: {
          create: p.exams.map(e => ({
            title: e.title,
            description: e.description,
            fileUrl: e.fileUrl
          }))
        }
      }
    });
    console.log(`✅ Paciente creado: ${patient.name} con ${p.exams.length} exámenes.`);
  }

  console.log('🚀 Seed completado exitosamente.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
