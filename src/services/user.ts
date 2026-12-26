import { API_KEYS } from '@/constants/keys-api';
import { apiFetch } from './api-fetch';
import { I_userDetails } from '@/modules/user-management/users/types';

export type I_UserSearchItem = Omit<I_userDetails, 'group' | 'permissions'>;

// region Search Users
export const searchUsers = async (search: string,limit = 10) => {
    
    const trimmedSearch = search.trim();
    if (trimmedSearch.length < 3) return [];

    const params = new URLSearchParams({
        search: trimmedSearch,
        limit: String(limit)
    });

    const response = await apiFetch(`/${API_KEYS.USER_MANAGEMENT.USER.TITLE}/${API_KEYS.USER_MANAGEMENT.USER.SEARCH.TITLE}?${params.toString()}`,{
        method: 'GET'
    });

    const responseJSON = await response.json();

    if (!response.ok) {
        throw new Error(responseJSON?.message || 'Unable to search users');
    }

    return responseJSON?.data ?? [];
};
