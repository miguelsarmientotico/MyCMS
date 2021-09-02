module.exports = function(...args) {
    let original = require('./next.config.original.1628198952144.js');
    const finalConfig = {};
    const target = { target: 'experimental-serverless-trace' };
    if (typeof original === 'function' && original.constructor.name === 'AsyncFunction') {
        // AsyncFunctions will become promises
        original = original(...args);
    }
    if (original instanceof Promise) {
        // Special case for promises, as it's currently not supported
        // and will just error later on
        return original
            .then((originalConfig) => Object.assign(finalConfig, originalConfig))
            .then((config) => Object.assign(config, target));
    } else if (typeof original === 'function') {
        Object.assign(finalConfig, original(...args));
    } else if (typeof original === 'object') {
        Object.assign(finalConfig, original);
    }
    Object.assign(finalConfig, target);
    return finalConfig;
}

module.exports = {
    target: 'serverless'
};

const {
    PHASE_DEVELOPMENT_SERVER,
    PHASE_PRODUCTION_BUILD,
    PHASE_PRODUCTION_SERVER
} = require('next/constants');

module.exports = (phase) => {
    // when started in development mode `next dev` or `npm run dev` regardless of the value of STAGING environmental variable
    const isDev = phase === PHASE_DEVELOPMENT_SERVER
        // when `next build` or `npm run build` is used
    const isProd = phase === PHASE_PRODUCTION_BUILD && process.env.STAGING !== '1'
        // when `next build` or `npm run build` is used
    const isStaging =
        phase === PHASE_PRODUCTION_BUILD && process.env.STAGING === '1'

    const isStart = phase === PHASE_PRODUCTION_SERVER

    console.log(`isDev:${isDev}  isProd:${isProd}   isStaging:${isStaging}   isStart:${isStart}`)

<<<<<<< HEAD
    const env = {
        RELENG_API_HOST: (() => {
            if (isDev) return 'https://relengapiv1.relengcorp.com/api/'
            if (isProd) return 'https://relengapiv1.relengcorp.com/api/'
            if (isStart) return 'https://relengapiv1.relengcorp.com/api/'
            if (isStaging) return 'http://localhost:11639'
            return 'RESTURL_SPEAKERS:not (isDev,isProd && !isStaging,isProd && isStaging)'
        })(),
    }

    // next.config.js object
    return {
        env,
    }
}
=======
  const env = {
    RELENG_API_HOST: (() => {
      if (isDev) return 'https://relengapiv1.relengcorp.com/api/'
      if (isProd) return 'https://relengapiv1.relengcorp.com/api/'
      if (isStart) return 'https://relengapiv1.relengcorp.com/api/'
      if (isStaging) return 'http://localhost:11639'
      return 'RESTURL_SPEAKERS:not (isDev,isProd && !isStaging,isProd && isStaging)'
    })(),
    apiURL: 'https://relengapiv1.relengcorp.com/api',
    AZURE_CLIENT_ID: '49a17256-bac5-4b43-a01c-06a0bca83308',
    AZURE_CLIENT_SECRET: '5C_ZT24gH.Q92kM5_P.E82.MPX7XFzIjmJ',
    AZURE_TENANT_ID: '21175e95-3f42-4e48-925f-1a505fdfec20',
  }

  const images = {
    domains: ['relengapiv1.relengcorp.com'],
  };

  // next.config.js object
  return {
    env,
    images,
  }
}
>>>>>>> 27446e1c692c38f1b94afbc5c4dbf72ac7d2996e
