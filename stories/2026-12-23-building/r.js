const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1080,height:1920}});
const fr=[['1','Building Luar · this week','Luar\'s three places now <span class="hl">arrive together</span>'],['2','Building Luar · your turn','What should Luar <span class="hl">build next?</span>']];
for(const [n,t,h] of fr){await pg.goto('file:///tmp/bl/f.html?tag='+encodeURIComponent(t)+'&h='+encodeURIComponent(h));await pg.waitForTimeout(1500);await pg.screenshot({path:`/tmp/bl/frame${n}.jpg`,type:'jpeg',quality:90});}
await b.close();})();
