import NextAuth from 'next-auth'
import Credentials from 'next-auth/providers/credentials'
import Azure from 'next-auth/providers/azure-ad-b2c'
import axios from 'axios'
import jwt from 'jsonwebtoken'


const providers = [
    Credentials({
        name: 'Credentials',
        async authorize(credentials) {
            try {
                const user = await axios.post(process.env.apiURL + "/login", {
                    password: credentials.password,
                    email: credentials.email
                }, {
                    headers: {
                        accept: '*/*',
                        'Content-Type': 'application/json'
                    }
                });

                if (user) {
                    return { status: 'success', data: user.data }
                }
            } catch (e) {
                const errorMessage = e.response.data.message

                throw new Error(errorMessage)
            }
        }
    }),
    Azure({
        name: 'AzureCredentials',
        clientId: process.env.AZURE_CLIENT_ID,
        clientSecret: process.env.AZURE_CLIENT_SECRET,
        scope: 'offline_access openid',
        tenantId: process.env.AZURE_TENANT_ID,
    })
]

const callbacks = {
    async jwt(token, user, account, profile, isNewUser) {
        /*console.log("token----------------------------------------------------------------------------------------------------------------------------------");
        console.log(token);
        console.log("user----------------------------------------------------------------------------------------------------------------------------------");
        console.log(user);
        console.log("account----------------------------------------------------------------------------------------------------------------------------------");
        console.log(account);
        console.log("profile----------------------------------------------------------------------------------------------------------------------------------");
        console.log(profile);
        console.log("isNewUser----------------------------------------------------------------------------------------------------------------------------------");
        console.log(isNewUser);
        console.log("----------------------------------------------------------------------------------------------------------------------------------");*/

        if (user) {
            if (account.type == "credentials") {
                token.accessToken = user.data.token;
            }
            if (account.type == "oauth") {
                const signInCustom = async() => {
                    const resp = await axios.post(process.env.apiURL + "/microsoft/login", {
                        token_id: account.idToken,
                        acces_token: account.accessToken
                    }, {
                        headers: {
                            accept: '*/*',
                            'Content-Type': 'application/json'
                        }
                    });
                    //console.log("resp----------------------------------------------------------------------------------------------------------------------------------");
                    //console.log(resp);
                    if (resp) return resp.data;
                }
                const customSignIn = await signInCustom();
                console.log("customSignIn----------------------------------------------------------------------------------------------------------------------------------");
                console.log(customSignIn);
                token.accessToken = customSignIn.token;
            }
        }
        return token;

    },

    async session(session, token) {
        const dec = jwt.decode(token.accessToken, { complete: true });
        session.accessToken = token.accessToken;
        session.user = dec.payload.name;
        session.email = dec.payload.email;
        return session;
    }
}
const session = {
    // Use JSON Web Tokens for session instead of database sessions.
    // This option can be used with or without a database for users/accounts.
    // Note: `jwt` is automatically set to `true` if no database is specified.
    jwt: true,
    // Seconds - How long until an idle session expires and is no longer valid.
    maxAge: 60 * 60,
}
const options = {
    providers,
    callbacks,
    session,
    pages: {
        signIn: '/login', // Displays signin buttons
        error: '/login',
    }
}

export default (req, res) => NextAuth(req, res, options)