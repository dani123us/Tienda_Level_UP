import { Container } from 'react-bootstrap'
import { Link } from 'react-router-dom'

/** Video de presentación del proyecto (con subtítulos en español). */
function Video() {
  return (
    <Container as="section" className="py-5" style={{ maxWidth: 1100 }} aria-labelledby="titulo-video">
      <h1 id="titulo-video" className="text-center mb-2">VIDEO DEL PROYECTO</h1>
      <p className="text-center texto-suave mb-4">
        Presentación de Level-Up Gamer por Daniel Muñoz y Matías López · DSY1104 Desarrollo Fullstack II
      </p>

      <div className="panel seccion-borde p-3">
        <div className="ratio ratio-16x9">
          <video
            controls
            preload="metadata"
            poster="/video/presentacion-poster.jpg"
            aria-label="Video de presentación del proyecto Level-Up Gamer"
          >
            <source src="/video/presentacion-level-up.mp4" type="video/mp4" />
            <track kind="captions" src="/video/presentacion-subtitulos.vtt" srcLang="es" label="Español" default />
            Tu navegador no puede reproducir este video.
          </video>
        </div>
      </div>

      <div className="panel p-4 mt-4">
        <h2 className="h5 texto-azul">¿Qué muestra el video?</h2>
        <ul className="mb-0">
          <li>Inicio con HTML5 semántico y diseño responsivo con Bootstrap.</li>
          <li>Catálogo con datos desde la API REST, filtros y búsqueda.</li>
          <li>Validación de formularios: RUN con dígito verificador, correo, mayoría de edad.</li>
          <li>Compra completa como cliente: login con JWT, carrito, cupón, checkout y boleta.</li>
          <li>Roles: vendedor en modo lectura y administrador con CRUD completo.</li>
          <li>Documentación de la API en Swagger y cobertura de las pruebas.</li>
        </ul>
      </div>

      <p className="text-center mt-4 mb-0">
        <Link to="/productos" className="btn btn-neon">Ir a la tienda</Link>
      </p>
    </Container>
  )
}

export default Video
