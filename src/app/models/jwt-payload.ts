export interface JwtPayload {
    unique_name?:string;
    sub?:string;
    role?:string;
    exp?:string;
}