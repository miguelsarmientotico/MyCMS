import NextAuth from 'next-auth'
import Providers from 'next-auth/providers'
import axios from 'axios'
import jwt from 'jsonwebtoken'

const providers = [
    Providers.Credentials({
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

const options = {
    providers,
    callbacks,
    pages: {
        signIn: '/login', // Displays signin buttons
        error: '/login',
        signOut: '/login',
    }
}

export default (req, res) => NextAuth(req, res, options)