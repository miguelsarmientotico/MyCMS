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