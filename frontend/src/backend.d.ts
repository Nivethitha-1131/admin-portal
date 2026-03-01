import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Member {
    id: string;
    status: string;
    name: string;
    role: string;
    avatarInitial: string;
}
export type LoginResult = {
    __kind__: "ok";
    ok: string;
} | {
    __kind__: "err";
    err: string;
};
export interface Team {
    teamName: string;
    members: Array<Member>;
    teamId: string;
}
export interface backendInterface {
    getMembers(): Promise<Array<Member>>;
    getTeams(): Promise<Array<Team>>;
    login(username: string, password: string): Promise<LoginResult>;
}
