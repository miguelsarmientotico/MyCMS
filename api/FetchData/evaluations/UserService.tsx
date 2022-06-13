import evaluations from "./AxiosInstance";

import CryptoJS, { AES, } from 'crypto-js';
import sha256 from 'crypto-js/sha256';
import Base64 from 'crypto-js/enc-base64';
import Utf8 from 'crypto-js/enc-utf8';
import Hex from 'crypto-js/enc-hex';
import { tableRows } from "types/Constantes";

export const encryptarPassword = (data: string) => {
    const secret_key = '6pG2PLEFhkowyYqjl9ecMl6e51NLDHJuiLQ6azxu75MILqdsUIW1LCv9B3JGlopq';
    const secret_iv = '9qH2LRYBwkqtyTlju4ymBl7l21VCFQJywZX7jypk91LPGhawYKD7KLq2V9LPrwcx';

    var key = sha256(secret_key).toString(Hex).substr(0, 32); // Use the first 32 bytes (see 2.)
    var iv = sha256(secret_iv).toString(Hex).substr(0, 16);

    // Encryption
    var output = AES.encrypt(data, Utf8.parse(key), {
        iv: Utf8.parse(iv),
    }).toString(); // First Base64 encoding, by default (see 1.)

    var output2ndB64 = Utf8.parse(output).toString(Base64)
    return output2ndB64.toString();
}

export const getUsersAll = async (token: any) => {
    return evaluations.get(`/user/getAll`, {
        headers: {
            'Authorization': `Bearer ${token}`,
        }
    }).then((response: any) => {
        let usuarios = response.data.data;
        setAuthenticationMethodAndRole(usuarios);
        return response;
    });
}

export const getUsersAllPaginate = async (token: any, pagination = { page: 0, rows: tableRows, search: "" }) => {
    
    const query = buildQueyPagination(pagination);
    return evaluations.get(`/user/getAll?${query}`, {
        headers: {
            'Authorization': `Bearer ${token}`,
        }
    }).then((response: any) => {
        const payload = response.data.data;
        let usuarios = payload.data;
        let total = payload.total;
        setAuthenticationMethodAndRole(usuarios);
        return {
            usuarios, total
        };
    });
}

const buildQueyPagination = (pagination: { page: number, rows: number, search: string}) => {
    const { page, rows, search } = pagination;
    let query = `page=${page}&pageSize=${rows}`;
    if (search) {
        query += `&search=${search}`;
    }
    return query;
}


const setAuthenticationMethodAndRole = (usuarios: any[]) => {
    usuarios?.forEach((user: any) => {
        user.role_to_string = user.roles[0]?.name;
        user.sso_to_string = user.sso ? "Azure" : "Correo";
    });
}

export const deleteUsersById = async (id: any, token: any) => {
    return evaluations.delete(`/user/delete/${id}`, {
        headers: {
            'Authorization': `Bearer ${token}`,
        }
    });
}

export const createUser = async (user: any, token: any) => {
    return evaluations.post(`/registrar`, user,
        {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
                accept: 'application/json',
            }
        });
}

export const editUser = async (id: any, user: any, token: any) => {
    return evaluations.put(`/updateUser/${id}`, user,
        {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
                accept: 'application/json',
            },
        }
    );
}
export const changePassword = async (data: any, token: any) => {
    return evaluations.post(`/user/updatePersonalData`, data,
        {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
                accept: 'application/json',
            },
        }
    );
}
