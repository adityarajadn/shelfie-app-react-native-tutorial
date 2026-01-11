import { Client, Account, ID, Avatars } from 'react-native-appwrite';

export const client = new Client()
    .setEndpoint('https://fra.cloud.appwrite.io/v1') // Your Appwrite Endpoint
    .setProject('6961f641000f90f75e1b'); // Your project ID
    
export const account = new Account(client);
export const avatars = new Avatars(client);