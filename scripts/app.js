
try{const open=document.getElementById('admin-open');if(open&&typeof Deployors!=='undefined'&&Deployors.admin){Deployors.admin.status().then(s=>{open.hidden=!s.owner}).catch(()=>{});open.addEventListener('click',async()=>{try{await Deployors.admin.open()}catch(err){alert(err.message)}})}}catch(e){console.error(e)}
