const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const [,,qs,out,w,h]=process.argv;
const p=await b.newPage({viewport:{width:+w,height:+(h||w)}});
await p.goto('file://'+__dirname+'/gerar.html?'+qs);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
await (await p.$('#c')).screenshot({path:out,omitBackground:true});await b.close();})();
