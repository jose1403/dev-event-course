"use client";

import React, {useState} from 'react'

const BookEvent = () => {
    const [email, setEmail]= useState('');
    const [submitted, setSubmited] = useState(false);

    const handledSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setTimeout(() => {
            setSubmited(true);
        }, 1000);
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
