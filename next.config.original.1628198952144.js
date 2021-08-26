module.exports = {
    future: {
        webpack5: true,
    },
    target: 'experimental-serverless-trace',
    images: {
        domains: ['relengapiv1.relengcorp.com'],
    },
    env: {
        apiURL: 'https://relengapiv1.relengcorp.com/api',
    }
};