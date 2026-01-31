import { Injectable } from '@nestjs/common';
import * as sdk from 'node-appwrite'
@Injectable()
export class AppwriteService {
    private client: sdk.Client;
    constructor() {
        this.client = new sdk.Client();
        this.client
            .setEndpoint(process.env.APPWRITE_ENDPOINT as string)
            .setProject(process.env.APPWRITE_PROJECTID as string)
            .setKey(process.env.APPWRITE_APISECRET as string);
    }

    get account() {
        return new sdk.Account(this.client);
    }

    get users() {
        return new sdk.Users(this.client);
    }

    get databases() {
        return new sdk.Databases(this.client);
    }

    get storage() {
        return new sdk.Storage(this.client);
    }
}
