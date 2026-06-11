const { readFile } = require('node:fs/promises')


        //IFE - Innmediaty Involved Function Expression
        ; (
                async () => {
                        console.log('Leyendo el primer archivo____________________')
                        const text = await readFile('./archivo.txt', 'utf-8')
                        console.log('Primer texto:', text);
                        console.log('Hacer cosas mientras se lee el archivo_______________')//Ejcucion antes del callback anterior

                        console.log('Leyendo el segundo archivo_____________________')
                        const text2 = await readFile('./archivo2.txt', 'utf-8')
                        console.log('Segundo texto:', text2);
                }
        )()