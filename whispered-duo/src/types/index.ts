export interface Image {
    id: string;
    url: string;
    title: string;
    description?: string;
}

export interface User {
    id: string;
    username: string;
    password: string;
    role: 'admin' | 'user';
}

export interface Gallery {
    images: Image[];
}

export interface AuthResponse {
    token: string;
    user: User;
}