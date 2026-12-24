#!/bin/sh
# Draft only. Needs `npm i three esbuild` in the folder given as $1. Writes ../preview/crimpossible-climber.html.
cd "$(dirname "$0")" && NODE_PATH="$1/node_modules" "$1/node_modules/.bin/esbuild" scene.js --bundle --minify --format=iife --global-name=SC --outfile="$1/sc.min.js" --log-level=error && node -e '
const fs=require("fs"),b=f=>"data:font/woff2;base64,"+fs.readFileSync("../fonts/"+f).toString("base64");
const js=fs.readFileSync(process.argv[1]+"/sc.min.js","utf8").replace(/<\/script/g,"<\\/script");
const h=fs.readFileSync("page.html","utf8").replace("BAGEL",()=>b("bagel-fat-one-latin-400-normal.woff2")).replace("FIGTREE",()=>b("figtree-latin-wght-normal.woff2")).replace("SCENE",()=>js);
fs.writeFileSync("../preview/crimpossible-climber.html",h);console.log((h.length/1024|0)+" KB, 3D code zipped "+(require("zlib").gzipSync(js).length/1024|0)+" KB")' "$1"
