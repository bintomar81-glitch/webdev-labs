# Node.js and npm - Answers

## Node.js

Reading: [Introduction to Node.js](https://nodejs.org/learn/getting-started/introduction-to-nodejs).

### 1. What is Node.js?

Node.js is a runtime environment that runs JavaScript outside a web browser, for example on a server. It is neither a programming language nor a framework.

### 2. What is V8, and why does Node.js use it?

V8 is the JavaScript engine also used by Google Chrome. Node.js uses it to execute JavaScript efficiently outside the browser.

### 3. What is non-blocking I/O?

Non-blocking I/O lets Node.js continue doing other work while it waits for operations such as reading files or receiving network data. The event loop handles the results when they are ready, so one process can manage thousands of connections without creating a new thread for every request.

## Node.js and the browser

Reading: [Differences between Node.js and the browser](https://nodejs.org/learn/getting-started/differences-between-nodejs-and-the-browser).

### 4. What is available in each environment?

Browsers provide `window` and `document`, which are not available in ordinary Node.js programs. Node.js provides the `node:fs` module for local files and `node:http` for creating a server, which browsers do not provide.

### 5. Why can Node.js developers use newer JavaScript features?

Node.js developers can choose the runtime version and use the features that it supports. Front-end developers must also support their visitors' browsers, so they may need older syntax or tools that transform newer code.

## npm

Reading: [Introduction to npm](https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager).

### 6. What does npm install do?

In a project with `package.json`, `npm install` installs the declared dependencies and their dependencies into the local `node_modules/` folder. It normally installs both `dependencies` and `devDependencies`, and uses `package-lock.json` when it is present and consistent with `package.json`.

### 7. What are dependencies and devDependencies?

`dependencies` are packages needed for the application to run, while `devDependencies` are tools used during development, such as test tools. Use `npm install <package> --save` (or `-S`, also the default) for `dependencies`, and `npm install <package> --save-dev` (or `-D`) for `devDependencies`.

### 8. What is an npm script?

An npm script is a named command stored in the `scripts` field of `package.json`. For a project with an `app.js` entry file, define and run `dev` like this:

```json
{
  "scripts": {
    "dev": "node app.js"
  }
}
```

```bash
npm run dev
```

### 9. What do ^1.4.2 and ~1.4.2 mean?

`^1.4.2` accepts stable versions from `1.4.2` up to, but not including, `2.0.0`, allowing minor and patch updates. `~1.4.2` accepts stable versions from `1.4.2` up to, but not including, `1.5.0`, allowing only patch updates.

Reading: [npm semantic versioning](https://docs.npmjs.com/about-semantic-versioning#using-semantic-versioning-to-specify-update-types-your-package-can-accept).

### 10. What is package-lock.json for, and what should be committed?

`package-lock.json` records the exact dependency tree so other installations can reproduce the same package versions. Commit it to Git, but do not commit `node_modules/`, because npm can recreate that folder.

Reading: [package-lock.json](https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json).

## CommonJS and ES Modules

Reading: [CommonJS vs. ES Modules](https://betterstack.com/community/guides/scaling-nodejs/commonjs-vs-esm/); checked against the official [CommonJS](https://nodejs.org/api/modules.html) and [ESM](https://nodejs.org/api/esm.html) documentation.

### 11. How do you export and import the same function?

Both examples export an `add` function and import it into another file, where it prints `5`.

CommonJS:

```js
// math.cjs
function add(a, b) {
  return a + b;
}
module.exports = { add };

// app.cjs (a separate file)
const { add } = require('./math.cjs');
console.log(add(2, 3)); // 5
```

ES Modules:

```js
// math.mjs
export function add(a, b) {
  return a + b;
}

// app.mjs (a separate file)
import { add } from './math.mjs';
console.log(add(2, 3)); // 5
```

### 12. How can Node.js treat a file as an ES module?

Use the `.mjs` extension, or use a `.js` file in a package whose nearest `package.json` contains `"type": "module"`.

### 13. What are two differences besides syntax?

ESM supports top-level `await`, while CommonJS does not. In Node.js, ESM relative imports require the file extension, while CommonJS `require()` can find a `.js` file even if its extension is omitted.

### 14. Which should be used for a new project?

I would choose ESM because it is the standard JavaScript module system, supported by both modern browsers and Node.js. It also provides useful features such as top-level `await`.
