export interface PermissionResource {
    id: number;
    name: string;
}

export interface RoleResource {
    id: number;
    name: string;
    permissions: PermissionResource[];
}
