import {db} from "@/lib/db"
import {NextRequest,NextResponse} from "next/server"



export async function GET(
    req:NextRequest
    ){

    const stage =
    req.nextUrl.searchParams.get("stage")


    const data = await db.line.findMany({

        where:{
            StageCode:stage ?? ""
        },

        include:{
            slots:true
        }

    })


    return NextResponse.json(data)

}