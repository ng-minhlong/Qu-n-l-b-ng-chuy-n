"use client"


import {useEffect,useState} from "react"



export default function Home(){


const [products,setProducts]=useState<any[]>([])
const [stages,setStages]=useState<any[]>([])
const [lines,setLines]=useState<any[]>([])



const [form,setForm]=useState<any>({})



useEffect(()=>{


fetch("/api/products")
.then(r=>r.json())
.then(setProducts)



fetch("/api/stages")
.then(r=>r.json())
.then(setStages)


},[])



async function loadLine(stage:string){

fetch(
"/api/lines?stage="+stage
)
.then(r=>r.json())
.then(setLines)

}



async function save(){


await fetch("/api/production",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify(form)

})


alert("Đã tạo kế hoạch")

}



return <main className="container">


<h1>
📌 PHÒNG KẾ HOẠCH - KHỞI TẠO & RẢI CHUYỀN
</h1>



<section>


<h3>
📌 Bước 1: Khai Báo Lệnh Mã Hàng Tổng
</h3>


<div className="grid">


<input
type="date"
onChange={e=>
setForm({
...form,
date:e.target.value
})
}
/>


<select
onChange={e=>
setForm({
...form,
product:e.target.value
})
}
>

<option>
-- Chọn mã hàng --
</option>

{
products.map(p=>

<option key={p.ProductCode}>
{p.ProductCode}
</option>

)

}

</select>


<button>
+ KHỞI TẠO LỆNH TỔNG
</button>


</div>


</section>





<section>

<h3>
📌 Bước 2: Phân Bổ Chuyền
</h3>



<div className="grid">


<select
onChange={e=>{

setForm({
...form,
stage:e.target.value
})

loadLine(e.target.value)

}}
>


<option>
-- Chọn Công Đoạn --
</option>


{
stages.map(s=>

<option key={s.StageCode}
value={s.StageCode}
>

{s.StageName}

</option>

)
}


</select>




<select
onChange={e=>
setForm({
...form,
line:e.target.value
})
}
>


<option>
-- Chọn Chuyền --
</option>


{
lines.map(l=>

<option
value={l.LineCode}
key={l.LineCode}
>

{l.LineName}

</option>

)

}

</select>



<input

placeholder="Sản lượng khoán"

onChange={e=>
setForm({
...form,
quantity:e.target.value
})
}

/>



<button
onClick={save}
>

🚦 XÁC NHẬN RẢI CHUYỀN

</button>



</div>


</section>




<section>


<h3>
📊 Kế Hoạch Phân Bổ Chuyền Đang Vận Hành
</h3>


<table>


<thead>

<tr>

<th>Mã hàng</th>
<th>Công đoạn</th>
<th>Chuyền</th>
<th>Sản lượng</th>

</tr>

</thead>



<tbody>


</tbody>


</table>



</section>


</main>

}