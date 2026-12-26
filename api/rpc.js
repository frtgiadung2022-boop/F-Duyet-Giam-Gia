module.exports=async(req,res)=>{
 res.setHeader('Cache-Control','no-store');
 if(req.method!=='POST')return res.status(405).json({ok:false,error:'Method not allowed'});
 const url=process.env.GAS_WEB_APP_URL, secret=process.env.API_SECRET;
 if(!url||!secret||secret.length<32||!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(url))return res.status(503).json({ok:false,error:'Chưa cấu hình kết nối Apps Script'});
 try{const p=typeof req.body==='string'?JSON.parse(req.body):req.body;
 if(!p||typeof p.action!=='string'||!Array.isArray(p.args))return res.status(400).json({ok:false,error:'Yêu cầu không hợp lệ'});
 const r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:p.action,args:p.args,secret}),redirect:'follow',signal:AbortSignal.timeout(55000)});
 const d=await r.json();return res.status(200).json(d);
 }catch(e){return res.status(502).json({ok:false,error:'Không nhận được phản hồi Apps Script. Kiểm tra trạng thái SO trước khi gửi lại.'});}
};
