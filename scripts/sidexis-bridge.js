const fs = require('fs');
const path = require('path');
const http = require('http');

// CONFIGURACIÓN
const WATCH_FOLDER = path.join(__dirname, '../temp_sidexis_export'); // Carpeta a vigilar
const API_URL = 'http://localhost:3000/api/exams';
const API_KEY = 'tu_api_key_secreta'; // En producción, usa autenticación real

// Asegurar que la carpeta existe
if (!fs.existsSync(WATCH_FOLDER)) {
  fs.mkdirSync(WATCH_FOLDER, { recursive: true });
  console.log(`Carpeta creada: ${WATCH_FOLDER}`);
}

console.log(`🤖 Sidexis Bridge iniciado.`);
console.log(`👀 Vigilando carpeta: ${WATCH_FOLDER}`);
console.log(`📡 Destino API: ${API_URL}`);
console.log('---------------------------------------------------');
console.log('ℹ️  Para probar, guarda una imagen en la carpeta con el formato:');
console.log('   PATIENTID_TITULO.jpg');
console.log('   Ejemplo: cmi6wvodk0000d86k6avzbra0_Radiografia.jpg');
console.log('---------------------------------------------------');

// Función para subir el archivo
async function uploadFile(filePath, filename) {
  try {
    // Parsear nombre del archivo: ID_TITULO.ext
    const nameWithoutExt = path.parse(filename).name;
    const [patientId, ...titleParts] = nameWithoutExt.split('_');
    const title = titleParts.join(' ') || 'Examen Importado';

    if (!patientId) {
      console.error(`❌ Formato de archivo incorrecto: ${filename}. Debe ser ID_TITULO.ext`);
      return;
    }

    console.log(`🔄 Procesando: ${filename} (Paciente: ${patientId})`);

    // Leer archivo
    const fileBuffer = fs.readFileSync(filePath);
    const boundary = '----WebKitFormBoundary' + Math.random().toString(36).substring(2);

    // Construir cuerpo del FormData manualmente (para no depender de librerías externas en este script simple)
    let body = '';
    
    // Campo: title
    body += `--${boundary}\r\n`;
    body += `Content-Disposition: form-data; name="title"\r\n\r\n`;
    body += `${title}\r\n`;

    // Campo: description
    body += `--${boundary}\r\n\r\n`;
    body += `Content-Disposition: form-data; name="description"\r\n\r\n`;
    body += `Importado automáticamente desde Sidexis 4\r\n`;

    // Campo: patientId
    body += `--${boundary}\r\n\r\n`;
    body += `Content-Disposition: form-data; name="patientId"\r\n\r\n`;
    body += `${patientId}\r\n`;

    // Campo: file
    body += `--${boundary}\r\n`;
    body += `Content-Disposition: form-data; name="file"; filename="${filename}"\r\n`;
    body += `Content-Type: image/jpeg\r\n\r\n`;

    // Convertir body a Buffer y combinar con la imagen
    const headerBuffer = Buffer.from(body, 'utf-8');
    const footerBuffer = Buffer.from(`\r\n--${boundary}--\r\n`, 'utf-8');
    const payload = Buffer.concat([headerBuffer, fileBuffer, footerBuffer]);

    // Realizar petición HTTP
    const options = {
      method: 'POST',
      headers: {
        'Content-Type': `multipart/form-data; boundary=${boundary}`,
        'Content-Length': payload.length,
        // 'Cookie': '...' // Si necesitas autenticación por cookie
      },
    };

    const req = http.request(API_URL, options, (res) => {
      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          console.log(`✅ Subida exitosa: ${filename}`);
          // Opcional: Mover archivo a carpeta "Procesados"
          // fs.renameSync(filePath, path.join(PROCESSED_FOLDER, filename));
        } else {
          console.error(`❌ Error en subida (${res.statusCode}): ${data}`);
        }
      });
    });

    req.on('error', (e) => {
      console.error(`❌ Error de conexión: ${e.message}`);
    });

    req.write(payload);
    req.end();

  } catch (error) {
    console.error(`❌ Error procesando archivo: ${error.message}`);
  }
}

// Vigilar carpeta
let fsWait = false;
fs.watch(WATCH_FOLDER, (eventType, filename) => {
  if (filename && eventType === 'rename') {
    if (fsWait) return;
    fsWait = setTimeout(() => {
      fsWait = false;
    }, 100);

    const filePath = path.join(WATCH_FOLDER, filename);
    
    // Verificar si el archivo existe (puede haber sido borrado o movido) y si es una imagen
    if (fs.existsSync(filePath) && /\.(jpg|jpeg|png|dcm)$/i.test(filename)) {
      // Esperar un poco para asegurar que el archivo se terminó de escribir
      setTimeout(() => uploadFile(filePath, filename), 500);
    }
  }
});
