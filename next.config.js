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
