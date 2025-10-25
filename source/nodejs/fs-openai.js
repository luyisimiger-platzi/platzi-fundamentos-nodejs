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
        const audioFile = fs.readFileSync(audioFilePath, "utf-8")

        const formData = new FormData();
        const blob = new Blob([audioFile]);
        formData.append('file', blob, path.basename(audioFilePath));
        formData.append('model', 'whisper-1');

        const response = await fetch(
            "https://api.openai.com/v1/audio/transcriptions",
            {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${apiKey}`
                },
                body: formData
            }
        );

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(`Error en la API: ${JSON.stringify(errorData)}`);
        }

        const data = await response.json();
        const texto = data.text;
        const outputFilePath = path.join(path.dirname(audioFile), `${path.basename(audioFilePath), path.extname(audioFilePath)}_texto.txt`);

        fs.writeFileSync(outputFilePath, texto);
        console.log(`Transcripcion en: ${texto}`);
        return texto;

    } catch (error) {
        console.error("error en la transcripcion", error.message);
    }
}

const audioPath = './assets/audio.mp3'
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

transcribe(audioPath, OPENAI_API_KEY)
    .then(texto => {
        console.log("Transcripcion compleada");
        console.log(texto);        
    })
    .catch(error => {
        console.error("Transcripcion fallida", error);
    });
