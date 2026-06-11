const fs = require('node:fs/promises')
const path = require('node:path')
const folder = process.argv[2] ?? '.'
const pcolor = require ('picocolors')

async function ls(folder) {
    let files;
    try {
        files = await fs.readdir(folder) //Lee la carpeta solicitada
    } catch {
        console.error(pcolor.red(`Error al leer el directorio ${folder}`))
        process.exit(1)
    }

    const filesPromises = files.map(async file => {
        const filePath = path.join(folder, file)
        let fileStats;
        try {
            fileStats = await fs.stat(filePath)  //status => informacion del archivo  
        } catch {
            console.error(pcolor.red(`Error! no se puedo leer el archivo ${filePath}`))
            process.exit(1)
        }
        const isDirectory = fileStats.isDirectory()
        const fileType = isDirectory ? 'd' : 'f'
        const fileSize = fileStats.size
        const fileModified = fileStats.mtime.toLocaleString()

        return `${fileType} ${pcolor.blue(file.padEnd(20))} ${pcolor.green(fileSize.toString().padStart(10))} ${pcolor.yellow(fileModified)}`
    })
    const archivosInfo = await Promise.all(filesPromises)
    archivosInfo.forEach(archivosInfo => console.log(archivosInfo))

}
ls(folder)
