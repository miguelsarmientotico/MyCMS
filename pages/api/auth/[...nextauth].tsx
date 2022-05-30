
import NextAuth, { NextAuthOptions } from "next-auth";
import CredentialProvider from 'next-auth/providers/credentials'
import jwt from 'jsonwebtoken'
import axios from 'axios'
import { getPermissionsAndRoles, sendLoginRequest, singInWithTokenAzure } from "api/FetchData/rest/LoginFetch";
import AzureADProvider from "next-auth/providers/azure-ad";

async function refreshAccessToken(token: any) {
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
    const { roles, permissions } = await getPermissionsAndRoles(refreshedTokens.token);
    return {
      ...token,
      accessToken: refreshedTokens.token,
      accessTokenExpires: Date.now() + (50 * 60 * 1000),
      roles, permissions
    };
  } catch (error) {
    console.log(error);
    return null;
  }
}

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialProvider({
      name: "credentials",
      credentials: {
        email: {
          label: "Email",
          type: "email",
          placeholder: "correo electronico"
        },
        password: {
          label: "Password",
          type: "password"
        }
      },
      authorize: async (credentials) => {
        try {
          const user = await sendLoginRequest(credentials?.email, credentials?.password);
          const resp = user.data;
          const { roles, permissions } = await getPermissionsAndRoles(resp.token);
          const dec = jwt.decode(resp.token, { complete: true });
          return {
            status: 'success',
            data: dec,
            token: resp.token,
            roles, permissions

          }
        } catch (error: any) {
          const errorMessage = error.response.data.message;
          throw new Error(errorMessage ? errorMessage : "Problema al iniciar sesión");
        }
      }
    }),
    AzureADProvider({
      name: 'AzureCredentials',
      //primaryUserFlow: "",
      tenantId: `${process.env.AZURE_TENANT_ID}`,
      clientId: `${process.env.AZURE_CLIENT_ID}`,
      clientSecret: `${process.env.AZURE_CLIENT_SECRET}`,
      /*authorization: {
        params: { scope: 'openid' },
      }*/
    })
  ],
  callbacks: {
    jwt: async ({ token, user, account, profile, isNewUser }) => {
      if (user && account) {
        if (account.type == "credentials") {
          let { token, roles, permissions } = user;
          return {
            accessToken: token,
            accessTokenExpires: Date.now() + (50 * 60 * 1000),
            roles, permissions
          };
        }
        if (account.type == "oauth") {
          const request = await singInWithTokenAzure(account.id_token, account.access_token);
          const token = request.data.token;
          const { roles, permissions } = await getPermissionsAndRoles(token);
          const tok = {
            accessToken: token,
            accessTokenExpires: Date.now() + (50 * 60 * 1000),
            accessTokenAzure: account.access_token,
            roles, permissions
          }
          return tok;
        }
      }
      let expire: any = token.accessTokenExpires;
      if (Date.now() < expire) {
        console.log("Devuelve old token------------------------------------------------------------------------------------------------------------------------");
        console.log(token)
        return token;
      }
      console.log("Refresh------------------------------------------------------------------------------------------------------------------------");
      console.log(token);
      return refreshAccessToken(token);

    },
    session: async ({ session, token }) => {
      const obtenerRol = (roles: any) => {
        let isAdmin = roles.find((element: any) => element.slug == 'admin');
        console.log("es Usuario tipo:", isAdmin ? 'admin' : 'user');
        return isAdmin ? 'admin' : 'user';
      }

      let accessToken: any = token?.accessToken;
      const dec = jwt.decode(accessToken, { complete: true });
      const payload: any = dec?.payload;

      session.accessToken = token.accessToken;
      if (token.accessTokenAzure) session.accessTokenAzure = token.accessTokenAzure
      session.user = payload.name;
      session.email = payload.email;
      session.id = payload.id;
      session.rol = obtenerRol(payload.roles);
      session.roles = token.roles,
        session.permissions = token.permissions;

      return session;
    }
  },
  secret: process.env.secret_key,
  jwt: {
    secret: process.env.secret_key,
  },
  session: {
    strategy: "jwt",
    maxAge: 50 * 60,
  },
  pages: {
    signIn: '/login', //Dirección de la Page personalizada para el inicio de sesión
    error: '/login', //Dirección de la Page personalizada para el envio de errores (sesion no autorizada, error de autenticación, demas)
  }
}

export default NextAuth(authOptions)