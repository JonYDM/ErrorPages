# 📚 EXPLICACIÓN DEL INFINITE SCROLL

## ¿Qué es Infinite Scroll?

Es una técnica donde el contenido se carga automáticamente cuando el usuario hace scroll hacia abajo, sin necesidad de hacer click en botones de "Cargar más" o "Siguiente página".

---

## 🔧 Cómo Funciona (Paso a Paso)

### 1️⃣ DETECCIÓN DEL SCROLL

El navegador detecta cuando el usuario hace scroll con este código:

```javascript
window.addEventListener('scroll', cargarMasCards);
```

Esto significa: "Cada vez que el usuario haga scroll, ejecuta la función `cargarMasCards`"

---

### 2️⃣ VERIFICAR SI ESTÁ CERCA DEL FINAL

La función `estaCercaDelFinal()` calcula si el usuario está cerca del final de la página:

```javascript
function estaCercaDelFinal() {
    const scrollTop = window.pageYOffset;              // Cuánto ha bajado el usuario
    const scrollHeight = document.documentElement.scrollHeight;  // Altura total de la página
    const clientHeight = document.documentElement.clientHeight;  // Altura de la ventana visible

    const distanciaAlFinal = scrollHeight - (scrollTop + clientHeight);

    return distanciaAlFinal < 300;  // Si falta menos de 300px, está "cerca"
}
```

**Ejemplo visual:**
```
┌────────────────┐
│  Parte visible │  ← clientHeight (lo que ves)
│                │
│  Has bajado    │  ← scrollTop (cuánto bajaste)
│                │
│  Falta 200px   │  ← distanciaAlFinal < 300? → TRUE! Cargar más!
│                │
│  Final         │
└────────────────┘
```

---

### 3️⃣ CARGAR MÁS CARDS

Si el usuario está cerca del final, se ejecuta `generarCards()`:

```javascript
function cargarMasCards() {
    if (cargando || contadorCards >= MAX_CARDS) {
        return;  // Si ya estamos cargando o llegamos al límite, no hacer nada
    }

    if (estaCercaDelFinal()) {
        cargando = true;  // Activar bandera para evitar cargas múltiples

        // Mostrar spinner de carga
        document.getElementById('loading').style.display = 'block';

        setTimeout(() => {
            generarCards(6);  // Generar 6 cards nuevas

            // Ocultar spinner
            document.getElementById('loading').style.display = 'none';

            cargando = false;  // Permitir otra carga
        }, 500);
    }
}
```

---

### 4️⃣ CREAR LAS CARDS

La función `crearCard()` genera el HTML de cada tarjeta:

```javascript
function crearCard() {
    if (contadorCards >= MAX_CARDS) {
        return null;  // Ya llegamos al límite
    }

    // Obtener datos random
    const titulo = getRandomElement(titulos);
    const descripcion = getRandomElement(descripciones);
    const imagen = getRandomElement(imagenes);

    contadorCards++;  // Incrementar contador

    // Crear HTML de Bootstrap
    return `
        <div class="col-md-4">
            <div class="card">
                <img src="${imagen}" class="card-img-top">
                <div class="card-body">
                    <h5 class="card-title">${titulo}</h5>
                    <p class="card-text">${descripcion}</p>
                    <a href="#" class="btn btn-primary btn-sm">Ver más</a>
                </div>
            </div>
        </div>
    `;
}
```

---

## 🎯 Variables Importantes

| Variable | Valor | Descripción |
|----------|-------|-------------|
| `MAX_CARDS` | 100 | Límite máximo de cards |
| `CARDS_POR_CARGA` | 6 | Cuántas cards cargar cada vez |
| `contadorCards` | 0-100 | Contador actual de cards |
| `cargando` | true/false | Bandera para evitar cargas múltiples |

---

## 🚀 Flujo Completo

```
1. Usuario entra a /core/carreras/
   ↓
2. Se cargan 12 cards iniciales
   ↓
3. Usuario hace scroll hacia abajo
   ↓
4. ¿Está cerca del final? (< 300px)
   ↓ SÍ
5. Mostrar spinner de carga
   ↓
6. Generar 6 cards nuevas
   ↓
7. Ocultar spinner
   ↓
8. Actualizar contador (ej: 18/100)
   ↓
9. ¿Llegó a 100 cards?
   ↓ NO → Volver al paso 3
   ↓ SÍ
10. Mostrar mensaje "Límite alcanzado"
    ↓
11. Detener infinite scroll
```

---

## 📝 Para Explicarlo en Clase

### Concepto Simple:
"El infinite scroll es como ir bajando por las escaleras de un centro comercial. Cada vez que llegas al último escalón, aparece automáticamente otro tramo de escaleras, hasta que llegas a la planta baja (límite de 100 cards)."

### Componentes Clave:
1. **Evento de Scroll**: Detecta cuando el usuario se mueve
2. **Cálculo de Distancia**: Verifica si está cerca del final
3. **Bandera de Carga**: Evita cargar múltiples veces simultáneamente
4. **Límite**: Detiene el scroll al llegar a 100 cards

### ¿Por qué usar setTimeout()?
Simula un pequeño delay de red (0.5 segundos) para mostrar el spinner de carga y dar mejor experiencia visual. En una app real con backend, aquí iría una petición AJAX/fetch al servidor.

---

## 🔍 Ventajas vs Desventajas

### ✅ Ventajas:
- Mejor experiencia de usuario (no hacer click)
- Mantiene al usuario en la página
- Carga bajo demanda (ahorra recursos)

### ❌ Desventajas:
- Puede ser confuso para algunos usuarios
- Difícil saber cuándo termina el contenido
- Afecta el footer (debe estar al final real)

---

## 🛠️ URLs Configuradas

- **Inicio**: http://127.0.0.1:8000/core/
- **Carreras (con infinite scroll)**: http://127.0.0.1:8000/core/carreras/
- **OnePage**: http://127.0.0.1:8000/core/onepage/

---

## 📦 Archivos del Proyecto

```
core/
├── templates/
│   ├── base.html           ← Plantilla base con navbar
│   ├── index.html          ← Página de inicio
│   ├── carreras.html       ← Página con infinite scroll
│   └── onePage.html        ← Página alternativa
├── views.py                ← Vistas de Django
└── urls.py                 ← URLs de la app

static/
├── js/
│   ├── cards.js            ← Script original (sin usar)
│   └── infinite-scroll.js  ← Script con infinite scroll ✅
└── img/
    └── (1.png a 10.png)    ← Imágenes de las cards
```

---

## 💡 Posibles Mejoras

1. **Cargar desde backend**: En vez de datos random, hacer peticiones AJAX a Django
2. **Lazy loading de imágenes**: Cargar imágenes solo cuando sean visibles
3. **Paginación híbrida**: Combinar infinite scroll con botón "Cargar más"
4. **Guardar estado**: Recordar posición del scroll con localStorage
5. **Animaciones**: Agregar transiciones cuando aparecen las cards

---

¡Espero que esta explicación te ayude a entender y presentar tu proyecto! 🚀
