# Primer Proyecto Angular - Actividad 1

Este proyecto es una aplicación web en Angular que implementa una arquitectura con componentes reutilizables, un enfoque limpio y un diseño usando estilos `.scss` externos que permite estructurar la interfaz en secciones (encabezado, cuerpo, servicios, productos, nosotros, contacto y pie de página) e integrar información personal e institutional (TechSolutions Guatemala S.A.) y dejar la base de comunicación mediante un servicio hacia un futuro backend en Node.js y TypeScript.

## Estructura del Proyecto

La organización de los archivos del código fuente dentro de la carpeta `src/app` se distribuye de la siguiente manera:
- **components/**
  - **body/**: encargado de ser como el contenedor y layout de la interfaz.
  - **contacto/**: Formulario e información relevante para la comunicación con los usuarios.
  - **footer/**: Pie de pagina de la aplicación que incluye las cosas de TechSolutions Guatemala S.A.
  - **header/**: Encabezado principal que contiene la navegación y la información de marca personal.
  - **nosotros/**: Sección informativa que corresponde a la descripción institucional y visión de la empresa.
  - **producto-lista/**: Componente encargado del despliegue y presentación de los productos del catalogo.
  - **servicios/**: Modulo para la visualización de los servicios ofrecidos por la plataforma.
- **services/**
  - **api.service.ts**: Servicio que gestiona la configuración del cliente HTTP (`HttpClient`) y la definición del endpoint (`http://localhost:3000/api`) para las futuras peticiones hacia el backend.
- **app-module.ts**: Módulo principal (`AppModule`) que declara e integra todos los componentes de la aplicación e importa los módulos necesarios para su ejecución.
- **app-routing-module.ts**: Configuración centralizada de las rutas de navegación de la aplicación.
- **app.ts**: Componente raíz (`App`) que funciona como presentador general de la vista principal.
- **app.html**: Plantilla HTML que incruye las etiquetas personalizadas de los componentes creados.
- **app.scss**: Archivo de estilos globales.

## ¿Por qué esta organización? (Arquitectura Modular y Separación de Responsabilidades)

Se implementó una estructura basada en la separación de responsabilidades para dar la escalabilidad y mantenibilidad del proyecto:

- **Módulo Principal (`app-module.ts`)**:asegura que cada componente esté registrado y tenga acceso a las dependencias necesarias.
- **Capa de Componentes (`components/`)**: Aísla la interfaz gráfica en bloques reutilizables. Cada componente maneja su propia lógica, estructura (`.html`) y diseño visual (`.scss`), evitando la sobrecarga de estilos y manteniendo profesionalismo.
- **Capa de Servicios (`services/`)**: Al aislar las peticiones HTTP en `ApiService`, los componentes no se preocupan por URLs o métodos de red sino únicamente por la presentación de los datos.
- **Punto de Entrada e Integración (`app.ts` / `app.html`)**: El componente raíz no contiene lógica pesada sino que actúa como la estructura base donde se ponen de forma ordenada los componentes del sistema.

## Ejecutar el servidor de desarrollo:

pnpm exec ng serve -o

## Requisitos Previos

Antes de ejecutar el proyecto, es necesario tener instalado en la computadora:

- **Node.js** (v24.19.0 o superior recomendada)
- **Angular CLI** (v22 o superior)
- **pnpm** (Gestor de paquetes utilizado para el proyecto)

Si no tienes `pnpm` instalado de forma global en tu computadora, puedes instalarlo abriendo una terminal y ejecutando el siguiente comando de Node:

## Ejecutar el servidor de desarrollo:

```bash
npm install -g pnpm
pnpm exec ng serve -o