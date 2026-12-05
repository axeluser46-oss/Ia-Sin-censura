const generateBtn = document.getElementById('generate-btn');
const promptInput = document.getElementById('prompt');
const resultContainer = document.getElementById('result-container');
const generatedImage = document.getElementById('generated-image');
const statusText = document.getElementById('status');

// Reemplaza 'TU_CLAVE_API_AQUI' con tu clave real de https://iasincensura.ai/api-keys
const API_KEY = 'TU_CLAVE_API_AQUI'; 

generateBtn.addEventListener('click', async () => {
    const prompt = promptInput.value.trim();
    if (!prompt) return alert("Por favor, escribe una descripción.");

    // Mostrar estado de carga
    resultContainer.classList.remove('hidden');
    statusText.textContent = "Generando...";
    generatedImage.style.display = 'none';

    try {
        // Llamada a la API de NoTrack
        const response = await fetch('https://api.iasincensura.ai/v1/images/generations', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${API_KEY}`
            },
            body: JSON.stringify({
                prompt: prompt,
                n: 1,
                size: "1024x1024" // Tamaño estándar
            })
        });

        if (!response.ok) {
            throw new Error(`Error: ${response.statusText}`);
        }

        const data = await response.json();
        
        // Asumiendo que la API devuelve la URL de la imagen en data.data[0].url
        // Ajusta esto según la respuesta real de la API de NoTrack
        if (data.data && data.data[0]) {
            generatedImage.src = data.data[0].url;
            generatedImage.style.display = 'block';
            statusText.textContent = "¡Imagen generada!";
        } else {
            throw new Error("Respuesta inesperada de la API");
        }

    } catch (error) {
        console.error(error);
        statusText.textContent = "Error al generar la imagen.";
        statusText.style.color = '#ff4757';
    }
});