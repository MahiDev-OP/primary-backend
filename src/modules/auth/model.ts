import { t } from 'elysia';



export namespace AuthModel {
    export const signinSchema = t.Object({
        email: t.String(),
        password: t.String()
    })

    export type signinSchema = typeof signinSchema.static


    export const signinResponseSchema = t.Object({
        message: t.Literal("Signed in successfully"),
    });

    export type signinResponseSchema = typeof signinResponseSchema.static


    export const signinfailedresponseschema = t.Object({
        message: t.Literal("incoreect credentials")
    })

    export type signinfailedresponseschema = typeof signinfailedresponseschema.static


    export const signupSchema = t.Object({
        email: t.String(),
        password: t.String()
    })

    export type signupSchema = typeof signupSchema.static


    export const signupResponseSchema = t.Object({
        id: t.String()
    });

    export const signupfailedresponseschema = t.Object({
        message: t.Literal("Error while signing up")
    })

    export type signupResponseSchema = typeof signupResponseSchema.static
    export type signupfailedresponseschema = typeof signupfailedresponseschema.static
}