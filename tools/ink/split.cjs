const {LET}=require('./gen.cjs');const k=Object.keys(LET.U),re=(a,n)=>Array(n).fill(a).flat();
const fonts=k.filter(w=>w[0]==='f'&&Object.keys(LET.U[w]).length>55),om=k.filter(w=>w[0]==='o'),tr=['u01','u02','u03','u04','u05','u06'];
module.exports={train:re(tr,4).concat(fonts,re(om,1),re(k.filter(w=>w[0]==='v'&&+w.slice(1)%2===1),4)),vtest:k.filter(w=>w[0]==='v'&&+w.slice(1)%2===0),dev:['u07','u08'],test:['u09','u10','u11']};
