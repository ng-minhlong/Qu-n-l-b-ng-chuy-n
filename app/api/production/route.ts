import {db} from "@/lib/db"
import {NextRequest,NextResponse} from "next/server"



export async function POST(
    req:NextRequest
    ){

    const body = await req.json()


    const data = await db.productionData.create({

    data:{

        ProductionDate: new Date(body.date),
        ProductCode:  body.product,
        StageCode:        body.stage,
        LineCode:        body.line,
        SlotCode:        body.slot,
        PlanQuantity:        Number(body.quantity),
        UpdatedBy:"system"

    }

    })


    return NextResponse.json(data)

}



export async function GET(){


    const data = await db.productionData.findMany({

        include:{
            product:true,
            stage:true,
            line:true
        }

    })


    return NextResponse.json(data)

}