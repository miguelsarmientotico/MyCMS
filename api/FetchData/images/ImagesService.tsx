import { ImagesEstructure } from "types/UsefullTypes";
import axiosInstance from "../evaluations/AxiosInstance";

export const createImages = async (levelId: number, images: File[], token: any) => {
    return Promise.all(images.map((file: File) => {
        return createImage(levelId, file, token);
    }));

}

export const deleteImageLevel = async (image: ImagesEstructure, token: any) => {
    const args = bodyDataDelete(image);
    return axiosInstance.post(`/updateImages`, args, {
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
            accept: 'application/json',
        }
    });

}





const createImage = async (levelId: number, image: File, token: any) => {
    const args = await bodyDataCreate(levelId, image);
    return axiosInstance.post(`/createImages`, args,
        {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
                accept: 'application/json',
            }
        });
}

const bodyDataCreate = async (levelId: number, image: File) => {
    const base64Image = await getBase64(image);
    const args = {
        images: [
            {
                base64: base64Image,
                format: "",
                url: "",
                name: "",
                level_id: levelId,
                status: "",
                id: 0
            }
        ]
    }
    return args;
}

const bodyDataDelete = (image: ImagesEstructure) => {
    let args = {
        images: [
            {
                id: image.id,
                format: image.format,
                url: image.url,
                name: image.name,
                level_id: image.level_id,
                status: false
            }
        ]
    }
    return args;
}

const getBase64 = (file: File) => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        if (file) {
            reader.readAsDataURL(file);
        }
        reader.onload = () => {
            resolve(reader.result);
        };
        reader.onerror = error => {
            reject(error);
        };
    });

}
