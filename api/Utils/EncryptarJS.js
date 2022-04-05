import CryptoJS, { AES, } from 'crypto-js';
import sha256 from 'crypto-js/sha256';
import Base64 from 'crypto-js/enc-base64';
import Utf8 from 'crypto-js/enc-utf8';
import Hex from 'crypto-js/enc-hex';

export const encryptar = (data) => {
    const secret_key = '6pG2PLEFhkowyYqjl9ecMl6e51NLDHJuiLQ6azxu75MILqdsUIW1LCv9B3JGlopq';
    const secret_iv = '9qH2LRYBwkqtyTlju4ymBl7l21VCFQJywZX7jypk91LPGhawYKD7KLq2V9LPrwcx';

    var key = sha256(secret_key).toString(Hex).substr(0, 32); // Use the first 32 bytes (see 2.)
    var iv = sha256(secret_iv).toString(Hex).substr(0, 16);

    console.log("kEY: ", key);
    console.log("IV: ", iv);
    // Encryption
    var output = AES.encrypt(data, Utf8.parse(key), {
        iv: Utf8.parse(iv),
    }).toString(); // First Base64 encoding, by default (see 1.)

    return output;

}
export const desencryptar = (data) => {

    const secret_key = '6pG2PLEFhkowyYqjl9ecMl6e51NLDHJuiLQ6azxu75MILqdsUIW1LCv9B3JGlopq';
    const secret_iv = '9qH2LRYBwkqtyTlju4ymBl7l21VCFQJywZX7jypk91LPGhawYKD7KLq2V9LPrwcx';

    var key = sha256(secret_key).toString(Hex).substr(0, 32); // Use the first 32 bytes (see 2.)
    var iv = sha256(secret_iv).toString(Hex).substr(0, 16);

    var decrypted = AES.decrypt(data, Utf8.parse(key), {
        iv: Utf8.parse(iv),
    }).toString(Utf8);
    console.log(data, decrypted);
    return decrypted;
}