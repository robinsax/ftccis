import fs from 'fs';
import NodeZip from 'node-zip';
import * as sass from 'sass';
import GhostAdminAPI from '@tryghost/admin-api';

const getEnv = () => {
    if (!fs.existsSync('.env')) {
        return process.env;
    }

    const envLines = fs.readFileSync('.env', 'utf-8').replace('\r', '').split('\n');
    const env = {};
    for (const line of envLines) {
        const [key, value] = line.split('=');
        env[key] = value;
    }

    return env;
};

const walk = (start, includeExts, excludeDirs, action) => {
    const walkIter = (path) => {
        const item = fs.statSync(path);
    
        if (item.isDirectory()) {
            if (excludeDirs.some(dir => path.endsWith(dir))) {
                return;
            }
    
            for (const child of fs.readdirSync(path)) {
                action(path.substring(2), true);
                walkIter(path + '/' + child);
            }
        }
        else {
            if (includeExts.some(ext => path.endsWith(ext))) {
                action(path.substring(2), false);
            }
        }
    };

    walkIter(start);
};

const compileScss = (file) => {
    const result = sass.compile(file, {
        style: 'compressed',
        silenceDeprecations: ['mixed-decls', 'slash-div', 'function-units', 'import']
    });
    fs.writeFileSync(file.replace('.scss', '.min.css'), result.css);
};

const makeZip = () => {
    const zip = new NodeZip();

    walk(
        '.',
        [
            '.hbs', '.txt', '.yaml', '.css', '.scss',
            '.eot', '.svg', '.ttf', '.woff', '.woff2',
            '.js', '.map', '.json', '.png', '.jpg'
        ],
        ['node_modules', '.jj', '.git'],
        (path, isDir) => {
            if (isDir) {
                zip.folder(path);
                return;
            }

            zip.file(path, fs.readFileSync(path));
        }
    );

    const zipBuffer = zip.generate({ base64: false, compression: 'DEFLATE' });

    fs.writeFileSync('ftccis.zip', zipBuffer, 'binary');
};

const pushTheme = async (env) => {
    const api = new GhostAdminAPI({
        url: env.GHOST_URL,
        key: env.ADMIN_KEY,
        version: true
    });

    try {
        const update = await api.themes.upload({
            file: 'ftccis.zip'
        });
        if (!update.package) {
            console.log(update.errors);
            return;
        }
    } catch (err) {
        console.log(err.details.errors);
        return;
    }

    const activate = await api.themes.activate('ftccis');
    if (!activate.active) {
        console.log(activate);
        return;
    }
};

const main = async () => {
    compileScss('assets/css/main.scss');
    compileScss('assets/css/ftccis.scss');

    if (process.argv.includes('--build')) {
        return;
    }

    makeZip();

    await pushTheme(getEnv());
};

main()
    .catch(err => console.log(err))
    .then(() => console.log('ok'));
