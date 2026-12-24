import { API_KEYS } from '@/constants/keys-api';
import { apiFetch } from './api-fetch';

export interface I_BlobUploadResponse {
    blobName: string;
    containerName: string;
    url: string;
}

// region Upload Blob
export const uploadBlob = async (file: File): Promise<I_BlobUploadResponse> => {
    const formData = new FormData();
    formData.append('file', file);

    const response = await apiFetch(`/${API_KEYS.BLOB.TITLE}`, {
        method: 'POST',
        body: formData
    });

    const responseJSON = await response.json();

    if (!response.ok || !responseJSON?.data?.blobName) {
        throw new Error(responseJSON?.message || 'Unable to upload file');
    }

    return responseJSON.data;
};

// region Download Blob
export const downloadBlob = async (blobName: string, fileName?: string): Promise<void> => {
    const response = await apiFetch(`/${API_KEYS.BLOB.TITLE}/${encodeURIComponent(blobName)}`, {
        method: 'GET'
    });

    if (!response.ok) {
        let message = 'Unable to download file';
        try {
            const errorJSON = await response.json();
            message = errorJSON?.message || message;
        } catch {
            // Non-JSON error response
        }
        throw new Error(message);
    }

    const blob = await response.blob();
    const objectUrl = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = objectUrl;
    link.download = fileName || blobName;
    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(objectUrl);
};

// region Delete Blob
export const deleteBlob = async (blobName: string): Promise<void> => {
    const response = await apiFetch(`/${API_KEYS.BLOB.TITLE}/${encodeURIComponent(blobName)}`, {
        method: 'DELETE'
    });

    // Treat missing blob (404) as already deleted
    if (response.status === 404) {
        return;
    }

    const responseJSON = await response.json();

    if (!response.ok) {
        throw new Error(responseJSON?.message || 'Unable to delete file');
    }
};
