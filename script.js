// --- Código para los mensajes de Navidad (ya lo tenías) ---
const mensajes = [ 
    "🎄 ¡Feliz Navidad! Que la magia de estas fechas ilumine tu corazon.",
    "✨ Que esta Navidad te traiga paz, alegría y momentos inolvidables.",
    "🎁 Cada día es un regalo, disfrútalo con espíritu navideño.",
    "🌟 Que la estrella de Belén guíe tus pasos hoy y siempre.",
    "❄️ Que esta Navidad esté llena de amor, unión y felicidad."
];

function mostrarMensaje() {
    const mensaje = mensajes[Math.floor(Math.random() * mensajes.length)]; 
    document.getElementById("mensaje").textContent = mensaje;
}

mostrarMensaje(); // Muestra un mensaje al cargar la página

// --- Nuevo código para los emojis cayendo ---
const snowContainer = document.getElementById('snow-container');
const christmasEmojis = ['🎄', '🌟', '🎁', '🔔', '🎅', '🦌', '☃️', '🍬', '❄️']; // Más emojis para variar

function createSnowflake() {
    const snowflake = document.createElement('div');
    snowflake.classList.add('snow-emoji');
    snowflake.textContent = christmasEmojis[Math.floor(Math.random() * christmasEmojis.length)];
    
    // Posición inicial aleatoria en el ancho de la pantalla
    snowflake.style.left = `${Math.random() * 100}vw`;
    
    // Duración de la animación y retraso para que caigan a diferentes ritmos
    const animationDuration = `${Math.random() * 10 + 5}s`; // Entre 5 y 15 segundos
    snowflake.style.animationDuration = animationDuration;
    snowflake.style.animationDelay = `-${Math.random() * 5}s`; // Retraso negativo para que algunos empiecen ya "cayendo"
    
    // Tamaño aleatorio para dar más realismo
    snowflake.style.fontSize = `${Math.random() * 1.5 + 1}em`; // Entre 1em y 2.5em
    
    snowContainer.appendChild(snowflake);

    // Eliminar el emoji del DOM una vez que termina su animación
    snowflake.addEventListener('animationend', () => {
        snowflake.remove();
    });
}

// Generar nuevos emojis cada cierto tiempo
setInterval(createSnowflake, 300); // Crea un nuevo emoji cada 300 milisegundos

// Asegurarse de que el contenedor de emojis sea visible
if (snowContainer) {
    snowContainer.style.display = 'block'; 
}