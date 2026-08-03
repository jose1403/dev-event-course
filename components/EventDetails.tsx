import {notFound} from "next/navigation";
import Image from "next/image";
import BookEvent from "@/components/BookEvent";
import {getSimilarEventsBySlug} from "@/lib/actions/event.actions";
import {IEvent} from "@/database/event.model";
import EventCard from "@/components/EventCard";
import Event from "@/database/event.model";

import {connectToDatabase} from "@/lib/mongodb";
import { cacheLife } from 'next/cache';
import {NextResponse} from "next/server";


//export const dynamic = 'force-dynamic';

async function getCachedEvent(slug: string) {
    //'use cache'
    // cacheLife('hours'); // Define el tiempo de vida de la caché (ej: hours, days, max)
    await connectToDatabase();
    const normalizedSlug = slug.toLowerCase();


    const rawEvent = await Event.findOne({ slug: normalizedSlug }).lean();

    if (!rawEvent) return null;

    // Sanitizamos para convertir ObjectIds y Dates a objetos planos
    return JSON.parse(JSON.stringify(rawEvent));
}

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;


const EventDetailItem=({icon, alt, label}:{icon:string, alt:string, label:string})=>(
    <div className="flex-row-gap-2 items-center">
        <Image src={icon} alt={alt} width={17} height={17}/>
        <p>{label}</p>
    </div>
)
const EventAgenda = ({agendaItems}: {agendaItems:string[]}) =>(
    <div className="agenda">
        <h2>Agenda</h2>
        <ul>
            {agendaItems.map((item)=>(
                <li key={item}>{item}</li>
            ))}
        </ul>

    </div>
)

const EventTags= ({tags}:{tags:string[]})=>(
    <div className="flex flex-row gap-1.5 flex-wrap">
        {tags.map((tag)=>(
            <div className="pill" key={tag}>{tag}</div>
        ))}

    </div>
)

const EventDetails = async ({params}:{params:Promise<{ slug: string }>}) => {

    const {slug}= await params;
    console.log("este es mi slug :", slug);
    //const event = await Event.findOne({slug}).lean()
    if (!slug) return notFound();
    const event = await getCachedEvent(slug);

    //const request= await fetch(`${BASE_URL}/api/events/${slug}`);
    //if (!request.ok) return notFound();
    if (!event || !event.description) return notFound();


    // 1. Si la petición falla (status 404, 500, etc.)

    //const response = await request.json();

    // 2. Extraemos 'data' porque así es como responde tu API
    //const event = response.data;

    // 3. Validamos que el evento exista antes de desestructurar
    //if (!event || !event.description) return notFound();

    // 4. Desestructuración limpia y 100% segura
    const {
        description,
        image,
        overview,
        mode,
        location,
        date,
        time,
        agenda,
        organizer,
        audience,
        tags
    } = event;

    if(!description) return notFound();
    const bookings=10;
    const similarEvents: IEvent[] = await getSimilarEventsBySlug(slug);

    return (
        <section id="event">
            <div className="header">
                <h1>Event Description</h1>
                <p >{description}</p>
            </div>
            <div className="details">
                <div className="content">
                    <Image src={ image} alt="Event Banner" width={800} height={800} className="banner"/>
                    <section className="flex-col-gap-2">
                        <h2>Overview</h2>
                        <p>{overview}</p>

                    </section>
                    <section className="flex-col-gap-2">
                        <h2>Even Details</h2>
                        <EventDetailItem icon="/icons/calendar.svg" alt="calendar" label={date}/>
                        <EventDetailItem icon="/icons/clock.svg" alt="clock" label={time}/>
                        <EventDetailItem icon="/icons/pin.svg" alt="pin" label={location}/>
                        <EventDetailItem icon="/icons/mode.svg" alt="mode" label={mode}/>
                        <EventDetailItem icon="/icons/audience.svg" alt="audience" label={audience}/>


                    </section>
                    <EventAgenda agendaItems={agenda}/>
                    <section className="flex-col-gap-2">
                        <h2>About the Organizer</h2>
                        <p>{organizer}</p>

                    </section>
                    <EventTags tags={tags}/>
                </div>
                <aside className="booking">
                    <div className="signup-card">
                        <h2>Book Your Spot</h2>
                        {bookings > 0?(
                            <p className="text-sm">
                                Join {bookings} people who have already booking
                            </p>
                        ):(
                            <p className="text-sm"> Be the firs to book your</p>
                        )}
                        <BookEvent eventId={event._id.toString()} slug={event.slug} />
                    </div>
                </aside>

            </div>
            <div className="flex w-full flex-col gap-4 pt-20">
                <h2> Similar Events</h2>
                <div className="events">
                    {similarEvents.length > 0 && similarEvents.map((similarEvent: IEvent) =>(


                        <EventCard key={similarEvent.title} {...similarEvent} />
                    ))}
                </div>

            </div>

        </section>
    )
}
export default EventDetails



/*    =========================================================== */
