import Elysia from "elysia";
import { jwt } from '@elysiajs/jwt'
import { password } from "bun";
import { ApiKeyModel } from "./model";
import { ApiKeyService } from "./service";
import { AuthModel } from "../auth/model";
import { AuthService } from "../auth/service";


export const app = new Elysia({ prefix: "api-keys" })
    .use(
        jwt({
            name: 'jwt',
            secret: process.env.JWT_SECRET!
        })
    )
    .resolve(async ({ cookie: { auth }, status, jwt }) => {
        if (!auth) {
            return status(401)
        }

        const decoded = await jwt.verify(auth.value as string);

        if (!decoded || !decoded.userId) {
            return status(401)
        }
        return {
            userId: decoded.userId as string
        }
    })
    .post("/", async ({ userId, body }) => {

        const { apiKey, id } = await ApiKeyService.createApiKey(body.name, Number(userId))
        return {
            id,
            apiKey
        }

    }, {
        body: ApiKeyModel.createApiKeySchema,
        Response: {
            200: ApiKeyModel.createApiKeyResponse
        }
    })
    .get("/", async ({ userId }) => {
        const apiKeys = await ApiKeyService.getApiKeys(Number(userId));
        return {
            apiKeys: apiKeys
        }
    }, {
        response: {
            200: ApiKeyModel.getApiKeyResponseSchema
        }
    })
    .put("/", ({ body, userId, status }) => {
        try {
            ApiKeyService.updateApiKeyDisabled(Number(body.id), Number(userId), body.disabled)
            return {
                message: "updated api key succesfully"

            }
        } catch (e) {
            return status(411, {
                message: "updating api key unsucessfull"
            })
        }
    }, {
        body: ApiKeyModel.updateApiKeySchema,
        response: {
            200: ApiKeyModel.updateApiKeyResponse,
            411: ApiKeyModel.disableApiKeyResponseFailedSchema
        }
    })
    .delete("/:id", async ({ params: { id }, userId, status }) => {
        try {
            await ApiKeyService.delete(Number(id), Number(userId))
            return {
                message: "Api Key deleted successfully"
            }
        } catch (e) {
            return status(411, {
                message: "Api Key deletion failed"
            })
        }
    }, {
        response: {
            200: ApiKeyModel.deleteApiKeyResponseSchema,
            411: ApiKeyModel.deleteApiKeyResponseFailedSchema
        }
    })
