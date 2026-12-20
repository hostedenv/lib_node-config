# @hostedenv/lib_node-config

Environment configuration helper for Hostedenv Node services.

Prefer `process.env` with a schema validator such as Zod for new services.

## Install

```bash
npm install @hostedenv/lib_node-config --registry=https://npm.pkg.github.com
```

## Usage

```ts
import { EnvConfiguration } from '@hostedenv/lib_node-config';

const config = new EnvConfiguration({ APP_NAME: '', PORT: '3000' })
  .withValue('APP_NAME')
  .load();

config.getString('APP_NAME');
config.getNumber('PORT');
```

Methods are camelCase: `appName()`, `getString()`, `withValue()`, `load()`.

`load()` treats `"0"` as a present value. Existing constructor defaults are kept when the environment variable is unset.

## License

MIT. See [LICENSE](LICENSE).
