type AnyError = {
    message?: string
    networkError?: { message?: string } | null
    graphQLErrors?: Array<{ message?: string }> | null
}

export function getNiceErrorMessage(error: AnyError | null | undefined): string {
    if (!error) return 'Спробуйте ще раз.'

    const gqlMessage = error.graphQLErrors?.find((e) => e?.message)?.message
    if (gqlMessage) return gqlMessage

    const networkMessage = error.networkError?.message
    if (networkMessage) return 'Проблема з мережею. Перевiрте зʼєднання та спробуйте ще раз.'

    if (error.message) return error.message

    return 'Спробуйте ще раз.'
}
