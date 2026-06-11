const fs = require('node:fs/promises')
const path = require('node:path')
const folder = process.argv[2] ?? '.'

async function ls(folder) {
    let files;
    try {
        files = await fs.readdir(folder) //Lee la carpeta solicitada
    } catch {
        console.error(`Error al leer el directorio ${folder}`)
        process.exit(1)
    }

    const filesPromises = files.map(async file => {
        const filePath = path.join(folder, file)
        let fileStats;
        try {
            fileStats = await fs.stat(filePath)  //status => informacion del archivo  
        } catch {
            console.error(`Error! no se puedo leer el archivo ${filePath}`)
            process.exit(1)
        }
        const isDirectory = fileStats.isDirectory()
        const fileType = isDirectory ? 'd' : 'f'
        const fileSize = fileStats.size
        const fileModified = fileStats.mtime.toLocaleString()

        return `${fileType} ${file.padEnd(20)} ${fileSize.toString().padStart(10)} ${fileModified}`
    })
    const archivosInfo = await Promise.all(filesPromises)
    archivosInfo.forEach(archivosInfo => console.log(archivosInfo))

}
ls(folder)
