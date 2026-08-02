
import { NextRequest, NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
//import  {Event, IEvent } from "@/models/Event";
import Event, {IEvent} from "@/database/event.model"


// Forma esperada de los params dinámicos de la ruta
interface RouteParams {
    params: Promise<{
        slug: string;
    }>;
}
/*
interface RouteParams {
    params: {
        slug: string;
    };
}*/

// Tipo estándar de respuesta de error para la API
interface ApiErrorResponse {
    success: false;
    message: string;
}

// Tipo estándar de respuesta exitosa de la API
interface ApiSuccessResponse {
    success: true;
    data: IEvent;
}

/**
 * GET /api/events/[slug]
 * Obtiene un evento por su slug.
 */
export async function GET(_request: NextRequest,
                          { params }: RouteParams
): Promise<NextResponse<ApiSuccessResponse | ApiErrorResponse>> {


    try {
        // console.log(_request)
        const resolvedParams = await params;
        console.log("👉 PARAMETROS RECIBIDOS:", resolvedParams);
        const {slug} = resolvedParams;
        console.log("👉 PARAMETROS RECIBIDOS slug:", slug);

        // const = "cloud-next-2027";


        // Validación: slug debe existir y ser un string no vacío
        if (!slug || typeof slug !== "string" || slug.trim().length === 0) {
            return NextResponse.json(
                {success: false, message: "El parámetro 'slug' es requerido y debe ser válido."},
                {status: 400}
            );
        }

        // Validación: formato básico de slug (letras, números, guiones)
        const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/i;
        if (!slugPattern.test(slug)) {
            return NextResponse.json(
                {success: false, message: "El formato del 'slug' no es válido."},
                {status: 400}
            );
        }

        // Conexión a la base de datos
        await connectToDatabase();

        // Búsqueda del evento por slug
        const event = await Event.findOne({slug}).lean<IEvent>();

        if (!event) {
            return NextResponse.json(
                {success: false, message: `No se encontró ningún evento con el slug '${slug}'.`},
                {status: 404}
            );
        }

        // Respuesta exitosa
        return NextResponse.json({success: true, data: event}, {status: 200});
    } catch (error) {
        // Manejo de errores inesperados (DB caída, error de conexión, etc.)
        console.error("Error al obtener el evento:", error);

        return NextResponse.json(
            {success: false, message: "Error interno del servidor. Intenta nuevamente más tarde."},
            {status: 500}
        );
    }
}


/*
//import Event, { IEvent } from "@/models/Event"; // Corregido: Importado el modelo Event

// 1. Corregido: params ahora es una Promise


/**
 * GET /api/events/[slug]
 * Obtiene un evento por su slug.
 */
/*
export async function GET(
    _request: NextRequest,
    { params }: RouteParams
): Promise<NextResponse<ApiSuccessResponse | ApiErrorResponse>> {

    try {
        // 2. Corregido: Agregar await a params
        const { slug } = await params;

        // Validación: slug debe existir y ser un string no vacío
        if (!slug || typeof slug !== "string" || slug.trim().length === 0) {
            return NextResponse.json(
                { success: false, message: "El parámetro 'slug' es requerido y debe ser válido." },
                { status: 400 }
            );
        }

        // Validación: formato básico de slug (letras, números, guiones)
        const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/i;
        if (!slugPattern.test(slug)) {
            return NextResponse.json(
                { success: false, message: "El formato del 'slug' no es válido." },
                { status: 400 }
            );
        }

        // Conexión a la base de datos
        await connectToDatabase();

        // Búsqueda del evento por slug
        const event = await Event.findOne({ slug }).lean<IEvent>();

        if (!event) {
            return NextResponse.json(
                { success: false, message: `No se encontró ningún evento con el slug '${slug}'.` },
                { status: 404 }
            );
        }

        // Respuesta exitosa
        return NextResponse.json({ success: true, data: event }, { status: 200 });
    } catch (error) {
        console.error("Error al obtener el evento:", error);

        return NextResponse.json(
            { success: false, message: "Error interno del servidor. Intenta nuevamente más tarde." },
            { status: 500 }
        );
    }
}*/