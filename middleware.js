export default function middleware(request) {
  // Vercel inyecta automáticamente 'preview' cuando es el entorno de Staging
  if (process.env.VERCEL_ENV === 'preview') {
    const authorizationHeader = request.headers.get('authorization');

    if (authorizationHeader) {
      const basicAuth = authorizationHeader.split(' ')[1];
      const [user, password] = atob(basicAuth).split(':');

      // Validamos contra las variables de entorno de Vercel
      if (user === process.env.STAGING_USER && password === process.env.STAGING_PASSWORD) {
        // Contraseña correcta: dejamos pasar y le decimos a Google que no indexe (Criterio B2)
        return new Response(null, {
          headers: {
            'x-middleware-next': '1', // Continúa cargando la página web
            'x-middleware-response-x-robots-tag': 'noindex, nofollow'
          }
        });
      }
    }

    // Si no hay contraseña o es incorrecta, bloqueamos la pantalla (Criterio B3)
    return new Response('Acceso Denegado - Entorno de UAT', {
      status: 401,
      headers: {
        'WWW-Authenticate': 'Basic realm="Entorno de Pruebas Seguro"',
        'X-Robots-Tag': 'noindex, nofollow'
      }
    });
  }
}