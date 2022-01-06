import NextAuth from 'next-auth'
import Credentials from 'next-auth/providers/credentials'
import Azure from 'next-auth/providers/azure-ad-b2c'
import axios from 'axios'
import jwt from 'jsonwebtoken'


const providers = [
    /**
     * @Credentials Opción para la autenticación a travez de credenciales (email y contraseña)
     * @Azure Opción para la autenticación a travez de OAuth, usando como proveedor Microsoft Azure
     */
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
                    return {
                        status: 'success',
                        data: user.data
                    }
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

async function refreshAccessToken(token) {
    try {
        const request = await axios.post(process.env.apiURL + "/login/token/refresh", {

        }, {
            headers: {
                'Authorization': "Bearer " + token.accessToken
            }
        })
        const refreshedTokens = await request.data;
        //console.log("Respuesta------------------------------------------------------------------------------------------------------------------------");
        //console.log(refreshedTokens);
        if (!refreshedTokens) {
            throw refreshedTokens;
        }
        return {
            ...token,
            accessToken: refreshedTokens.token,
            accessTokenExpires: Date.now() + (59 * 60 * 1000)
        };
    } catch (error) {
        console.log(error);

        return null;
    }
}

const callbacks = {

    /**
     * 
     * @param {object} token Información del Token de Autorización del lado del Cliente, disponible para agregar nuevos atributos
     * @param {object} user Información devuelta por la opción de autenticación (Azure o Credentials)
     * @param {object} account Información de la cuenta para la autenticación (Azure o Credentials)
     * La función identifica la opción de Autenticación elegida por el usuario
     * Azure: Recibe el token de autenticación provisto por Azure y lo envia al sistema backend para recibir un token valido dentro del sistema y lo incluye en el token del lado del cliente.
     * Credentials: Serializa el token recibido en la Autenticación y lo incluye en el token del lado del cliente.
     * Mas información: https://next-auth.js.org/configuration/callbacks#redirect-callback
     * @returns Token que sera serializado para la autenticación del usuario
     */
    async jwt(token, user, account) {
        if (user && account) {
            if (account.type == "credentials") {
                const tok = {
                        accessToken: user.data.token,
                        accessTokenExpires: Date.now() + (59 * 60 * 1000)
                    }
                    //console.log("Primer Sign In Cred------------------------------------------------------------------------------------------------------------------------");
                    //console.log(tok);
                return tok;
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
                    if (resp) return resp.data;
                }
                const customSignIn = await signInCustom();

                const tok = {
                        accessToken: customSignIn.token,
                        accessTokenExpires: Date.now() + (59 * 60 * 1000),
                        accessTokenAzure: account.accessToken
                    }
                    //console.log("Primer Sign In Azure------------------------------------------------------------------------------------------------------------------------");
                console.log(tok)
                return tok;
            }
        }
        if (Date.now() < token.accessTokenExpires) {
            //console.log("Devuelve old token------------------------------------------------------------------------------------------------------------------------");
            console.log(token)
            return token;
        }
        //console.log("Refresh------------------------------------------------------------------------------------------------------------------------");
        console.log(token);
        return refreshAccessToken(token);
    },

    /**
     * 
     * @param {object} session Sesion activa
     * @param {object} token Token devuelto por la funcion "jwt"
     * Mas Información: https://next-auth.js.org/configuration/callbacks#session-callback
     * @returns Objeto sesión que sera usado del lado del cliente
     */
    async session(session, token) {
        const obtenerRol = (roles) => {
            let isAdmin = roles.find(element => element.slug == 'admin');
            console.log("es Usuario tipo:", isAdmin ? 'admin' : 'user');
            return isAdmin ? 'admin' : 'user';
        }
        const dec = jwt.decode(token.accessToken, { complete: true });
        session.accessToken = token.accessToken;
        session.accessTokenAzure = token.accessTokenAzure;
        session.user = dec.payload.name;
        session.email = dec.payload.email;
        session.id = dec.payload.id;
        session.rol = obtenerRol(dec.payload.roles);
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
        signIn: '/login', //Dirección de la Page personalizada para el inicio de sesión
        error: '/login', //Dirección de la Page personalizada para el envio de errores (sesion no autorizada, error de autenticación, demas)
    }
}

export default (req, res) => NextAuth(req, res, options)