# Send2Latam

Aplicación web para simular envíos de dinero desde Europa a Latinoamérica. Antes de enviar, muestra el tipo de cambio de referencia, la comisión y cuánto recibirá el destinatario.

> Proyecto educativo: no se envía dinero real.

## Funcionalidades

- Calculadora de envío desde euros.
- Tipos de cambio de referencia para Colombia, México, Perú, Argentina, Brasil, Chile y República Dominicana.
- Los tipos de cambio son de referencia (Frankfurter) y se actualizan a diario; no son cotizaciones en tiempo real.
- Gráfico de la evolución del cambio en los últimos 30 días.
- Registro, inicio y cierre de sesión (simulados).
- Formulario con los datos del destinatario.
- Historial de envíos por usuario.
- Diseño responsive.

## Tecnologías

- React y Vite
- react-router-dom
- react-hook-form
- CSS
- [API de Frankfurter](https://frankfurter.dev)

## Instalación

Necesitas tener Node.js instalado. Desde la carpeta del proyecto:

```bash
npm install
npm run dev
```

Abre http://localhost:5173/ en el navegador.

## Páginas

| Ruta | Contenido |
|---|---|
| `/` | Calculadora, histórico y tasas de hoy |
| `/quienes-somos` | Información del proyecto |
| `/registro` | Crear cuenta |
| `/login` | Iniciar sesión |
| `/enviar` | Datos del destinatario |
| `/mis-envios` | Historial de envíos |

## Estructura

```
src/
├── assets/       Logo
├── components/   Componentes reutilizables
├── context/      Contexto de autenticación
├── hooks/        useFetch y useAuth
├── pages/        Páginas de la aplicación
└── utils/        Monedas, formatos y almacenamiento
```

## Conceptos de React aplicados

- `useState` para el estado de la interfaz.
- `useEffect` en `useFetch` para pedir datos y cancelar peticiones.
- `useContext` para compartir la sesión.
- Custom hooks: `useFetch` y `useAuth`.
- `memo`, `useMemo` y `useCallback` para evitar renderizados innecesarios.

## Limitaciones

- No hay servidor: la cuenta y los envíos se guardan en el navegador (`localStorage`) y el envío en curso en `sessionStorage`.
- La autenticación no es segura y solo guarda una cuenta por navegador.
- La comisión (1,99 EUR) es inventada.

## Autor

Juan Sebastian Pineda