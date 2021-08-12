module.exports = {
    future: {
        webpack5: true,
    },
    target: 'serverless',
    images: {
        domains: ['relengapiv1.relengcorp.com'],
    },
    env: {
        apiURL: 'https://relengapiv1.relengcorp.com/api',
    }
};