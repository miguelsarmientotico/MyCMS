import NextAuth from 'next-auth'
import Credentials from 'next-auth/providers/credentials'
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
    })
]

const callbacks = {
    async jwt(token, user) {
        if (user) {
            token.accessToken = user.data.token;
        }
        return token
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
    maxAge: 60 * 60, // 30 days
}
const database = process.env.DATABASE_URL;
const options = {
    providers,
    callbacks,
    session,
    database,
    pages: {
        signIn: '/login', // Displays signin buttons
        error: '/login',
        signOut: '/login',
    }
}

export default (req, res) => NextAuth(req, res, options)