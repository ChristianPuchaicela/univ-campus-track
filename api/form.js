export default function handler(req, res) {
  // Solo aceptamos peticiones POST para simular el envío del formulario
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  // Leemos las variables de entorno para demostrar el aislamiento (Criterio A3 y B1)
  const dbEnvironment = process.env.DB_ENV || 'No configurada';
  const mailService = process.env.MAIL_SERVICE || 'No configurado';

  // Simulamos una respuesta exitosa del servidor
  res.status(200).json({
    message: 'Formulario recibido correctamente por el Backend Serverless',
    environmentStatus: {
      database: dbEnvironment,
      emailProvider: mailService,
      status: 'Aislado y Seguro'
    }
  });
}