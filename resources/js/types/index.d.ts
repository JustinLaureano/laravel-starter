export type Nullable<T> = T | null;

export type PageProps<T extends Record<string, unknown> = Record<string, unknown>> = T & SharedProps;

export interface SharedProps {
    auth: {
        user: Nullable<User>;
        permissions: string[];
    };
    locale: string;
    translations: Record<string, string>;
    flash?: {
        status?: string;
    };
}

export interface UserSetting {
    id: number;
    theme: 'light' | 'dark' | 'system';
    language: 'en' | 'es';
}

export interface User {
    id: number;
    name: string;
    email: string;
    email_verified_at: Nullable<string>;
    created_at: string;
    updated_at: string;
    settings: Nullable<UserSetting>;
}
