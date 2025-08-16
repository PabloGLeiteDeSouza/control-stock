export type UserType = {
    id: string;
    name: string;
    profilePicture?: string;
    username: string;
    email: string;
}

export type SignInType = "local" | "google" | "facebook" | "github";

export type DurationType = "default" | "long";
