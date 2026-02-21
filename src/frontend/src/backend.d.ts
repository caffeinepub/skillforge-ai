import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Certificate {
    id: bigint;
    owner: Principal;
    skillName: string;
    issuedAt: Time;
}
export type Time = bigint;
export interface Skill {
    difficultyLevel: Variant_intermediate_beginner_advanced;
    title: string;
    contentStructure: {
        microLessons: Array<Lesson>;
        skillQuizId: bigint;
        miniProject: string;
        practiceExercises: Array<string>;
    };
    xpReward: bigint;
    description: string;
    category: SkillCategory;
    estimatedDuration: bigint;
}
export interface Lesson {
    exercises: Array<string>;
    moduleTitle: string;
    estimatedDuration: bigint;
    moduleDescription: string;
}
export interface CreateSkillInput {
    difficultyLevel: Variant_intermediate_beginner_advanced;
    title: string;
    contentStructure: {
        microLessons: Array<Lesson>;
        skillQuizId: bigint;
        miniProject: string;
        practiceExercises: Array<string>;
    };
    xpReward: bigint;
    description: string;
    category: SkillCategory;
    estimatedDuration: bigint;
}
export enum SkillCategory {
    softwareDevelopment = "softwareDevelopment",
    aiDataScience = "aiDataScience",
    cybersecurity = "cybersecurity",
    robotics = "robotics",
    gameDevelopment = "gameDevelopment"
}
export enum Variant_intermediate_beginner_advanced {
    intermediate = "intermediate",
    beginner = "beginner",
    advanced = "advanced"
}
export interface backendInterface {
    createSkill(input: CreateSkillInput): Promise<void>;
    getAllSkills(): Promise<Array<Skill>>;
    getCertificates(): Promise<Array<Certificate>>;
    getSkillById(skillId: bigint): Promise<Skill>;
    issueCertificate(skillName: string): Promise<void>;
    registerUser(username: string, email: string): Promise<void>;
    updateSkillProgress(skillId: bigint): Promise<void>;
}
