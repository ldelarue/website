import {cpSync, writeFileSync} from 'node:fs';
import {render} from './render.mjs';

cpSync('public', 'dist/site', {recursive: true});
writeFileSync('dist/site/index.html', render('fr'));
writeFileSync('dist/site/en.html', render('en'));