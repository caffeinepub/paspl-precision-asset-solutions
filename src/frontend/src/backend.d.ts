import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface JobApplication {
    name: string;
    email: string;
    message: string;
    timestamp: Time;
    phone: string;
    position: string;
}
export type Time = bigint;
export interface ContactSubmission {
    name: string;
    email: string;
    company: string;
    message: string;
    timestamp: Time;
    phone: string;
}
export interface backendInterface {
    getAllContactSubmissions(): Promise<Array<ContactSubmission>>;
    getAllJobApplications(): Promise<Array<JobApplication>>;
    getContactSubmission(id: string): Promise<ContactSubmission>;
    getJobApplication(id: string): Promise<JobApplication>;
    submitCareerForm(id: string, name: string, email: string, phone: string, position: string, message: string): Promise<void>;
    submitContactForm(id: string, name: string, company: string, email: string, phone: string, message: string): Promise<void>;
}
