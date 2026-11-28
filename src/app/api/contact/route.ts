import { contactStatus, handleContact } from '@/server/contact';

/** GET /api/contact */
export function GET(request: Request): Response
{
    return contactStatus(request);
}

/** POST /api/contact */
export async function POST(request: Request): Promise<Response>
{
    return handleContact(request);
}
