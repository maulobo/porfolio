# Home "imprenta brutalista" — diseño corto

## Intención
La home se ve correcta pero plana. Mauro quiere que tenga "magia" (3D, entradas de texto, nivel 21st.dev) sin volverla lenta y sin caer en lo que hacen todos. El lenguaje tiene que ser el que ya tiene el sitio: brutalismo gráfico (bordes negros, sombras duras desplazadas, crema/negro con lima `#d7ff4f` y magenta `#ff2bf9`), llevado a lo táctil: cosas que caen, se sellan, se empujan y se hunden.

## Enfoques considerados
- **A. Mapa topográfico de Patagonia en 3D** — descartado: otro idioma visual (3D suave, tech oscuro) y posiciona al estudio como regional.
- **C. Objeto 3D con filtro de tramado / textos que se decodifican** — descartado: lo más visto en 21st, se sale del estilo.
- **B. Imprenta brutalista** — elegido. Validado con un prototipo del hero (rama `spike/hero-imprenta`), que a Mauro le gustó.

## Qué se hace
1. **Hero (se conserva el prototipo, con limpieza):** título en bloques de papel que caen, se apartan del cursor y se arrastran; pila 3D (react-three-fiber, ya instalado) con los 6 proyectos más nuevos, que se inclina con el mouse y se baraja con un clic; caption con el proyecto de arriba y link. Celular: pila estática en CSS.
2. **Títulos de sección "sellados":** un componente compartido reemplaza los fade-up de los `h2` de Capacidades, Workflow, Manifiesto, Equipo, TechStack, EntryPoints y Contacto. Entra con un golpe seco (escala 1.06→1, leve giro) y su subrayado/sombra dura aparece un instante después del impacto. Una sola vez por sección.
3. **Tarjetas "repartidas":** las grillas de tarjetas (Capacidades, Workflow, Manifiesto, Equipo, EntryPoints) dejan el fade-up y entran como cartas que caen en su lugar, con la sombra dura apareciendo al aterrizar, escalonadas. Una sola vez.
4. **Inclinación con el mouse:** solo en las tarjetas que son clickeables o protagonistas (Capacidades y EntryPoints): leve inclinación 3D hacia el cursor y la sombra dura se desplaza al lado opuesto. Se mantiene el hover actual.
5. **Botones físicos:** los CTA de la home usan el mismo estilo "se hunde al apretar" del hero.

## No objetivos / anti-objetivos
- No sumar librerías nuevas (todo con framer-motion, r3f, drei, maath ya instalados).
- No animar todo: nada de movimiento continuo de fondo ni efectos que corran solos fuera del hero.
- Fracaso aunque "funcione": que la home cargue más lenta, que se mueva de forma mareante, o que deje de verse como SmartCloud.

## Restricciones
- `prefers-reduced-motion`: todo queda quieto y visible.
- 3D solo en pantallas ≥1024px, cargado después del texto y pausado fuera de pantalla.
- Accesibilidad: el título del hero conserva su texto completo para lectores de pantalla; foco visible en botones.
- Se mantiene el arreglo del color global de links (ahora heredan color en la capa base).

## Fuera de alcance (se propone aparte)
- Partir el bundle principal (2,2 MB gzip, todo el sitio en un archivo): es la mayor ganancia de velocidad, pero toca el ruteo de todo el sitio.

## Queda a criterio de quien construye
Duraciones y curvas exactas, el ángulo máximo de inclinación (≈6°), el orden del escalonado, y cómo se comparte el componente de sello entre secciones.
