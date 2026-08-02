"use client";

import React, {useState} from 'react';
import {createBooking} from '@/lib/actions/booking.actions';
import posthog from 'posthog-js';
const BookEvent = ({eventId, slug}: {eventId: string; slug: string}) => {
    const [email, setEmail]= useState('');
    const [submitted, setSubmited] = useState(false);

    const handledSubmit = async (e: React.FormEvent) => {
        const { success} = await createBooking({eventId, slug, email});
        if(success){
            setSubmited(true);
            posthog.capture('event_booked', {eventId, slug, email});
        }else{
            console.error("bookin creation failed", error)
            posthog.captureException("bookin creation failed");
        }


    }

    return (
        <div id="book-event">{submitted ? (
            <p className="text-sm"> Trank you for sinning up!</p>
        ):(
            <form>
                <div>
                    <label htmlFor="email">Email Address</label>
                    <input type="email"
                    value={email}
                           onChange={(e)=>setEmail(e.target.value)}
                           id="email"
                           placeholder="Enter your email address"
                    />
                </div>
                <button type="submit" className="button-submit">submit</button>
            </form>
        )}BookEvent</div>
    )
}
export default BookEvent
