import {NextRequest, NextResponse} from "next/server";
//import ConectDB from "@/lib/mongodb";
import connectToDatabase from "@/lib/mongodb";
import Event from "@/database/event.model"
import {v2 as cloudinary} from 'cloudinary';
import dns from 'node:dns';

// Fuerza a Node.js a usar los DNS de Google en lugar de los del sistema local/WSL
dns.setServers(['8.8.8.8', '1.1.1.1']);

export async function POST(req: NextRequest) {
   try {
       await connectToDatabase();
       const formData = await req.formData();
       let event;
       try {
           event= Object.fromEntries(formData.entries());

       }catch (e){
           return NextResponse.json({message: 'Invalid json data form'})

       }

       const file =formData.get('image') as File;

       if (!file) return NextResponse.json({message: 'Image is required'}, {status:400})

       const arrayBuffer= await file.arrayBuffer();
       const buffer = Buffer.from(arrayBuffer);

       const uploadResult= await new Promise((resolve, reject) => {
            cloudinary.uploader.upload_stream({resource_type: 'image', folder:'DevEvent'}, (error, results) => {
                if (error) return reject(error);
                resolve(results);
            }).end(buffer);
       })
       event.image = (uploadResult as {secure_url: string}).secure_url;

       const createdEvent = await Event.create(event)
       return NextResponse.json({message: 'Event created successfully', event, createdEvent}, {status:201})
   } catch (e){
       console.error(e)
       return NextResponse.json({message: "Event Creation Failed", error: e instanceof Error ? e.message: 'Unknown Error'});

   }
}

export async function GET(){
    try {
        await connectToDatabase()
        const events = await Event.find().sort({createdAt: -1});
        return NextResponse.json({message:'Event fetched succesfully',events},{status:200});
    } catch (e){
        return NextResponse.json({message: "Event Fetch Failed", error: e}, {status:500})
    }
}