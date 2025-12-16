
import fs from 'fs/promises'

let arg = process.argv[2] ? process.argv[2] : "."


try {

    const entrie = await fs.readdir(arg)
    console.log(entrie.length);
 
} catch (err) {
    console.error(err);

} 