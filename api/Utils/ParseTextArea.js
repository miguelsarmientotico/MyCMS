import CryptoJS, { AES, } from 'crypto-js';
import sha256 from 'crypto-js/sha256';
import Base64 from 'crypto-js/enc-base64';
import Utf8 from 'crypto-js/enc-utf8';
import Hex from 'crypto-js/enc-hex';

export const parseTextArea = (textAreaValue) => {
    return textAreaValue != null ? (textAreaValue + "").replaceAll("\n", "<br>") : "";
}
export const parseText = (textAreaValue) => {
    return textAreaValue != null ? (textAreaValue + "") : "";
}