import { SignJWT, jwtVerify } from 'jose'
import { cookies } from 'next/headers'

const secretKey = process.env.JWT_SECRET || 'secret-jwt-key'
const key = new TextEncoder().encode(secretKey)

export async function encrypt(payload: any) {
    return await new SignJWT(payload)
        .setProtectedHeader({ alg: 'HS256' })
        .setIssuedAt()
        .setExpirationTime('7d')
        .sign(key)
}

export async function decrypt(input: string): Promise<any> {
    const { payload } = await jwtVerify(input, key, {
        algorithms: ['HS256'],
    })
    return payload
}

export async function getClientSession() {
    const cookieStore = await cookies()
    const session = cookieStore.get('client_session')?.value
    if (!session) return null
    try {
        return await decrypt(session)
    } catch (err) {
        return null
    }
}

export async function updateClientSession() {
    const cookieStore = await cookies()
    const session = cookieStore.get('client_session')?.value
    if (!session) return

    try {
        const parsed = await decrypt(session)
        const newSession = await encrypt({
            id: parsed.id,
            name: parsed.name,
            phone: parsed.phone,
        })

        cookieStore.set('client_session', newSession, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            maxAge: 60 * 60 * 24 * 7, // 7 days
            path: '/',
        })
    } catch (err) {
        // If invalid, clear it
        cookieStore.set('client_session', '', { maxAge: 0 })
    }
}
