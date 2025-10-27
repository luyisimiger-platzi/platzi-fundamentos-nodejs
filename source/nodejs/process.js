console.log(`ID del proceso (PID): ${process.pid}`);
console.log(`Directorio actual: ${process.cwd()}`);
console.log(`Version Node.js: ${process.version}`);

console.log(`Plataforma: ${process.platform}`);
console.log(`Arquitectura: ${process.arch}`);
console.log(`Tiempo de ejecución: ${process.uptime()} segundos\n`);

console.table(process.env);
console.log(`Path: ${process.env.PATH}`);
console.log(`User Profile: ${process.env.HOME || process.env.USERPROFILE}`);
console.log(`NODE_ENV: ${process.env.NODE_ENV || 'No definido'}`);

const memoryUsage = process.memoryUsage();
console.log(memoryUsage);

// Ejercicio
Object.entries(memoryUsage).forEach(([key, value]) =>{
    console.log(`${key}: ${value/1024/1024} MB`);
});

// callback de salida
process.on("exit", (code) => {
    console.log("Proceso terminado: ", code);
});

// señal de interrupcion
process.on("SIGINT", () => {
    console.log("señal de interrup, recibida (Ctrl + C)");
    process.exit(0);
});

console.log("Escribe algo: ");

// leer info de la entrada estandar
process.stdin.on("data", qqq => {
    const input = qqq.toString().trim();
    if (input.toLowerCase() === "salir"){
        console.log("Ejecutando comando de salida");        
        process.exit(0);
    } else {
        console.info(`Msg: ${input}`);
        console.log("Escribe algo: ");
    }
});
