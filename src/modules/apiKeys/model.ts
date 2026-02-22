import { t } from "elysia";

export namespace ApiKeyModel {
    export const createApiKeySchema = t.Object({
        name: t.String()
    })

    export type createApiKeySchema = typeof createApiKeySchema.static

    export const createApiKeyResponse = t.Object({
        id: t.String(),
        apiKey: t.String()
    })
    export type createApiKeyResponse = typeof createApiKeyResponse.static




    export const updateApiKeySchema = t.Object({
        id: t.String(),
        disabled: t.Boolean()
    })
    export type updateApiKeySchema = typeof updateApiKeySchema.static




    export const updateApiKeyResponse = t.Object({
        message: t.Literal("updated api key succesfully")
    })
    export type updateApiKeyResponse = typeof updateApiKeyResponse.static



    export const disableApiKeyResponseFailedSchema = t.Object({
        message: t.Literal("updating api key unsucessfull")
    })
    export type disableApiKeyResponseFailedSchema = typeof disableApiKeyResponseFailedSchema.static



    export const getApiKeyResponseSchema = t.Object({
        apiKeys: t.Array(t.Object({
            id: t.String(),
            apiKey: t.String(),
            name: t.String(),
            creditsConsumed: t.Number(),
            lastUsed: t.Nullable(t.Date()),
            disabled: t.Boolean()
        }))

    })

    export type getApiKeyResponseSchema = typeof getApiKeyResponseSchema.static


    export const deleteApiKeyResponseSchema = t.Object({
        // id: t.String()
        message: t.Literal("Api Key deleted successfully")
    })

    export type deleteApiKeyResponseSchema = typeof deleteApiKeyResponseSchema.static


    export const deleteApiKeyResponseFailedSchema = t.Object({
        message: t.Literal("Api Key deletion failed")
    })

    export type deleteApiKeyResponseFailedSchema = typeof deleteApiKeyResponseFailedSchema.static
}