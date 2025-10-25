const fs = require("fs");
const path = require("path");

// Cargar variables de entorno ".env"
const dotenv = require('dotenv')
dotenv.config();

async function transcribe(audioFilePath, apiKey) {
    try {
        
        // verify audio exists
        if (!fs.existsSync(audioFilePath))
            throw new Error("El audio no existe");            

        // read audio content
        const audioFile = fs.readFileSync(audioFilePath)

        const response = await fetch(
            'https://api-inference.huggingface.co/models/openai/whisper-large-v3',
            {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${apiKey}`,
                    'Content-Type': 'audio/mpeg'
                },
                body: audioFile
            }
        );

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(`Error en la API: ${JSON.stringify(errorData)}`);
        }

        const data = await response.json();
        const texto = data.text;
        const outputFilePath = path.join(path.dirname(audioFilePath), `${path.basename(audioFilePath, path.extname(audioFilePath))}_texto.txt`);

        console.log(outputFilePath);        

        fs.writeFileSync(outputFilePath, texto);
        console.log(`Transcripcion en: ${outputFilePath}`);
        return texto;

    } catch (error) {
        console.error("error en la transcripcion", error.message);
    }
}

const audioPath = './assets/audio.mp3'
const HUGGING_FACE_API_KEY = process.env.HUGGING_FACE_API_KEY;

transcribe(audioPath, HUGGING_FACE_API_KEY)
    .then(texto => {
        console.log("Transcripcion compleada");
        console.log(texto);        
    })
    .catch(error => {
        console.error("Transcripcion fallida", error);
    });