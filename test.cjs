const fs=require('node:fs'),assert=require('node:assert/strict');
const code=fs.readFileSync(__dirname+'/index.html','utf8').split('<script>')[1].split('const $=')[0];
const {answer,tx,sum}=Function(code+';return {answer,tx,sum}')();
assert.equal(sum(tx.filter(r=>r[3]>0)),480);
assert.equal(sum(tx.filter(r=>r[2]==='Cartão')),280);
for(const [q,n,expected] of [
 ['saldo',4800,'6.250,00'],['dívida do cartão',4800,'1.400,00'],['gastos por categoria',4800,'2.400,00'],['gastos na corrente',4800,'1.000,00'],['transporte',4800,'300,00'],['3 padrões',4800,'58,3%'],['cabe?',4800,'Sobrariam R$ 50,00'],['simular',5000,'Faltariam R$ 150,00'],['renda',4800,'9.000,00'],['gastos ontem',4800,'apenas'],['oi',4800,'Experimente']]){
 const result=answer(q,n).replace(/\s/g,' ');assert.ok(result.includes(expected),result);console.log('OK',q,expected);
}