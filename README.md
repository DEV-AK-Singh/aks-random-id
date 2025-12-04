# aks-random-id

Small utility to generate random IDs and UUIDs using Node.js crypto.

## Install

```bash
npm install aks-random-id
```

## Usage

```javascript
const randomId = require('aks-random-id');
console.log(randomId.generateShortId());
console.log(randomId.generateUuid());
```

## License

MIT
