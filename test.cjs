const assert = require('node:assert/strict');
const vm = require('node:vm');
const html = require('node:fs').readFileSync('index.html','utf8');
const ids = {};
function element(){
  return {append(){},setAttribute(){},classList:{add(){},remove(){}}};
}
const document = {createElement:element,getElementById:id=>ids[id]??=element()};
vm.runInNewContext(html.split('<script>')[1].split('</script>')[0]+
`assert.equal(cross(0),35);
assert.equal(cross(4),536);
for(let n=0;n<8;n++){
  assert.equal(level,n);
  const initial=lights;
  assert.notEqual(initial,full);
  cells[0].onclick();
  $('undo').onclick();
  assert.equal(lights,initial);
  cells[3].onclick();
  $('reset').onclick();
  assert.equal(lights,initial);
  cells[24].onclick();
  for(let j=0;j<25 && lights!==full;j++){
    $('hint').onclick();
    cells[31-Math.clz32(remaining)].onclick();
  }
  assert.equal(lights,full);
  $('hint').onclick();
}
assert.equal(level,0);`,{document,assert});
console.log('All 8 stages passed');
