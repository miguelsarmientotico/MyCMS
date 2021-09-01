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
        AZURE_CLIENT_ID: '49a17256-bac5-4b43-a01c-06a0bca83308',
        AZURE_CLIENT_SECRET: '5C_ZT24gH.Q92kM5_P.E82.MPX7XFzIjmJ',
        AZURE_TENANT_ID: '21175e95-3f42-4e48-925f-1a505fdfec20',

    }
};

//https://login.microsoftonline.com/21175e95-3f42-4e48-925f-1a505fdfec20
//jose-carlos@smartpaskam.com
//incoMan5relengDev