---
title: "Cómo construí Al Son del Huila con IA"
date: "2024-11-15"
readTime: "8 min"
tags: ["React", "Vite", "Laravel", "Groq API", "Leaflet", "MySQL"]
gradient: "linear-gradient(135deg, #3fb950, #2ea043)"
color: "#3fb950"
excerpt: "El proceso detrás de la plataforma turística que ganó una beca de la Gobernación del Huila. Desde la idea hasta el deploy con inteligencia artificial integrada."
featured: true
---

# Cómo construí Al Son del Huila con IA

Todo empezó como un proyecto de grado para mi técnico en Soporte en Sistemas Informáticos y Redes del SENA. La idea era simple: crear una plataforma que mostrara los destinos turísticos del Huila. Pero como suele pasar con los proyectos que nos apasionan, terminó siendo mucho más que eso.

---

## El origen: una necesidad real

Vivo en Neiva, Huila, una región con una riqueza cultural y natural increíble: el desierto de la Tatacoa, el San Agustín, el estrecho del Magdalena, el concurso de bambuco... Sin embargo, no existía un lugar centralizado donde un turista pudiera descubrir todo lo que el departamento ofrece.

La mayoría de la información está dispersa en redes sociales, blogs personales o páginas institucionales difíciles de navegar. Ahí nació la pregunta: **¿y si construyo una plataforma que reúna todo en un solo lugar?**

---

## La primera versión: Laravel + Blade

Empecé con lo que sabía. En ese momento mi stack fuerte era PHP con Laravel, así que construí una primera versión con **Laravel 10** en el backend y **Blade** como motor de plantillas. La aplicación tenía:

- Catálogo de destinos turísticos con imágenes y descripciones
- Sección de gastronomía típica (tamales, achiras, asado huilense)
- Información cultural y de festivales
- Panel de administración con CRUD completo
- Autenticación de usuarios con roles

Usé **MySQL** para la base de datos con migraciones y seeders, y el frontend lo maqueté con **CSS3** personalizado. Funcionaba, pero sentía que le faltaba algo.

## La transformación: React + Vite

Después de aprender React en la universidad (FET), me di cuenta de que podía darle un salto de calidad a la interfaz. Migré todo el frontend a **React con Vite**, manteniendo Laravel como backend API con **Sanctum** para autenticación.

El cambio fue radical:
- Navegación sin recargas con React Router
- Componentes reutilizables y mejor organización del código
- Estados de carga y error mucho más elegantes
- Consumo de APIs propias con Axios

## El game changer: inteligencia artificial

Paralelamente, estaba haciendo el bootcamp de **Talento Tech** del Ministerio TIC, donde aprendí prompt engineering, IA generativa y automatización. Una de las tareas del bootcamp era crear un asistente inteligente como proyecto final.

Fue entonces cuando conecté los puntos: **¿y si le pongo un chatbot con IA a la plataforma turística?**

Así nació el chatbot de Al Son del Huila, construido con **Groq API** y **LLaMA**, implementando **RAG (Retrieval-Augmented Generation)** para que el asistente pudiera responder preguntas específicas sobre los destinos, la gastronomía y la cultura del Huila basándose en datos reales de la plataforma.

El proceso técnico fue:
1. Indexar el contenido de los destinos en una base de conocimiento
2. Configurar el pipeline de RAG para recuperar la información relevante
3. Integrar Groq API con LLaMA para generar respuestas contextuales
4. Crear una interfaz de chat en React con streaming de respuestas

## El mapa interactivo con Leaflet

Los destinos turísticos cobran vida cuando los puedes ver en un mapa. Integré **Leaflet** con **OpenStreetMap** para mostrar la ubicación exacta de cada destino. Los usuarios pueden:

- Ver todos los destinos en un mapa interactivo
- Hacer clic en cada marcador para ver información rápida
- Navegar entre el mapa y la vista de lista sin perder contexto
- Trazar rutas entre diferentes destinos

## El recomendador de destinos

Una de las funcionalidades que más orgullo me da es el **recomendador basado en un quiz interactivo**. El usuario responde preguntas sobre sus preferencias (naturaleza, cultura, gastronomía, aventura) y el sistema le recomienda los destinos ideales.

El algoritmo cruza las respuestas con los tags de cada destino y calcula un score de compatibilidad. Es simple pero efectivo.

## Más funcionalidades

A medida que el proyecto crecía, fui agregando:

- **Red social de viajeros**: los usuarios pueden compartir sus experiencias, fotos y recomendaciones
- **Exportación de itinerarios a PDF/PNG**: planes de viaje completos exportables
- **Autenticación con Google OAuth**: inicio de sesión con un solo clic
- **100+ destinos reales del Huila**: cada uno con fotos, descripción, ubicación y datos prácticos

## La beca de la Gobernación del Huila

El proyecto no pasó desapercibido. La **Gobernación del Huila** otorgó una beca para emprendedores con proyectos destacados, y Al Son del Huila fue seleccionado.

Esa beca me llevó a **College21 SAS**, donde conocí la metodología **ESCALA21** y aprendí a ver el proyecto desde una perspectiva empresarial: no solo código, sino modelo de negocio, validación de mercado y estrategias de ventas.

Las sesiones con **Felipe López** y su equipo me ayudaron a estructurar el proyecto como un producto real. Hoy Al Son del Huila no es solo mi proyecto de grado, es un emprendimiento en desarrollo.

## Stack técnico final

| Tecnología | Uso |
|---|---|
| **React + Vite** | Frontend moderno y rápido |
| **Laravel + PHP** | Backend API con Sanctum |
| **MySQL** | Base de datos relacional |
| **Groq API + LLaMA** | Chatbot con IA y RAG |
| **Leaflet** | Mapas interactivos |
| **Google OAuth** | Autenticación social |

## Lo que aprendí

Este proyecto me enseñó más que cualquier curso:

1. **Un proyecto real nunca está terminado** — siempre hay algo que mejorar
2. **La IA no es magia, es ingeniería** — implementar RAG me obligó a entender bien los datos
3. **El emprendimiento es parte del desarrollo** — el código sin modelo de negocio es solo un hobby
4. **El Huila tiene un potencial turístico enorme** — y la tecnología puede ayudar a mostrarlo

## ¿Qué sigue?

Actualmente sigo desarrollando nuevas funcionalidades y mejorando la experiencia de usuario. El código está disponible en [GitHub](https://github.com/Brayancv183/AL-SON-DEL-HUILA) para quien quiera explorarlo o contribuir.

Si eres del Huila y tienes un negocio turístico, me encantaría incluir tu destino en la plataforma. Si eres desarrollador y quieres aportar, los PRs son bienvenidos.

---

*Construido desde Neiva, Huila, con PHP, React y mucho café.*
